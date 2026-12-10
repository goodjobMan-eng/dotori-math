const { chromium } = require('playwright');
// new6: S6-83·84·85·S4-23 — 모든 틀 200번: 빈 문제·글자 오류·정답 보기·조작(정답 상태 통과, 함정 상태 오개념 코드), 단원 배치
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const out={}, bad=[]; const eps=['S6-83','S6-84','S6-85','S4-23'];
  for(const e of eps){ out[e]={n:G36[e].length,per:[]}; G36[e].forEach((g,gi)=>{ let ok=0, manip=0, misHit={}, kinds=new Set();
    for(let t=0;t<200;t++){ let q; try{ q=g(); }catch(x){ bad.push(e+'#'+gi+' throw '+x.message); break; } if(!q||typeof q!=='object'){ bad.push(e+'#'+gi+' null'); continue; }
      const txt=String(q.q)+'|'+(q.visual||'')+'|'+(q.ansText||'')+'|'+JSON.stringify(q.opts||q.list||'');
      if(/undefined|NaN|null|\[object/.test(txt)) bad.push(e+'#'+gi+' text '+txt.slice(0,90));
      kinds.add(String(q.q).replace(/\d+/g,'#').slice(0,30));
      if(q.manip){ manip++; const M=q.manip, d=document.createElement('div'); document.body.appendChild(d); d.innerHTML=M.html; M.mount(d);
        if(M._set){ /* 쌓기 판 */ if(M.check()) bad.push(e+'#'+gi+' empty passes'); M.reveal(); if(!M.check()) bad.push(e+'#'+gi+' reveal fails'); M._set([[0,0,0],[0,0,0],[1,1,1]]); const c3=M.mcode(); if(c3!=='G6-24') bad.push(e+'#'+gi+' 3개 code '+c3); }
        else { const G=M.goal(); for(const a of G.taps){ const btn=[...d.querySelectorAll('[data-ma]')].find(x=>x.dataset.ma===a); if(!btn){ bad.push(e+'#'+gi+' no btn '+a); break; } btn.dispatchEvent(new MouseEvent('click',{bubbles:true})); }
          if(M.check()) ok++; else bad.push(e+'#'+gi+' goal fail '+JSON.stringify(M.state()));
          if(G.mis){ const o=M._o; const q2=g(); /* 새 문제로 함정 */ const M2=q2.manip, o2=M2._o, G2=M2.goal(); if(G2.mis){ for(const a of G2.mis){ try{ o2.on(a); }catch(x){} } M2._log=['z']; const w=M2.wrong(), c=M2.mcode(); if(w){ misHit[c]=(misHit[c]||0)+1; if(!c) bad.push(e+'#'+gi+' no code for '+w); } else bad.push(e+'#'+gi+' mis no wrong'); } void o; } }
        d.remove(); }
      else { const opts=q.opts||q.list||q.choices; if(!q.write&&q.ans!=null&&Array.isArray(opts)&&!opts.map(String).includes(String(q.ans))) bad.push(e+'#'+gi+' ans not in opts'); if(q.mis) for(const v of Object.values(q.mis)) if(!KT.MIS[v]) bad.push(e+'#'+gi+' unknown code '+v); ok++; } }
    out[e].per.push([gi,ok,manip,kinds.size,JSON.stringify(misHit)]); }); }
  const units={}; for(const u of UNITS36) if(/^6-[12] (공간|원의 넓이|원기둥|비율)/.test(u.title)) units[u.title]=u.eps.join(',');
  return {out,bad:[...new Set(bad)].slice(0,30),nbad:bad.length,units,cpl:(typeof CPL!=='undefined'?[CPL.GC17,CPL.GC18,CPL.GC19,CPL.DC06].map(x=>x.join(',')):Object.keys(KT))}; });
 for(const [e,v] of Object.entries(r.out)) console.log(e,v.n,v.per.map(x=>x.join(":")).join("  ")); console.log("nbad",r.nbad,r.bad); console.log(r.units, r.cpl); console.log('errors',errs.slice(0,5)); await b.close(); })();
