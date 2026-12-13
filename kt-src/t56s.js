const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const o=[]; const strip=s=>String(s||'').replace(/<br>/g,' / ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/\s+/g,' ').trim();
  const want={'S3-117':0,'S3-118':0,'S5-22':0}; for(const e of Object.keys(want)) G36[e].forEach((g,i)=>{ const q=g(); o.push(`${e}#${i} ${strip(q.q)} [${strip(q.visual).slice(0,90)}] => ${q.ans} | ${(q.opts||[]).join(' / ')} ${q.write?'(쓰기)':''} | ${q.hint||''}`); });
  const fill=['S3-39','S3-41','S3-42','S3-45','S3-46','S3-48','S3-50','S6-23','S6-24','S4-10','S5-08','S5-09','S5-10','S6-47','S6-49','S6-50','S3-51','S3-52','S3-53','S3-55','S6-28','S3-58','S3-59','S3-61','S3-62','S6-20','S6-30','S4-11','S4-12','S6-32'];
  for(const e of fill){ const G=RAW[e]||G36[e]; const n=({'S3-41':3,'S3-45':2,'S3-48':2,'S6-24':2,'S5-08':2,'S3-55':2,'S6-28':2,'S3-62':2,'S6-30':2,'S6-32':3})[e]||1; for(let i=G.length-n;i<G.length;i++){ const q=G[i](); o.push(`${e}#${i} ${strip(q.q)} [${strip(q.visual).slice(0,140)}] => ${q.ans} | ${(q.opts||[]).join(' / ')}`); } }
  return o; }); console.log(r.join('\n')); await b.close(); })();
