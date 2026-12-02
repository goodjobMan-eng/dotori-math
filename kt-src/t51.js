const { chromium } = require('playwright');
// manip3: 수직선 뛰기·줄 세우기·분류 칸 — 모든 생성기 200번, 정답 상태 통과·함정 상태 오개념 코드, 화면에 올려 끌기/누르기
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')+''); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const M3=window.M3, out={}, bad=[];
  const gens={qJump3p:M3.qJump3('+'),qJump3m:M3.qJump3('-'),qJump2p:M3.qJump2('+'),qJump2m:M3.qJump2('-'),qJump1:M3.qJump1,qJumpDp:M3.qJumpDec('+'),qJumpDm:M3.qJumpDec('-'),qJumpBig:M3.qJumpBig,qOrder3d:M3.qOrder3d,qOrderUnit:M3.qOrderUnit,qOrderMixed:M3.qOrderMixed,qOrderBig:M3.qOrderBig,qOrderDec:M3.qOrderDec,qOrderFrac:M3.qOrderFrac,qOrderLen:M3.qOrderLen,qOrderVol:M3.qOrderVol,qEvenOdd:M3.qEvenOdd,qFracKind:M3.qFracKind,qTriKind:M3.qTriKind,qMultiple:M3.qMultiple,qShapeSort:M3.qShapeSort};
  for(const [k,g] of Object.entries(gens)){ let ok=0, mis=0, misHit={}; for(let t=0;t<200;t++){ let q; try{ q=g(); }catch(e){ bad.push(k+' throw '+e.message); break; } if(!q||!q.manip){ bad.push(k+' null'); continue; }
      const M=q.manip, d=document.createElement('div'); document.body.appendChild(d); d.innerHTML=M.html; M.mount(d); const G=M.goal();
      for(const a of G.taps){ const btn=[...d.querySelectorAll('[data-ma]')].find(x=>x.dataset.ma===a); if(!btn){ bad.push(k+' no btn '+a); break; } btn.click(); }
      if(M.check()) ok++; else bad.push(k+' goal fail '+JSON.stringify(M.state()));
      if(G.mis){ const M2=g; } d.remove();
      /* 함정 상태 */ if(G.mis){ const q2=q; const d2=document.createElement('div'); document.body.appendChild(d2); q2.manip._o.on('x'); for(const a of G.mis){ try{ q2.manip._o.on(a); }catch(e){} } q2.manip._log=['z']; const w=q2.manip.wrong(), c=q2.manip.mcode(); if(w){ misHit[w]=(misHit[w]||0)+1; if(!c) bad.push(k+' no code for '+w); } d2.remove(); }
      const txt=String(q.q); if(/undefined|NaN|null/.test(txt+q.ansText+M.html)) bad.push(k+' text '+txt.slice(0,60)); }
    out[k]=[ok,JSON.stringify(misHit)]; }
  /* 편에 들어갔는지 */ const eps=['S2-01','S2-05','S3-43','S3-44','S3-60','S3-62','S3-58','S3-20','S3-38','S3-77','S3-36','S6-29','S3-69','S4-01','S6-37','S6-40']; const inEp={}; for(const e of eps){ let n=0; for(const g of G36[e]){ try{ const q=g(); if(q&&q.manip&&q.manip._o&&/줄을 세워|칸 이름|단추로/.test(q.manip.html+q.q)) n++; }catch(x){} } inEp[e]=n; }
  const epE={}; for(const e of [17,29,30,31,32,38]) epE[e]=G[e].filter(g=>{ try{ const q=g(); return q&&q.manip; }catch(x){ return false; } }).length;
  return {out,bad:bad.slice(0,15),nbad:bad.length,inEp,epE}; });
 console.log(JSON.stringify(r,null,1)); console.log('errors',errs.slice(0,5)); await b.close(); })();
