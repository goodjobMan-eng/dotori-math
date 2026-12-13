const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.cwd()+'/out/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{ const strip=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim(); const o=[]; const show=(tag,q)=>o.push(`${tag} | ${strip(q.q)} | ans=${strip(q.ans)} | opts=${(q.opts||[]).map(strip).join(' / ')} | mis=${JSON.stringify(q.mis||{})}`);
 (window.__F13||[]).forEach(([e,g],i)=>{ for(let k=0;k<2;k++) show(e+'#f'+i,g()); });
 [54,55].forEach(e=>G[e].forEach((g,i)=>{ if(i%2===0) show('EP'+e+'#'+i,g()); }));
 ['between9','box2','lessBox','bigMinus2','bundle4','val4','timesAge','twoTimes','ageMore','wrongAdd6'].forEach(k=>show('T.'+k,T[k]()));
 return o.join('\n');}); console.log(r); await b.close();})();
