(function(){
  'use strict';
  const MiB=1024*1024, payloadBytes=2*MiB, probeBytes=1024;
  const finite=values=>values.filter(n=>Number.isFinite(n)&&n>=0);
  function median(values){const a=finite(values).sort((x,y)=>x-y),m=Math.floor(a.length/2);return !a.length?null:a.length%2?a[m]:(a[m-1]+a[m])/2;}
  function jitter(values){return values.length<2||values.some(v=>v===null||!Number.isFinite(v))?null:values.slice(1).reduce((n,v,i)=>n+Math.abs(v-values[i]),0)/(values.length-1);}
  function summarize(probes,downloads){
    const speeds=downloads.filter(x=>x&&x.bytes===payloadBytes&&Number.isFinite(x.ms)&&x.ms>0).map(x=>x.bytes*8/x.ms/1000);
    return {latency:median(probes.filter(x=>x!==null)),jitter:jitter(probes),download:median(speeds),speeds,probeSuccess:probes.filter(x=>x!==null&&Number.isFinite(x)).length,probeTotal:probes.length,downloadSuccess:speeds.length,downloadTotal:downloads.length};
  }
  function ipv4(input){
    const parts=input.split('.');
    if(parts.length!==4||parts.some(s=>!/^(0|[1-9][0-9]{0,2})$/.test(s)||Number(s)>255))throw Error('Enter a valid IPv4 or IPv6 address.');
    return parts.map(Number);
  }
  function classifyAddress(value){
    const s=String(value).trim();
    if(!s||s.length>64||!/^[0-9a-fA-F:.]+$/.test(s))throw Error('Enter one IP address, without a URL, prefix or zone identifier.');
    if(!s.includes(':')){
      const a=ipv4(s),[x,y,z]=a;
      let scope='Other unicast address',description='Potentially public; allocation and reachability require separate verification.';
      const set=(v,d)=>{scope=v;description=d;};
      if(a.every(v=>v===0))set('Unspecified','Not an assigned host address.');
      else if(a.every(v=>v===255))set('Limited broadcast','Local IPv4 broadcast address.');
      else if(x===0)set('Special-purpose','This-network address space.');
      else if(x===10||(x===172&&y>=16&&y<=31)||(x===192&&y===168))set('Private network','RFC 1918 address space.');
      else if(x===100&&y>=64&&y<=127)set('Shared address space','Carrier-grade NAT range.');
      else if(x===127)set('Loopback','Refers to the local device.');
      else if(x===169&&y===254)set('Link-local','Valid only on the local network link.');
      else if((x===192&&y===0&&z===2)||(x===198&&y===51&&z===100)||(x===203&&y===0&&z===113))set('Documentation','Reserved for examples.');
      else if(x===198&&(y===18||y===19))set('Benchmarking','Reserved for network benchmark testing.');
      else if(x>=224&&x<=239)set('Multicast','Group addressing.');
      else if(x>=240)set('Reserved','Reserved IPv4 address space.');
      else if(x===192&&y===0&&z===0)set('Special-purpose','IETF protocol assignments; consult IANA for exceptions.');
      else if((x===192&&y===88&&z===99))set('Special-purpose','Former 6to4 relay space; consult IANA.');
      return {address:a.join('.'),version:'IPv4',bits:32,scope,description};
    }
    if(s.includes('.'))ipv4(s.slice(s.lastIndexOf(':')+1));
    let address;
    try{address=new URL('http://['+s+']/').hostname.slice(1,-1);}catch{throw Error('Enter a valid IPv6 address.');}
    const halves=address.split('::'),left=halves[0]?halves[0].split(':'):[],right=halves.length===2&&halves[1]?halves[1].split(':'):[];
    const parts=halves.length===2?[...left,...Array(8-left.length-right.length).fill('0'),...right]:left;
    if(parts.length!==8)throw Error('Enter a valid IPv6 address.');
    const h=parts.map(x=>parseInt(x,16)),first=h[0];
    let scope='Other IPv6 space',description='Consult IANA for allocation and special-purpose details.';
    const set=(v,d)=>{scope=v;description=d;};
    if(address==='::')set('Unspecified','Not an assigned host address.');
    else if(address==='::1')set('Loopback','Refers to the local device.');
    else if(h.slice(0,5).every(x=>x===0)&&h[5]===65535)set('IPv4-mapped address','Represents an IPv4 address inside IPv6 notation.');
    else if((first&0xfe00)===0xfc00)set('Unique local','IPv6 unique-local address space.');
    else if((first&0xffc0)===0xfe80)set('Link-local','Valid only on the local network link.');
    else if((first&0xff00)===0xff00)set('Multicast','IPv6 group addressing.');
    else if((first===0x2001&&h[1]===0xdb8)||(first===0x3fff&&(h[1]&0xf000)===0))set('Documentation','Reserved for examples.');
    else if(first===0x2001&&h[1]===2&&h[2]===0)set('Benchmarking','Reserved for network benchmark testing.');
    else if(first===0x2001&&(h[1]&0xfe00)===0)set('Special-purpose','IETF assignments; consult IANA for exceptions.');
    else if((first&0xe000)===0x2000)set('Global-unicast range','Potentially public; allocation and reachability require separate verification.');
    return {address,version:'IPv6',bits:128,scope,description,expanded:h.map(x=>x.toString(16).padStart(4,'0')).join(':')};
  }
  const safeguards={authorization:'Written authorization',isolation:'Isolation from production',data:'Synthetic data only',review:'Logging and removal review'};
  const eventTypes=['Synthetic observation recorded','Unexpected access alert queued','Analyst reviewed alert metadata','Exercise owner notified','Duplicate alert correlated','Evidence reference created','Review decision recorded','Response owner assigned','Exercise record reviewed','Monitoring coverage checked','Lessons documented','Exercise closed'];
  function exercise(goal,count,selected){
    if(!['alert','timeline','handoff'].includes(goal)||![4,8,12].includes(count))throw Error('Choose a valid exercise option.');
    const done=Object.keys(safeguards).filter(x=>selected.includes(x));
    const tasks={alert:['Review the synthetic alert and its context.','Document whether evidence supports escalation.','Assign a reviewer and record uncertainty.'],timeline:['Arrange events by their synthetic timestamps.','Distinguish an observation from a conclusion.','Document gaps and follow-up questions.'],handoff:['Summarize the simulated incident and evidence references.','Identify open questions and the next responsible role.','Agree on a review checkpoint.']}[goal];
    return {type:'Synthetic tabletop exercise',goal,checked:done.map(x=>safeguards[x]),pending:Object.keys(safeguards).filter(x=>!done.includes(x)).map(x=>safeguards[x]),events:eventTypes.slice(0,count).map((event,i)=>({time:'09:'+String(i*2).padStart(2,'0')+':00Z',event,source:'Synthetic lab record'})),tasks};
  }
  if(typeof module==='object'&&module.exports){module.exports={median,jitter,summarize,classifyAddress,exercise,payloadBytes,probeBytes};return;}
  const app=document.getElementById('nw-app');if(!app)return;
  const id=document.getElementById('engineering-tool').dataset.tool,$=name=>document.getElementById('nw-'+name);
  let report=null,previous=null,controller=null;
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  const state=(title,description,kind='')=>{$('status').textContent=title;$('status').dataset.kind=kind;$('detail').textContent=description;};
  function reset(){report=null;$('results').replaceChildren();$('copy').disabled=true;$('copy-status').textContent='';$('error').hidden=true;$('progress').hidden=true;state('Ready',id==='speed-test'?'Start a test to measure the path from your browser to this site.':id==='ip-whois'?'Enter one address. No lookup runs automatically.':'Generate a synthetic tabletop exercise.');}
  function metricGrid(rows){const grid=make('dl',undefined,'nw-metrics');for(const [label,value] of rows){const cell=make('div');cell.append(make('dt',label),make('dd',value));cell.querySelector('dd').setAttribute('data-own-work','');grid.append(cell);}$('results').append(grid);}
  function section(title,items,ordered=false){const h=make('h3',title,'nw-section');const list=make(ordered?'ol':'ul',undefined,'nw-list');for(const item of items)list.append(make('li',item));$('results').append(h,list);}
  const display=(n,suffix)=>n===null?'Unavailable':n.toFixed(1)+' '+suffix;
  $('copy').addEventListener('click',async()=>{if(!report)return;try{await navigator.clipboard.writeText(JSON.stringify(report,null,2));$('copy-status').textContent='Report copied.';}catch{$('copy-status').textContent='Clipboard unavailable; select the result text manually.';}});
  function showError(e){$('error').textContent=e.message||'Could not complete the operation.';$('error').hidden=false;state('Could not complete','Check the input or connection and try again.','warn');}
  async function request(path,expected,signal){
    const perRequest=new AbortController();const onAbort=()=>perRequest.abort();
    signal.addEventListener('abort',onAbort,{once:true});if(signal.aborted)perRequest.abort();
    const timer=setTimeout(()=>perRequest.abort(),12000),start=performance.now();
    try{const response=await fetch(path,{cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal:perRequest.signal});
      if(!response.ok)throw Error('Test response failed.');
      const buffer=await response.arrayBuffer(),ms=performance.now()-start;
      if(buffer.byteLength!==expected||!Number.isFinite(ms)||ms<=0)throw Error('Unexpected test payload.');
      return {bytes:buffer.byteLength,ms};
    }catch(e){if(signal.aborted)throw Error('Stopped');return null;}
    finally{clearTimeout(timer);signal.removeEventListener('abort',onAbort);}
  }
  async function speedTest(){
    controller=new AbortController();const signal=controller.signal,mode=$('mode').value,rounds=mode==='standard'?4:2;
    $('mode').disabled=true;$('run').disabled=true;$('stop').disabled=false;$('progress').hidden=false;$('progress').max=4+rounds;$('progress').value=0;
    const probes=[],downloads=[];let steps=0;
    try{
      for(let i=0;i<4;i++){state('Measuring latency','Small HTTPS response '+(i+1)+' of 4.');const result=await request('/tools/speed-test/probe-small.bin',probeBytes,signal);probes.push(result?result.ms:null);$('progress').value=++steps;}
      for(let i=0;i<rounds;i++){state('Measuring download','Transfer '+(i+1)+' of '+rounds+'.');downloads.push(await request('/tools/speed-test/probe-download.bin',payloadBytes,signal));$('progress').value=++steps;}
      if(signal.aborted)throw Error('Stopped');
      const stats=summarize(probes,downloads);
      if(stats.download===null&&stats.latency===null)throw Error('No successful measurements. Check your connection.');
      const complete=stats.probeSuccess===4&&stats.downloadSuccess===rounds;
      report={measurement:'HTTPS path to this site',mode,method:'Median complete-response download throughput; median small-response time; mean consecutive latency difference',...stats,probeTimesMs:probes,downloadSamples:downloads,successfulPayloadBytes:downloads.filter(Boolean).length*payloadBytes+probes.filter(v=>v!==null).length*probeBytes};
      state(complete?'Test complete':'Partial result',complete?'Measured against this site.':'Some requests failed; unavailable values are not zero.',complete?'ok':'warn');
      metricGrid([['Download',display(stats.download,'Mb/s')],['Web latency',display(stats.latency,'ms')],['Jitter',display(stats.jitter,'ms')],['Successful requests',(stats.probeSuccess+stats.downloadSuccess)+' / '+(4+rounds)]]);
      if(stats.speeds.length){section('Download samples',stats.speeds.map((v,i)=>'Successful sample '+(i+1)+': '+display(v,'Mb/s')));}
      if(previous&&previous.mode===mode&&previous.download!==null&&stats.download!==null){
        const delta=stats.download-previous.download;
        section('Previous run',[display(previous.download,'Mb/s')+' → '+display(stats.download,'Mb/s')+' ('+(delta>0?'+':'')+delta.toFixed(1)+' Mb/s)']);
      }
      previous=report;$('copy').disabled=false;
    }catch(e){if(signal.aborted){state('Stopped','No incomplete result was saved.');}else showError(e);}
    finally{controller=null;$('mode').disabled=false;$('run').disabled=false;$('stop').disabled=true;$('progress').hidden=true;}
  }
  $('form').addEventListener('submit',async event=>{
    event.preventDefault();if(controller)return;reset();
    if(id==='speed-test'){await speedTest();return;}
    try{
      if(id==='ip-whois'){
        report=classifyAddress($('address').value);
        state(report.scope,report.description,'ok');
        metricGrid([['Normalized address',report.address],['Version',report.version+' · '+report.bits+' bits'],...(report.expanded?[['Expanded notation',report.expanded]]:[])]);
      }else{
        report=exercise($('goal').value,Number($('count').value),[...app.querySelectorAll('.nw-checks input:checked')].map(x=>x.value));
        state('Exercise generated',report.pending.length?'Planning safeguards remain unchecked.':'All four planning items marked; this is not deployment approval.',report.pending.length?'warn':'ok');
        metricGrid([['Synthetic events',String(report.events.length)],['Safeguards',report.checked.length+' / 4 marked']]);
        if(report.pending.length)section('Open planning items',report.pending);
        section('Practice tasks',report.tasks,true);
        section('Synthetic event timeline',report.events.map(x=>x.time+' · '+x.event),true);
      }
      $('copy').disabled=false;
    }catch(e){showError(e);}
  });
  if(id==='speed-test'){$('stop').addEventListener('click',()=>controller?.abort());$('mode').addEventListener('change',reset);window.addEventListener('pagehide',()=>controller?.abort());}
  else {
    $('clear').addEventListener('click',()=>{$('form').reset();reset();});
    $('form').addEventListener('input',reset);
    if(id==='ip-whois')$('sample').addEventListener('click',()=>{$('address').value='192.0.2.24';$('address').focus();reset();});
  }
  app.hidden=false;
})();
