const { chromium } = require('playwright');
// dong62: 동아 6-2 단원평가 대조로 더한 21틀 — 200번씩: 빈 문제·글자 오류·정답이 보기에 있음·오답 보기 중복·새 오개념 코드가 실제로 나옴
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const bad=[], seen={}, out=[]; const NEW=['N5-21','N5-22','N5-23','N5-24','N5-25','N5-26','N5-27','R5-04','G5-18','G5-19'];
  const eps={'S3-114':1,'S3-115':1,'S3-116':1,'S3-67':1,'S3-66':1,'S3-68':1,'S3-70':1,'S3-72':1,'S3-73':1,'S5-12':1,'S3-74':1,'S3-75':1,'S3-76':1,'S3-81':1,'S3-82':1,'S6-66':1,'S6-71':1,'S6-72':1,'S6-73':1,'S3-84':1,'S3-86':1,'S3-87':1,'S3-89':1,'S3-90':1,'S3-91':1,'S3-93':1,'S3-94':1,'S3-95':1,'S6-56':1,'S6-57':1,'S4-14':1,'S4-16':1,'S4-18':1};
  for(const [e,n] of Object.entries(eps)){ const G=G36[e]; for(let gi=0; gi<G.length; gi++){ void n; let kinds=new Set(), fb=0;
    for(let t=0;t<200;t++){ let q; try{ q=G[gi](); }catch(x){ bad.push(e+'#'+gi+' throw '+x.message); break; } if(!q){ bad.push(e+'#'+gi+' null'); continue; }
      const txt=q.q+'|'+(q.visual||'')+'|'+JSON.stringify(q.opts||[]); if(/undefined|NaN|null|Infinity|\[object/.test(txt)) bad.push(e+'#'+gi+' text '+txt.slice(0,120));
      if(/약수 가운데 가장 큰 수는 무엇|더했더니 10이 되었어요|1.374를 반올림|12와 18을 공약수/.test(q.q)) fb++;
      kinds.add(q.q.replace(/[\d.]+/g,'#').slice(0,40));
      const o=(q.opts||[]).map(String); if(!q.write&&o.length&&!o.includes(String(q.ans))) bad.push(e+'#'+gi+' ans not in opts '+q.ans);
      if(new Set(o).size!==o.length) bad.push(e+'#'+gi+' dup opts '+o.join('/'));
      for(const v of Object.values(q.mis||{})) if(v){ if(!KT.MIS[v]) bad.push('unknown '+v); seen[v]=(seen[v]||0)+1; } }
    if(gi>=G.length-0) out.push(`${e}#${gi} kinds ${kinds.size} fallback ${fb} | ${[...kinds][0]}`); } }
  return {out,bad:[...new Set(bad)].slice(0,25),nbad:bad.length,missingNew:NEW.filter(c=>!seen[c]),seen:NEW.map(c=>c+':'+(seen[c]||0)).join(' ')}; });
 console.log(r.out.join('\n')); console.log('nbad',r.nbad,r.bad); console.log('새 코드가 안 나온 것',r.missingNew); console.log(r.seen); console.log('errors',errs.slice(0,5)); await b.close(); })();
