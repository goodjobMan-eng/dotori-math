const { chromium } = require('playwright');
// dong62: 동아 6-2 단원평가 대조로 더한 21틀 — 200번씩: 빈 문제·글자 오류·정답이 보기에 있음·오답 보기 중복·새 오개념 코드가 실제로 나옴
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const bad=[], seen={}, out=[]; const NEW=['N4-29','N4-30','N4-31','R4-04','G4-22','G4-23'];
  const eps={'S3-117':1,'S3-118':1,'S5-22':1,'S3-39':1,'S3-41':1,'S3-42':1,'S3-45':1,'S3-46':1,'S3-48':1,'S3-50':1,'S6-23':1,'S6-24':1,'S4-10':1,'S5-08':1,'S5-09':1,'S5-10':1,'S6-47':1,'S6-49':1,'S6-50':1,'S3-51':1,'S3-52':1,'S3-53':1,'S3-55':1,'S6-28':1,'S3-58':1,'S3-59':1,'S3-61':1,'S3-62':1,'S6-20':1,'S6-30':1,'S4-11':1,'S4-12':1,'S6-32':1};
  for(const [e,n] of Object.entries(eps)){ const G=G36[e]; for(let gi=0; gi<G.length; gi++){ void n; let kinds=new Set(), fb=0;
    for(let t=0;t<200;t++){ let q; try{ q=G[gi](); }catch(x){ bad.push(e+'#'+gi+' throw '+x.message); break; } if(!q){ bad.push(e+'#'+gi+' null'); continue; }
      const txt=q.q+'|'+(q.visual||'')+'|'+JSON.stringify(q.opts||[]); if(/undefined|NaN|null|Infinity|\[object/.test(txt)) bad.push(e+'#'+gi+' text '+txt.slice(0,120));
      if(/10000은 1000이 몇 개|길이 20 m인 길|나머지는 어떤 수보다|5, 10, 20, 40 다음/.test(q.q)) fb++;
      kinds.add(q.q.replace(/[\d.]+/g,'#').slice(0,40));
      const o=(q.opts||[]).map(String); if(!q.write&&o.length&&!o.includes(String(q.ans))) bad.push(e+'#'+gi+' ans not in opts '+q.ans);
      if(new Set(o).size!==o.length) bad.push(e+'#'+gi+' dup opts '+o.join('/'));
      for(const v of Object.values(q.mis||{})) if(v){ if(!KT.MIS[v]) bad.push('unknown '+v); seen[v]=(seen[v]||0)+1; } }
    if(gi>=G.length-0) out.push(`${e}#${gi} kinds ${kinds.size} fallback ${fb} | ${[...kinds][0]}`); } }
  return {out,bad:[...new Set(bad)].slice(0,25),nbad:bad.length,missingNew:NEW.filter(c=>!seen[c]),seen:NEW.map(c=>c+':'+(seen[c]||0)).join(' ')}; });
 console.log(r.out.join('\n')); console.log('nbad',r.nbad,r.bad); console.log('새 코드가 안 나온 것',r.missingNew); console.log(r.seen); console.log('errors',errs.slice(0,5)); await b.close(); })();
