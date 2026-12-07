"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const form = $("evaluation-form");
  const fields = ["subject","depth","paper","name","affiliation","expertise","disclosure","materials","methods","findings","conclusion"];
  const subjects = {
    "Trail / Daybreak": [
      "Inspect the available release identity and architecture",
      "Trace an authorized event through available evidence stages",
      "Examine an unseen synthetic scenario and record your initial conclusion",
      "Compare a conventional investigation with the Trail workflow",
      "Assess assistant grounding, uncertainty and failure behavior",
      "Review access boundaries, recovery claims and current limitations"
    ],
    "Fraud Intelligence Lab": [
      "Inspect the manuscript, data provenance and versioned artifacts",
      "Recalculate selected metrics from permitted saved predictions",
      "Compare methods using equal investigation capacity",
      "Examine subgroup failures, leakage and temporal partitioning",
      "Review threshold selection, calibration and reproducibility",
      "Inspect the actual investigation workflow and research limitations"
    ],
    "Scholarly publication": [
      "Verify the paper's identity, authorship and publication metadata",
      "Examine the research question and relevant prior literature",
      "Review methodology, assumptions and reported experiments",
      "Inspect available supporting evidence or reproduction materials",
      "Record limitations, alternative explanations and conclusions"
    ]
  };
  subjects["Both systems"] = [...subjects["Trail / Daybreak"].map(s=>"Trail: "+s), ...subjects["Fraud Intelligence Lab"].map(s=>"Fraud: "+s)];
  const state = new Map();
  function selected(){return form.elements.subject.value}
  function currentChecks(){return state.get(selected()) || new Set()}
  function progress(){const n=currentChecks().size; $("task-progress").textContent = n+" of "+subjects[selected()].length+" recorded"}
  function renderTasks(){
    const subject = selected();
    const list = $("task-list"); list.replaceChildren();
    const checks = currentChecks();
    state.set(subject,checks);
    subjects[subject].forEach((text,index)=>{
      const label = document.createElement("label");
      label.className="task";
      const input=document.createElement("input"); input.type="checkbox"; input.checked=checks.has(index);
      input.addEventListener("change",()=>{if(input.checked)checks.add(index);else checks.delete(index);progress()});
      const span=document.createElement("span");span.textContent=text;
      label.append(input,span);list.append(label);
    });
    $("paper-label").hidden=subject!=="Scholarly publication";progress();
  }
  form.elements.subject.addEventListener("change",renderTasks);
  document.querySelectorAll("[data-project]").forEach(link=>link.addEventListener("click",()=>{
    const s=link.dataset.project;
    if(!Object.hasOwn(subjects,s))return;
    form.elements.subject.value=s;$("access-subject").value=s;
    if(link.dataset.paper)form.elements.paper.value=link.dataset.paper;
    renderTasks();
  }));
  document.querySelectorAll("[data-depth]").forEach(link=>link.addEventListener("click",()=>{form.elements.depth.value=link.dataset.depth;}));
  const status = message => {$("form-status").textContent=message};
  function record(){
    const values={};
    for(const key of fields)values[key]=form.elements[key].value.trim();
    if(values.subject!=="Scholarly publication") values.paper="";
    const checklists={};
    for(const [subject,set] of state)checklists[subject]=[...set].sort((a,b)=>a-b);
    return {schema:"jsi-research-review-v1",exportedAt:new Date().toISOString(),values,checklists,notice:"Reviewer-prepared draft; self-reported observations, not an authenticated endorsement."};
  }
  function download(content,type,name){
    const url=URL.createObjectURL(new Blob([content],{type}));
    const link=document.createElement("a");link.href=url;link.download=name;
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
    status("File prepared for download. No report has been sent.");
  }
  function asMarkdown(r){
    const v=r.values;
    const labels={name:"Reviewer name",affiliation:"Title and affiliation",expertise:"Expertise",disclosure:"Relationship, compensation, implementation involvement and AI assistance",materials:"Materials and versions examined",methods:"Tests and measurements",findings:"Strengths, limitations and comparisons",conclusion:"Independent conclusions"};
    const sections = ["# Independent research evaluation — reviewer draft","Exported: "+r.exportedAt,"Subject: "+v.subject,"Depth: "+v.depth, ...(v.paper?["Publication: "+v.paper]:[]), "## Suggested checks recorded (not pass/fail results)",...subjects[v.subject].map((task,i)=>"- ["+((r.checklists[v.subject]||[]).includes(i)?"x":" ")+"] "+task)];
    for(const [key,label] of Object.entries(labels))sections.push("## "+label,v[key]||"Not recorded.");
    sections.push("## Reviewer's responsibility","This draft is self-reported. Review, correct and adopt your own conclusions before sharing. No signature or permission to attribute is implied by export.");
    return sections.join("\n\n")+"\n";
  }
  $("export").addEventListener("click",()=>download(asMarkdown(record()),"text/markdown;charset=utf-8","independent-research-review.md"));
  $("json-export").addEventListener("click",()=>download(JSON.stringify(record(),null,2),"application/json","independent-research-review.json"));
  $("print-review").addEventListener("click",()=>{
    const content=asMarkdown(record());
    const win=window.open("","_blank");
    if(!win){status("Allow the print window or use the Markdown download.");return;}
    win.opener=null;
    const doc=win.document;doc.title="Independent research evaluation — reviewer draft";
    const charset=doc.createElement("meta");charset.setAttribute("charset","utf-8");doc.head.append(charset);
    const style=doc.createElement("style");style.textContent="body{max-width:760px;margin:40px auto;padding:24px;color:#172a32;font:15px/1.6 system-ui,sans-serif}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}h1{font-size:24px}button{padding:10px 16px;font:inherit} @media print{body{margin:0;padding:0}button{display:none}}";doc.head.append(style);
    const title=doc.createElement("h1");title.textContent="Independent evaluation record";
    const note=doc.createElement("p");note.textContent="Reviewer-prepared draft · Print or save as PDF using your browser.";
    const button=doc.createElement("button");button.textContent="Print / Save as PDF";button.addEventListener("click",()=>win.print());
    const pre=doc.createElement("pre");pre.textContent=content;doc.body.append(title,note,button,pre);
    status("Print-friendly review opened. No information has been sent.");
  });
  $("clear").addEventListener("click",()=>{if(!window.confirm("Clear your unsaved evaluation notes from this page?"))return;form.reset();state.clear();renderTasks();status("Notebook cleared.");});
  $("import").addEventListener("change",async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      if(file.size>200000)throw new Error("File exceeds the 200 KB limit.");
      const r=JSON.parse(await file.text());
      if(r.schema!=="jsi-research-review-v1"||!r.values||typeof r.values!=="object"||!Object.hasOwn(subjects,r.values.subject))throw new Error("Unsupported review file.");
      if(![...form.elements.depth.options].some(o=>o.value===r.values.depth))throw new Error("Invalid evaluation depth.");
      const imported={};for(const k of fields){const val=r.values[k];if(typeof val!=="string")throw new Error("Incomplete review file.");const limit=form.elements[k].maxLength;imported[k]=limit>0?val.slice(0,limit):val;}
      const next=new Map();
      for(const s of Object.keys(subjects)){const checks=r.checklists&&r.checklists[s];if(Array.isArray(checks))next.set(s,new Set(checks.filter(i=>Number.isInteger(i)&&i>=0&&i<subjects[s].length)))}
      if(!window.confirm("Replace your current notebook with this saved file?"))return;
      state.clear();for(const [s,c] of next)state.set(s,c);
      for(const k of fields)form.elements[k].value=imported[k];
      renderTasks();status("Saved review loaded into this page. No information has been submitted.");
    }catch(err){status("Could not load review: "+err.message);}
    finally{e.target.value="";}
  });
  form.addEventListener("submit",e=>e.preventDefault());
  $("access-form").addEventListener("submit",e=>{
    e.preventDefault();const subject=$("access-subject").value;const note=$("access-message").value.trim();
    const body="Hello Joshua,\n\nI am interested in independently evaluating "+subject+".\n\n"+(note||"Please let me know how to access the relevant materials or reviewer environment.")+"\n\nThank you.";
    window.location.href="mailto:jsibitoye@outlook.com?subject="+encodeURIComponent("Independent research evaluation — "+subject)+"&body="+encodeURIComponent(body);
  });
  let filter="all",showAll=false;
  function filterPapers(){
    const q=$("pub-search").value.trim().toLowerCase();let count=0;
    const constrained=filter!=="all"||q.length>0;let matched=0;
    document.querySelectorAll(".paper").forEach(p=>{const matches=(filter==="all"||p.dataset.topic===filter)&&p.textContent.toLowerCase().includes(q);if(matches)matched++;p.hidden=!matches||(!constrained&&!showAll&&matched>5);if(!p.hidden)count++});
    const more=$("show-papers");more.hidden=constrained||matched<=5;more.textContent=showAll?"Show fewer publications":"Show all "+matched+" publications";more.setAttribute("aria-expanded",String(showAll));
    $("publication-status").textContent=count?count+" of "+matched+" matching "+(matched===1?"work":"works")+" shown. Visit the full profile for other publications.":"No selected works match. Try another search or open the ResearchGate profile.";
  }
  $("show-papers").addEventListener("click",()=>{showAll=!showAll;filterPapers()});
  $("pub-search").addEventListener("input",filterPapers);
  document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));filterPapers()}));
  const theme=$("theme");
  function setTheme(mode){document.documentElement.dataset.theme=mode;theme.setAttribute("aria-label","Switch to "+(mode==="dark"?"light":"dark")+" theme")}
  setTheme(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");
  theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
  renderTasks();filterPapers();
})();