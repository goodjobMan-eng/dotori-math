const { chromium } = require('playwright');
// fill6: 6학년 남은 빈칸 틀 — 더한 편의 모든 틀 200번 점검
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const bad=[], seen={}, out=[]; const NEW=['G6-39','N5-16','R6-03','R6-16','R6-01','R6-15','G6-35','G6-12','G6-10','G6-09','N6-06','G6-03'];
  const eps={'S3-107':1,'S5-21':1,'S5-20':1,'S6-75':1,'S6-65':1,'S3-97':1,'S6-59':1,'S6-61':1};
  for(const [e,n] of Object.entries(eps)){ const G=G36[e]; for(let gi=0; gi<G.length; gi++){ void n; let kinds=new Set(), fb=0;
    for(let t=0;t<200;t++){ let q; try{ q=G[gi](); }catch(x){ bad.push(e+'#'+gi+' throw '+x.message); break; } if(!q){ bad.push(e+'#'+gi+' null'); continue; }
      const txt=q.q+'|'+(q.visual||'')+'|'+JSON.stringify(q.opts||[]); if(/undefined|NaN|null|Infinity|\[object/.test(txt)) bad.push(e+'#'+gi+' text '+txt.slice(0,120));
      if(/전항은\?/.test(q.q)&&e!=='S5-19') fb++;
      kinds.add(q.q.replace(/[\d.]+/g,'#').slice(0,40));
      const o=(q.opts||[]).map(String); if(!q.write&&o.length&&!o.includes(String(q.ans))) bad.push(e+'#'+gi+' ans not in opts '+q.ans);
      if(new Set(o).size!==o.length) bad.push(e+'#'+gi+' dup opts '+o.join('/'));
      for(const v of Object.values(q.mis||{})) if(v){ if(!KT.MIS[v]) bad.push('unknown '+v); seen[v]=(seen[v]||0)+1; } }
    if(gi>=G.length-0) out.push(`${e}#${gi} kinds ${kinds.size} fallback ${fb} | ${[...kinds][0]}`); } }
  return {out,bad:[...new Set(bad)].slice(0,25),nbad:bad.length,missingNew:NEW.filter(c=>!seen[c]),seen:NEW.map(c=>c+':'+(seen[c]||0)).join(' ')}; });
 console.log(r.out.join('\n')); console.log('nbad',r.nbad,r.bad); console.log('새 코드가 안 나온 것',r.missingNew); console.log(r.seen); console.log('errors',errs.slice(0,5)); await b.close(); })();
