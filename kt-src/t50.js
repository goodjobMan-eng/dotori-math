const { chromium } = require('playwright');
// 윗옷·아래옷(4×4)과 안경·목 꾸미개: 사기·입기 규칙, 그림 256+9장, 얹은 자리 그림으로 확인
(async()=>{ const SP=process.argv[2]||'.'; const fs=require('fs'); const root=require('path').resolve(__dirname,'..'); fs.copyFileSync(__dirname+'/out/index.html',root+'/_t50.html');
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:820},deviceScaleFactor:2}); const errs=[], bad=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('requestfailed',r=>bad.push(r.url().slice(-40)));
 await p.goto('file://'+root+'/_t50.html'); await p.evaluate(()=>{ localStorage.clear(); localStorage.setItem('dotori-slot-cur','6-4'); localStorage.setItem('dotori-acorn',JSON.stringify({n:500,tot:500,d:'',dn:0,got:[],own:[],wear:{}})); }); await p.reload(); await p.waitForTimeout(1500);
 const W=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('dotori-acorn')).wear);
 const buy=async id=>{ await p.click(`[data-it="${id}"]`); await p.waitForTimeout(200); if(await p.$('#ac-yes')){ await p.click('#ac-yes'); await p.waitForTimeout(300);} };
 await p.evaluate(()=>home()); await p.waitForTimeout(300); await p.click('#ac-pill'); await p.waitForTimeout(400);
 const secs=await p.evaluate(()=>[...document.querySelectorAll('.ac-shop .kt-sec')].map(e=>e.textContent));
 const r={secs};
 await buy('space'); r.a=await W();
 await buy('t-hood'); r.b=await W(); r.bsrc=await p.evaluate(()=>document.querySelector('.ac-hero .kt-face img').getAttribute('src'));   // 한 벌 옷 벗고 윗옷만 → 6_t1
 await buy('b-tutu'); r.c=await W();
 await buy('e-star'); await buy('n-medal'); r.d=await W();
 r.src=await p.evaluate(()=>document.querySelector('.ac-hero .kt-face img').getAttribute('src'));
 r.ov=await p.evaluate(()=>[...document.querySelectorAll('.ac-hero .ac-ov')].map(i=>i.getAttribute('src')));
 r.badge=await p.evaluate(()=>document.querySelectorAll('#kt-me .ac-ov, .kt-face.tiny .ac-ov').length);
 await p.screenshot({path:SP+'/t50_shop.png',clip:{x:0,y:0,width:360,height:420}});
 await p.click('[data-it="space"]'); await p.waitForTimeout(300); r.e=await W();   // 가진 한 벌 옷 다시 입기 → 윗옷·아래옷 벗음, 꾸미개는 그대로
 // 모든 그림이 열리는지
 r.imgs=await p.evaluate(async()=>{ const L=[]; for(let a=0;a<16;a++) for(let c=0;c<16;c++) L.push(`img/tb/${a}_${c}.webp`); for(let a=0;a<16;a++) for(let k=0;k<4;k++) L.push(`img/tb/${a}_t${k}.webp`,`img/tb/${a}_b${k}.webp`); for(let i=0;i<9;i++) L.push(`img/acc/acc_${i}.webp`);
   const ok=await Promise.all(L.map(s=>new Promise(r=>{ const i=new Image(); i.onload=()=>r(1); i.onerror=()=>r(0); i.src=s; }))); return [ok.length, ok.reduce((x,y)=>x+y,0)]; });
 // 16마리 × (원래·한 벌·윗아래) 큰 얼굴 모아 찍기
 await p.setViewportSize({width:1100,height:820});
 await p.evaluate(()=>{ const ws=[{eye:'e-black',neck:'n-red'},{fit:'hanbok',eye:'e-heart',neck:'n-pearl'},{top:'t-knit',bot:'b-plaid',eye:'e-rainbow',neck:'n-medal'},{top:'t-stripe',eye:'e-star'},{bot:'b-tutu',neck:'n-dot'}];
   let h='<div style="display:flex;flex-wrap:wrap;gap:6px;padding:6px;background:#fff">';
   for(let a=0;a<16;a++) for(const w of ws){ const raw=KT.slotFace(a+'-'+(a%8),'ac-big',true); h+=window._acDress?window._acDress(raw,w,a+'-0'):raw; }
   document.body.innerHTML=h+'</div>'; });
 await p.waitForTimeout(1500); await p.screenshot({path:SP+'/t50_all.png',fullPage:true});
 console.log(JSON.stringify(r)); console.log('errors',errs,'bad',bad.slice(0,5));
 await b.close(); fs.unlinkSync(root+'/_t50.html'); })();
