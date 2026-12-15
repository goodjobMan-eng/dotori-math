
/* ===== fill4.js — 4학년 문제지(4-1·4-2 기본 문제 12단원)와 대조해 앱에 없던 문제 종류 (12/13) ===== */
const f4b=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); return d==='0'||'013678'.includes(d); };
const J4f=(s,a,b)=>`${s}${f4b(s)?a:b}`;
const f4g=(a,b)=>b?f4g(b,a%b):a;
const f4mix=(n,d)=>{ const w=Math.floor(n/d), r=n%d; if(!w) return `${d}분의 ${r}`; if(!r) return String(w); return `${w}${/[2459]$/.test(String(w))?'와':'과'} ${d}분의 ${r}`; };   // 약분하지 않음(4학년)
const ADDF4=(ep,...gs)=>ADD(ep,...gs.map(f=>{ const g=()=>{ for(let i=0;i<40;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT([['10000은 1000이 몇 개인 수일까요?','10개',[['100개','N4-07'],['1개',null]]]])(); }; (window.__F4=window.__F4||[]).push([ep,g]); return g; }));
const W4f=(q,ans,wr,post,hint,vis)=>{ const o=WM(q,vis||'',ans,wr.filter(w=>w[0]!=null&&String(w[0])!==String(ans)&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };
const MC4f=(q,vis,ans,wr)=>{ const seen=new Set([String(ans)]), w=[]; for(const x of wr){ if(x[0]==null) continue; const s=String(x[0]); if(seen.has(s)) continue; seen.add(s); w.push(x); } if(w.length<2) return null; return MC(q,vis,ans,w.slice(0,3)); };
const P4=['일','십','백','천','만','십만','백만','천만','억'];
const K4=['㉠','㉡','㉢','㉣'];

/* ===== 4-1 큰 수 ===== */
ADDF4('S3-41', ()=>{ const d=rnd(1,9); const hi=rnd(5,7), lo=rnd(1,hi-2); const digs=[...Array(8)].map(()=>rnd(0,9)); digs[0]=rnd(1,9); if(digs[0]===d) digs[0]=d%9+1;
  for(let i=0;i<8;i++) if(digs[i]===d) digs[i]=(d+1)%10; digs[7-hi]=d; digs[7-lo]=d; if(digs[0]===0) return null; const n=digs.join('');
  const times=10**(hi-lo);
  return MC4f(`${n}에서 숫자 ${d} 두 개 가운데 왼쪽 ${d}가 나타내는 값은 오른쪽 ${d}가 나타내는 값의 몇 배일까요?`.replace(/숫자 (\d) 두/,(s,v)=>`숫자 ${v} 두`),'',`${times}배`,[[`${times/10}배`,'N4-07'],[`${times*10}배`,'N4-07'],[`${hi-lo}배`,'N4-15']]); });
ADDF4('S3-42', ()=>{ const a=rndPick(9950,9990,9900,9500,9000,9999); const diff=10000-a; const t=v=>v>=1000?`${v/1000}천억`.replace('천억','천억'):`${v}억`;
  return MC4f(`1조는 ${a}억보다 얼마만큼 더 큰 수일까요?`,'',`${diff}억`,[[`${diff*10}억`,'N4-07'],[`${diff}만`,'N4-07'],[`${10000-a+1}억`,null]]); });
ADDF4('S3-41', ()=>{ const cards=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,8); const lead=cards.filter(c=>c!==0)[rnd(0,4)]; const rest=cards.filter(c=>c!==lead).sort((x,y)=>y-x); const ans=[lead,...rest].join('');
  const w1=[...cards].sort((x,y)=>y-x).join(''); const w2=[lead,...[...rest].sort((x,y)=>x-y)].join(''); const w3=[lead,...rest.slice(0,6),rest[6]].join(''); const sw=[lead,rest[1],rest[0],...rest.slice(2)].join('');
  return MC4f(`수 카드 ${[...cards].sort((x,y)=>x-y).join(', ')}를 모두 한 번씩만 써서 천만의 자리 숫자가 ${lead}인 가장 큰 여덟 자리 수를 만들면?`,'',ans,[[w1!==ans?w1:null,null],[w2.startsWith('0')?null:w2,'N4-10'],[sw,'N4-09']]); });
ADDF4('S3-41', ()=>{ const mk=len=>{ const d=[rnd(1,9),...[...Array(len-1)].map(()=>rnd(0,9))]; return d.join(''); }; const L=shuffle([7,8,8,9,7]); const nums=L.map(mk); const mdig=s=>s.length>=7?+s[s.length-7]:0;
  const vals=nums.map(mdig); const mx=Math.max(...vals); if(vals.filter(v=>v===mx).length>1) return null; const ans=nums[vals.indexOf(mx)]; const firstBig=nums.reduce((a,b)=>+b[0]>+a[0]?b:a);
  return MC4f('백만의 자리 숫자가 가장 큰 수는 어느 것일까요?','',ans,[[firstBig!==ans?firstBig:null,'N4-09'],...nums.filter(n=>n!==ans&&n!==firstBig).map(n=>[n,null])]); });
ADDF4('S3-39', ()=>{ const n=rndPick(10,20,5,30), p=rndPick(2000,3000,1500,500), q=rndPick(3000,4000,5000); const k=rnd(1,3);
  return MC4f(`식물원 입장료는 학생 ${p}원, 어른 ${q}원이에요. 학생 ${n}명과 어른 ${k}명이 들어가려면 모두 얼마를 내야 할까요?`,'',`${p*n+q*k}원`,[[`${p*n}원`,null],[`${p+q}원`,null],[`${p*n*10+q*k}원`,'N4-07']]); });

/* ===== 4-1 곱셈과 나눗셈 ===== */
ADDF4('S3-45', ()=>{ const a=rnd(121,899), b=rnd(2,9); const p=a*b;
  return MC4f(`${a} × ${b} = ${p}예요. ${a} × ${b*10}은 얼마일까요?`.replace(/= (\d+)예요/,(s,v)=>`= ${v}${f4b(v)?'이에요':'예요'}`).replace(/× (\d+)은 얼마/,(s,v)=>`× ${J4f(v,'은','는')} 얼마`),'',p*10,[[p,'N4-07'],[p*100,'N4-07'],[p+10,null]]); });
ADDF4('S3-45', ()=>{ const k=rnd(12,39), x=rnd(120,499);
  return W4f(`어떤 수에 ${k}를 곱해야 할 것을 잘못하여 더했더니 ${x+k}가 되었어요. 바르게 계산한 값은 얼마일까요?`.replace(/(\d+)를 곱/,(s,v)=>J4f(v,'을','를')+' 곱').replace(/(\d+)가 되/,(s,v)=>J4f(v,'이','가')+' 되'),x*k,[[x,'N5-22'],[(x+k)*k,'N5-21'],[x*k+k,null]],'',`먼저 어떤 수: □ + ${k} = ${x+k}, □ = ${x}. 바르게: ${x} × ${k}`); });
ADDF4('S3-46', ()=>{ const E=[]; for(let i=0;i<20&&E.length<4;i++){ const d=rndPick(20,30,40,50,60,70,80,90), q=rnd(3,9), a=d*q; if(E.some(e=>e[2]===q)) continue; E.push([a,d,q]); } if(E.length<4) return null; const small=rnd(0,1);
  const t=E.reduce((m,e)=>small?(e[2]<m[2]?e:m):(e[2]>m[2]?e:m)); const bigA=E.reduce((m,e)=>small?(e[0]<m[0]?e:m):(e[0]>m[0]?e:m));
  return MC4f(`몫이 가장 ${small?'작은':'큰'} 것은 어느 것일까요?`,'',`${t[0]} ÷ ${t[1]}`,[[bigA!==t?`${bigA[0]} ÷ ${bigA[1]}`:null,'N4-11'],...E.filter(e=>e!==t&&e!==bigA).map(e=>[`${e[0]} ÷ ${e[1]}`,null])]); });
ADDF4('S3-48', ()=>{ const E=[]; for(let i=0;i<30&&E.length<4;i++){ const b=rnd(21,55), q=rnd(4,9), r=rnd(1,b-1); if(E.some(e=>e[3]===r)) continue; E.push([b*q+r,b,q,r]); } if(E.length<4) return null;
  const t=E.reduce((m,e)=>e[3]<m[3]?e:m); const sq=E.reduce((m,e)=>e[2]<m[2]?e:m);
  return MC4f('나머지가 가장 작은 것은 어느 것일까요?','',`${t[0]} ÷ ${t[1]}`,[[sq!==t?`${sq[0]} ÷ ${sq[1]}`:null,'N4-16'],...E.filter(e=>e!==t&&e!==sq).map(e=>[`${e[0]} ÷ ${e[1]}`,null])]); });
ADDF4('S3-48', ()=>{ const two=()=>{ const b=rnd(11,25), q=rnd(10,40); return [b*q,b]; }, one=()=>{ const b=rnd(26,60), q=rnd(2,9); return [b*q,b]; };
  const t=two(); const others=[one(),one(),one()]; if(others.some(o=>o[0]>999)||t[0]>999) return null;
  return MC4f('몫이 두 자리 수인 나눗셈은 어느 것일까요?','',`${t[0]} ÷ ${t[1]}`,others.map(o=>[`${o[0]} ÷ ${o[1]}`,'N4-06'])); });
ADDF4('S3-50', ()=>{ const b=rnd(24,45), q=rnd(10,19), r=rnd(1,b-1), a=b*q+r;
  return MC4f(`리본 한 개를 만드는 데 색 테이프가 ${b} cm 필요해요. 색 테이프 ${a} cm로 만들 수 있는 리본의 수와 남는 테이프의 길이는?`,'',`${q}개, ${r} cm`,[[`${q+1}개, ${b-r} cm`,'N4-12'],[`${r}개, ${q} cm`,'N4-16'],[`${q}개, ${r+1} cm`,null]]); });

/* ===== 4-1 평면도형의 이동 ===== */
const ARR4={0:'↑',90:'→',180:'↓',270:'←'};
ADDF4('S6-24', ()=>{ const res=rndPick(0,90,180,270), ang=rndPick(90,180,270), cw=rnd(0,1); const start=((res-(cw?ang:-ang))%360+360)%360; const wrong=((res+(cw?ang:-ang))%360+360)%360; if(wrong===start) return null;
  return MC4f(`어떤 화살표를 시계 ${cw?'':'반대 '}방향으로 ${ang}°만큼 돌렸더니 ${ARR4[res]}가 되었어요. 처음 화살표는?`,'',ARR4[start],[[ARR4[wrong],'G4-22'],[ARR4[res],null],...[0,90,180,270].filter(v=>v!==start&&v!==wrong&&v!==res).map(v=>[ARR4[v],null])]); });
ADDF4('S6-24', ()=>{ const n=rnd(4,9), cw=rnd(0,1); const tot=(90*n)%360; const nm=tot===0?'처음과 같아요':`시계 ${cw?'':'반대 '}방향으로 ${tot}°만큼 돌린 것과 같아요`;
  return MC4f(`도형을 시계 ${cw?'':'반대 '}방향으로 90°만큼 ${n}번 돌렸어요. 어떻게 될까요?`,'',nm,[[`시계 ${cw?'':'반대 '}방향으로 ${(90*n)>=360?90*n:((tot+90)%360||90)}°만큼 돌린 것과 같아요`,'G4-13'],[tot===0?`시계 ${cw?'':'반대 '}방향으로 90°만큼 돌린 것과 같아요`:'처음과 같아요',null],[`시계 ${cw?'반대 ':''}방향으로 ${tot||90}°만큼 돌린 것과 같아요`,'G4-10']]); });
ADDF4('S6-23', ()=>{ const ds=shuffle([0,1,3,8]).slice(0,3); if(ds[0]===0) return null; const n=ds.join(''); const rev=[...ds].reverse().join('');
  if(rev===n) return null; return MC4f(`숫자 카드 ${n}을 아래쪽으로 뒤집었어요. 뒤집은 카드에 보이는 수는? (0, 1, 3, 8은 위아래로 뒤집어도 모양이 같아요)`.replace(/카드 (\d+)을/,(s,v)=>'카드 '+J4f(v,'을','를')),'',n,[[rev.startsWith('0')?null:rev,'G4-14'],[String(+n+1),null],[n.split('').sort().join('').startsWith('0')?null:n.split('').sort().join(''),null]]); });

/* ===== 4-1 막대그래프 ===== */
ADDF4('S4-10', ()=>{ const it=['피구','축구','달리기','수영','농구']; const small=rnd(2,6), k=rnd(2,5); const v=[small*k, rnd(10,24), rnd(8,20), rnd(6,18), small]; const ix=[2,4];
  const vis=`<div style="font-size:1rem">${it.map((n,i)=>`${n} ${v[i]}명`).join(' · ')}</div>`;
  return MC4f('막대그래프에서 달리기를 좋아하는 학생은 농구를 좋아하는 학생의 몇 배일까요?',vis,`${k}배`,[[`${v[2]-v[4]}배`,null],[`${k+1}배`,null],[`${k*2}배`,null]]); });

/* ===== 4-1 규칙과 관계 ===== */
ADDF4('S5-08', ()=>{ const n=rnd(5,8); const res=s=>{ const k=s+1; return Number('9'.repeat(k))*11; }; const target=res(n);
  const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.7">첫째 99 × 11 = 1089<br>둘째 999 × 11 = 10989<br>셋째 9999 × 11 = 109989<br>넷째 99999 × 11 = 1099989</div>`;
  const names=['','첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째','여덟째','아홉째'];
  return MC4f(`계산 결과가 ${target}이 되는 곱셈식은 몇째일까요?`.replace(/(\d+)이 되/,(s,v)=>J4f(v,'이','가')+' 되'),vis,names[n],[[names[n+1],'R4-03'],[names[n-1],null],[names[Math.min(9,n+2)],null]]); });
ADDF4('S5-08', ()=>{ const n=rnd(5,8); const r=k=>Number('1'.repeat(k)+'2'); const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.7">첫째 108 ÷ 9 = 12<br>둘째 1008 ÷ 9 = 112<br>셋째 10008 ÷ 9 = 1112</div>`;
  const names=['','첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째','여덟째'];
  return MC4f(`${names[n]}에 알맞은 나눗셈식의 계산 결과는 얼마일까요?`,vis,r(n),[[r(n-1),'R4-03'],[r(n+1),null],[Number('1'.repeat(n)+'02'),null]]); });
ADDF4('S5-10', ()=>{ const k=rndPick(2,3,4), b=rnd(2,6), q=rnd(4,12), a=b*q*k; const c=a/k; if(c%1) return null;
  return W4f(`□ 안에 알맞은 수를 써넣으세요.<br><span class="nw">${a} ÷ ${b*k} = ${c} ÷ □</span>`,b,[[b*k*k,'R4-02'],[a/(b*k),'R4-02'],[b+k,null]],'',`${a} ÷ ${b*k} = ${a/(b*k)}. ${c} ÷ □도 ${a/(b*k)}이 되어야 해요.`); });
ADDF4('S5-09', ()=>{ const a=rnd(10,30), b=rnd(10,30), c=rnd(5,25); const d=a+b-c; if(d<=0||c===a||c===b) return null;
  return W4f(`□ 안에 알맞은 수를 써넣으세요.<br><span class="nw">${a} + ${b} = ${c} + □</span>`,d,[[a+b,'R4-02'],[a+b+c,'R4-02'],[Math.abs(c-d)>0?Math.abs(b-c):null,null]],'',`왼쪽은 ${a+b}. 오른쪽도 ${a+b}이 되도록 해요.`); });

/* ===== 4-1 각도 ===== */
ADDF4('S6-47', ()=>{ const real=rndPick(110,115,120,125,130,135,140,95,100,105), d1=rndPick(5,10,15), d2=d1+rndPick(5,10); const s=rnd(0,1); const gA=s?real+d1:real-d1, gB=s?real-d2:real+d2;
  const sw=rnd(0,1), [nA,nB]=sw?['혜리','유리']:['유리','혜리'];
  return MC4f(`${nA}는 약 ${gA}°, ${nB}는 약 ${gB}°로 어림했어요. 각도기로 재었더니 ${real}°였어요. 어림을 더 잘한 사람은?`,'',nA,[[nB,null],['두 사람이 똑같아요',null]]); });
ADDF4('S6-50', ()=>{ const ok=()=>{ const a=rnd(20,100), b=rnd(20,150-a); return [a,b,180-a-b]; }; const bad=(()=>{ const a=rnd(20,100), b=rnd(20,120), c=rnd(20,100); return a+b+c===180?null:[a,b,c]; })(); if(!bad) return null;
  const s=x=>x.map(v=>v+'°').join(', '); const o=[ok(),ok(),ok()]; if(o.some(t=>t[2]<=0)) return null;
  return MC4f('삼각형의 세 각의 크기로 알맞지 않은 것은 어느 것일까요?','',s(bad),o.map(t=>[s(t),'G4-23'])); });
ADDF4('S6-49', ()=>{ const mk=()=>{ const op=rnd(0,1), a=rnd(10,90)+(op?20:0), b=rnd(5,op?a-5:80); return op?[`${a}° − ${b}°`,a-b]:[`${a}° + ${b}°`,a+b]; }; const E=[mk(),mk(),mk(),mk()]; if(new Set(E.map(e=>e[1])).size<4) return null;
  const ord=[0,1,2,3].sort((x,y)=>E[y][1]-E[x][1]); const ans=ord.map(i=>K4[i]).join(', '); const asc=[...ord].reverse().map(i=>K4[i]).join(', ');
  const vis=`<div style="text-align:left;font-size:1.05rem;line-height:1.7">${E.map((e,i)=>`${K4[i]} ${e[0]}`).join('<br>')}</div>`;
  return MC4f('각도의 합 또는 차가 큰 것부터 차례로 기호를 쓴 것은?',vis,ans,[[asc,null],['㉠, ㉡, ㉢, ㉣'!==ans?'㉠, ㉡, ㉢, ㉣':null,null],[[ord[1],ord[0],ord[2],ord[3]].map(i=>K4[i]).join(', '),null]]); });

/* ===== 4-2 분수의 덧셈과 뺄셈 ===== */
ADDF4('S3-51', ()=>{ const E=[]; const d0=rnd(7,13); const a0=rnd(1,d0-1); E.push([d0,a0,d0-a0,1]); for(let i=0;i<10&&E.length<4;i++){ const d=rnd(7,13), a=rnd(1,d-2), b=rnd(1,d-1-a); if(a+b!==d) E.push([d,a,b,0]); }
  if(E.length<4) return null; const t=E[0], fs=e=>`${e[0]}분의 ${e[1]} + ${e[0]}분의 ${e[2]}`;
  return MC4f('두 수의 합이 1인 것은 어느 것일까요?','',fs(t),E.slice(1).map(e=>[fs(e),'N4-04'])); });
ADDF4('S3-52', ()=>{ const d=rnd(7,13), a=rnd(d+1,2*d-1), k=rnd(d+1,2*d); const sum=a+k;
  return MC4f(`두 분수의 합을 대분수로 나타내면?<br>· 분모가 ${d}이고 분자가 ${a}인 수<br>· ${d}분의 1이 ${k}개인 수`,'',f4mix(sum,d),[[`${d}분의 ${sum}`,'N4-26'],[f4mix(sum,d*2),'N4-04'],[f4mix(sum+1,d),null]]); });
ADDF4('S3-55', ()=>{ const W=rnd(3,6), d=rnd(5,9), w2=rnd(1,W-2), n2=rnd(1,d-1); const ok=(W*d)-(w2*d+n2); const wrong=(W-w2)*d+n2;
  const vis=`<div style="font-size:1.1rem">${W} − ${f4mix(w2*d+n2,d)} = ${W-w2} + ${d}분의 ${n2} = ${f4mix(wrong,d)}</div>`;
  return MC4f('잘못 계산한 식이에요. 바르게 계산한 값은?',vis,f4mix(ok,d),[[f4mix(wrong,d),'N4-25'],[f4mix(ok+d,d),'N4-27'],[f4mix(ok-1>0?ok-1:ok+1,d),null]]); });
ADDF4('S3-55', ()=>{ const d=rnd(5,9), sub=rnd(d+1,3*d-1), x=rnd(2*d+1,5*d); const wr=x+sub, ok=x-sub; if(ok<=0) return null;
  return MC4f(`어떤 수에서 ${f4mix(sub,d)}를 빼야 할 것을 잘못하여 더했더니 ${f4mix(wr,d)}이 되었어요. 바르게 계산한 값은?`,'',f4mix(ok,d),[[f4mix(x,d),'N5-22'],[f4mix(wr+sub,d),'N5-21'],[f4mix(wr,d),null]]); });
ADDF4('S3-53', ()=>{ const d=rnd(9,15), a=rnd(2,d-1), W=rnd(2,4); const ans=W*d-a;
  return MC4f(`★에 알맞은 수는 얼마일까요?<br><span class="nw">${d}분의 ${a} + ★ = ${W}</span>`,'',f4mix(ans,d),[[f4mix(W*d+a,d),'N5-21'],[f4mix(ans-d,d),'N4-27'],[`${d}분의 ${d-a}`,null]]); });

/* ===== 4-2 삼각형 ===== */
ADDF4('S6-28', ()=>{ const s=rnd(5,12), b=rnd(3,2*s-1); const P=2*s+b; if(P%3||b===s) return null;
  return W4f(`두 변이 ${s} cm, 나머지 한 변이 ${b} cm인 이등변삼각형과 세 변의 길이의 합이 같은 정삼각형이 있어요. 정삼각형의 한 변은 몇 cm일까요?`,P/3,[[(s+b)%3===0?(s+b)/3:null,'G4-02'],[P,null],[P/3+1,null]],'cm',`이등변삼각형의 둘레: ${s} + ${s} + ${b} = ${P}`); });
ADDF4('S6-28', ()=>{ const top=rndPick(30,40,50,20,80,100), base=(180-top)/2;
  return W4f(`이등변삼각형 모양 옷걸이에서 크기가 다른 한 각이 ${top}°예요. 크기가 같은 두 각 가운데 한 각과 ${top}°의 차는 몇 도일까요?`,Math.abs(base-top),[[180-top,'G4-18'],[base,null],[Math.abs(180-2*top),null]],'°',`같은 두 각은 (180° − ${top}°) ÷ 2 = ${base}°`); });

/* ===== 4-2 소수의 덧셈과 뺄셈 ===== */
ADDF4('S3-59', ()=>{ const base=rnd(101,989)/100; const s=x=>String(+x.toFixed(4)); const opts=[[`${s(base*10)}의 10분의 1`,1],[`${s(base*100)}의 100분의 1`,1],[`${s(base/10)}의 10배`,1],[`${s(base*1000)}의 1000분의 1`,1]];
  const wrong=rndPick([`${s(base*100)}의 10분의 1`,'N4-14'],[`${s(base/10)}의 100배`,'N4-14'],[`${s(base*10)}의 100분의 1`,'N4-23']);
  return MC4f('나타내는 수가 다른 하나는 어느 것일까요?','',wrong[0],shuffle(opts).slice(0,3).map(o=>[o[0],wrong[1]])); });
ADDF4('S3-58', ()=>{ const mk=p=>{ const d=[rnd(0,9),rnd(0,9),rnd(0,9),rnd(0,9)].map(v=>v===5?6:v); d[p]=5; return `${d[0]}.${d[1]}${d[2]}${d[3]}`; }; const ps=shuffle([0,1,2,3]); const nums=ps.map(mk); const small=rnd(0,1);
  const pick=small?nums[ps.indexOf(3)]:nums[ps.indexOf(0)]; const trap=nums.reduce((a,b)=>small?(+b<+a?b:a):(+b>+a?b:a));
  return MC4f(`숫자 5가 나타내는 수가 가장 ${small?'작은':'큰'} 것은 어느 것일까요?`,'',pick,[[trap!==pick?trap:null,'N4-15'],...nums.filter(n=>n!==pick&&n!==trap).map(n=>[n,null])]); });
ADDF4('S3-61', ()=>{ const a=rnd(150,399)/100, c=rnd(105,199); const ans=+(a+c/100).toFixed(2);
  return MC4f(`철사를 민수는 ${a} m 가지고 있고, 수영이는 민수보다 ${c} cm 더 가지고 있어요. 수영이가 가진 철사는 몇 m일까요?`,'',`${ans} m`,[[`${+(a+c).toFixed(2)} m`,'N4-31'],[`${+(a+c/10).toFixed(2)} m`,'N4-31'],[`${+(a+c/1000).toFixed(3)} m`,null]]); });
ADDF4('S3-62', ()=>{ const s=rnd(11,49)/100, x=rnd(150,599)/100; const wr=+(x+s).toFixed(2), ok=+(x-s).toFixed(2);
  return MC4f(`어떤 수에서 ${s}를 빼야 할 것을 잘못하여 더했더니 ${wr}이 되었어요. 바르게 계산한 값은?`.replace(/(\d)를 빼/,(m,v)=>J4f(v,'을','를')+' 빼').replace(/(\d)이 되/,(m,v)=>J4f(v,'이','가')+' 되'),'',String(ok),[[String(x),'N5-22'],[String(+(wr+s).toFixed(2)),'N5-21'],[String(wr),null]]); });
ADDF4('S3-62', ()=>{ const a=rnd(500,999)/100, b=rnd(101,a*100-100)/100; const c=+(a-b).toFixed(2);
  return MC4f(`□ 안에 알맞은 수는 얼마일까요?<br><span class="nw">${a} − □ = ${c}</span>`,'',String(+b.toFixed(2)),[[String(+(a+c).toFixed(2)),'N5-21'],[String(+(b+0.1).toFixed(2)),null],[String(+(b-0.01).toFixed(2)),null]]); });

/* ===== 4-2 사각형 ===== */
ADDF4('S6-20', ()=>{ return MC4f('수직인 선분과 평행한 선분이 모두 있는 알파벳은 어느 것일까요?','','H',[['T','G4-08'],['M',null],['X','G4-08'],['A',null]]); });
ADDF4('S6-30', ()=>{ const a=rnd(4,12), b=rnd(3,12); if(a===b) return null; const P=2*(a+b);
  return W4f(`평행사변형 ㄱㄴㄷㄹ의 네 변의 길이의 합은 ${P} cm예요. 변 ㄱㄴ이 ${a} cm일 때 변 ㄱㄹ은 몇 cm일까요?`.replace(/(\d+) cm예요/,(s,v)=>`${v} cm${f4b(v)?'이에요':'예요'}`),b,[[P-a,null],[(P-a)/3%1?null:(P-a)/3,null],[P/2,'G4-05']],'cm',`마주 보는 변의 길이가 같아요: (${a} + □) × 2 = ${P}`); });
ADDF4('S6-30', ()=>{ const t=rndPick(50,60,65,70,75,110,120,130);
  return W4f(`마름모의 한 각이 ${t}°예요. 이 각과 이웃한 각 ㉠은 몇 도일까요?`,180-t,[[t,'G4-05'],[360-t,null],[90,null]],'°','마름모에서 이웃한 두 각의 합은 180°예요.'); });

/* ===== 4-2 꺾은선그래프 ===== */
ADDF4('S4-12', ()=>{ const lo=rnd(30,80)*10, vals=[...Array(5)].map(()=>lo+rnd(0,12)*10); const mn=Math.min(...vals); const cut=Math.floor(mn/100)*100;
  return MC4f(`연도별 사과 생산량이 ${vals.join(', ')} kg이에요. 꺾은선그래프에서 물결선을 넣기에 가장 알맞은 곳은?`,'',`0 kg과 ${cut} kg 사이`,[[`${cut} kg과 ${Math.max(...vals)} kg 사이`,'D4-02'],[`0 kg과 ${mn} kg 위`,null],['물결선을 넣지 않아요',null]]); });
ADDF4('S4-11', ()=>{ const a=rnd(140,160)*100, d=rndPick(-200,-400,200,400), b=a+d; const mid=(a+b)/2; const y=rnd(2020,2023);
  return MC4f(`${y}년 1월 인구는 ${a}명, ${y+1}년 1월 인구는 ${b}명이에요. 꺾은선그래프로 볼 때 ${y}년 7월 인구는 약 몇 명이었을까요?`,'',`약 ${mid}명`,[[`약 ${a}명`,null],[`약 ${b}명`,null],[`약 ${a+b}명`,null]]); });

/* ===== 4-2 다각형 ===== */
ADDF4('S6-32', ()=>{ const NM={5:'오각형',6:'육각형',7:'칠각형',8:'팔각형',9:'구각형',10:'십각형'}; const a=rnd(5,10), b=rnd(5,10);
  return W4f(`㉠과 ㉡의 합은 얼마일까요?<br>㉠ ${NM[a]}의 변의 수 &nbsp; ㉡ ${NM[b]}의 꼭짓점의 수`,a+b,[[a+b-2,'G4-06'],[a*b,null],[a+b+2,null]],'개','다각형의 변의 수와 꼭짓점의 수는 같아요.'); });
ADDF4('S6-32', ()=>{ const n=rndPick(5,6,8,9,10), S=(n-2)*180; const NM={5:'정오각형',6:'정육각형',8:'정팔각형',9:'정구각형',10:'정십각형'};
  return W4f(`${NM[n]}의 모든 각의 크기의 합은 ${S}°예요. 한 각의 크기는 몇 도일까요?`,S/n,[[S/(n-1),'G4-06'],[(S/(n+1))%1?null:S/(n+1),'G4-06'],[180,null]],'°','정다각형은 모든 각의 크기가 같아요.'); });
ADDF4('S6-32', ()=>{ const NM={4:'사각형',5:'오각형',6:'육각형',7:'칠각형',8:'팔각형'}; const ns=shuffle([4,5,6,7,8]).slice(0,3); const dg=n=>n*(n-3)/2; const ord=[0,1,2].sort((x,y)=>dg(ns[y])-dg(ns[x])); const lab=['㉠','㉡','㉢'];
  const vis=`<div style="font-size:1.05rem">${ns.map((n,i)=>`${lab[i]} ${NM[n]}`).join(' &nbsp; ')}</div>`; const ans=ord.map(i=>lab[i]).join(', ');
  return MC4f('그을 수 있는 대각선의 수가 많은 도형부터 차례로 쓴 것은?',vis,ans,[[[...ord].reverse().map(i=>lab[i]).join(', '),'G4-19'],['㉠, ㉡, ㉢'!==ans&&'㉠, ㉡, ㉢'!==[...ord].reverse().map(i=>lab[i]).join(', ')?'㉠, ㉡, ㉢':null,null],[[ord[1],ord[0],ord[2]].map(i=>lab[i]).join(', '),null]]); });
window.F4={mix:f4mix};
