(() => {
  'use strict';
  const $ = id => document.getElementById('sp-' + id);
  const app = $('app'), run = document.getElementById('nw-run');
  const modes = document.querySelector('.sp-modes');
  const status = document.getElementById('nw-status');
  const progress = document.getElementById('nw-progress');
  const copy = document.getElementById('nw-copy');
  const results = app.querySelector('.sp-results');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const engine = window.SpeedEngine;
  const saved = new Map();
  let mode = 'standard', controller, report, timer, copyTimer;
  function svg(parent, tag, attributes) {
    const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [name,value] of Object.entries(attributes)) el.setAttribute(name,value);
    parent.append(el);
    return el;
  }
  // Piecewise scale keeps the lower speeds readable. Digits never saturate.
  const scale = [0,5,10,25,50,100,250,500,1000];
  function position(mbps) {
    const i = scale.findIndex(v => v > mbps);
    if (i < 0) return 1;
    return (i-1 + (mbps-scale[i-1])/(scale[i]-scale[i-1])) / (scale.length-1);
  }
  function point(at,r) {
    const a = (at-.5) * 250 * Math.PI / 180;
    return [220 + Math.sin(a)*r,207 - Math.cos(a)*r];
  }
  const arc = 'M'+point(0,166)+' A166 166 0 1 1 '+point(1,166);
  $('rail').setAttribute('d',arc);
  $('sweep').setAttribute('d',arc);
  $('beam').setAttribute('d',arc);
  svg($('marks'),'path',{d:'M'+point(0,148)+' A148 148 0 1 1 '+point(1,148),fill:'url(#sp-rim)',stroke:'#93ebc839'});
  const ticks=[];
  for (let i=0;i<=112;i++) {
    const major=i%14===0, t=i/112;
    ticks.push(svg($('marks'),'path',{d:'M'+point(t,179)+'L'+point(t,major?194:i%7===0?190:186),
      stroke:major?'#bce8d8':'#578579','stroke-width':major?2.2:1.4,'stroke-linecap':'round'}));
    if(major) {
      const [x,y]=point(t,131);
      svg($('marks'),'text',{x,y:y+5,'text-anchor':'middle'}).textContent=i===112?'1k+':scale[i/14];
    }
  }
  let frame, current=0, lastTick=-1;
  function draw(rate) {
    current=rate;
    const t=position(rate);
    $('tip').setAttribute('transform','translate('+point(t,166)+')');
    $('beam').setAttribute('stroke-dashoffset',1-t);
    const index=Math.floor(t*112);
    while(lastTick<index) ticks[++lastTick].style.stroke='#91f2cb';
    while(lastTick>index) ticks[lastTick--].style.removeProperty('stroke');
  }
  function metric(n) {
    return !Number.isFinite(n)?'—':n>0&&n<.1?'<0.1':n.toFixed(n>=1000?0:1);
  }
  function gauge(n) {
    cancelAnimationFrame(frame);
    const value=metric(n);
    $('rate').textContent=value;
    $('rate').dataset.long=String(value.length>5);
    if (reduced.matches || !n) return draw(n||0);
    const from=current, start=performance.now();
    function ease(now) {
      const t=Math.max(0,Math.min(1,(now-start)/470));
      draw(n+(from-n)*(1-t)**3);
      if (t<1 && !reduced.matches) frame=requestAnimationFrame(ease);
      else draw(n);
    }
    frame=requestAnimationFrame(ease);
  }
  function plot(values,total) {
    $('samples').textContent=values.length+' / '+total;
    $('empty').hidden=values.length>0;
    $('dots').replaceChildren();
    const peak=Math.max(...values,1);
    const points=values.map((v,i)=>[5+i*350/Math.max(1,total-1),80-v*70/peak]);
    const path=points.length?'M'+points.join(' L'):'';
    $('trace').setAttribute('d',path);
    $('area').setAttribute('d',path?path+' V84 H5 Z':'');
    for (const [cx,cy] of points) svg($('dots'),'circle',{cx,cy,r:3});
  }
  const target=()=>mode==='standard'?8:4;
  function time(ms) {
    const seconds=Math.floor(ms/1000);
    $('time').textContent=[Math.floor(seconds/60),seconds%60].map(n=>('0'+n).slice(-2)).join(':');
  }
  function message(text) {
    if (status.textContent!==text) status.textContent=text;
  }
  function timings(data) {
    $('latency').textContent=metric(data?.latency);
    $('jitter').textContent=metric(data?.jitter);
  }
  function line(text) {
    const p=document.createElement('p');
    p.textContent=text;
    $('report').append(p);
  }
  const labels={stable:'Stable',variable:'Variable',partial:'Partial result',insufficient:'Too few samples'};
  function render(record) {
    report=record?.data;
    const previous=record?.previous;
    const complete=report && ['stable','variable'].includes(report.quality);
    app.toggleAttribute('data-warn',!!report && (report.quality!=='stable'));
    copy.disabled=copy.hidden=!report;
    results.hidden=!report;
    $('comparison').hidden=true;
    $('report').replaceChildren();
    $('indicator').textContent=report?.download!=null?'Median download':'Download';
    $('copy-label').textContent='Copy report';
    $('quality').textContent='HTTPS to this site';
    message(report?(complete?'Test complete':labels[report.quality]):'Ready');
    timings(report);
    time(report?.elapsedMs||0);
    plot(report?.speeds||[],report?Math.max(report.downloadTotal,target()):target());
    gauge(report?.download);
    if(!report) return;
    $('quality').textContent=complete?labels[report.quality]+' · '+metric(report.spreadPct)+'% spread':
      report.download===null?'No speed estimate':'Some requests failed';
    if (previous && complete) {
      const delta=report.download-previous.download;
      $('comparison').textContent='Previous run  '+metric(previous.download)+' Mbps  ·  '+(delta>0?'+':'')+delta.toFixed(1)+' Mbps';
      $('comparison').hidden=false;
    }
    $('notice').textContent=report.download==null?'Download unavailable':metric(report.download)+' megabits per second. '+$('quality').textContent;
    line('Download   '+(report.download===null?'Unavailable':metric(report.download)+' Mbps')+'   ·   Web latency   '+(report.latency==null?'Unavailable':metric(report.latency)+' ms')+'   ·   Jitter   '+(report.jitter==null?'Unavailable':metric(report.jitter)+' ms'));
    line('Small responses   '+report.probeSuccess+' / '+report.probeTotal+'   ·   Downloads   '+report.downloadSuccess+' / '+report.downloadTotal+'   ·   '+(report.successfulPayloadBytes/1048576).toFixed(2)+' MiB completed including warm-up');
    if (report.speeds.length) line('Mbps in order   '+report.speeds.map(metric).join('  ·  '));
    if (report.spreadPct!==null) line('Range as a share of the median   '+report.spreadPct.toFixed(1)+'%');
    line('Measured to this site. Other destinations may differ.');
  }
  function select(next) {
    if(controller)return;
    mode=next;
    for (const btn of modes.children) btn.setAttribute('aria-pressed',String(btn.dataset.mode===mode));
    $('limit').textContent=(mode==='standard'?'8–11 samples · Up to 24':'4 samples · Up to 10')+' MiB + probes';
    const last=saved.get(mode);
    $('action').textContent=last?'Test again':'Start test';
    render(last);
  }
  modes.addEventListener('click',e=>{if(e.target.dataset.mode) select(e.target.dataset.mode);});
  const phases={warmup:'Warming up',latency:'Measuring latency',download:'Downloading',verify:'Checking stability'};
  let plotted=0, slots=0, samples=0, lastValue;
  function feedback(data) {
    message(phases[data.phase]);
    progress.value=data.progress;
    timings(data);
    samples=data.speeds.length;
    if (data.liveMbps!=null && data.liveMbps!==lastValue) {
      app.removeAttribute('data-preparing');
      lastValue=data.liveMbps;
      $('indicator').textContent='Live download';
      gauge(data.liveMbps);
    }
    if (['download','verify'].includes(data.phase)) {
      if (plotted!==samples || data.total!==slots) plot(data.speeds,data.total);
      plotted=samples;
      slots=data.total;
      $('quality').textContent=data.phase==='verify'?'Taking extra samples':'HTTPS to this site';
    }
  }
  let background;
  function interrupt() {
    if(controller){background=true;controller.abort();}
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt();});
  window.addEventListener('pagehide',interrupt);
  run.addEventListener('click',async()=>{
    if(controller){controller.abort();return;}
    background=false;
    controller=new AbortController();
    const start=performance.now();
    const signal=controller.signal;
    clearTimeout(copyTimer);
    render(null);
    $('notice').textContent='';
    app.querySelector('details').open=false;
    for(const btn of modes.children) btn.disabled=true;
    app.setAttribute('data-running','');
    app.setAttribute('data-preparing','');
    $('action').textContent='Stop test';
    progress.hidden=false;
    progress.value=0;
    plotted=samples=0;slots=target();lastValue=null;
    timer=setInterval(()=>time(performance.now()-start),250);
    try {
      const data=await engine.run({mode,signal,onUpdate:feedback});
      if(signal.aborted) throw new Error();
      const activeRecord={data,previous:saved.get(mode)?.data};
      if(['stable','variable'].includes(data.quality))saved.set(mode,activeRecord);
      render(activeRecord);
    } catch {
      render(saved.get(mode));
      message(signal.aborted?(background?'Tab hidden · stopped':'Test stopped'):'Test interrupted');
      $('quality').textContent=samples+' samples · '+(report?'Showing previous result':'Incomplete');
      $('notice').textContent=$('quality').textContent;
      app.setAttribute('data-warn','');
    } finally {
      clearInterval(timer);
      controller=null;
      app.removeAttribute('data-preparing');
      app.removeAttribute('data-running');
      $('action').textContent='Test again';
      progress.hidden=true;
      for(const btn of modes.children) btn.disabled=false;
    }
  });
  copy.addEventListener('click',async()=>{
    const item=report;
    if(!item)return;
    let text;
    try {
      await navigator.clipboard.writeText(JSON.stringify({...item,method:'Median HTTPS response rate after warm-up, in Mbps. Latency and jitter in ms.'},null,2));
      text='Copied';
    } catch {
      app.querySelector('details').open=true;
      text='Select details';
    }
    if(item!==report)return;
    $('copy-label').textContent=$('notice').textContent=text;
    clearTimeout(copyTimer);
    copyTimer=setTimeout(()=>{$('copy-label').textContent='Copy report';},2500);
  });
  select('standard');
  app.hidden=modes.hidden=false;
  if(!engine) {run.disabled=true;message('Reload to test');}
})();
