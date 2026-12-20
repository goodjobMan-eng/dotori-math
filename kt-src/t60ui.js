const { chromium } = require('playwright');
(async()=>{ const SP=process.argv[2]; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve('out/index.html')); await p.waitForTimeout(1500); const shots=[];
 for(const [e,k] of [['S6-24',0],['S6-24',1],['S6-55',0],['S6-58',0],['S6-19',0],['S6-02',1],['S4-07',0],['S6-55',1]]){
  await p.evaluate(([e,k])=>{ const g=(window.__F8||[]).filter(x=>x[0]===e)[k][1]; const G=G36[e]; const keep=G.slice(); G.length=0; for(let i=0;i<6;i++) G.push(g); window.__keep=[e,keep]; startEp36(e,UNITS36.findIndex(u=>u.eps.includes(e))); },[e,k]); await p.waitForTimeout(700);
  for(let t=0;t<3;t++){ const txt=await p.evaluate(()=>document.body.innerText); if(/일까요|고르면|는\?/.test(txt)) break; const bt=await p.$$('button'); const vis=[]; for(const x of bt){ if(await x.isVisible()) vis.push(x); } if(vis.length) await vis[vis.length-1].click(); await p.waitForTimeout(700); }
  const f=SP+`/${e}.png`; await p.screenshot({path:f}); shots.push(f); await p.evaluate(()=>{ const [e,keep]=window.__keep; G36[e].length=0; G36[e].push(...keep); try{ home(); }catch(x){} }); await p.waitForTimeout(300); }
 for(const ep of []){ await p.evaluate((ep)=>{ const keep=G[ep].slice(); const g=keep[keep.length-1]; G[ep].length=0; for(let i=0;i<10;i++) G[ep].push(g); window.__k=[ep,keep]; startEp(ep); },ep); await p.waitForTimeout(900);
   for(let k=0;k<4;k++){ const t=await p.evaluate(()=>document.body.innerText.slice(0,600)); if(/수 카드|종이학/.test(t)) break; const bt=await p.$$('button'); const vis=[]; for(const x of bt){ if(await x.isVisible()) vis.push(x); } if(vis.length) await vis[vis.length-1].click(); await p.waitForTimeout(700); }
   const f=SP+`/ep${ep}.png`; await p.screenshot({path:f}); shots.push(f); await p.evaluate(()=>{ const [ep,keep]=window.__k; G[ep].length=0; G[ep].push(...keep); try{ home(); }catch(x){} }); await p.waitForTimeout(300); }
 console.log(shots.join('\n')); console.log('errors',errs.slice(0,5)); await b.close(); })();
