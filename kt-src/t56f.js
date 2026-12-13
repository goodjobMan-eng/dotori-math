const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const strip=s=>String(s||'').replace(/<br>/g,' / ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
  return window.__F4.map(([e,g])=>{ const q=g(); return `${e} ${strip(q.q)} [${strip(q.visual).slice(0,120)}] => ${q.ans} | ${(q.opts||[]).join(' / ')}`; }); });
 console.log(r.join('\n')); await b.close(); })();
