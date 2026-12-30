// Same-origin HTTPS measurements. No work starts until run() is called.
(function () {
  'use strict';

  const small = {path: '/tools/speed-test/probe-small.bin', bytes: 1024, timeout: 3500};
  const large = {path: '/tools/speed-test/probe-download.bin', bytes: 2 * 1024 * 1024, timeout: 20000};
  // In addition to the measured slots, each profile uses one warm-up of each size.
  const profiles = {
    standard: {probes: 8, downloads: 8, extra: 3, windowMs: 7000, limitMs: 90000},
    quick: {probes: 5, downloads: 4, extra: 0, windowMs: 4000, limitMs: 60000}
  };
  const rate = (bytes, ms) => bytes * 8 / ms / 1000;
  const now = () => performance.now();

  function median(values) {
    const sorted = values.filter(v => Number.isFinite(v) && v >= 0).sort((a, b) => a - b);
    if (sorted.length === 0) return null;
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  // Missing timings break the sequence. Never bridge a gap or insert a zero.
  function jitter(values) {
    if (values.length < 2 || !values.every(Number.isFinite)) return null;
    return values.slice(1).reduce((sum, v, k) => sum + Math.abs(v - values[k]), 0) / (values.length - 1);
  }

  function summarize(probes, downloads) {
    const speeds = downloads
      .filter(d => d && d.bytes === large.bytes && Number.isFinite(d.ms) && d.ms > 0)
      .map(d => rate(d.bytes, d.ms));
    return {
      latency: median(probes), jitter: jitter(probes), download: median(speeds), speeds,
      probeSuccess: probes.filter(Number.isFinite).length, probeTotal: probes.length,
      downloadSuccess: speeds.length, downloadTotal: downloads.length
    };
  }

  // The arithmetic helpers accept any number of samples. A report is stricter.
  function snapshot(probes, downloads) {
    const stats = summarize(probes, downloads);
    if (stats.probeSuccess < 3) stats.latency = stats.jitter = null;
    if (stats.downloadSuccess < 3) stats.download = null;
    stats.spreadPct = stats.download === null ? null :
      100 * (Math.max(...stats.speeds) - Math.min(...stats.speeds)) / stats.download;
    return stats;
  }

  function stopped(signal) {
    if (signal?.aborted) throw new DOMException('Stopped', 'AbortError');
  }

  function wait(ms, signal) {
    stopped(signal);
    if (ms <= 0) return;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        signal?.removeEventListener('abort', abort);
        resolve();
      }, Math.ceil(ms));
      function abort() {
        clearTimeout(timer);
        reject(new DOMException('Stopped', 'AbortError'));
      }
      signal?.addEventListener('abort', abort, {once: true});
    });
  }

  // Time the complete response including HTTP latency. Never count a partial body
  // as a completed transfer. Chunk rates are provisional UI feedback only.
  async function measure(asset, signal, deadline, onChunk) {
    stopped(signal);
    const controller = new AbortController();
    let reader;
    const abort = () => {
      controller.abort();
      reader?.cancel().catch(() => {});
    };
    signal?.addEventListener('abort', abort, {once: true});
    const start = now();
    const timeout = Math.min(asset.timeout, deadline - start);
    const timer = setTimeout(abort, timeout);
    try {
      const response = await fetch(asset.path, {
        signal: controller.signal, cache: 'no-store', mode: 'same-origin',
        credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer'
      });
      const length = response.headers.get('content-length');
      if (response.status !== 200 || (length !== null && Number(length) !== asset.bytes)
          || /text\/html/i.test(response.headers.get('content-type') || '')) {
        abort();
        return null;
      }
      let bytes = 0;
      if (response.body?.getReader) {
        reader = response.body.getReader();
        let last = start;
        for (;;) {
          const {done, value} = await reader.read();
          if (done || controller.signal.aborted) break;
          bytes += value.byteLength;
          if (bytes > asset.bytes) {
            abort();
            return null;
          }
          const t = now();
          if (onChunk && bytes < asset.bytes && t - last >= 100) {
            last = t;
            onChunk(bytes / asset.bytes, rate(bytes, t - start));
          }
        }
      } else {
        // Without streams we cannot limit a body incrementally. Only buffer an
        // explicitly bounded, uncompressed response from the expected endpoint.
        if (length === null || (response.headers.get('content-encoding') || 'identity') !== 'identity') {
          abort();
          return null;
        }
        bytes = (await response.arrayBuffer()).byteLength;
      }
      const ms = now() - start;
      if (controller.signal.aborted || bytes !== asset.bytes || !(ms > 0 && ms <= timeout)) return null;
      return {bytes, ms};
    } catch (error) {
      stopped(signal);
      return null;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    }
  }

  async function run({mode = 'standard', signal, onUpdate = () => {}} = {}) {
    if (mode !== 'quick' && mode !== 'standard') throw new RangeError('Unknown speed test mode');
    const profile = profiles[mode];
    const start = now(), deadline = start + profile.limitMs;
    const probeTimesMs = [], downloadSamples = [];
    let stats = snapshot(probeTimesMs, downloadSamples);
    let successfulPayloadBytes = 0;
    const elapsed = () => now() - start;
    function emit(phase, sample, total, progress, liveMbps = stats.speeds.at(-1) ?? null) {
      stopped(signal);
      onUpdate({phase, sample, total, progress, liveMbps, ...stats,
        speeds: [...stats.speeds], elapsedMs: elapsed()});
      stopped(signal);
    }

    emit('warmup', 1, 2, 0);
    const warmProbe = await measure(small, signal, deadline);
    emit('warmup', 2, 2, .03);
    const warmFile = await measure(large, signal, deadline, part => emit('warmup', 2, 2, .03 + .09 * part));
    successfulPayloadBytes += (warmProbe?.bytes || 0) + (warmFile?.bytes || 0);

    for (let i = 0; i < profile.probes; i++) {
      if (i) await wait(120, signal);
      emit('latency', i + 1, profile.probes, .12 + .16 * i / profile.probes);
      const result = await measure(small, signal, deadline);
      probeTimesMs.push(result?.ms ?? null);
      if (result) successfulPayloadBytes += result.bytes;
      stats = snapshot(probeTimesMs, downloadSamples);
    }

    // Pace the START of each sample, not its measured duration. Slow connections
    // run back to back. There is no artificial countdown after the last response.
    const spacing = profile.windowMs / (profile.downloads - 1);
    let next = now(), warmed = !!warmFile, misses = 0;
    let target = profile.downloads;
    for (let i = 0; i < target && misses < 3 && next < deadline; i++) {
      await wait(next - now(), signal);
      if (now() >= deadline) break;
      const extra = i >= profile.downloads;
      function update(part, liveMbps) {
        const progress = extra
          ? .88 + .12 * (i - profile.downloads + part) / profile.extra
          : .28 + (profile.extra ? .60 : .72) * (i + part) / profile.downloads;
        emit(extra ? 'verify' : 'download', i + 1, target, progress, liveMbps);
      }
      update(0);
      next = now() + spacing;
      const file = await measure(large, signal, deadline, warmed ? update : undefined);
      if (file) successfulPayloadBytes += file.bytes;
      // If preheating failed, the first complete file still only warms the path.
      downloadSamples.push(warmed ? file : null);
      stats = snapshot(probeTimesMs, downloadSamples);
      if (file) warmed = true;
      misses = file ? 0 : misses + 1;
      update(1);
      if (i + 1 === profile.downloads && (stats.spreadPct > 25 || stats.downloadSuccess < profile.downloads)) {
        target += profile.extra;
      }
    }
    const incomplete = !warmProbe || !warmFile || stats.probeSuccess < profile.probes || stats.downloadSuccess < target;
    const quality = stats.download === null ? 'insufficient' : incomplete ? 'partial' :
      stats.spreadPct > 25 ? 'variable' : 'stable';
    const count = downloadSamples.length;
    emit(count > profile.downloads ? 'verify' : 'download', count, target, 1, stats.download);
    return {
      measurement: 'HTTPS path to this site', mode, ...stats, quality,
      probeTimesMs, downloadSamples, elapsedMs: elapsed(), successfulPayloadBytes
    };
  }
  const api = {run, median, jitter, summarize, payloadBytes: large.bytes, probeBytes: small.bytes};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else window.SpeedEngine = api;
})();
