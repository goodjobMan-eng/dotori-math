const { chromium } = require('playwright');
// 도토리 모으기·옷 갈아입기(12/01): 받기 규칙, 하루 상한, 처음 화면 표시, 가게 사기·입기, 친구 16마리 옷 그림 144장, 결과 화면 한 줄
// 저장소 루트에서 띄워야 img/outfit 그림이 보인다: out/index.html을 루트로 복사해 연다
(async()=>{ const SP=process.argv[2]||'.'; const fs=require('fs'); const root=require('path').resolve(__dirname,'..'); fs.copyFileSync(__dirname+'/out/index.html',root+'/_t49.html');
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:820}}); const errs=[], bad=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>bad.push(r.url().slice(-40)));
 await p.goto('file://'+root+'/_t49.html'); await p.evaluate(()=>{ localStorage.clear(); localStorage.setItem('dotori-slot-cur','6-4'); }); await p.reload(); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const o={}; const mk=(ms,opts)=>({_t0:Date.now()-ms,opts:opts?[1,2,3,4]:null,_ep:'S3-01'});
   o.animals=KT.slotName('6-4'); o.pill0=document.getElementById('ac-pill')?.textContent;
   acornEarn(mk(3000,1),true); acornEarn(mk(3000,1),false); acornEarn(mk(800,1),false); acornEarn(mk(300,1),true); acornEarn(mk(5000),true);
   const q=mk(3000,1); acornEarn(q,true); acornEarn(q,true);
   o.after=JSON.parse(localStorage.getItem('dotori-acorn')).n;           /* 기대 4 */
   for(let i=0;i<80;i++) acornEarn(mk(3000),true); o.capped=JSON.parse(localStorage.getItem('dotori-acorn')).dn; /* 기대 50 */
   return o; });
 console.log(r);
 await p.click('#ac-pill'); await p.waitForTimeout(600); console.log('msg',await p.evaluate(()=>document.querySelector('.ac-msg').textContent)); await p.screenshot({path:SP+'/shop0.png',fullPage:true});
 for(const id of ['space','pajama','gold']){ await p.click(`[data-it="${id}"]`); await p.waitForTimeout(200); }
 const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('dotori-acorn'))); console.log('own',st.own,'wear',st.wear,'n',st.n);   /* 50-40=10 → 잠옷 10 → 0, 금테 못 삼 */
 await p.waitForTimeout(500); await p.screenshot({path:SP+'/shop1.png',fullPage:true});
 const badge=await p.evaluate(()=>{ home(); return null; }); await p.waitForTimeout(600);
 const src=await p.evaluate(()=>{ const i=document.querySelector('#kt-me img'); return i&&[i.getAttribute('src').slice(0,40),i.naturalWidth]; }); console.log('badge',src);
 await p.screenshot({path:SP+'/home.png',clip:{x:0,y:0,width:360,height:120}});
 /* 그림 144장이 모두 열리는지 */
 const miss=await p.evaluate(async()=>{ const m=[]; await Promise.all([...Array(16).keys()].flatMap(a=>[...Array(9).keys()].map(k=>new Promise(res=>{ const i=new Image(); i.onload=()=>{ if(i.naturalHeight!==260) m.push(a+'_'+k+' h'+i.naturalHeight); res(); }; i.onerror=()=>{ m.push(a+'_'+k); res(); }; i.src='img/outfit/'+a+'_'+k+'.webp'; })))); return m; });
 console.log('missing outfits',miss);
 /* 결과 화면 한 줄: 가볍게 풀기 한 세트를 끝까지 */
 await p.evaluate(()=>{ const a=JSON.parse(localStorage.getItem('dotori-acorn')); a.dn=0; a.s=3; localStorage.setItem('dotori-acorn',JSON.stringify(a)); const d=document.createElement('div'); d.className='result'; d.innerHTML='<div class="big">7 / 10</div>'; app.innerHTML=''; app.appendChild(d); });
 await p.waitForTimeout(400); console.log('result',await p.evaluate(()=>document.querySelector('.ac-res')?.textContent));
 console.log('errors',errs,'failed',bad.slice(0,5)); await b.close(); fs.unlinkSync(root+'/_t49.html'); })();
