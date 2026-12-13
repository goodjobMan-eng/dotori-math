const { chromium } = require('playwright');
// dong62: 동아 6-2 단원평가 대조로 더한 21틀 — 200번씩: 빈 문제·글자 오류·정답이 보기에 있음·오답 보기 중복·새 오개념 코드가 실제로 나옴
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const bad=[], seen={}, out=[]; const NEW=['N1-16','N1-17','N2-14','N2-15','N3-47','R2-01','R2-02'];
  const eps={}; ['S5-23',...new Set((window.__F13||[]).map(x=>x[0]))].forEach(e=>eps[e]=1); const EPN=[54,55,6,17,31,33,39,41,44,47];
  const LIST=[...Object.keys(eps).map(e=>[e,G36[e]]),...EPN.map(e=>['EP'+e,G[e]])]; for(const [e,G] of LIST){ const n=1; for(let gi=0; gi<G.length; gi++){ void n; let kinds=new Set(), fb=0;
    for(let t=0;t<200;t++){ let q; try{ q=G[gi](); }catch(x){ bad.push(e+'#'+gi+' throw '+x.message); break; } if(!q){ bad.push(e+'#'+gi+' null'); continue; }
      const txt=q.q+"|"+String(q.visual||"").replace(/data:[^)"]+/g,"")+"|"+JSON.stringify(q.opts||[]); if(/undefined|NaN|null|Infinity|\[object/.test(txt)) bad.push(e+'#'+gi+' text '+txt.slice(0,120));
      if(/도토리 10개씩 3묶음과 낱개 4개/.test(q.q)) fb++;
      kinds.add(q.q.replace(/[\d.]+/g,'#').slice(0,40));
      const o=(q.opts||[]).map(String); if(!q.write&&o.length&&!o.includes(String(q.ans))) bad.push(e+'#'+gi+' ans not in opts '+q.ans);
      if(q.mis&&q.mis[String(q.ans)]&&q.mis[String(q.ans)]!=='F') bad.push(e+'#'+gi+' code on answer '+q.ans); if(new Set(o).size!==o.length) bad.push(e+'#'+gi+' dup opts '+o.join('/'));
      for(const v of Object.values(q.mis||{})) if(v&&v!=='F'){ if(!KT.MIS[v]) bad.push('unknown '+v); seen[v]=(seen[v]||0)+1; } }
    if(fb>0||kinds.size<2) out.push(`${e}#${gi} kinds ${kinds.size} fallback ${fb} | ${[...kinds][0]}`); } }
  return {out,bad:[...new Set(bad)].slice(0,25),nbad:bad.length,missingNew:NEW.filter(c=>!seen[c]),seen:NEW.map(c=>c+':'+(seen[c]||0)).join(' ')}; });
 console.log(r.out.join('\n')); console.log('nbad',r.nbad,r.bad); console.log('새 코드가 안 나온 것',r.missingNew); console.log(r.seen); console.log('errors',errs.slice(0,5)); await b.close(); })();
