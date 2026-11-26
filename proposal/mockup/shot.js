const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:2});
for (const n of ['top','article']){await p.goto('file://'+__dirname+'/'+n+'.html');await p.waitForTimeout(300);
const h=await p.evaluate(()=>document.body.scrollHeight);console.log(n,h);await p.setViewportSize({width:1280,height:h});await p.screenshot({path:n+'.png'});}
await b.close();})();
