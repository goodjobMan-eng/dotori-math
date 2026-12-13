
/* ===== fill5.js — 5학년 문제지(5-1·5-2 기본 문제 12단원)와 대조해 앱에 없던 문제 종류 (12/13) ===== */
const f5g=(a,b)=>b?f5g(b,a%b):a, f5l=(a,b)=>a/f5g(a,b)*b;
const f5f=(n,d)=>{ const k=f5g(n,d); n/=k; d/=k; if(d===1) return String(n); if(n>d){ const w=Math.floor(n/d); return `${w}${/[2459]$/.test(String(w))?'와':'과'} ${d}분의 ${n%d}`; } return `${d}분의 ${n}`; };
const f5b=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); return d==='0'||'013678'.includes(d); };
const J5f=(s,a,b)=>`${s}${f5b(s)?a:b}`;
const ADDF5=(ep,...gs)=>ADD(ep,...gs.map(f=>()=>{ for(let i=0;i<40;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT([['약수 가운데 가장 큰 수는 무엇일까요?','자기 자신',[['1','N5-10']]]])(); }));
const W5f=(q,ans,wr,post,hint,vis)=>{ const o=WM(q,vis||'',ans,wr.filter(w=>w[0]!=null&&String(w[0])!==String(ans)&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };
const pickWr=(ans,list)=>{ const seen=new Set([String(ans)]), out=[]; for(const w of list){ if(w[0]==null) continue; const s=String(w[0]); if(seen.has(s)) continue; seen.add(s); out.push(w); } return out.slice(0,3); };
const MC5=(q,vis,ans,wr)=>{ const w=pickWr(ans,wr); if(w.length<2) return null; return MC(q,vis,ans,w); };
const J4=['㉠','㉡','㉢','㉣'];

/* ===== 5-1 자연수의 혼합 계산 ===== */
// □가 들어간 혼합 계산식
ADDF5('S3-67', ()=>{ const k=rnd(0,1);
  if(k===0){ const a=rnd(30,60), x=rnd(5,25), b=rnd(5,20), c=a-x+b; return W5f(`□ 안에 알맞은 수는 얼마일까요?<br><span class="nw">${a} − □ + ${b} = ${c}</span>`,x,[[a+b-c===x?null:a+b-c,null],[a-(c-b)>0?c-b-a:null,'N5-21'],[c-b,'N5-21'],[a-b-c>0?a-b-c:null,'N5-09']],'',`${a} − □ = ${c} − ${b}처럼 거꾸로 생각해요.`); }
  const p=rnd(6,12), q=rnd(1,p-2), r=rnd(2,20), x=rnd(2,9), s=x*(p-q)+r; return W5f(`□ 안에 알맞은 수는 얼마일까요?<br><span class="nw">□ × (${p} − ${q}) + ${r} = ${s}</span>`,x,[[(s-r)%p===0?(s-r)/p-q:null,'N5-09'],[s-r,'N5-21'],[(s+r)%(p-q)===0?(s+r)/(p-q):null,'N5-21']],'',`(${p} − ${q})를 먼저 계산하고, ${s}에서 ${r}를 뺀 수를 그 수로 나누어요.`); });
// 어느 줄에서 처음 잘못했을까
ADDF5('S3-67', ()=>{ const a=rnd(60,99), b=rnd(2,6), c=rnd(2,9), d=rnd(2,9); const ok=a-b*(c+d); if(ok<=0) return null; const s1=a-b*c+d;
  const vis=`<div style="text-align:left;font-size:1.1rem;line-height:1.8"><span class="nw">${a} − ${b} × (${c} + ${d})</span><br>㉠ = ${a} − ${b*c} + ${d}<br>㉡ = ${a-b*c} + ${d}<br>㉢ = ${s1}</div>`;
  const o=CF('계산 과정에서 처음으로 잘못 계산한 곳의 기호를 고르세요.',vis,'㉠',['㉠','㉡','㉢']); o.mis={'㉡':'N5-09','㉢':'N5-09'}; o.diag=1; o.hint=`괄호 안 (${c} + ${d})를 먼저 계산해야 해요. 바르게 하면 ${a} − ${b} × ${c+d} = ${ok}`; return o; });
// 계산 결과가 가장 작은(큰) 식
ADDF5('S3-66', ()=>{ const mk=()=>{ const t=rnd(0,3), a=rnd(4,30), b=rnd(2,9), c=rnd(2,9), d=rnd(1,9);
    if(t===0){ if((a+b)%c) return null; return [`(${a} + ${b}) ÷ ${c} − ${d}`,(a+b)/c-d,a+b/c-d]; }
    if(t===1){ if(a%b) return null; return [`${a} ÷ ${b} + (${c} − ${d>c?1:d})`,a/b+(c-(d>c?1:d)),null]; }
    if(t===2){ if(a%c) return null; return [`${a} + ${b} − ${a} ÷ ${c}`.replace(`${a} ÷`,`${a} ÷`),a+b-a/c,null]; }
    if(c-d<=0) return null; return [`${a+20} − (${c} + ${d}) × ${b}`,a+20-(c+d)*b,a+20-c+d*b]; };
  const E=[]; for(let i=0;i<30&&E.length<4;i++){ const e=mk(); if(e&&e[1]>=0&&!E.some(z=>z[1]===e[1])) E.push(e); } if(E.length<4) return null; const small=rnd(0,1);
  const ix=E.map((e,i)=>i).sort((x,y)=>small?E[x][1]-E[y][1]:E[y][1]-E[x][1]); const ans=ix[0];
  const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.8">${E.map((e,i)=>`${J4[i]} <span class="nw">${e[0]}</span>`).join('<br>')}</div>`;
  const o=CF(`계산 결과가 가장 ${small?'작은':'큰'} 식의 기호를 고르세요.`,vis,J4[ans],J4.slice()); o.mis={}; E.forEach((e,i)=>{ if(i!==ans&&e[2]!=null) o.mis[J4[i]]='N5-01'; }); o.diag=1; o.hint='식마다 괄호 → 곱셈·나눗셈 → 덧셈·뺄셈 순서로 계산해서 비교해요.'; return o; });
// 공식에 넣어 계산 (섭씨·화씨)
ADDF5('S3-67', ()=>{ const C=rndPick(10,20,30,40,50,5,15,25), F=C*18/10+32; if(F%1) return null;
  return W5f(`섭씨온도(℃)는 화씨온도(℉)에서 32를 뺀 수에 10을 곱하고 18로 나누면 돼요. ${F}℉는 섭씨로 몇 ℃일까요?`,C,[[F-32*10/18>0&&(F*10/18)%1===0?F*10/18-32:null,'N5-09'],[(F-32)*10,null],[F-32,'N5-09']],'℃',`(${F} − 32) × 10 ÷ 18 — 괄호부터 계산해요.`); });

/* ===== 5-1 약수와 배수 ===== */
ADDF5('S3-68', ()=>{ const n=rndPick(45,36,28,40,63,50,54,44,72,30); const ds=[]; for(let i=1;i<=n;i++) if(n%i===0) ds.push(i);
  return MC5(`어떤 수의 약수를 모두 늘어놓은 것이에요. 어떤 수는 얼마일까요?<br><span class="nw">${ds.join('&nbsp;&nbsp;')}</span>`,'',n,[[ds[ds.length-2],null],[n*2,'N5-02'],[ds.reduce((m,v)=>m+v,0),null]]); });
ADDF5('S3-68', ()=>{ const P=rndPick(11,13,17,19,23,29); const others=shuffle([9,25,49,16,30,12,24,36,18,20,28]).filter(v=>v<P).slice(0,3); if(others.length<3) return null;
  const nd=v=>{ let c=0; for(let i=1;i<=v;i++) if(v%i===0) c++; return c; }; if(others.some(v=>nd(v)<=2)) return null;
  const sm=Math.min(...others); return MC5(`약수의 개수가 가장 적은 수는?`,'',P,[[sm,'N5-24'],...others.filter(v=>v!==sm).map(v=>[v,null])]); });
ADDF5('S3-68', ()=>{ const n=rndPick(48,60,72,36,90,84); const ds=[]; for(let i=1;i<=n;i++) if(n%i===0) ds.push(i); const lo=rnd(5,20), hi=lo+rnd(8,14); const ins=ds.filter(d=>d>lo&&d<hi); if(ins.length!==1) return null;
  return W5f(`어떤 수는 ${n}의 약수이면서 ${lo}보다 크고 ${hi}보다 작아요. 어떤 수는 얼마일까요?`,ins[0],[[ds.find(d=>d>=hi)||null,'N5-08'],[lo+1,null]],'',`${n}의 약수를 모두 쓰고, ${J5f(lo,'과','와')} ${hi} 사이에 있는 것을 찾아요.`); });
ADDF5('S3-70', ()=>{ const R=[['8의 약수는 모두 24의 약수예요.',1],['15의 배수는 모두 5의 배수예요.',1],['12의 약수는 모두 36의 약수예요.',1],['18의 배수는 모두 6의 배수예요.',1]], W=[['20의 약수는 모두 10의 약수예요.','N5-25'],['6의 배수는 모두 18의 배수예요.','N5-25'],['24의 약수는 모두 8의 약수예요.','N5-25'],['5의 배수는 모두 15의 배수예요.','N5-25'],['24의 배수는 모두 14의 배수예요.',null]];
  const r=rndPick(...R), w=shuffle(W).slice(0,3); return MC('옳은 것은 어느 것일까요?','',r[0],w.map(x=>[x[0],x[1]])); });
ADDF5('S3-72', ()=>{ const [a,b]=rndPick([6,7],[4,6],[6,8],[3,5],[4,9],[5,6],[8,12],[6,9]); const l=f5l(a,b); let c=0; for(let v=l;v<100;v+=l) if(v>=10) c++; if(c<2) return null; let cAll=0; for(let v=l;v<100;v+=l) cAll++;
  return W5f(`${J5f(a,'과','와')} ${b}의 공배수 가운데 두 자리 수는 모두 몇 개일까요?`,c,[[cAll!==c?cAll:null,'N5-08'],[Math.floor(99/(a*b)),'N5-12'],[c+1,null]],'개',`최소공배수 ${l}의 배수 가운데 10부터 99까지를 세어요.`); });
ADDF5('S3-72', ()=>{ const [a,b]=rndPick([12,15],[8,12],[6,10],[9,12],[10,15],[12,18],[14,21]); const l=f5l(a,b);
  return MC5(`${J5f(a,'으로','로')} 나누어도 나누어떨어지고, ${J5f(b,'으로','로')} 나누어도 나누어떨어지는 수 가운데 가장 작은 수는?`,'',l,[[f5g(a,b),'N5-02'],[a*b,'N5-12'],[l*2,'N5-12']]); });
ADDF5('S3-73', ()=>{ const [a,b]=rndPick([30,40],[20,30],[15,20],[40,60],[12,18],[25,30],[45,60]); const l=f5l(a,b), h0=rnd(1,4); const tm=m=>{ const h=h0+Math.floor(m/60), mm=m%60; if(h>11) return null; return `오후 ${h}시${mm?` ${mm}분`:''}`; }; if(!tm(l)) return null;
  return MC5(`가 버스는 ${a}분마다, 나 버스는 ${b}분마다 출발해요. 오후 ${h0}시에 두 버스가 함께 출발했다면, 다음에 두 버스가 함께 출발하는 시각은?`,'',tm(l),[[tm(a*b),'N5-12'],[tm(f5g(a,b)),'N5-02'],[tm(a+b),null]]); });

/* ===== 5-1 규칙과 대응 ===== */
ADDF5('S5-12', ()=>{ const add=rnd(1,4), k=rnd(0,1), n=rnd(12,30);
  if(k===0) return W5f(`흰색 사각형 양옆에 회색 사각형을 붙여 늘어놓았어요. 회색 사각형의 수는 흰색 사각형의 수보다 항상 ${add}개 많아요. 회색 사각형이 ${n}개일 때 흰색 사각형은 몇 개일까요?`,n-add,[[n+add,'R5-04'],[n,null],[n*add,'R5-02']],'개',`흰색 = 회색 − ${add}`);
  const n5=rnd(5,15); return W5f(`오각형 하나를 만드는 데 성냥개비가 5개씩 들어요(오각형끼리 떨어져 있어요). 성냥개비 ${n5*5}개로는 오각형을 몇 개 만들 수 있을까요?`,n5,[[n5*25,'R5-04'],[n5*5+5,'R5-02'],[n5*5-5,'R5-02']],'개','오각형의 수 = 성냥개비의 수 ÷ 5'); });
ADDF5('S5-12', ()=>{ const p=rndPick(2000,3000,2500,1500,4000), n=rnd(3,9), T=p*n;
  return W5f(`호두과자를 한 봉지에 ${p}원에 팔아요. 판 금액이 ${T}원이라면 판 호두과자는 몇 봉지일까요?`,n,[[n+1,null],[n-1,null],[n*2,'R5-04']],'봉지',`(판 금액) = (봉지 수) × ${p}이니, 거꾸로 (봉지 수) = (판 금액) ÷ ${p}`); });

/* ===== 5-1 약분과 통분 ===== */
ADDF5('S3-74', ()=>{ const [a,b]=rndPick([3,7],[2,9],[4,9],[5,8],[3,8],[2,7],[5,6],[3,11],[4,7]); let c=0; for(let k=1;b*k<100;k++) if(b*k>=10) c++; let cAll=0; for(let k=1;b*k<100;k++) cAll++;
  return W5f(`${b}분의 ${a}와 크기가 같은 분수 가운데 분모가 두 자리 수인 분수는 모두 몇 개일까요?`.replace(/(\d+)와/,(s,v)=>J5f(v,'과','와')),c,[[cAll!==c?cAll:null,'N5-08'],[Math.floor(99/b),null],[c+1,null]],'개',`분모가 ${b}의 배수인 두 자리 수(10 ~ 99)를 세어요.`); });
ADDF5('S3-75', ()=>{ const [n,d]=rndPick([24,36],[18,30],[12,42],[20,28],[16,40],[30,45],[28,42],[36,48]); const g=f5g(n,d); const cs=[]; for(let i=2;i<=g;i++) if(g%i===0) cs.push(i); const non=[]; for(let i=2;i<=12;i++) if(g%i!==0&&(n%i===0||d%i===0)) non.push(i); if(!non.length||cs.length<2) return null;
  return MC5(`${d}분의 ${n}을 약분하려고 해요. 분모와 분자를 나눌 수 없는 수는?`.replace(/의 (\d+)을/,(s,v)=>'의 '+J5f(v,'을','를')),'',rndPick(...non),shuffle(cs).slice(0,3).map(v=>[v,null])); });
ADDF5('S3-76', ()=>{ const [b,d]=rndPick([6,9],[4,10],[8,12],[6,15],[10,15],[12,18],[9,12]); const l=f5l(b,d); const big=Math.floor(99/l)*l; if(big<10) return null; const a=rnd(1,b-1), c=rnd(1,d-1); if(f5g(a,b)!==1||f5g(c,d)!==1) return null;
  return W5f(`${b}분의 ${a}과 ${d}분의 ${c}를 공통분모가 가장 큰 두 자리 수가 되도록 통분하려고 해요. 공통분모는 얼마일까요?`.replace(/분의 (\d+)과/,(s,v)=>'분의 '+J5f(v,'과','와')).replace(/분의 (\d+)를/,(s,v)=>'분의 '+J5f(v,'을','를')),big,[[b*d<100&&b*d!==big?b*d:null,'N5-12'],[l,'N5-12'],[99,null]],'',`두 분모의 공배수(${l}의 배수) 가운데 100보다 작은 가장 큰 수예요.`); });
ADDF5('S3-76', ()=>{ const [b,d]=rndPick([4,6],[6,8],[3,4],[4,10],[6,9],[8,12]); const a=rnd(1,b-1), c=rnd(1,d-1); if(f5g(a,b)!==1||f5g(c,d)!==1) return null; const l=f5l(b,d);
  const good=`(${l}분의 ${a*l/b}, ${l}분의 ${c*l/d})`, good2=`(${b*d}분의 ${a*d}, ${b*d}분의 ${c*b})`, bad1=`(${l}분의 ${a}, ${l}분의 ${c})`, bad2=`(${l}분의 ${a*l/b}, ${l}분의 ${c*l/b})`;
  if(bad2===good) return null; const opts=shuffle([good,good2,bad1,bad2]); const ans=opts.indexOf(bad1);
  const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.8">${opts.map((s,i)=>`${J4[i]} ${s}`).join('<br>')}</div>`;
  const o=CF(`(${b}분의 ${a}, ${d}분의 ${c})를 잘못 통분한 것을 모두 찾을 때, 분자를 그대로 둔 것의 기호를 고르세요.`,vis,J4[ans],J4.slice()); o.mis={}; o.mis[J4[opts.indexOf(bad2)]]='N5-13'; o.mis[J4[opts.indexOf(good)]]='N5-13'; o.mis[J4[opts.indexOf(good2)]]='N5-13'; o.diag=1; o.hint='분모에 곱한 수만큼 분자에도 곱해야 크기가 같아요.'; return o; });

/* ===== 5-1 분수의 덧셈과 뺄셈 ===== */
ADDF5('S3-81', ()=>{ const [b,d]=rndPick([3,4],[4,6],[2,5],[3,5],[6,8],[4,5],[3,8]); const a=rnd(1,b-1), c=rnd(1,d-1); if(f5g(a,b)!==1||f5g(c,d)!==1) return null; const L=f5l(b,d);
  const X=rnd(2,4)*L+a*L/b; const xN=X, sumN=xN+c*L/d, okN=xN-c*L/d; if(okN<=0) return null;
  return MC5(`어떤 수에서 ${d}분의 ${c}를 빼야 할 것을 잘못하여 더했더니 ${f5f(sumN,L)}${/[0136781]$/.test(String(f5f(sumN,L)))?'이':'가'} 되었어요. 바르게 계산하면 얼마일까요?`.replace(/분의 (\d+)를/,(s,v)=>'분의 '+J5f(v,'을','를')),'',f5f(okN,L),[[f5f(xN,L),'N5-22'],[f5f(sumN,L),null],[f5f(sumN+c*L/d,L),'N5-21']]); });
ADDF5('S3-81', ()=>{ const [b,d,n]=rndPick([2,3,12],[3,4,12],[4,6,12],[2,5,10],[5,10,10],[3,6,18],[4,8,16],[2,7,14]); const a=rnd(1,b-1), c=rnd(1,d-1); const L=f5l(b,d); const diffN=a*n/b-c*n/d; if(diffN<=1||diffN%1) return null;
  const cnt=Math.ceil(diffN)-1;
  return W5f(`□ 안에 들어갈 수 있는 자연수는 모두 몇 개일까요?<br><span class="nw">${b}분의 ${a} − ${d}분의 ${c} &gt; ${n}분의 □</span>`,cnt,[[cnt+1,'N5-16'],[diffN,'N5-16'],[cnt-1>0?cnt-1:null,null]],'개',`왼쪽을 계산해 분모를 ${n}로 맞추면 ${n}분의 ${diffN}이에요. □는 ${diffN}보다 작아야 해요.`.replace(/(\d+)로 맞/,(s,v)=>J5f(v,'으로','로')+' 맞')); });
ADDF5('S3-82', ()=>{ const [b,d]=rndPick([3,4],[4,6],[2,3],[3,5],[2,5]); const L=f5l(b,d); const xN=rnd(3*L,6*L), yN=rnd(L+1,2*L-1); if(xN-2*yN<=0) return null;
  return MC5(`㉠★㉡ = ㉠ − ㉡ − ㉡ 이라고 약속할 때, <span class="nw">${f5f(xN,L)} ★ ${f5f(yN,L)}</span>의 값은?`,'',f5f(xN-2*yN,L),[[f5f(xN-yN,L),null],[f5f(xN-3*yN>0?xN-3*yN:xN+yN,L),null],[f5f(xN+2*yN,L),'N5-21']]); });

/* ===== 5-1 다각형의 둘레와 넓이 ===== */
ADDF5('S6-66', ()=>{ const n=rnd(3,9), a=rnd(3,15), P=n*a, nm=['','','','정삼각형','정사각형','정오각형','정육각형','정칠각형','정팔각형','정구각형'][n];
  return W5f(`둘레가 ${P} cm인 ${nm}이 있어요. 한 변의 길이는 몇 cm일까요?`,a,[[P%(n-1)===0?P/(n-1):null,'G5-18'],[P%(n+1)===0?P/(n+1):null,'G5-18'],[P-n,null]],'cm',`${nm}은 변이 ${n}개, 모두 길이가 같아요.`); });
ADDF5('S6-66', ()=>{ const a=rnd(5,25), u=rndPick('cm','m');
  return MC5(`한 변의 길이가 ${a} ${u}인 마름모 모양 텃밭이 있어요. 이 텃밭의 둘레는 몇 ${u}일까요?`,'',`${a*4} ${u}`,[[`${a*2} ${u}`,'G5-18'],[`${a*a} ${u}`,'G5-01'],[`${a*3} ${u}`,null]]); });
ADDF5('S6-72', ()=>{ const P=shuffle([[9,10],[7,14],[12,5],[6,18],[13,8],[11,9],[8,15],[10,10]]).slice(0,4); const ar=P.map(([x,y])=>x*y/2); if(new Set(ar).size<4) return null; const big=rnd(0,1);
  const ans=ar.indexOf(big?Math.max(...ar):Math.min(...ar)); const sums=P.map(([x,y])=>x+y); const trap=sums.indexOf(big?Math.max(...sums):Math.min(...sums));
  const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.8">${P.map(([x,y],i)=>`${J4[i]} 두 대각선 ${x} cm, ${y} cm`).join('<br>')}</div>`;
  const o=CF(`마름모의 두 대각선의 길이예요. 넓이가 가장 ${big?'넓은':'좁은'} 마름모의 기호를 고르세요.`,vis,J4[ans],J4.slice()); o.mis={}; if(trap!==ans) o.mis[J4[trap]]='G5-01'; o.diag=1; o.hint='넓이 = 한 대각선 × 다른 대각선 ÷ 2'; return o; });
ADDF5('S6-72', ()=>{ const a=rnd(4,12), b=rnd(4,12), c=rnd(3,16); if((a*b)%c||a*b/c===a||c===a) return null;
  return W5f(`두 마름모의 넓이가 같아요. 가 마름모의 두 대각선은 ${a} cm, ${b} cm이고, 나 마름모의 한 대각선은 ${c} cm예요. 나 마름모의 다른 대각선은 몇 cm일까요?`,a*b/c,[[a*b/c/2,'G5-03'],[a*b*2%c===0?a*b*2/c:null,'G5-03'],[a+b-c>0?a+b-c:null,'G5-01']],'cm',`가의 넓이 ${a} × ${b} ÷ 2 = ${a*b/2}, 나: ${c} × □ ÷ 2 = ${a*b/2}`); });
ADDF5('S6-71', ()=>{ const b=rnd(4,12), h=rnd(3,10), b2=rnd(3,14), h2=rnd(3,10); if(b2*h2===b*h) return null; const off=b2*h2;
  const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.8">㉠ 밑변 ${b} cm, 높이 ${h} cm인 직각삼각형<br>㉡ 밑변 ${b} cm, 높이 ${h} cm이고 옆으로 기울어진 삼각형<br>㉢ 밑변 ${b} cm, 높이 ${h} cm이고 꼭짓점이 바깥으로 나간 둔각삼각형<br>㉣ 밑변 ${b2} cm, 높이 ${h2} cm인 삼각형</div>`;
  const o=CF('넓이가 나머지와 다른 삼각형의 기호를 고르세요.',vis,'㉣',J4.slice()); o.mis={'㉡':'G5-19','㉢':'G5-19','㉠':'G5-19'}; o.diag=1; o.hint='삼각형의 넓이는 밑변과 높이로만 정해져요. 모양이 달라도 밑변과 높이가 같으면 넓이가 같아요.'; void off; return o; });
ADDF5('S6-73', ()=>{ const t=rnd(3,9), b=rnd(t+2,16), h=rnd(3,10); if(((t+b)*h)%2) return null; const A1=t*h/2, A2=b*h/2;
  return W5f(`윗변 ${t} cm, 아랫변 ${b} cm, 높이 ${h} cm인 사다리꼴을 대각선으로 잘라 삼각형 두 개로 나누었어요. 큰 삼각형의 넓이는 몇 cm²일까요?`,A2,[[b*h,'G5-03'],[A1%1?null:A1,null],[(t+b)*h/2,null]],'cm²',`큰 삼각형은 밑변이 아랫변 ${b} cm, 높이가 ${h} cm예요.`); });

/* ===== 5-2 수의 범위와 어림하기 ===== */
ADDF5('S3-86', ()=>{ const th=rnd(1,9), hu=rnd(1,9), te=rnd(0,9), on=rnd(0,9); const tgt=th*1000+hu*100;
  return W5f(`다음 수를 버림하여 백의 자리까지 나타내면 ${tgt}이에요. □ 안에 알맞은 수는?<br><span class="nw">${th}□${te}${on}</span>`.replace(/(\d+)이에요/,(s,v)=>`${v}${f5b(v)?'이에요':'예요'}`),hu,[[hu+1<=9?hu+1:null,'N5-14'],[hu-1>=0?hu-1:null,null],[te,null]],'','버림하면 백의 자리 숫자는 그대로예요.'); });
ADDF5('S3-87', ()=>{ const base=rnd(20,89)*100; const ok=[base-rnd(1,50),base+rnd(0,49),base-50]; const no=[base+50+rnd(0,40),base-50-rnd(1,40)];
  const pick=rndPick(...no); return MC5(`반올림하여 백의 자리까지 나타낸 수가 나머지와 다른 하나는?`,'',pick,ok.map(v=>[v,'N5-14'])); });
ADDF5('S3-87', ()=>{ const th=rnd(2,9), hu=rnd(1,8), te=rnd(1,4), on=rnd(1,9); const n=th*1000+hu*100+te*10+on, r=th*1000+hu*100;
  return MC5(`${n}를 서로 다른 두 가지 방법으로 어림했더니 모두 ${r}이 되었어요. 알맞은 두 방법은?`.replace(/(\d+)를/,(s,v)=>J5f(v,'을','를')).replace(/(\d+)이 되/,(s,v)=>J5f(v,'이','가')+' 되'),'','버림하여 백의 자리까지, 반올림하여 백의 자리까지',[['올림하여 백의 자리까지, 버림하여 백의 자리까지','N5-14'],['올림하여 백의 자리까지, 반올림하여 백의 자리까지','N5-14'],['버림하여 십의 자리까지, 반올림하여 십의 자리까지','N5-14']]); });
ADDF5('S3-84', ()=>{ const names=shuffle(['재혁','아윤','승원','정미','도토','람이']).slice(0,5); const rec=names.map(()=>rnd(135,170)); if(rec.some(v=>v===140||v===150||v===160)) return null;
  const kind=rndPick(['금상','160 초과',v=>v>160],['은상','150 초과 160 이하',v=>v>150&&v<=160],['동상','140 초과 150 이하',v=>v>140&&v<=150]); const cnt=rec.filter(kind[2]).length;
  const vis=`<div style="font-size:1rem;line-height:1.7">${names.map((n,i)=>`${n} ${rec[i]}회`).join(', ')}<br>금상: 160 초과 · 은상: 150 초과 160 이하 · 동상: 140 초과 150 이하</div>`;
  const near=rec.filter(v=>Math.abs(v-140)<=2||Math.abs(v-150)<=2||Math.abs(v-160)<=2).length; void near;
  return W5f(`줄넘기 기록에 따라 상을 받아요. ${kind[0]}을 받는 학생은 몇 명일까요?`,cnt,[[cnt+1,'N5-08'],[cnt-1>=0?cnt-1:null,'N5-16'],[5-cnt,null]],'명','초과는 그 수를 넣지 않고, 이하는 그 수를 넣어요.',vis); });

/* ===== 5-2 분수의 곱셈 ===== */
ADDF5('S3-91', ()=>{ const fr=()=>{ const d=rnd(2,9), n=rnd(1,d-1); return [n,d]; }; const A=fr(), B=fr(), C=fr(); const N=A[0]*B[0]*C[0], D=A[1]*B[1]*C[1];
  return MC5(`<span class="nw">${A[1]}분의 ${A[0]} × ${B[1]}분의 ${B[0]} × ${C[1]}분의 ${C[0]}</span>을 계산하면?`,'',f5f(N,D),[[f5f(A[0]*B[0],A[1]*B[1]),null],[f5f(A[0]+B[0]+C[0],A[1]+B[1]+C[1]),'N5-04'],[f5f(N,A[1]+B[1]+C[1]),'N5-04']]); });
ADDF5('S3-89', ()=>{ const d=rnd(3,9), n=rnd(1,d-1), k=rnd(2,6); if(f5g(n,d)!==1) return null; const xN=rnd(1,3)*d+n;
  return MC5(`${d}분의 ${n}에 어떤 수를 곱해야 할 것을 잘못하여 더했더니 ${f5f(xN+n,d)}${/[0136781]$/.test(f5f(xN+n,d))?'이':'가'} 되었어요. 바르게 계산하면 얼마일까요?`.replace(/분의 (\d+)에/,(s,v)=>'분의 '+v+'에'),'',f5f(n*xN,d*d),[[f5f(xN,d),'N5-22'],[f5f(xN+n,d),null],[f5f(n*xN,d),'N5-15']]); void k; });
ADDF5('S3-90', ()=>{ const T=rndPick(110,120,90,100,80,60), [a,b]=rndPick([2,5],[3,10],[1,4],[3,4],[2,3],[1,6],[5,6]), [c,d]=rndPick([1,2],[1,3],[2,5],[3,5],[1,5],[3,8]); const x=T*a/b, y=T*c/d; if(x%1||y%1||x===y) return null;
  return W5f(`전체 쪽수가 ${T}쪽인 동화책을 예준이는 전체의 ${b}분의 ${a}, 윤아는 전체의 ${d}분의 ${c}을 읽었어요. 두 사람이 읽은 쪽수의 차는 몇 쪽일까요?`.replace(/분의 (\d+)을/,(s,v)=>'분의 '+J5f(v,'을','를')),Math.abs(x-y),[[x,null],[y,null],[x+y,null]],'쪽',`${T} × ${b}분의 ${a} = ${x}, ${T} × ${d}분의 ${c} = ${y}`); });

/* ===== 5-2 소수의 곱셈 ===== */
ADDF5('S3-93', ()=>{ const k=rnd(3,6), x=rnd(11,49)/10; const wrong=+(x+k).toFixed(1);
  return MC5(`어떤 수에 ${k}를 곱해야 할 것을 잘못하여 더했더니 ${wrong}${f5b(String(wrong).slice(-1))?'이':'가'} 되었어요. 바르게 계산하면 얼마일까요?`.replace(/(\d)를 곱/,(s,v)=>J5f(v,'을','를')+' 곱'),'',String(+(x*k).toFixed(2)),[[String(x),'N5-22'],[String(+(wrong*k).toFixed(2)),'N5-21'],[String(+(x*k*10).toFixed(1)),'N5-07']]); });
ADDF5('S3-94', ()=>{ const a=rnd(8,25), b=rnd(101,349)/100; const p=+(a*b).toFixed(2); if(p%1===0) return null; const fl=Math.floor(p);
  return W5f(`□ 안에 들어갈 수 있는 자연수 중에서 가장 큰 수는?<br><span class="nw">□ &lt; ${a} × ${b}</span>`,fl,[[fl+1,'N5-16'],[Math.floor(a*b*10),'N5-07'],[a,null]],'',`${a} × ${b} = ${p}`); });
ADDF5('S3-95', ()=>{ const W=rnd(30,80)/10, H=rnd(3,8), kw=rndPick(1.2,1.5,1.1), kh=rndPick(0.8,0.5,0.9); const A=+((W*kw)*(H*kh)).toFixed(4);
  return MC5(`가로가 ${W} m, 세로가 ${H} m인 직사각형 텃밭이 있어요. 가로를 ${kw}배로 늘이고 세로를 ${kh}배로 줄이면 텃밭의 넓이는 몇 m²일까요?`,'',`${A} m²`,[[`${+(W*H).toFixed(2)} m²`,null],[`${+((W+kw)*(H-kh)).toFixed(2)} m²`,'N5-05'],[`${+(A*10).toFixed(3)} m²`,'N5-07']]); });

/* ===== 5-2 직육면체 ===== */
ADDF5('S6-56', ()=>{ const a=rnd(3,12), b=rnd(3,12), h=rnd(2,10); const S=4*(a+b+h);
  return W5f(`가로 ${a} cm, 세로 ${b} cm인 직육면체의 모든 모서리 길이의 합이 ${S} cm예요. 높이는 몇 cm일까요?`.replace(/(\d+) cm예요/,(s,v)=>`${v} cm${f5b(v)?'이에요':'예요'}`),h,[[S-a-b,'G5-13'],[(S-2*(a+b))%2===0?(S-2*(a+b))/2:null,'G5-13'],[S/4,null]],'cm','같은 길이의 모서리가 4개씩 있어요. (가로 + 세로 + 높이) × 4 = 모서리 합'); });
ADDF5('S6-57', MT([
  ['직육면체에서 색칠한 한 면이 밑면일 때, 다른 밑면은 어느 면일까요?','색칠한 면과 마주 보는(평행한) 면',[['색칠한 면과 맞닿은 면','G5-06'],['가장 넓은 면',null],['겨냥도에서 보이지 않는 아무 면',null]]],
  ['직육면체에서 한 밑면과 수직으로 만나는 옆면은 모두 몇 개일까요?','4개',[['2개','G5-06'],['5개',null],['6개',null]]],
  ['직육면체를 설명한 것으로 틀린 것은?','한 면과 수직으로 만나는 면은 모두 3개예요',[['마주 보는 두 면은 서로 평행해요',null],['한 꼭짓점에서 만나는 면은 모두 3개예요',null],['한 면과 평행한 면은 1개예요',null]]]]));

/* ===== 5-2 평균과 가능성 ===== */
ADDF5('S4-14', ()=>{ const base=rnd(18,30), ds=shuffle([0,1,-1,2,-2,3,-3]).slice(0,4); const s=ds.reduce((m,v)=>m+v,0); const last=-s; if(Math.abs(last)>4) return null; const all=[...ds,last].map(d=>base+d);
  return W5f(`반별 학생 수예요: ${all.join('명, ')}명. ${base}명을 기준으로 많은 반은 덜고 적은 반은 채워 고르게 하면 평균은 몇 명일까요?`,base,[[Math.max(...all),null],[Math.round((Math.max(...all)+Math.min(...all))/2)!==base?Math.round((Math.max(...all)+Math.min(...all))/2):null,'D5-02'],[all.reduce((m,v)=>m+v,0),'D5-04']],'명',`${base}명보다 많은 수와 적은 수를 짝지어 보세요. 더한 것과 뺀 것이 같아요.`); });
ADDF5('S4-16', ()=>{ const names=['행복','마음','맛나','또와']; const p=names.map(()=>rndPick(4000,5000,6000,7000,8000,3000)); const avg=p.reduce((m,v)=>m+v,0)/4; if(avg%100) return null; const hi=names.filter((n,i)=>p[i]>avg); if(!hi.length||hi.length>2) return null;
  const vis=`<div style="font-size:1rem">${names.map((n,i)=>`${n} ${p[i]}원`).join(' · ')}</div>`; const ans=hi.join(', ');
  const lo=names.filter((n,i)=>p[i]<avg).join(', '); const mx=names[p.indexOf(Math.max(...p))];
  const o=MC5('튀김 1인분의 가격이 평균보다 비싼 가게를 모두 고르세요.',vis,ans,[[lo||null,null],[mx!==ans?mx:null,'D5-04'],[names.join(', '),null]]); if(o) o.hint=`평균 = (${p.join(' + ')}) ÷ 4 = ${avg}원`; return o; });
ADDF5('S4-16', ()=>{ const cls=['1반','2반','3반','4반']; const n=cls.map(()=>rnd(16,24)); const per=cls.map(()=>rnd(3,8)); const tot=n.map((v,i)=>v*per[i]); const mx=per.indexOf(Math.max(...per)); if(per.filter(v=>v===per[mx]).length>1) return null; const tmx=tot.indexOf(Math.max(...tot)); if(tmx===mx) return null;
  const vis=`<div style="font-size:1rem;line-height:1.7">${cls.map((c,i)=>`${c}: ${n[i]}명, 수집량 ${tot[i]} kg`).join('<br>')}</div>`;
  const o=MC5('한 학생당 재활용품 수집량이 가장 많은 반은?',vis,cls[mx],[[cls[tmx],'D5-04'],...cls.filter((c,i)=>i!==mx&&i!==tmx).map(c=>[c,null])]); if(o) o.hint='반마다 (수집량) ÷ (학생 수)로 평균을 구해 비교해요.'; return o; });
ADDF5('S4-18', ()=>{ const it=rndPick(['하트','곰','별'],['딸기','포도','사과'],['빨강','파랑','노랑']); const c=shuffle([5,3,4,6,2]).slice(0,3); if(new Set(c).size<3) return null;
  const ord=[0,1,2].sort((x,y)=>c[x]-c[y]); const lab=['㉠','㉡','㉢']; const ans=ord.map(i=>lab[i]).join(', '), rev=[...ord].reverse().map(i=>lab[i]).join(', ');
  const vis=`<div style="text-align:left;font-size:1rem;line-height:1.7">봉지에 ${it[0]} ${c[0]}개, ${it[1]} ${c[1]}개, ${it[2]} ${c[2]}개가 들어 있어요.<br>${lab.map((l,i)=>`${l} 꺼낸 것이 ${it[i]}일 가능성`).join('<br>')}</div>`;
  return MC5('하나를 꺼낼 때, 일이 일어날 가능성이 낮은 것부터 차례로 쓴 것은?',vis,ans,[[rev,'D5-07'],['㉠, ㉡, ㉢'!==ans&&'㉠, ㉡, ㉢'!==rev?'㉠, ㉡, ㉢':null,'D5-05'],[[ord[1],ord[0],ord[2]].map(i=>lab[i]).join(', '),null]]); });
window.F5={f:f5f};
