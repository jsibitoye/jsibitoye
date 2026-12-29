(function () {
  'use strict';
  const MiB = 1024 * 1024;
  const LIMITS = Object.freeze({file:128*MiB, total:512*MiB, count:20, compare:2048*MiB, text:200000});
  const lengths = Object.freeze({'SHA-256':64,'SHA-384':96,'SHA-512':128});
  function normalizeExpected(value, algorithm) {
    if (!Object.hasOwn(lengths,algorithm)) throw Error('Unsupported algorithm.');
    const raw = String(value).trim();
    if (!raw) return '';
    const match = raw.match(/^([a-fA-F0-9]+)(?:[ \t]+\*?[^\r\n]+)?$/);
    if (!match || match[1].length !== lengths[algorithm]) throw Error('Enter a valid '+algorithm+' checksum ('+lengths[algorithm]+' hexadecimal characters).');
    return match[1].toLowerCase();
  }
  function validateFiles(files) {
    if (!files.length) throw Error('Select at least one file.');
    if (files.length > LIMITS.count) throw Error('Select no more than 20 files.');
    if (files.some(f=>f.size > LIMITS.file)) throw Error('Each file must be 128 MiB or smaller.');
    if (files.reduce((n,f)=>n+f.size,0)>LIMITS.total) throw Error('The total batch must be 512 MiB or smaller.');
  }
  async function digest(data, algorithm, cryptoImpl=globalThis.crypto) {
    if (!Object.hasOwn(lengths,algorithm)) throw Error('Unsupported algorithm.');
    if (!cryptoImpl?.subtle) throw Error('A secure browser with Web Crypto is required.');
    const buffer = await cryptoImpl.subtle.digest(algorithm,data);
    return Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,'0')).join('');
  }
  async function compareFiles(a,b,onProgress=()=>{},chunkSize=MiB) {
    if (!a || !b) throw Error('Select two files.');
    if (a.size>LIMITS.compare || b.size>LIMITS.compare) throw Error('Each comparison file must be 2 GiB or smaller.');
    if (!Number.isSafeInteger(chunkSize)||chunkSize<1||chunkSize>MiB) throw Error('Invalid comparison block size.');
    const common=Math.min(a.size,b.size);
    for(let start=0;start<common;start+=chunkSize){
      const end=Math.min(common,start+chunkSize);
      const [left,right]=await Promise.all([a.slice(start,end).arrayBuffer(),b.slice(start,end).arrayBuffer()]);
      const x=new Uint8Array(left),y=new Uint8Array(right);
      for(let i=0;i<x.length;i++)if(x[i]!==y[i])return {identical:false,offset:start+i,reason:'byte'};
      onProgress(end,Math.max(common,1));
    }
    if(a.size!==b.size)return {identical:false,offset:common,reason:'length'};
    return {identical:true,offset:null,reason:null};
  }
  function duplicateGroups(rows){
    const counts=new Map();
    for(const r of rows) counts.set(r.digest,(counts.get(r.digest)||0)+1);
    return new Set([...counts].filter(([,n])=>n>1).map(([hash])=>hash));
  }
  if(typeof module==='object' && module.exports){module.exports={LIMITS,normalizeExpected,validateFiles,digest,compareFiles,duplicateGroups};return;}
  const app=document.getElementById('fi-app');
  if(!app)return;
  const $=id=>document.getElementById('fi-'+id);
  const modeBtns=[...app.querySelectorAll('[data-fi-mode]')];
  let mode='files', files=[], busy=false, report=null;
  const size=n=>n.toLocaleString('en-US')+' bytes';
  const make=(tag,value,cls)=>{const el=document.createElement(tag);if(value!==undefined)el.textContent=value;if(cls)el.className=cls;return el;};
  function state(title,detail,kind=''){
    $('status').textContent=title;$('status').dataset.kind=kind;$('detail').textContent=detail;
  }
  function resetResults(){
    report=null;$('results').replaceChildren();$('report').disabled=true;$('copy-status').textContent='';
    $('error').hidden=true;$('progress').hidden=true;
    state('Ready',mode==='files'?'Select files to calculate their fingerprints.':mode==='text'?'Enter text to calculate its fingerprint.':'Choose two files to compare their bytes.');
  }
  function selection(){
    $('selection').textContent=files.length?files.length+' selected · '+size(files.reduce((n,f)=>n+f.size,0)):'No files selected';
  }
  function selectFiles(list){if(busy)return;files=Array.from(list);selection();resetResults();}
  function switchMode(next){
    if(busy)return;mode=next;
    for(const b of modeBtns)b.setAttribute('aria-pressed',String(b.dataset.fiMode===mode));
    for(const p of ['files','text','compare'])$(p+'-panel').hidden=p!==mode;
    $('hash-options').hidden=mode==='compare';
    $('legend').textContent={files:'File checksums',text:'Text checksum',compare:'Byte comparison'}[mode];
    $('run').textContent=mode==='compare'?'Compare files':mode==='text'?'Calculate hash':'Calculate hashes';
    resetResults();
  }
  function clear(){
    if(busy)return;files=[];for(const id of ['files','text','expected','left','right'])$(id).value='';
    selection();resetResults();
  }
  function setBusy(value){
    busy=value;$('fields').disabled=value;for(const b of modeBtns)b.disabled=value;
    $('report').disabled=value||!report;
  }
  async function copy(value){
    try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(value);$('copy-status').textContent='Copied to clipboard.';}
    catch{$('copy-status').textContent='Clipboard unavailable. Select the result text to copy it manually.';}
  }
  function showRow(row,duplicates){
    const card=make('div',undefined,'fi-result');
    const title=make('div',undefined,'fi-result-title');title.append(make('strong',row.name),make('span',size(row.size),'fi-note'));card.append(title);
    const code=make('code',row.digest,'fi-digest');code.setAttribute('data-own-work','');card.append(code);
    const actions=make('div',undefined,'fi-row-actions');
    const status=row.verified===true?'Checksum matches':row.verified===false?'Checksum differs':duplicates?'Same hash as another file':'Calculated';
    const label=make('span',status,'fi-label');label.dataset.kind=row.verified===false?'warn':row.verified===true?'ok':'';actions.append(label);
    const b=make('button','Copy hash','fi-quiet');b.type='button';b.setAttribute('data-own-work','');b.addEventListener('click',()=>copy(row.digest));actions.append(b);
    card.append(actions);$('results').append(card);
  }
  function progress(done,total){$('progress').hidden=false;$('progress').max=Math.max(total,1);$('progress').value=done;}
  async function run(event){
    event.preventDefault();if(busy)return;resetResults();setBusy(true);state('Working…','Processing locally.');progress(0,1);
    try{
      if(mode==='compare'){
        const a=$('left').files[0],b=$('right').files[0];
        const result=await compareFiles(a,b,progress);
        report={operation:'Exact byte comparison',first:{name:a.name,size:a.size},second:{name:b.name,size:b.size},...result};
        state(result.identical?'Identical bytes':'Files differ',result.identical?'Both files contain exactly the same bytes.':(result.reason==='length'?'The shared prefix matches; file lengths differ.':'The files contain different bytes.')+' First difference at offset '+result.offset.toLocaleString('en-US')+' (zero-based).',result.identical?'ok':'warn');
        const info=make('dl',undefined,'fi-compare-summary');
        for(const [label,file] of [['First file',a],['Second file',b]]){
          const value=make('dd',file.name+' · '+size(file.size));value.setAttribute('data-own-work','');info.append(make('dt',label),value);
        }
        if(!result.identical){const value=make('dd',result.offset.toLocaleString('en-US')+' (0x'+result.offset.toString(16).toUpperCase()+')');value.setAttribute('data-own-work','');info.append(make('dt','First different offset'),value);}
        $('results').append(info);
      }else{
        const algorithm=$('algorithm').value,expected=normalizeExpected($('expected').value,algorithm);
        let items;
        if(mode==='files'){validateFiles(files);if(expected&&files.length!==1)throw Error('Use an expected checksum with a single file.');items=files.map(f=>({name:f.name,size:f.size,read:()=>f.arrayBuffer()}));}
        else{const value=$('text').value;if(value.length>LIMITS.text)throw Error('Text exceeds 200,000 characters.');const bytes=new TextEncoder().encode(value);items=[{name:'Text (UTF-8)',size:bytes.length,read:()=>bytes}];}
        const rows=[];
        for(let i=0;i<items.length;i++){
          const item=items[i];progress(i,items.length);
          state('Working…','Calculating '+(i+1)+' of '+items.length+'.');
          const hash=await digest(await item.read(),algorithm);
          rows.push({name:item.name,size:item.size,digest:hash,verified:expected?hash===expected:null});
          progress(i+1,items.length);
        }
        const dup=duplicateGroups(rows);
        report={operation:'Checksum calculation',algorithm,expected:expected||null,results:rows};
        for(const row of rows)showRow(row,dup.has(row.digest));
        const passed=rows[0].verified;
        state(expected?(passed?'Checksum matches':'Checksum differs'):(rows.length===1?'Hash calculated':rows.length+' hashes calculated'),expected?(passed?'The computed checksum matches the expected value.':'The computed checksum does not match the expected value.'):(algorithm+' · '+(dup.size?dup.size+' matching-hash group'+(dup.size===1?'':'s'):'No matching-hash groups in this batch')),expected?(passed?'ok':'warn'):'');
      }
    }catch(error){report=null;$('results').replaceChildren();$('error').textContent=error.message||'Unable to read the selected file.';$('error').hidden=false;state('Could not complete','Check your input and try again.','warn');}
    finally{$('progress').hidden=true;setBusy(false);}
  }
  for(const b of modeBtns)b.addEventListener('click',()=>switchMode(b.dataset.fiMode));
  $('files').addEventListener('change',e=>selectFiles(e.target.files));
  $('drop').addEventListener('dragover',e=>{e.preventDefault();if(!busy)$('drop').classList.add('fi-drag');});
  $('drop').addEventListener('dragleave',()=>$('drop').classList.remove('fi-drag'));
  $('drop').addEventListener('drop',e=>{e.preventDefault();$('drop').classList.remove('fi-drag');if(!busy){$('files').value='';selectFiles(e.dataTransfer.files);}});
  for(const id of ['text','expected','algorithm','left','right'])$(id).addEventListener('input',()=>{if(!busy)resetResults();});
  $('sample').addEventListener('click',()=>{$('text').value='abc';$('algorithm').value='SHA-256';$('expected').value='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';resetResults();});
  $('clear').addEventListener('click',clear);
  $('report').addEventListener('click',()=>{if(report)copy(JSON.stringify(report,null,2));});
  $('form').addEventListener('submit',run);
  app.hidden=false;
})();
