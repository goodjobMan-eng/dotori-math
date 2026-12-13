const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const o=[]; const strip=s=>String(s||'').replace(/<br>/g,' / ').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&gt;/g,'>').replace(/&lt;/g,'<').replace(/\s+/g,' ').trim();
  const want={'S3-114':0,'S3-115':0,'S3-116':0}; for(const e of Object.keys(want)) G36[e].forEach((g,i)=>{ const q=g(); o.push(`${e}#${i} ${strip(q.q)} [${strip(q.visual).slice(0,90)}] => ${q.ans} | ${(q.opts||[]).join(' / ')} ${q.write?'(쓰기)':''} | ${q.hint||''}`); });
  const fill=['S3-67','S3-66','S3-68','S3-70','S3-72','S3-73','S5-12','S3-74','S3-75','S3-76','S3-81','S3-82','S6-66','S6-71','S6-72','S6-73','S3-84','S3-86','S3-87','S3-89','S3-90','S3-91','S3-93','S3-94','S3-95','S6-56','S6-57','S4-14','S4-16','S4-18'];
  for(const e of fill){ const G=G36[e]; const n=({'S3-67':4,'S3-68':3,'S3-72':2,'S5-12':2,'S3-76':2,'S3-81':2,'S6-66':2,'S6-72':2,'S3-87':2,'S4-16':2})[e]||1; for(let i=G.length-n;i<G.length;i++){ const q=G[i](); o.push(`${e}#${i} ${strip(q.q)} [${strip(q.visual).slice(0,140)}] => ${q.ans} | ${(q.opts||[]).join(' / ')} ${q.write?'(쓰기)':''}`); } }
  return o; }); console.log(r.join('\n')); await b.close(); })();
