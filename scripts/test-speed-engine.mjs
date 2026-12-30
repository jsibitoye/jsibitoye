import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {setImmediate} from 'node:timers/promises';
import engine from '../static/speed-engine.js';

const source = readFileSync(new URL('../static/speed-engine.js', import.meta.url), 'utf8');
const MiB = 1024 * 1024;

// Simulate independent responses and advance only to the next pending browser
// timer. An unresolved request must actually be cancelled by the engine.
function browser({small = [], large = [], stream = false} = {}) {
  let time = 0, serial = 0;
  const timers = new Map(), calls = [], updates = [];
  const window = {};
  const controller = new AbortController();
  vm.runInNewContext(source, {
    window, DOMException, AbortController, performance: {now: () => time},
    setTimeout(fn, delay) {
      timers.set(++serial, {at: time + delay, fn});
      return serial;
    },
    clearTimeout(id) { timers.delete(id); },
    async fetch(path, options) {
      const file = path.endsWith('download.bin');
      const bytes = file ? 2 * MiB : 1024;
      calls.push({time, path, options, bytes});
      const step = file ? (large.shift() ?? 200) : (small.shift() ?? 12);
      if (step === 'timeout') {
        return new Promise((_, reject) => {
          options.signal.addEventListener('abort', () => reject(new Error('aborted')), {once: true});
        });
      }
      if (step === 'offline') throw new TypeError('offline');
      const ms = typeof step === 'number' ? step : 30;
      let reads = 0, resume;
      return {
        status: step === 'error' ? 503 : 200,
        headers: {get(key) {
          if (key === 'content-length' && step !== 'unknown') return String(bytes);
          if (key === 'content-type' && step === 'html') return 'text/html';
          if (key === 'content-encoding' && step === 'compressed') return 'gzip';
          return null;
        }},
        async arrayBuffer() {
          time += ms;
          return {byteLength: step === 'short' ? bytes - 1 : bytes};
        },
        body: stream && {getReader: () => ({
          async cancel() { resume?.({done:true}); },
          async read() {
            if (reads === 1 && step === 'stall') return new Promise(resolve => { resume = resolve; });
            if (++reads > 2) return {done:true};
            time += ms / 2;
            return {done:false, value:{byteLength: bytes / 2 + (step === 'extra' ? 1 : 0)}};
          }
        })}
      };
    }
  });
  assert.equal(calls.length, 0, 'no background traffic');
  const run = (mode = 'standard', onUpdate) => window.SpeedEngine.run({
    mode, signal: controller.signal, onUpdate: event => { updates.push(event); onUpdate?.(event); }
  });
  async function finish(mode) {
    const pending = run(mode);
    for (let tick = 0; tick < 100; tick++) {
      await setImmediate();
      if (!timers.size) return pending;
      const [id, {fn, at}] = [...timers].sort((a, b) => a[1].at - b[1].at)[0];
      timers.delete(id);
      time = at;
      fn();
    }
    assert.fail('unbounded run');
  }
  return {calls, updates, timers, run, finish, controller};
}

test('a cold connection does not contaminate the first run', async () => {
  const page = browser({small: [2000, 10, 20, 10, 20, 10, 20, 10, 20], large: [6000], stream: true});
  const report = await page.finish();
  assert.equal(report.quality, 'stable');
  assert.equal(report.latency, 15);
  assert.equal(report.jitter, 10);
  assert.equal(report.download, 83.88608);
  assert.equal(report.spreadPct, 0);
  assert.equal(report.downloadSuccess, 8);
  assert.equal(report.probeTotal, 8);
  assert.equal(report.successfulPayloadBytes, 18 * MiB + 9 * 1024);
  const files = page.calls.filter(c => c.bytes === 2 * MiB);
  assert.ok(files.at(-1).time - files[1].time >= 7000);
  assert.equal(report.elapsedMs, files.at(-1).time + 200, 'no idle delay at the end');
  for (const {path, options} of page.calls) {
    assert.match(path, /^\/tools\/speed-test\/probe-(small|download)\.bin$/);
    assert.equal(options.mode, 'same-origin');
    assert.equal(options.cache, 'no-store');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    assert.equal(options.referrerPolicy, 'no-referrer');
  }
  assert.ok(page.updates.some(event => event.phase === 'download' && event.liveMbps && !event.speeds.length));
  assert.equal(page.updates[0].progress, 0);
  assert.ok(page.updates.every((event, i) => !i || event.progress >= page.updates[i - 1].progress));
  assert.equal(page.updates.at(-1).progress, 1);
  assert.equal(page.timers.size, 0);
});

