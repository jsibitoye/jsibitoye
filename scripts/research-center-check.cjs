const { chromium } = require(process.env.RESEARCH_PLAYWRIGHT || "playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
(async()=>{
const browser=await chromium.launch({headless:true});
try{
const page=await browser.newPage({viewport:{width:1440,height:960},colorScheme:"dark",reducedMotion:"reduce",acceptDownloads:true});
const errors=[];page.on("pageerror",e=>errors.push(e.message));
const root=process.env.RESEARCH_WEB_ROOT||"public";
await page.goto(pathToFileURL(path.resolve(root,"research/index.html")).href);
await page.locator("#task-list input").first().waitFor();
assert.equal(await page.locator(".paper").count(),12);
assert.equal(await page.locator('a[download],a[href^="mailto:"],a[href$=".pdf" i]').count(),0);
assert.ok(await page.locator('#access-form a[data-request]').count());
assert.ok(await page.locator("#access-message").evaluate(el=>el.dispatchEvent(new Event("copy",{bubbles:true,cancelable:true}))));
const policy=await fs.readFile(path.join(root,"robots.txt"),"utf8");
assert.match(policy,/User-agent: GPTBot/);
assert.match(policy,/User-agent: [*]\s+Disallow: [/]\s*$/);
assert.match(policy,/User-agent: Googlebot\nUser-agent: Google-InspectionTool\nUser-agent: Google-Site-Verification\nAllow: \//);
assert.match(policy,/User-agent: Googlebot-Image\n[^:]*User-agent: Googlebot-Video/);
const excluded=policy.split("User-agent: Googlebot-Image").pop().split("Disallow: /")[0];
for (const bot of ["Google-Extended","Google-CloudVertexBot","GPTBot","OAI-SearchBot","CCBot","ClaudeBot","PerplexityBot"]) {
  assert.ok(excluded.includes("User-agent: "+bot+"\n"));
}
const discovery=new URL(policy.match(/^Sitemap:\s+(\S+)/m)[1]);
assert.equal(discovery.pathname,"/sitemap.xml");
const map=await fs.readFile(path.join(root,"sitemap.xml"),"utf8");
const routes=[...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>{
  const url=new URL(m[1]);
  assert.equal(url.origin,discovery.origin);
  assert.ok(!url.search&&!url.hash);
  return url.pathname;
});
assert.equal(new Set(routes).size,routes.length);
for(const route of ["/","/experience/","/projects/","/research/","/contributions/","/credentials/","/projects/self-healing-network-prototype/"]){
  assert.ok(routes.includes(route),"Missing public page "+route);
}
assert.ok(routes.every(route=>!/^\/(resume|profile|uploads|downloads)\b|\.(pdf|webp|png|jpe?g|zip)$/i.test(route)));
const checkPolicy=async(indexable)=>{
  const meta=await page.locator('meta[name="robots"]').getAttribute("content");
  const rules=meta.split(",").map(r=>r.trim());
  assert.ok(rules.includes(indexable?"index":"noindex"));
  assert.ok(rules.includes(indexable?"follow":"nofollow"));
  assert.ok(!rules.includes(indexable?"noindex":"index"));
  assert.ok(rules.includes("noimageindex")&&rules.includes("max-image-preview:none"));
  if(!indexable)assert.ok(rules.includes("nosnippet"));
};
await checkPolicy(true);
for (const filename of ["index.xml","research/trail-evaluation-guide.md"]){
  await assert.rejects(fs.access(path.join(root,filename)),{code:"ENOENT"});
}
assert.equal(await page.locator(".paper:visible").count(),5);
await page.locator("#show-papers").click();assert.equal(await page.locator(".paper:visible").count(),12);await page.locator("#show-papers").click();assert.equal(await page.locator(".paper:visible").count(),5);
assert.equal(await page.locator("#task-list input").count(),6);
await fs.mkdir("research-screenshots",{recursive:true});
for(const theme of ["dark","light"]){
 if(await page.locator("html").getAttribute("data-theme")!==theme)await page.locator("#theme").click();
 for(const width of [320,390,768,1024,1440]){
  await page.setViewportSize({width,height:960});
  await page.evaluate(()=>window.scrollTo(0,0));await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),"horizontal overflow: "+theme+" "+width);
  if(width<=760){assert.equal(await page.locator(".hero h1 em").evaluate(el=>getComputedStyle(el).display),"block");}
  assert.ok(await page.locator("h1").isVisible());
  if(width===390||width===1440)await page.screenshot({path:"research-screenshots/"+theme+"-"+width+".png",fullPage:true});
  console.log("Layout passes",theme,width);
 }
}
assert.match(await page.locator("#impact").innerText(),/275/);
assert.match(await page.locator("#impact-title").innerText(),/December 28, 2026/i);
assert.deepEqual(await page.locator("#impact dl dd").allTextContents(),["275","3,031","7","12"]);
assert.deepEqual(await page.locator("#impact figure ol li b").allTextContents(),["66","63","54","27","24"]);
assert.deepEqual(await page.locator("#impact figure ol li rect").evaluateAll(nodes=>nodes.map(n=>n.getAttribute("width"))),["66","63","54","27","24"]);
assert.equal(await page.locator('#impact dl dd').count(),4);
assert.equal(await page.locator('#finance-paper a[href*="ledgerscope"]').count(),1);
assert.equal(await page.locator('#finance-paper a[href*="payment-risk-research"]').count(),1);
await page.locator('#pub-search').fill('Systems-of-Systems');
assert.equal(await page.locator('.paper:visible').count(),1);
await page.locator('#pub-search').fill('');
await page.locator("[data-filter=finance]").click();
assert.equal(await page.locator(".paper:visible").count(),1);
await page.locator("[data-filter=all]").click();
await page.locator("#pub-search").fill("Smart Grid");
assert.equal(await page.locator(".paper:visible").count(),1);
await page.locator("#pub-search").fill("");
await page.locator("[data-depth=\"Research reproduction\"]").click();assert.equal(await page.locator("#depth").inputValue(),"Research reproduction");
await page.locator('#fraud a[href="#access"][data-project]').click();
assert.equal(await page.locator("#access-subject").inputValue(),"Fraud Intelligence Lab");
await page.locator('#fraud a[href="#review"][data-project]').click();
assert.equal(await page.locator("#subject").inputValue(),"Fraud Intelligence Lab");
await page.locator("#task-list input").first().check();
assert.match(await page.locator("#task-progress").innerText(),/1 of 6/);
await page.locator(".review-fields").last().locator("summary").click();
await page.locator("textarea[name=conclusion]").fill("Independent test record: limitations remain.");
const promise=page.waitForEvent("download");
await page.locator("#json-export").click();
const d=await promise;const record=JSON.parse(await fs.readFile(await d.path(),"utf8"));
assert.equal(record.values.subject,"Fraud Intelligence Lab");assert.deepEqual(record.checklists["Fraud Intelligence Lab"],[0]);assert.match(record.values.conclusion,/limitations remain/);
const popupPromise=page.waitForEvent("popup");await page.locator("#print-review").click();const printPage=await popupPromise;await printPage.locator("pre").waitFor();assert.match(await printPage.locator("pre").innerText(),/Independent test record/);await printPage.close();
const mdPromise=page.waitForEvent("download");await page.locator("#export").click();const md=await mdPromise;assert.match(await fs.readFile(await md.path(),"utf8"),/Independent test record/);
await page.locator("#subject").selectOption("Both systems");assert.equal(await page.locator("#task-list input").count(),12);
page.on("dialog",d=>d.accept());
await page.locator("#import").setInputFiles({name:"review.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(record))});
await page.locator("#form-status").filter({hasText:"Saved review loaded"}).waitFor();
assert.equal(await page.locator("#subject").inputValue(),"Fraud Intelligence Lab");assert.match(await page.locator("#task-progress").innerText(),/1 of 6/);
await page.locator("#import").setInputFiles({name:"bad.json",mimeType:"application/json",buffer:Buffer.from('{"schema":"bad"}')});
await page.locator("#form-status").filter({hasText:"Could not load review"}).waitFor();
assert.equal(await page.locator("#subject").inputValue(),"Fraud Intelligence Lab");
await page.locator(".paper [data-paper]").first().click();assert.equal(await page.locator("#subject").inputValue(),"Scholarly publication");assert.ok(await page.locator("#paper-name").inputValue());
await page.locator("#clear").click();assert.equal(await page.locator("#subject").inputValue(),"Trail / Daybreak");assert.equal(await page.locator("textarea[name=conclusion]").inputValue(),"");
await page.goto(pathToFileURL(path.resolve(root,"research/index.html")).href);
await page.keyboard.press("Tab");assert.equal(await page.evaluate(()=>document.activeElement.className),"skip");

// Serve built pages and their root-relative assets from the same local origin.
const origin="https://portfolio.test";
await page.route("**/*",route=>{
  const url=new URL(route.request().url());
  if(url.origin!==origin)return route.abort();
  if(url.pathname.endsWith("/"))url.pathname+="index.html";
  return route.fulfill({path:path.join(root,url.pathname)});
});
const contributionNav=page.locator("#site-nav").getByRole("link",{name:"Contributions",exact:true});
async function checkLayout(width,selector){
  await page.evaluate(async()=>{await document.fonts.ready;});
  const label=page.url()+" at "+width+"px";
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Horizontal overflow on "+label);
  if(!selector)return;
  const links=page.locator(selector);
  assert.ok(await links.count(),"Missing evidence links on "+label);
  const small=await links.evaluateAll(nodes=>nodes.filter(link=>{
    const box=link.getBoundingClientRect();
    return box.height<44||box.width<44;
  }).map(link=>link.href));
  assert.deepEqual(small,[],"Evidence targets below 44px on "+label+": "+small.join(", "));
}
for(const width of [320,390,430,768,861,1024,1440]){
  await page.setViewportSize({width,height:960});
  await page.goto(origin+"/");
  await checkLayout(width,"#contributions .accepted-link, #contributions .contribution-paths a");
  assert.equal(await page.locator('a[download],a[href*=".pdf" i]').count(),0);
  assert.ok(await page.locator('main a[href="/resume/#profile"]').isVisible());
  assert.equal(await page.locator('a[href^="mailto:"],.copy-email').count(),0);
  await checkPolicy(true);
  assert.match(await page.title(),/Joshua Seyi Ibitoye .+ Network Engineer & Cybersecurity Researcher/);
  assert.match(await page.locator("h1").first().innerText(),/Joshua Seyi\s+Ibitoye/);
  const identity=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  const person=identity["@graph"].find(item=>item["@type"]==="ProfilePage").mainEntity;
  assert.equal(person.name,"Joshua Seyi Ibitoye");
  assert.equal(person["@type"],"Person");
  assert.equal(person.url,discovery.origin+"/");
  assert.ok(person.sameAs.length>=2&&person.sameAs.every(value=>new URL(value).protocol==="https:"));
  assert.doesNotMatch(JSON.stringify(identity),/"(?:telephone|address|image|email|birthDate)"|mailto:|@gmail/i);
  assert.equal(await page.locator('meta[property="og:image"]').count(),0);
  assert.match(await page.locator(".portrait-image").first().evaluate(el=>getComputedStyle(el,"::after").content),/Ibitoye/);
  const publicWork=JSON.parse(await fs.readFile("data/contributions.json","utf8"));
  assert.equal(await page.locator('.pf-band a[href="/contributions/#merged"] b').innerText(),String(publicWork.merged_count));
  assert.ok(await page.locator('a[href="/experience/#networking"]').isVisible());
  assert.doesNotMatch(await page.locator('main').innerText(),/field[- ](?:service )?jobs|Field Nation/i);
  const cards=page.locator("#contributions .accepted-card");
  assert.equal(await cards.locator(".accepted-link:visible").count(),3);
  assert.match(await cards.filter({hasText:"CycloneDX"}).locator(".accepted-status").innerText(),/Merged.*Authored/i);
  for(const id of ["msticpy-fractional-readings","evtx","cyclonedx-schema-discovery","microsoft","maintainer"]){
    assert.ok(await page.locator('#contributions a[href="/contributions/#'+id+'"]').isVisible(),"Missing home link to "+id);
  }
  if(width<=860){
    assert.equal(await contributionNav.isVisible(),false);
    await page.getByRole("button",{name:"Menu",exact:true}).click();
    assert.equal(await page.locator(".menu-toggle").getAttribute("aria-expanded"),"true");
  }
  assert.ok(await contributionNav.isVisible(),"Missing Contributions navigation at "+width);
  await contributionNav.click();
  await page.waitForURL(origin+"/contributions/");
  await checkLayout(width,".contributions-page .evidence-links a, #policy article a");
  if(width<=860)await page.getByRole("button",{name:"Menu",exact:true}).click();
  assert.equal(await contributionNav.getAttribute("aria-current"),"page");
  console.log("Contribution cards, navigation, layout and evidence targets pass",width);
}
assert.match(await page.locator("#velociraptor .accepted-status").innerText(),/Released\s*·\s*Co-author\s*·\s*v0\.77\.5/i);
assert.equal(await page.locator("#microsoft .contribution-row:visible").count(),6);
assert.equal(await page.locator("#microsoft .contribution-row").filter({has:page.getByRole("heading",{name:"MSTICPy",exact:true})}).locator(".contribution-status").innerText(),"Merged");
const component=page.locator("#microsoft .contribution-row").filter({hasText:"Component Detection"});
assert.match(await component.locator(".contribution-status").innerText(),/Reviewer approved\s*·\s*Open PR/i);
assert.equal(await page.locator("#reviews .contribution-row:visible").count(),JSON.parse(await fs.readFile("data/contributions.json","utf8")).reviews.length);
const reviewRecords = JSON.parse(await fs.readFile("data/review_index.json","utf8")).items;
assert.equal(reviewRecords.length,new Set(reviewRecords.map(r=>r.repo.toLowerCase()+"#"+r.number)).size);
assert.ok(reviewRecords.length >= 193);
const updates = reviewRecords.filter(x=>x.links.some(link=>link.label==="Author update"));
assert.ok(updates.length>=78);
assert.deepEqual(reviewRecords.filter(x=>x.status==="Author update"),updates);
const repositoryCount = new Set(reviewRecords.map(r=>r.repo.toLowerCase())).size;
assert.deepEqual(await page.locator("#review-index .pf-ribbon b").allTextContents(),[reviewRecords.length,repositoryCount,updates.length].map(String));
assert.equal(await page.locator(".pf-record").count(),reviewRecords.length);
assert.equal(await page.locator(".pf-record:visible").count(),8);
await page.locator("[data-more]").click();
assert.equal(await page.locator(".pf-record:visible").count(),16);
await page.locator("#review-index input").fill("msticpy 982");
assert.equal(await page.locator(".pf-record:visible").count(),1);
await page.locator("[data-outcome]").selectOption("Author update");
assert.equal(await page.locator(".pf-record:visible").count(),1);
await page.locator("[data-reset-reviews]").click();
await page.locator("[data-outcome]").selectOption("Author update");
assert.match(await page.locator("#review-index [role=status]").innerText(),new RegExp("of "+updates.length+" reviews"));
await page.locator("[data-area]").selectOption("Detection and forensics");
assert.equal(await page.locator('.pf-record:visible:not([data-category="Detection and forensics"])').count(),0);
await page.locator("[data-reset-reviews]").click();
assert.equal(await page.locator("#applications .contribution-row:visible").count(),4);
for(const projectPath of ["account-abuse-monitor","evidence-handoff","credit-card-fraud-detection","ledgerscope"]){
  const link=page.locator('#applications a[href="/projects/'+projectPath+'/"]');
  assert.ok(await link.isVisible(),"Missing application case study: "+projectPath);
}
for(const [section,project,status,...paths] of [
  ["#microsoft","SARIF-Tools","Open PR","microsoft/sarif-tools/pull/119","microsoft/sarif-tools/pull/119#issuecomment-7685977695"],
  ["#reviews","CycloneDX","Merged","CycloneDX/specification/pull/1231#issuecomment-7683327675"],
  ["#reviews","SPIFFE","Merged","spiffe/go-spiffe/pull/467#issuecomment-7514868620"],
  ["#reviews","ICANN","Open PR","icann/rst-api-spec/pull/103","icann/rst-api-spec/pull/103#pullrequestreview-6356873568"],
  ["#reviews","NIST","Open PR","usnistgov/OSCAL/pull/2298#issuecomment-7515921522","usnistgov/OSCAL/pull/2316#pullrequestreview-6243364112"],
  ["#reviews","Prometheus","Open PR","prometheus/client_python/pull/1266#issuecomment-7749833722"],
  ["#reviews","IntelOwl","Open PR","intelowlproject/IntelOwl/pull/4261#issuecomment-7862140584","intelowlproject/IntelOwl/commit/c7024fd074e1b1788b4cfd1270aade54965bd1bd"]
]){
  const row=page.locator(section+" .contribution-row").filter({has:page.getByRole("heading",{name:project})});
  assert.equal(await row.locator(".contribution-status").innerText(),"Review incorporated · "+status,project);
  await checkEvidence(row,paths);
}
async function checkEvidence(section,paths){
  const links=await section.locator(".evidence-links a:visible").evaluateAll(nodes=>nodes.map(a=>a.href));
  for(const path of paths)assert.ok(links.includes("https://github.com/"+path),"Missing evidence: "+path);
}
await checkEvidence(page.locator("#velociraptor"),[
  "Velocidex/velociraptor/pull/5226","Velocidex/velociraptor/commit/f00e754ba6ffce16fe5ac25a486e69c043e7a9ee","Velocidex/velociraptor/releases/tag/v0.77.5"
]);
const contributionData = JSON.parse(await fs.readFile("data/contributions.json", "utf8"));
const merged = [...contributionData.items, ...contributionData.additional];
const allMerged = [...merged, ...contributionData.storage];
assert.equal(allMerged.length,new Set(allMerged.map(x=>x.url.toLowerCase())).size);
assert.ok(contributionData.pending.every(x=>x.status.includes("Open PR") && x.links.every(link=>!allMerged.some(y=>link.url.toLowerCase().split("#")[0]===y.url.toLowerCase()))));
assert.equal(await page.locator("#storage .contribution-row").count(),contributionData.storage.length);
assert.equal(await page.locator("#pending .contribution-row").count(),contributionData.pending.length);
const urls = new Set(merged.map(x=>x.url.toLowerCase()));
const projects = new Set([...urls].map(x=>new URL(x).pathname.split("/").slice(1,3).join("/")));
assert.equal(merged.length,urls.size,"Duplicate merged contribution");
assert.equal(contributionData.merged_count,urls.size);
assert.equal(contributionData.project_count,projects.size);
assert.ok(urls.size >= 32 && projects.size >= 22);
assert.equal(await page.locator("#merged .contribution-story, .additional-contributions .contribution-row").count(),urls.size);
assert.match(await page.locator(".contributions-page .page-heading").innerText(),new RegExp(urls.size+" merged security-tool changes across "+projects.size+" projects"));
assert.match(await page.locator("#regipy .accepted-status").innerText(),/Released.*Authored patch.*6\.6\.0/);
await checkEvidence(page.locator("#regipy"),["mkorman90/regipy/pull/368","mkorman90/regipy/commit/357a96cb53c496d09fb4cbd17e50d8506d64fd7d","mkorman90/regipy/pull/364","mkorman90/regipy/releases/tag/6.6.0"]);
await checkEvidence(page.locator("#gosec"),["securego/gosec/pull/1875","securego/gosec/releases/tag/v2.31.0"]);
await checkEvidence(page.locator("#storage"),["gcs8/truenas-jbod-ui/pull/2122","gcs8/truenas-jbod-ui/pull/1885","gcs8/truenas-jbod-ui/releases/tag/v0.24.9"]);
await checkEvidence(page.locator("#pending"),["CERTCC/SSVC/pull/1292","CERTCC/SSVC/pull/1292#pullrequestreview-6356968389"]);
await checkEvidence(page.locator("#cyclonedx-schema-discovery"),["CycloneDX/specification/pull/1292","CycloneDX/specification/pull/1292#pullrequestreview-6445570311"]);
await checkEvidence(page.locator(".additional-contributions"),[
  "SigmaHQ/pySigma/releases/tag/v2.6.0","grafana/alerting/pull/811","grafana/alerting/commit/1b2f8e4597f7cd9defb6acfbb97d027006bebafc","package-url/packageurl-python/pull/249","fluent/fluent-plugin-prometheus/pull/285",
  "SigmaHQ/pySigma/pull/711","SigmaHQ/pySigma/commit/1813ce4c43f82cfa29408424904af4d8bab8e4cc","abrignoni/ALEAPP/pull/2614","jtesta/ssh-audit/releases/tag/v4.0.0","SigmaHQ/pySigma-backend-sqlite/releases/tag/v2.4.0","log2timeline/dfdatetime/releases/tag/20261225",
  "SigmaHQ/pySigma-backend-sqlite/pull/25","ForensicArtifacts/artifacts/pull/700","ForensicArtifacts/artifacts/pull/689","ForensicArtifacts/artifacts/pull/695","ForensicArtifacts/artifacts/pull/696","abrignoni/iLEAPP/pull/3213","abrignoni/ALEAPP/pull/2599","abrignoni/DLEAPP/pull/1117","abrignoni/VLEAPP/pull/547","abrignoni/RLEAPP/pull/806","abrignoni/iLEAPP/pull/3265","abrignoni/iLEAPP/commit/4257c96df230994ca9d9e03d961bd27736b2e62b","abrignoni/ALEAPP/pull/2604","abrignoni/ALEAPP/commit/0ef25ec1dfc3aff3862aed93aad45106747b38b3",
  "kalink0/crush-forensics/pull/248","jtesta/ssh-audit/issues/409#issuecomment-7885462572","jtesta/ssh-audit/pull/417","log2timeline/dfdatetime/pull/335","log2timeline/dfdatetime/pull/334",
  "log2timeline/dfdatetime/releases/tag/20261219","trailofbits/it-depends/pull/312",
  "seanthegeek/pySigma-backend-google-secops/pull/152","abrignoni/iLEAPP/pull/3166","abrignoni/iLEAPP/releases/tag/v2026.5.1"
]);
await checkEvidence(page.locator("#reviews"),[
  "SigmaHQ/pySigma/commit/5b7a3d126e5cb543cd33a865528d0f76ec05a15d","SigmaHQ/pySigma/commit/bf427ea301c8b4caac10c3312fd14183b7bd5540","log2timeline/plaso/commit/ed78e1e2e8f01010fe1015a2a61ce0e2048dc67b","ForensicArtifacts/artifacts/commit/5b46193fe9081ac9874afe825b8e725291f855b9",
  "SigmaHQ/pySigma/pull/702","SigmaHQ/pySigma/pull/698","jertel/elastalert2/pull/1796",
  "microsoft/msticpy/pull/982","duplicati/duplicati/pull/8450",
  "microsoft/msticpy/commit/918335961e93c3caf828a0440d3f31dbd172cc96","microsoft/msticpy/commit/74e56761807d1b65958a23dec23a3bcd7eaa0fcd","oscal-compass/compliance-trestle/pull/2467#issuecomment-7662508415"
]);
await checkEvidence(page.locator("#microsoft"),[
  "microsoft/component-detection/pull/1915","microsoft/component-detection/pull/1915#pullrequestreview-6289985800",
  "microsoft/DevSkim/pull/802","AzureAD/microsoft-authentication-library-for-python/pull/999",
  "microsoft/ApplicationInspector/pull/668","microsoft/ApplicationInspector/pull/669",
  "microsoft/ApplicationInspector/pull/670","microsoft/msticpy/pull/974"
]);
await checkEvidence(page.locator("#maintainer"),[
  "cisagov/CSAF/pull/541","cisagov/CSAF/commit/bda02e141f7f3b2bd1b6c491f37a681cfde0ae43",
  "cisagov/CSAF/pull/543","cisagov/CSAF/pull/537#issuecomment-7714005560"
]);
assert.equal(await page.locator("#policy .policy-grid article:visible").count(),2);
assert.equal(await page.locator("#policy .policy-history article:visible").count(),4);
const records=await page.locator("#policy article a:visible").evaluateAll(nodes=>nodes.map(a=>a.href));
assert.equal(new Set(records).size,6);
for(const record of records)assert.match(record,/^https:\/\/(www|itp\.cdn)\.icann\.org\/en\//);

// Check the project gallery, its full-size figures and the undated demo.
const studySlugs=["payment-risk-research","ledgerscope","task-scheduling","four-way-traffic-controller","self-healing-network-prototype"];
for(const width of [320,1440]){
  await page.setViewportSize({width,height:960});
  await page.goto(origin+"/projects/");
  await checkLayout(width);
  const projectList=await page.locator(".project-index .project-card").evaluateAll(cards=>cards.map(card=>new URL(card.querySelector("a[href]").href).pathname));
  const projectURLs=routes.filter(path=>/^\/projects\/[^/]+\/$/.test(path));
  assert.deepEqual([...projectList].sort(),[...projectURLs].sort(),"Each project must appear once");
  assert.deepEqual(projectList.slice(0,3),["/projects/account-abuse-monitor/","/projects/self-healing-network-prototype/","/projects/evidence-handoff/"]);
  for(const slug of studySlugs){
    assert.ok(await page.locator('.project-card a[href="/projects/'+slug+'/"]').count(),"Missing project card: "+slug);
  }
  for(const slug of studySlugs){
    await page.goto(origin+"/projects/"+slug+"/");
    const image=page.locator(".detail-visual img").first();
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(img=>img.decode());
    assert.ok(await image.getAttribute("alt"),"Missing image description: "+slug);
    await checkLayout(width);
    const text=await page.locator("main article").first().innerText();
    if(slug==="ledgerscope"){
      await page.locator("#demo details summary").first().click();
      await page.locator("[data-choice=verify]").click();
      assert.match(await page.locator("[data-decision]").innerText(),/known vendor contact/);
      assert.equal(await page.locator("#demo details[open]").count(),3);
      await page.locator("[data-score-toggle]").check();
      assert.match(await page.locator("#demo output").innerText(),/147 of 234/);
      await page.locator("#demo .view-figure").first().click();
      assert.ok(await page.locator(".private-view[open]").isVisible());
      await page.locator(".private-view img").evaluate(img=>img.decode());
      await page.keyboard.press("Escape");
      assert.equal(await page.locator(".private-view[open]").count(),0);
      await page.locator("[data-restart]").click();
      assert.equal(await page.locator("#demo details[open]").count(),0);
      await checkLayout(width);
    }
    if(slug==="payment-risk-research"){
      assert.match(text,/April 2024/i);
      assert.match(text,/June 2025/i);
    }
    if(slug==="ledgerscope"||slug==="payment-risk-research")assert.doesNotMatch(text,/\b2026\b/);
    assert.equal(await page.locator('main a[href*="drive.google.com"]').count(),0);
  }
  console.log("Project cards, figures, research dates and layout pass",width);
}

const handoff=origin+"/projects/evidence-handoff/";
for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:960});
  await page.goto(origin+"/");
  await page.getByRole("link",{name:"Explore Evidence Handoff",exact:true}).click();
  await page.waitForURL(handoff);
  await checkLayout(width);
  assert.ok(await page.getByRole("heading",{level:1,name:"Evidence Handoff"}).isVisible());
  assert.equal(await page.getByRole("link",{name:/Try the security tools/}).getAttribute("href"),"https://evidence-handoff.onrender.com/");
  assert.equal(await page.locator('main a[href*="github.com/jsibitoye/evidence-handoff"]').count(),0);
  await page.goto(origin+"/projects/account-abuse-monitor/");
  await checkLayout(width);
  assert.ok(await page.getByRole("heading",{name:"The latest release",exact:true}).isVisible());
  assert.equal(await page.locator('main a[href*="github.com/jsibitoye/enterprise-account-abuse-monitor"]').count(),0);
  await page.goto(origin+"/credentials/");
  await checkLayout(width);
  const press=page.locator('#recognition [aria-label="Selected press"]').getByRole("link",{name:/Read coverage/});
  assert.deepEqual(await press.evaluateAll(nodes=>nodes.map(a=>a.hostname).sort()),["businessday.ng","independent.ng","www.thisdaylive.com"]);
  assert.ok(await page.locator('#community a[href="https://rsis.international/reviewers/mr-joshua-ibitoye/"]').isVisible());
  await page.goto(origin+"/experience/");
  await checkPolicy(true);
  await checkLayout(width);
  assert.match(await page.locator("#career").innerText(),/Engineer I/);
  assert.doesNotMatch(await page.locator("#career").innerText(),/Support Engineer II/);
  await page.locator('[data-topic="research"]').click();
  assert.ok(await page.locator('#career li:visible').count()>=4);
  assert.equal(await page.locator('#career li:visible:not([data-track~="research"])').count(),0);
  await page.locator('[data-topic="all"]').click();
  assert.equal(await page.locator('.expertise-list article').count(),6);
  for(const destination of ["/contributions/#evtx","/contributions/#microsoft","/projects/cloud-security-landing-zone/","/projects/self-healing-network-prototype/","/projects/account-abuse-monitor/","/projects/payment-risk-research/","/projects/ledgerscope/#demo"]) {
    assert.ok(await page.locator('.expertise-list a[href="'+destination+'"]').isVisible(),destination);
  }
  assert.equal(await page.locator('#networking img').count(),2);
  for (const photo of await page.locator('#networking img').all()){
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate(img=>img.decode());
    assert.ok(await photo.getAttribute('alt'));
  }
  assert.equal(await page.locator('#profile').getAttribute('href'),"/resume/#profile");
  assert.equal(await page.locator('a[download],a[href*=".pdf" i],#networking a[href*=".webp"]').count(),0);
  const media=JSON.parse(await fs.readFile("data/portfolio_media.json","utf8"));
  assert.deepEqual(Object.keys(media).sort(),["fiber-cleaver","fusion-splicer"]);
  for (const lines of Object.values(media)) {
    assert.equal(Buffer.from(lines.join(""),"base64").subarray(8,12).toString(),"WEBP");
  }
  await assert.rejects(fs.access(path.join(root,"profile/Joshua-Ibitoye-Profile.pdf")),{code:"ENOENT"});
  assert.doesNotMatch(await page.locator("main").textContent(),/Field Nation|field[- ](?:service )?jobs|field work|field operations|retail equipment|mouse.pad|completed assignments|114 clients/i);
  await page.locator('.about-story a[href="#networking"]').click();
  await page.waitForURL(origin+"/experience/#networking");
  assert.match(await page.locator("#networking-title").innerText(),/Networking & fiber optics/);
  assert.equal(await page.locator("#networking article").count(),3);
  for (const label of ["Network segmentation","Network migration","fusion splicing","0.02 dB"]) {
    assert.ok((await page.locator("#networking").innerText()).includes(label));
  }
  await checkLayout(width);
  console.log("Evidence Handoff, Trail, credentials and About layout pass",width);
}
await page.getByRole("link",{name:"Request my résumé",exact:true}).click();
await page.waitForURL(origin+"/resume/");
await checkPolicy(false);
for(const [label,subject] of [["Request professional profile","Professional profile request"],["Request résumé by email","Résumé request"]]){
  const link=page.getByRole("link",{name:label,exact:true});
  assert.ok(await link.isVisible());
  assert.match(await link.getAttribute("href"),/^https:\/\/(www\.)?linkedin\.com\//);
  assert.equal(await link.getAttribute("data-subject"),subject);
  assert.match(await link.getAttribute("data-body"),/Name:/);
  assert.match(Buffer.from(await link.getAttribute("data-request"),"base64").toString(),/^[^@\s]+@[^@\s]+$/);
}
assert.equal(await page.locator('a[href^="mailto:"],a[download],a[href*=".pdf" i]').count(),0);
assert.ok(await page.locator("#privacy").isVisible());
assert.equal(await page.locator("main").evaluate(el=>getComputedStyle(el).userSelect),"none");
assert.equal(await page.locator("main").evaluate(el=>el.dispatchEvent(new Event("copy",{bubbles:true,cancelable:true}))),false);
assert.ok(await page.locator(".privacy-msg").isVisible());
await page.keyboard.press("Escape");
assert.equal(await page.locator(".privacy-msg").isVisible(),false);
await page.emulateMedia({media:"print"});
assert.equal(await page.locator("main").isVisible(),false);
assert.match(await page.locator("body").evaluate(el=>getComputedStyle(el,"::before").content),/by request/);
await page.emulateMedia({media:"screen"});
for (const width of [320,390,768,1440]) {
  await page.setViewportSize({width,height:920});
  await checkLayout(width);
}
console.log("Search and privacy checks pass for bots, file restrictions, photos, requests, copy and print");

await page.goto(origin+"/projects/");
await page.getByRole("searchbox",{name:"Search projects"}).fill("Evidence Handoff");
assert.equal(await page.locator(".project-index .project-card:visible").count(),1);
const result=page.getByRole("link",{name:"Evidence Handoff",exact:true});
assert.ok(await result.isVisible());
await page.getByRole("button",{name:"Web platforms"}).click();
assert.equal(await result.isVisible(),false);
await page.getByRole("button",{name:"Security & cloud"}).click();
await result.click();
await page.waitForURL(handoff);

const table=page.locator("#case-story .prose").getByRole("table");
for(const width of [320,390]){
  await page.setViewportSize({width,height:960});
  await page.goto(origin+"/projects/credit-card-fraud-detection/index.html");
  await page.evaluate(async()=>{await document.fonts.ready;});
  assert.ok(await table.isVisible(),"Missing fraud results table at "+width);
  for(const name of ["Outcome","CatBoost","Logistic regression"]){
    assert.ok(await table.getByRole("columnheader",{name,exact:true}).isVisible(),"Missing column header: "+name);
  }
  assert.deepEqual(await table.evaluate(el=>Array.from(el.rows,row=>Array.from(row.cells,cell=>cell.innerText.trim()))),[
    ["Outcome","CatBoost","Logistic regression"],
    ["Reviews","209","209"],
    ["Fraud cases flagged","42","40"],
    ["False alerts","167","169"],
    ["Fraud cases missed","10","12"]
  ]);
  const overflow=await table.evaluate(el=>{
    const story=el.closest("#case-story");
    return [document.documentElement,story,el.closest(".prose"),el,...el.querySelectorAll("th,td")]
      .filter(node=>{
        const box=node.getBoundingClientRect();
        return box.left < -1 || box.right > innerWidth+1 || node.scrollWidth > node.clientWidth+1;
      }).map(node=>[node.tagName,node.clientWidth,node.scrollWidth]);
  });
  assert.deepEqual(overflow,[],"Fraud case study overflow at "+width+"px: "+JSON.stringify(overflow));
  console.log("Fraud results, accessible headers and mobile layout pass",width);
}
// Check each public handbook URL through the same local-only browser route.
const examples = {
  subnet:"192.0.2.64/26", vlan:"816 unallocated addresses", fiber:"7.1 dB remaining",
  latency:"1% observed loss", risk:"12 / 25", timeline:"3 events",
  timestamp:"2025-01-01T00:00:00Z", cloud:"0 of 12 verified"
};
for(const [section,count] of Object.entries({"guides":10,"case-studies":6,"tools":12})){
  const base="/"+section+"/";
  assert.ok(routes.includes(base),base);
  await page.setViewportSize({width:320,height:880});
  await page.goto(origin+base);
  await checkLayout(320);
  await checkPolicy(true);
  const entries=await page.locator(".hb-entry h2 a").evaluateAll(nodes=>nodes.map(a=>a.pathname));
  assert.ok(new Set(entries).size>=count,section+" catalog incomplete");
  if(section==="tools"){
    const search=page.getByRole("searchbox",{name:"Find a tool"});
    await page.keyboard.press("/");
    assert.equal(await search.evaluate(el=>el===document.activeElement),false);
    await page.keyboard.press("Control+/");
    assert.equal(await search.evaluate(el=>el===document.activeElement),true);
    await search.fill("wifi");
    assert.equal(await page.locator(".td-entry:visible a").getAttribute("href"),"/tools/speed-test/");
    assert.equal(await page.locator(".td-entry .tk-art").count(),entries.length);
    await search.fill("file integrity");
    assert.equal(await page.locator(".td-entry:visible").count(),1);
    assert.equal(await page.locator(".td-entry:visible a").getAttribute("href"),"/tools/file-integrity/");
    await page.locator("#td-category").selectOption("Network & infrastructure");
    assert.equal(await page.locator(".td-entry:visible").count(),0);
    await search.fill("");
    assert.ok(await page.locator(".td-entry:visible").count()>=4);
    await page.locator("#td-category").selectOption("");
    assert.equal(await page.locator(".td-entry:visible").count(),entries.length);
  }
  for(const dest of entries){
    assert.ok(routes.includes(dest),dest);
    await page.goto(origin+dest);
    await checkPolicy(true);
    await checkLayout(320);
    assert.equal(await page.locator("h1").count(),1);
    assert.equal(await page.locator('a[download],a[href^="mailto:"],a[href$=".pdf" i]').count(),0);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),discovery.origin+dest);
    const info=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    assert.equal(info.author.name,"Joshua Seyi Ibitoye");
    assert.equal(info.url,discovery.origin+dest);
    if(section==="tools"){
      const tool=page.locator("#engineering-tool");
      const id=await tool.getAttribute("data-tool");
      assert.equal(dest,base+id+"/");
      assert.ok(await tool.locator(".et-answer").isVisible(),dest);
      const help=page.locator(".tk-help");
      assert.equal(await help.locator(".hb-copy").isVisible(),false);
      await help.locator("summary").click();
      assert.ok(await help.locator(".hb-copy").isVisible());
      await checkLayout(320);
      await help.locator("summary").click();
      if(examples[id])assert.equal(await tool.locator(".et-answer").innerText(),examples[id],dest);
      if(id==="file-integrity"){
        const requests=[];const track=request=>requests.push(request.url());
        await page.waitForLoadState("networkidle");
        page.on("request",track);
        const status=tool.locator("#fi-status");
        await tool.getByRole("button",{name:"Text",exact:true}).click();
        await tool.locator("#fi-sample").click();
        await tool.locator("#fi-run").click();
        await tool.getByText("Checksum matches",{exact:true}).first().waitFor();
        assert.equal(await tool.locator(".fi-digest").innerText(),"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
        await tool.locator("#fi-expected").fill("0".repeat(64));
        await tool.locator("#fi-run").click();
        await tool.getByText("Checksum differs",{exact:true}).first().waitFor();
        await tool.locator("#fi-expected").fill("invalid");
        await tool.locator("#fi-run").click();
        await tool.getByText("Could not complete",{exact:true}).first().waitFor();
        assert.ok(await tool.locator("#fi-error").isVisible());
        assert.equal(await tool.locator("#fi-report").isEnabled(),false);
        await tool.locator("#fi-clear").click();
        await tool.getByRole("button",{name:"Files",exact:true}).click();
        const sample=(name,value)=>({name,mimeType:"text/plain",buffer:Buffer.from(value)});
        await tool.locator("#fi-files").setInputFiles([sample("first.txt","abc"),sample("second.txt","abc"),sample("different.txt","abd")]);
        await tool.locator("#fi-run").click();
        await tool.getByText("3 hashes calculated",{exact:true}).first().waitFor();
        assert.equal(await tool.locator(".fi-digest").count(),3);
        assert.match(await tool.locator("#fi-detail").innerText(),/1 matching-hash group/);
        await tool.getByRole("button",{name:"Compare",exact:true}).click();
        await tool.locator("#fi-left").setInputFiles(sample("first.txt","abc"));
        await tool.locator("#fi-right").setInputFiles(sample("second.txt","abd"));
        await tool.locator("#fi-run").click();
        await tool.getByText("Files differ",{exact:true}).first().waitFor();
        assert.match(await tool.locator("#fi-detail").innerText(),/offset 2/);
        await tool.locator("#fi-right").setInputFiles(sample("second.txt","abc"));
        await tool.locator("#fi-run").click();
        await tool.getByText("Identical bytes",{exact:true}).first().waitFor();
        await checkLayout(320);
        assert.ok(await tool.locator("#fi-report").isEnabled());
        page.off("request",track);
        assert.deepEqual(requests,[],"Integrity processing must not make network requests");
        await tool.locator("#fi-clear").click();
        assert.equal(await status.innerText(),"Ready");
        assert.equal(await tool.locator("#fi-report").isEnabled(),false);
      }
      if(id==="speed-test"){
        const requests=[];const track=request=>requests.push([request.method(),new URL(request.url()).pathname]);
        await page.waitForLoadState("networkidle");
        assert.equal((await fs.stat(path.join(root,"tools/speed-test/probe-small.bin"))).size,1024);
        assert.equal((await fs.stat(path.join(root,"tools/speed-test/probe-download.bin"))).size,2*1024*1024);
        page.on("request",track);
        const startButton=tool.locator("#nw-run");
        const start=Date.now();
        assert.equal(await page.locator('[data-mode="standard"]').getAttribute("aria-pressed"),"true");
        assert.match(await tool.locator("#sp-limit").innerText(),/24 MiB/);
        assert.equal(await tool.locator("#sp-rate").innerText(),"—");
        await startButton.click();
        await tool.getByText("Test complete",{exact:true}).waitFor({timeout:30000});
        assert.ok(Date.now()-start>=7000,"Sampling must span a real time window");
        const sampleCount=await tool.locator("#sp-dots circle").count();
        assert.ok([8,11].includes(sampleCount));
        assert.equal(await tool.locator("#sp-samples").innerText(),sampleCount+" / "+sampleCount);
        assert.match(await tool.locator("#sp-quality").innerText(),/^(Stable|Variable)/);
        assert.match(await tool.locator(".nw-metrics").innerText(),/\d+\.\d+ ms/);
        assert.equal(await tool.locator("#nw-copy").isEnabled(),true);
        assert.equal(await tool.locator("#sp-sweep").isVisible(),false);
        const small=["GET","/tools/speed-test/probe-small.bin"];
        const big=["GET","/tools/speed-test/probe-download.bin"];
        assert.deepEqual(requests,[small,big,...Array(8).fill(small),...Array(sampleCount).fill(big)]);
        await checkLayout(320);
        const first=await tool.locator("#sp-rate").innerText();
        assert.ok(parseFloat(first)>0);
        await startButton.click();
        await tool.getByText("Stop test",{exact:true}).click();
        await tool.getByText("Test stopped",{exact:true}).waitFor();
        assert.equal(await tool.locator("#sp-rate").innerText(),first);
        assert.match(await tool.locator("#sp-quality").innerText(),/previous result/i);
        await page.locator('[data-mode="quick"]').click();
        assert.match(await tool.locator("#sp-limit").innerText(),/10 MiB/);
        assert.equal(await tool.locator("#sp-rate").innerText(),"—");
        requests.length=0;
        await startButton.click();
        await tool.getByText("Test complete",{exact:true}).waitFor({timeout:30000});
        assert.deepEqual(requests,[small,big,...Array(5).fill(small),...Array(4).fill(big)]);
        assert.equal(await tool.locator("#sp-comparison").isVisible(),false);
        page.off("request",track);
        await page.route("**/tools/speed-test/probe-download.bin",route=>route.abort());
        await startButton.click();
        await tool.getByText("Too few samples",{exact:true}).waitFor({timeout:30000});
        assert.equal(await tool.locator("#sp-rate").innerText(),"—");
        assert.match(await tool.locator("#sp-report").textContent(),/Unavailable/);
        assert.equal(await tool.locator("#sp-comparison").isVisible(),false);
        await page.unroute("**/tools/speed-test/probe-download.bin");
        await startButton.click();
        await tool.getByText("Test complete",{exact:true}).waitFor({timeout:30000});
        assert.match(await tool.locator("#sp-comparison").innerText(),/Previous run/);
        await page.locator('[data-mode="standard"]').click();
        assert.equal(await tool.locator("#sp-rate").innerText(),first);
        await checkLayout(320);
      }
      if(id==="ip-whois"||id==="honeypot-planner"){
        const requests=[];const track=request=>requests.push(request.url());
        await page.waitForLoadState("networkidle");page.on("request",track);
        if(id==="ip-whois"){
          await tool.locator("#nw-sample").click();await tool.locator("#nw-run").click();
          assert.equal(await tool.locator("#nw-status").innerText(),"Documentation");
          await tool.locator("#nw-address").fill("2001:0db8:0:0:0:0:0:0024");
          await tool.locator("#nw-run").click();
          assert.match(await tool.locator(".nw-metrics").innerText(),/2001:db8::24/);
          await tool.locator("#nw-address").fill("192.0.2.0/24");await tool.locator("#nw-run").click();
          assert.ok(await tool.locator("#nw-error").isVisible());
          assert.equal(await tool.locator("#nw-copy").isEnabled(),false);
          assert.equal(await tool.locator('a[href="https://search.arin.net/rdap/"]').count(),1);
        }else{
          await tool.locator("#nw-count").selectOption("12");await tool.locator(".nw-checks input").first().check();
          await tool.locator("#nw-run").click();
          assert.equal(await tool.locator("#nw-status").innerText(),"Exercise generated");
          assert.match(await tool.locator(".nw-metrics").innerText(),/1 \/ 4 marked/);
          assert.equal(await tool.locator(".nw-list").last().locator("li").count(),12);
          assert.match(await tool.locator("#nw-detail").innerText(),/remain unchecked/);
          assert.equal(await tool.locator("#nw-copy").isEnabled(),true);
        }
        await checkLayout(320);
        page.off("request",track);assert.deepEqual(requests,[]);
        await tool.locator("#nw-clear").click();assert.equal(await tool.locator("#nw-status").innerText(),"Ready");
      }
      if(id==="subnet"){
        await tool.locator("#et-prefix").fill("28");
        assert.equal(await tool.locator(".et-answer").innerText(),"192.0.2.64/28");
        await tool.locator("#et-block").fill("2001:db8:4::20/64");
        await tool.locator(".et-run").click();
        assert.equal(await tool.locator(".et-answer").innerText(),"2001:db8:4::/64");
        await tool.locator(".et-reset").click();
        assert.equal(await tool.locator(".et-answer").innerText(),examples.subnet);
      }
      if(id==="risk"){
        assert.equal(await tool.locator(".et-selected").innerText(),"12");
      }
      if(id==="cloud"){
        await tool.locator('input[type=checkbox]').first().check();
        assert.match(await tool.locator(".et-answer").innerText(),/^1 of /);
      }
    }else{
      assert.ok(await page.locator(".hb-flow li").count()>=3,dest);
      assert.ok(await page.locator(".hb-copy h2").count()>=2,dest);
      assert.ok(routes.includes(await page.locator(".hb-try").getAttribute("href")),dest);
    }
    await page.setViewportSize({width:1100,height:880});
    await checkLayout(1100);
  }
  console.log("Public sitemap, article structure, controls and layout pass",section,entries.length);
}
assert.deepEqual(errors,[]);
console.log("PASS: contributions navigation, credits and reviews, ICANN records, Evidence Handoff discovery, credentials, About and résumé requests, responsive layout, theme, publication search/filter, project selection, checklist, Markdown/JSON export, import, invalid file rejection, reset, keyboard skip link, printable record, progressive publication disclosure, depth selection and no page errors.");
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});


