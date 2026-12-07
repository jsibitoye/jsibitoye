import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createHash } from "node:crypto";
const origin="https://jsibitoye-portfolio.onrender.com";
const hash=b=>createHash("sha256").update(b).digest("hex");
for(const p of ["/","/research/","/publications/","/projects/account-abuse-monitor/","/projects/credit-card-fraud-detection/","/credentials/","/experience/","/resume/"]){
  const res=await fetch(origin+p,{redirect:"error",signal:AbortSignal.timeout(20000)});
  assert.equal(res.status,200,p);
  assert.match(res.headers.get("content-type")||"",/text\/html/,p);
  const html=await res.text();
  assert.ok(html.length>500,p+" unexpectedly short");
  if(p==="/")assert.match(html,/href=["']?\/research\//,"main homepage Research link");
  if(p==="/research/"){
    assert.match(html,/Research &amp; Evaluation Center|Research & Evaluation Center/);
    assert.match(html,/Fraud Intelligence Lab/);
    assert.match(html,/Trail/);
    assert.match(html,/ResearchGate/);
  }
  if(p==="/resume/")assert.match(html,/mailto:jsibitoye@gmail\.com/);
  console.log("HTTP 200",p,Buffer.byteLength(html),"bytes");
}
for(const p of ["research/research.css","research/research.js","research/trail-evaluation-guide.md"]){
  const res=await fetch(origin+"/"+p,{redirect:"error",signal:AbortSignal.timeout(20000)});
  assert.equal(res.status,200,p);
  const got=Buffer.from(await res.arrayBuffer());
  const want=await fs.readFile("public/"+p);
  assert.equal(hash(got),hash(want),"Hosted file differs from built release: "+p);
  console.log("Exact hosted SHA256",p,hash(got));
}
console.log("PASS: live pages and release asset digests");