test('non-streamed responses require a bounded body and exclude preheat', async () => {
  const page = browser({large: [1000, 'unknown', 'compressed', 150, 150]});
  const report = await page.finish('quick');
  assert.equal(report.downloadSuccess, 2);
  assert.equal(report.download, null);
  assert.ok(report.speeds.every(mbps => Math.abs(mbps - 111.8481) < 0.0001));
  assert.ok(page.calls.filter(c => c.options.signal.aborted).length === 2);
});

test('stop cancels an unfinished body read as well as the request', async () => {
  const page = browser({large:['stall'], stream:true});
  const pending = page.run();
  await setImmediate();
  assert.equal(page.calls.length, 2);
  page.controller.abort();
  await assert.rejects(pending, {name:'AbortError'});
  assert.equal(page.timers.size, 0);
  assert.ok(page.calls[1].options.signal.aborted);
});

test('standard checks unstable results, respects the cap and keeps the median', async () => {
  const page = browser({large: [2500, 1500]});
  const report = await page.finish();
  assert.equal(report.download, 83.88608);
  assert.equal(report.quality, 'variable');
  assert.ok(report.spreadPct > 25);
  assert.equal(report.downloadTotal, 11);
  assert.equal(report.successfulPayloadBytes, 24 * MiB + 9 * 1024);
  assert.ok(page.updates.some(e => e.phase === 'verify' && e.sample === 11));
  assert.equal(page.calls.length, 21);
});

test('quick uses four spaced measurements even on a fast path, with no carry-over', async () => {
  const page = browser({large: [800, 10, 10, 10, 10]});
  const report = await page.finish('quick');
  assert.equal(report.quality, 'stable');
  assert.equal(report.downloadSuccess, 4);
  assert.equal(report.successfulPayloadBytes, 10 * MiB + 6 * 1024);
  assert.ok(page.calls.at(-1).time - page.calls.at(-4).time >= 4000);
  const next = await page.finish('quick');
  assert.equal(next.download, 83.88608);
  assert.equal(next.downloadSuccess, 4);
});

test('missing latency breaks jitter, incomplete downloads never become zeroes', async () => {
  const page = browser({small: [10, 8, 'offline', 12, 14, 18], large: [200, 'short']});
  const report = await page.finish('quick');
  assert.equal(report.latency, 13);
  assert.equal(report.jitter, null);
  assert.equal(report.probeSuccess, 4);
  assert.equal(report.downloadSuccess, 3);
  assert.equal(report.quality, 'partial');
  assert.equal(report.downloadSamples[0], null);
  assert.equal(report.download, 83.88608);
});

test('a failed warm-up consumes a later slot, and one usable transfer is insufficient', async () => {
  const page = browser({large: ['offline', 5000, 250, 'html', 'error']});
  const report = await page.finish('quick');
  assert.equal(report.quality, 'insufficient');
  assert.equal(report.download, null);
  assert.equal(report.spreadPct, null);
  assert.equal(report.downloadSuccess, 1);
  assert.equal(report.downloadSamples[0], null);
  assert.equal(report.speeds.length, 1);
  assert.equal(page.calls.length, 11);
});

test('three consecutive invalid transfers stop retries', async () => {
  const page = browser({large: [350, 'extra', 'extra', 'extra'], stream: true});
  const report = await page.finish();
  assert.equal(report.quality, 'insufficient');
  assert.equal(report.download, null);
  assert.equal(report.downloadTotal, 3);
  assert.equal(report.downloadSuccess, 0);
  assert.ok(page.calls.at(-1).options.signal.aborted);
});

test('hung responses expire and respect the absolute deadline', async () => {
  const page = browser({large: Array(5).fill('timeout')});
  const report = await page.finish('quick');
  assert.equal(report.quality, 'insufficient');
  assert.equal(report.elapsedMs, 60000);
  assert.equal(page.timers.size, 0);
});

test('stop interrupts an active request or the gap before the next probe', async () => {
  for (const small of [['timeout'], []]) {
    const page = browser({small});
    const run = page.run();
    await setImmediate();
    assert.ok(page.timers.size);
    const before = page.calls.length;
    page.controller.abort();
    await assert.rejects(run, {name: 'AbortError'});
    assert.equal(page.timers.size, 0);
    assert.equal(page.calls.length, before);
    assert.ok(page.updates.at(-1).progress < 1);
  }
});

test('invalid mode and already-cancelled runs cannot send requests', async () => {
  await assert.rejects(engine.run({mode:'unknown'}), RangeError);
  const page = browser();
  page.controller.abort();
  await assert.rejects(page.run(), {name:'AbortError'});
  assert.equal(page.calls.length, 0);
});
