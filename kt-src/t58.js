// 12/15: 첫 화면 '오늘의 문제'·'가볍게 풀기'가 실제로 문제를 여는지 (학년 1·4·6). node t58.js [index.html]
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const url='file://'+require('path').resolve(process.argv[2]||'out/index.html');let bad=[];
for(const g of ['1학년','4학년','6학년']) for(const mode of ['kt-daily','kt-quick']){
 const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(url);await p.waitForTimeout(1500);await p.click('text=다람쥐');await p.waitForTimeout(600);await p.click('text=노란');await p.waitForTimeout(900);
 await p.locator('#kt-daily').click();await p.waitForTimeout(800);await p.click('text='+g);await p.waitForTimeout(1500);
 const bk=await p.$('text=← 목록'); if(bk){ await p.evaluate(()=>{ try{ home(); }catch(e){} }); await p.waitForTimeout(800); }
 await p.locator('#'+mode).click();await p.waitForTimeout(1500);
 const ok=await p.evaluate(()=>!!document.querySelector('#app') && !document.getElementById('kt-daily'));
 console.log(g,mode,ok?'열림':'안 열림',errs.length?errs:''); if(!ok||errs.length) bad.push(g+' '+mode); await p.close(); }
console.log('bad',bad);await b.close();})();
