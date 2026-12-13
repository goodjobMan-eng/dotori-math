const { chromium } = require('playwright');
(async()=>{ const SP=process.argv[2]; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'out/index.html')); await p.evaluate(()=>{ localStorage.clear(); localStorage.setItem('dotori-slot-cur','5-1'); }); await p.reload(); await p.waitForTimeout(1500);
 const shots=[]; for(const [e,gi] of [['S3-115',0],['S3-115',4],['S3-116',2],['S3-114',3],['S3-67',9],['S6-71',8]]){
   await p.evaluate(([e,gi])=>{ const G=G36[e]; const keep=G.slice(); G.length=0; G.push(keep[gi]); for(let i=0;i<5;i++) G.push(keep[gi]); window.__keep=[e,keep]; startEp36(e,UNITS36.findIndex(u=>u.eps.includes(e))); },[e,gi]); await p.waitForTimeout(700);
   if(gi===0||gi===2&&e==='S3-116'||gi===3){ await p.screenshot({path:SP+`/ui_${e}_card.png`}); }
   const bt=await p.$$('button'); const vis=[]; for(const x of bt){ if(await x.isVisible()) vis.push(x); } if(vis.length) await vis[vis.length-1].click(); await p.waitForTimeout(700);
   const f=SP+`/ui_${e}_${gi}.png`; await p.screenshot({path:f}); shots.push(f);
   await p.evaluate(()=>{ const [e,keep]=window.__keep; G36[e].length=0; G36[e].push(...keep); try{ home(); }catch(x){} }); await p.waitForTimeout(300); }
 console.log(shots.join('\n')); console.log('errors',errs.slice(0,5)); await b.close(); })();
