const { chromium } = require('playwright');
// 도토리(12/01 08:48 바뀐 규칙): 오늘의 문제 10개(하루 한 번), 한 편 5개(같은 편 하루 한 번), 다른 세트 0개, 절반 넘게 찍으면 0개, 하루 50개.
// 살 때 한 번 더 묻기. 친구 16마리 옷 그림 144장. 저장소 루트에서 띄워야 img/outfit 그림이 보인다.
(async()=>{ const SP=process.argv[2]||'.'; const fs=require('fs'); const root=require('path').resolve(__dirname,'..'); fs.copyFileSync(__dirname+'/out/index.html',root+'/_t49.html');
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:820}}); const errs=[], bad=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>bad.push(r.url().slice(-40)));
 await p.goto('file://'+root+'/_t49.html'); await p.evaluate(()=>{ localStorage.clear(); localStorage.setItem('dotori-slot-cur','6-4'); }); await p.reload(); await p.waitForTimeout(1500);
 const fin=async(S0,guessN)=>p.evaluate(([S0,g])=>{ const acts=Array.from({length:10},(_,i)=>({kind:'q',q:{_acGuess:i<g?1:0,_ep:'S3-01'}})); S=Object.assign({acts,results:[],i:10},S0);
   app.innerHTML='<div class="result"><div class="big">7 / 10</div></div>'; return new Promise(r=>setTimeout(()=>r([JSON.parse(localStorage.getItem('dotori-acorn')||'{}').n||0, document.querySelector('.ac-res')?.textContent||'']),60)); },[S0,guessN]);
 const r={};
 r.quick=await fin({kt:'quick',title:'가볍게 풀기',mode:'ep36',retry:true},0);            // 0
 r.daily=await fin({kt:'daily',title:'오늘의 문제',mode:'ep36',retry:true},0);           // 10
 r.daily2=await fin({kt:'daily',title:'오늘의 문제',mode:'ep36',retry:true},0);          // 그대로 10
 r.ep=await fin({mode:'ep36',saveKey:'EPS3-01',title:'S3-01'},0);                       // 15
 r.ep2=await fin({mode:'ep36',saveKey:'EPS3-01',title:'S3-01'},0);                      // 그대로 15
 r.guess=await fin({mode:'ep',saveKey:'EP4',title:'EP04'},6);                           // 찍기 → 그대로 15
 r.ep12=await fin({mode:'ep',saveKey:'EP5',title:'EP05'},2);                            // 20
 r.cont=await fin({kt:'daily',title:'계속 풀기',mode:'ep36',retry:true},0);             // 25
 r.review=await fin({mode:'final',review:true,saveKey:'REVIEW',title:'다시 만나기'},0); // 그대로 25
 for(let i=0;i<10;i++) await fin({kt:'daily',title:'계속 풀기',mode:'ep36',retry:true},0);
 r.cap=await p.evaluate(()=>JSON.parse(localStorage.getItem('dotori-acorn')).dn);         // 50
 console.log(JSON.stringify(r));
 const want={quick:0,daily:10,daily2:10,ep:15,ep2:15,guess:15,ep12:20,cont:25,review:25}; const fails=Object.keys(want).filter(k=>r[k][0]!==want[k]); if(r.cap!==50) fails.push('cap');
 console.log(fails.length?'FAIL '+fails:'reward rules ok');
 /* 사기: 한 번 누르면 묻고, 아니요면 그대로, 살게요면 산다 */
 await p.evaluate(()=>{ home(); }); await p.waitForTimeout(400); await p.click('#ac-pill'); await p.waitForTimeout(500);
 await p.click('[data-it="space"]'); await p.waitForTimeout(300);
 const ask=await p.evaluate(()=>[document.querySelector('.ac-ask p')?.textContent, JSON.parse(localStorage.getItem('dotori-acorn')).own.length]);
 await p.screenshot({path:SP+'/ask.png',clip:{x:0,y:0,width:360,height:560}});
 await p.click('#ac-no'); await p.waitForTimeout(300); const no=await p.evaluate(()=>[!!document.querySelector('.ac-ask'),JSON.parse(localStorage.getItem('dotori-acorn')).own.length]);
 await p.click('[data-it="space"]'); await p.waitForTimeout(300); await p.click('#ac-yes'); await p.waitForTimeout(500);
 const yes=await p.evaluate(()=>{ const a=JSON.parse(localStorage.getItem('dotori-acorn')); return [a.own,a.wear,a.n,document.querySelector('.ac-msg').textContent,document.querySelector('#kt-me img')?.getAttribute('src')]; });
 console.log('ask',ask,'no',no,'yes',yes);
 console.log((ask[0]||'').includes('우주복')&&ask[1]===0&&!no[0]&&no[1]===0&&yes[0].includes('space')&&yes[2]===10?'buy confirm ok':'FAIL buy');
 const miss=await p.evaluate(async()=>{ const m=[]; await Promise.all([...Array(16).keys()].flatMap(a=>[...Array(9).keys()].map(k=>new Promise(res=>{ const i=new Image(); i.onload=()=>{ if(i.naturalHeight!==260) m.push(a+'_'+k+' h'+i.naturalHeight); res(); }; i.onerror=()=>{ m.push(a+'_'+k); res(); }; i.src='img/outfit/'+a+'_'+k+'.webp'; })))); return m; });
 console.log('missing outfits',miss);
 console.log('errors',errs,'failed',bad.slice(0,5)); await b.close(); fs.unlinkSync(root+'/_t49.html'); })();
