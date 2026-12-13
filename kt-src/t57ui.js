const { chromium } = require('playwright');
(async()=>{ const SP=process.argv[2]; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve('out/index.html')); await p.waitForTimeout(1500);
 const shots=[];
 for(const [ep,gi] of [[54,0],[54,4],[55,0],[55,8]]){
   await p.evaluate(([ep,gi])=>{ const keep=G[ep].slice(); G[ep].length=0; for(let i=0;i<10;i++) G[ep].push(keep[gi]); window.__k=[ep,keep]; startEp(ep); },[ep,gi]); await p.waitForTimeout(900);
   for(let k=0;k<4;k++){ const bt=await p.$$('button'); const vis=[]; for(const x of bt){ if(await x.isVisible()) vis.push(x); } const t=await p.evaluate(()=>document.body.innerText.slice(0,400)); if(/분홍 도토리는|모두 몇 명일까요|다음 수는|나타내는 값은/.test(t)) break; const go=vis.find(async x=>/시작|문제|풀/.test(await x.innerText())); if(vis.length) await vis[vis.length-1].click(); await p.waitForTimeout(700); }
   const f=SP+`/ep${ep}_${gi}.png`; await p.screenshot({path:f}); shots.push(f);
   await p.evaluate(()=>{ const [ep,keep]=window.__k; G[ep].length=0; G[ep].push(...keep); try{ home(); }catch(x){} }); await p.waitForTimeout(300); }
 await p.evaluate(()=>{ localStorage.setItem('dotori-slot-cur','2-1'); });
 for(const gi of [0,4,5]){ await p.evaluate((gi)=>{ const e='S5-23'; const G=G36[e]; const keep=G.slice(); G.length=0; for(let i=0;i<6;i++) G.push(keep[gi]); window.__keep=[e,keep]; startEp36(e,UNITS36.findIndex(u=>u.eps.includes(e))); },gi); await p.waitForTimeout(700);
   if(gi===0) await p.screenshot({path:SP+'/s523_card.png'}); const bt=await p.$$('button'); const vis=[]; for(const x of bt){ if(await x.isVisible()) vis.push(x); } if(vis.length) await vis[vis.length-1].click(); await p.waitForTimeout(700);
   const f=SP+`/s523_${gi}.png`; await p.screenshot({path:f}); shots.push(f); await p.evaluate(()=>{ const [e,keep]=window.__keep; G36[e].length=0; G36[e].push(...keep); try{ home(); }catch(x){} }); await p.waitForTimeout(300); }
 console.log(shots.join('\n')); console.log('errors',errs.slice(0,5)); await b.close(); })();
