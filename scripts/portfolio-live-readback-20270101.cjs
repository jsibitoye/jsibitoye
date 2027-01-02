const {chromium}=require(process.env.LIVE_PLAYWRIGHT);
const assert=require("node:assert/strict");
const origin="https://jsibitoye-portfolio.onrender.com";
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:"reduce"});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 async function visit(path){
  const response=await page.goto(origin+path,{waitUntil:"domcontentloaded"});
  assert.equal(response.status(),200,path);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),origin+path,path);
 }
 for(const width of [320,390,430,768,861,1024,1440]){
  await page.setViewportSize({width,height:960});
  await visit("/");
  assert.equal(await page.locator("#contributions .accepted-card").count(),3);
  assert.equal(await page.locator('.pf-band a[href="/contributions/#merged"] b').innerText(),"38");
  assert.match(await page.locator("#contributions .contribution-intro").innerText(),/38 merged changes across 27 security projects/);
  assert.ok(await page.locator('#contributions a[href="/contributions/#msticpy-fractional-readings"]').isVisible());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Home overflow "+width);
  if(width<=860)await page.getByRole("button",{name:"Menu",exact:true}).click();
  await page.locator("#site-nav").getByRole("link",{name:"Contributions",exact:true}).click();
  await page.waitForURL(origin+"/contributions/");
  assert.match(await page.locator(".contributions-page .page-heading").innerText(),/38 merged security-tool changes across 27 projects/);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Contributions overflow "+width);
  assert.ok(await page.locator('#merged a[href="https://github.com/microsoft/msticpy/pull/974"]').isVisible());
  assert.ok(await page.locator('#merged a[href="https://github.com/microsoft/msticpy/commit/cc1cdde3f0037e2e29e28db86d7ed7ad00a0e127"]').isVisible());
  assert.ok(await page.locator('.additional-contributions a[href="https://github.com/SigmaHQ/pySigma/pull/711"]').isVisible());
  assert.ok(await page.locator('#contributions-title').count()===0 || await page.locator('.contributions-page').count()===1);
  for(const url of ["https://github.com/grafana/alerting/pull/811","https://github.com/package-url/packageurl-python/pull/249","https://github.com/fluent/fluent-plugin-prometheus/pull/285","https://github.com/SigmaHQ/pySigma/releases/tag/v2.6.0"]){
   assert.ok(await page.locator('.additional-contributions a[href="'+url+'"]').isVisible(),url);
  }
  assert.ok(await page.locator('#merged a[href="https://github.com/CycloneDX/specification/pull/1292"]').isVisible());
  assert.match(await page.locator('.additional-contributions .contribution-row').filter({has:page.locator('a[href="https://github.com/SigmaHQ/pySigma/pull/711"]')}).locator('.contribution-status').innerText(),/Released/);
  assert.equal(await page.locator("#microsoft .contribution-row").filter({has:page.getByRole("heading",{name:"MSTICPy",exact:true})}).locator(".contribution-status").innerText(),"Merged");
  assert.equal(await page.locator("#reviews .contribution-row:visible").count(),21);
  assert.equal(await page.locator("#review-index .pf-record").count(),195);
  assert.deepEqual((await page.locator("#review-index .pf-ribbon b").allTextContents()).filter(x=>x==="195"||x==="82"),["195","82"]);
  for(const [url,status] of [
    ["https://github.com/cloudevents/spec/pull/1426","Report incorporated · Open PR"],
    ["https://github.com/SigmaHQ/pySigma/commit/9cb67df3bda631256e992b8c2316401cb25c7701","Review incorporated · Released"],
    ["https://github.com/unionai-oss/pandera/pull/2892#issuecomment-8280025043","Review incorporated · Open PR"],
    ["https://github.com/SigmaHQ/pySigma/pull/749#issuecomment-8279022993","Review incorporated · Open PR"]
  ]){
    const link=page.locator('#reviews a[href="'+url+'"]');
    assert.ok(await link.isVisible(),url);
    assert.equal(await page.locator("#reviews .contribution-row").filter({has:page.locator('a[href="'+url+'"]')}).locator(".contribution-status").innerText(),status);
  }
  await visit("/resume/");
  assert.ok(await page.getByRole("link",{name:"Request résumé by email"}).isVisible());
  assert.equal(await page.locator('a[download],a[href*=".pdf" i]').count(),0);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Résumé overflow "+width);
  console.log("Public homepage, navigation, contribution evidence and résumé privacy passed at "+width+"px");
 }
 for(const path of ["/downloads/josh-ibitoye-resume.pdf","/uploads/resume.pdf","/uploads/ecc-dfe-certificate.pdf","/media/recognition/nita-award-original.pdf","/profile/Joshua-Ibitoye-Profile.pdf"]){
  const r=await page.request.get(origin+path);
  assert.ok([404,410].includes(r.status())||!(r.headers()["content-type"]||"").includes("application/pdf"),path);
  assert.notEqual((await r.body()).subarray(0,5).toString(),"%PDF-",path);
 }
 assert.deepEqual(errors,[]);
 console.log("Public PDF guards passed; no browser page errors.");
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
