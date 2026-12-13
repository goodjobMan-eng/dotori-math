
/* ===== new4.js — 4학년 문제지(4-1·4-2 전 단원)와 맞대어 개념 수업이 없던 3편 (12/13) =====
   S3-117 가로등은 몇 개?(간격과 개수, 4-1 곱셈과 나눗셈) · S3-118 나눗셈을 확인해요(확인식·나머지의 크기)
   S5-22 수의 배열에서 규칙 찾기(4-1 규칙과 관계: 오른쪽·아래 규칙이 다른 표, 곱·나눗셈으로 변하는 배열) */
EPS36['S3-117']=['가로등은 몇 개?','간격 수와 개수(길·둥근 길·자르기)'];
EPS36['S3-118']=['나눗셈을 확인해요','확인식·나머지는 나누는 수보다 작게'];
EPS36['S5-22']=['수의 배열에서 규칙 찾기','오른쪽·아래 규칙, 곱하고 나누는 배열'];
['S3-117','S3-118','S5-22'].forEach(e=>{ G36[e]=G36[e]||[]; });
try{ if(typeof TIP_EP!=='undefined') Object.assign(TIP_EP,{
  'S3-117':'곧은 길의 처음부터 끝까지 세우면 (간격 수) + 1개, 둥근 길은 처음과 끝이 만나서 (간격 수)만큼이에요. 간격 수 = 길이 ÷ 간격.',
  'S3-118':'(나누는 수) × (몫) + (나머지) = (나누어지는 수)로 확인해요. 나머지는 언제나 나누는 수보다 작아야 해요.',
  'S5-22':'수 배열은 오른쪽(→)과 아래(↓)의 규칙을 따로 찾아요. 차이가 일정하지 않으면 곱하거나 나누어 보세요.'}); }catch(e){}
{ const put=(title,ep,after,first)=>{ const u=UNITS36.find(u=>u.title===title); if(!u||u.eps.includes(ep)) return; if(first){ u.eps.unshift(ep); return; } const k=after?u.eps.indexOf(after):-1; if(k>=0) u.eps.splice(k+1,0,ep); else u.eps.push(ep); };
  put('4-1 곱셈과 나눗셈','S3-118','S3-48'); put('4-1 곱셈과 나눗셈','S3-117','S3-50'); put('4-1 규칙 찾기','S5-22',null,true); }
Object.assign(MIS,{
'N4-29':['간격 수를 그대로 개수로 셈(곧은 길은 +1, 둥근 길은 그대로임을 놓침)','곧은 길 처음부터 끝까지: 간격 수 + 1. 둥근 길: 간격 수와 같아요. 자르는 횟수는 조각 수 − 1.'],
'N4-30':['나머지가 나누는 수보다 크거나 같아도 된다고 봄(확인식에서 나머지를 빼먹음)','나머지는 나누는 수보다 작아야 해요. 확인: (나누는 수) × (몫) + (나머지)'],
'N4-31':['단위가 다른 길이를 단위를 맞추지 않고 더함','m와 cm처럼 단위가 다르면 먼저 같은 단위로 바꾸어요. 145 cm = 1.45 m'],
'R4-04':['수 배열표에서 한 방향의 규칙을 다른 방향에도 그대로 씀','오른쪽(→)과 아래(↓)의 규칙을 따로 찾아요.'],
'G4-22':['돌리거나 뒤집은 결과에서 처음 도형을 찾을 때 같은 방향으로 돌림','처음 도형은 거꾸로! 시계 방향으로 돌렸다면 시계 반대 방향으로 되돌려요.'],
'G4-23':['세 각의 합이 180°가 아닌 세 각도 삼각형이 된다고 봄','삼각형의 세 각을 더하면 언제나 180°예요. 더해 보고 확인해요.']});
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['N4-29',[['C11',.9]]],['N4-30',[['C11',.9]]],['N4-31',[['C20',.8]]],['R4-04',[['RC01',.9]]],['G4-22',[['GC07',.9]]],['G4-23',[['GC06',.9]]]); }catch(e){}
try{ if(typeof CPL!=='undefined'){ const ad=(c,e)=>{ if(CPL[c]&&!CPL[c].includes(e)) CPL[c].push(e); }; ad('C11','S3-117'); ad('C11','S3-118'); ad('RC01','S5-22'); } }catch(e){}

const n4bat=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); return d==='0'||'013678'.includes(d); };
const J4n=(s,a,b)=>`${s}${n4bat(s)?a:b}`;
const ADD4=(ep,fb,...gs)=>ADD(ep,...gs.map(f=>()=>{ for(let i=0;i<40;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT(fb)(); }));
const W4=(q,ans,wr,post,hint,vis)=>{ const o=WM(q,vis||'',ans,wr.filter(w=>w[0]!=null&&String(w[0])!==String(ans)&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };
const MC4=(q,vis,ans,wr)=>{ const seen=new Set([String(ans)]), w=[]; for(const x of wr){ if(x[0]==null) continue; const s=String(x[0]); if(seen.has(s)) continue; seen.add(s); w.push(x); } if(w.length<2) return null; return MC(q,vis,ans,w.slice(0,3)); };

/* ---------- S3-117 가로등은 몇 개? ---------- */
const FB117=[['길이 20 m인 길의 처음부터 끝까지 5 m 간격으로 깃발을 꽂으면 깃발은 몇 개?','5개',[['4개','N4-29'],['3개',null]]]];
ADD4('S3-117',FB117, ()=>{ const d=rndPick(5,10,15,20,25,12,8), n=rnd(4,30), L=d*n;
  return W4(`길이가 ${L} m인 길 한쪽에 처음부터 끝까지 ${d} m 간격으로 가로등을 세우려고 해요. 가로등은 몇 개 필요할까요?`,n+1,[[n,'N4-29'],[n-1,null],[n+2,null]],'개',`간격 수는 ${L} ÷ ${d} = ${n}. 처음에도 하나 세우니까 ${n} + 1이에요.`); });
ADD4('S3-117',FB117, ()=>{ const d=rndPick(4,5,6,8,10), n=rnd(4,15), L=d*n;
  return W4(`길이가 ${L} m인 길 양쪽에 처음부터 끝까지 ${d} m 간격으로 나무를 심으려고 해요. 나무는 모두 몇 그루 필요할까요?`,(n+1)*2,[[n*2,'N4-29'],[n+1,null],[n*2+1,'N4-29']],'그루',`한쪽에 ${n} + 1 = ${n+1}그루, 양쪽이니까 2배예요.`); });
ADD4('S3-117',FB117, ()=>{ const d=rndPick(3,4,5,6,8), n=rnd(6,20), L=d*n;
  return W4(`둘레가 ${L} m인 둥근 연못 가장자리에 ${d} m 간격으로 의자를 놓으려고 해요. 의자는 몇 개 필요할까요?`,n,[[n+1,'N4-29'],[n-1,null],[L,null]],'개',`둥근 길은 처음과 끝이 만나요. 간격 수 ${L} ÷ ${d} = ${n}개만큼 놓아요.`); });
ADD4('S3-117',FB117, ()=>{ const d=rndPick(3,5,6,10,12), n=rnd(5,20);
  return W4(`곧은 길에 나무 ${n}그루를 ${d} m 간격으로 처음부터 끝까지 심었어요. 첫째 나무에서 마지막 나무까지의 거리는 몇 m일까요?`,(n-1)*d,[[n*d,'N4-29'],[(n+1)*d,null],[n+d,null]],'m',`나무가 ${n}그루면 간격은 ${n} − 1 = ${n-1}개예요.`); });
ADD4('S3-117',FB117, ()=>{ const d=rndPick(10,20,25,30,50), n=rnd(3,12), L=d*n;
  return W4(`길이가 ${L} cm인 통나무를 ${d} cm씩 똑같이 자르려고 해요. 몇 번 잘라야 할까요?`,n-1,[[n,'N4-29'],[n+1,null],[L/10,null]],'번',`조각은 ${L} ÷ ${d} = ${n}조각. 자르는 횟수는 조각 수보다 1 작아요.`); });
ADD4('S3-117',FB117, ()=>{ const d=rndPick(5,6,8,10), n=rnd(5,15), L=d*n;
  return W4(`길이가 ${L} m인 다리의 양 끝에는 이미 기둥이 있어요. 그 사이에 ${d} m 간격으로 기둥을 더 세우려면 몇 개를 더 세워야 할까요?`,n-1,[[n+1,'N4-29'],[n,'N4-29'],[n-2,null]],'개',`간격 수 ${n}개에서 양 끝 기둥 2개를 빼면, 새로 세울 기둥은 ${n} + 1 − 2개예요.`); });
ADD4('S3-117',FB117, MT([
  ['곧은 길의 처음부터 끝까지 같은 간격으로 가로등을 세울 때 가로등 수는?','간격 수보다 1 많아요',[['간격 수와 같아요','N4-29'],['간격 수보다 1 적어요',null],['간격 수의 2배예요',null]]],
  ['둥근 호수 둘레에 같은 간격으로 깃발을 꽂을 때 깃발 수는?','간격 수와 같아요',[['간격 수보다 1 많아요','N4-29'],['간격 수보다 1 적어요',null],['둘레와 같아요',null]]]]));

/* ---------- S3-118 나눗셈을 확인해요 ---------- */
const FB118=[['나눗셈의 나머지는 어떤 수보다 작아야 할까요?','나누는 수',[['몫','N4-30'],['나누어지는 수',null]]]];
ADD4('S3-118',FB118, ()=>{ const b=rnd(12,48), q=rnd(3,25), r=rnd(1,b-1), a=b*q+r;
  return MC4(`${a} ÷ ${b} = ${q} … ${r}을 확인하는 식으로 알맞은 것은?`.replace(/… (\d+)을/,(s,v)=>'… '+J4n(v,'을','를')),'',`${b} × ${q} + ${r} = ${a}`,[[`${b} × ${q} = ${a}`,'N4-30'],[`${b} × ${r} + ${q} = ${a}`,null],[`${q} × ${r} + ${b} = ${a}`,null]]); });
ADD4('S3-118',FB118, ()=>{ const b=rnd(12,30), q=rnd(5,20), r=rnd(1,b-1), a=b*q+r; const r2=r+b;
  const o=MC4(`도토가 ${a} ÷ ${b}를 계산해서 몫 ${q-1}, 나머지 ${r2}라고 했어요. 바르게 고친 것은?`.replace(/(\d+)를 계산/,(s,v)=>J4n(v,'을','를')+' 계산'),'',`몫 ${q}, 나머지 ${r}`,[[`몫 ${q-1}, 나머지 ${r2}`,'N4-30'],[`몫 ${q+1}, 나머지 ${r}`,null],[`몫 ${q}, 나머지 ${r2}`,'N4-30']]); if(o) o.hint=`나머지 ${r2}는 나누는 수 ${b}보다 커요. 몫을 1 크게 해요.`; return o; });
ADD4('S3-118',FB118, ()=>{ const b=rnd(12,45), q=rnd(5,25), mx=b*q+b-1;
  return W4(`나머지가 가장 큰 수가 되도록 할 때, □ 안에 알맞은 수는 얼마일까요?<br><span class="nw">□ ÷ ${b} = ${q} … ★</span>`,mx,[[b*q+b,'N4-30'],[b*q,null],[b*q+b-2,null]],'',`가장 큰 나머지는 ${b} − 1 = ${b-1}. □ = ${b} × ${q} + ${b-1}`); });
ADD4('S3-118',FB118, ()=>{ const b=rnd(6,15); const no=rndPick(b,b+1,b+3); const yes=shuffle([...Array(b-1)].map((_,i)=>i+1)).slice(0,3);
  return MC4(`어떤 수를 ${J4n(b,'으로','로')} 나누었을 때 나머지가 될 수 없는 수는?`,'',no,yes.map(v=>[v,'N4-30'])); });
ADD4('S3-118',FB118, ()=>{ const b=rnd(12,40), q=rnd(4,30), r=rnd(1,b-1), a=b*q+r;
  return W4(`어떤 수를 ${J4n(b,'으로','로')} 나누었더니 몫이 ${q}, 나머지가 ${r}였어요. 어떤 수는 얼마일까요?`.replace(/나머지가 (\d+)였/,(s,v)=>`나머지가 ${v}${n4bat(v)?'이었':'였'}`),a,[[b*q,'N4-30'],[b*q-r,null],[b*r+q,null]],'',`(나누는 수) × (몫) + (나머지) = ${b} × ${q} + ${r}`); });
ADD4('S3-118',FB118, ()=>{ const b=rnd(16,40), q=rnd(12,30), r=rnd(1,b-1), a=b*q+r; if(a>999) return null;
  const o=MC4(`${a} ÷ ${b}를 계산하는데 몫을 ${q-1}로 하니 나머지가 ${r+b}가 되었어요. 바른 몫과 나머지는?`.replace(/(\d+)를 계산/,(s,v)=>J4n(v,'을','를')+' 계산').replace(/몫을 (\d+)로/,(s,v)=>'몫을 '+J4n(v,'으로','로')).replace(/나머지가 (\d+)가 되/,(s,v)=>'나머지가 '+J4n(v,'이','가')+' 되'),'',`${q} … ${r}`,[[`${q-1} … ${r+b}`,'N4-30'],[`${q+1} … ${r}`,null],[`${q} … ${r+b}`,'N4-30']]); if(o) o.hint='나머지가 나누는 수보다 크면, 몫을 1 크게 하고 나머지에서 나누는 수를 빼요.'; return o; });
ADD4('S3-118',FB118, MT([
  ['나눗셈을 바르게 했는지 확인하는 방법은?','나누는 수 × 몫 + 나머지 = 나누어지는 수',[['나누는 수 × 몫 = 나누어지는 수','N4-30'],['몫 × 나머지 = 나누는 수',null],['나누어지는 수 − 몫 = 나머지',null]]],
  ['□ ÷ 9 = 7 … ★에서 ★이 될 수 있는 가장 큰 수는?','8',[['9','N4-30'],['7',null],['6',null]]]]));

/* ---------- S5-22 수의 배열에서 규칙 찾기 ---------- */
const FB522=[['5, 10, 20, 40 다음에 올 수는?','80',[['45','R4-01'],['60',null]]]];
const grid4=(rows,mark)=>`<table style="margin:6px auto;border-collapse:collapse;font-size:1.15rem">${rows.map((r,i)=>`<tr>${r.map((v,j)=>`<td style="border:2px solid #c9b48a;padding:4px 9px;min-width:2.6em;text-align:center;${mark&&mark[0]===i&&mark[1]===j?'color:#d33;font-weight:700':''}">${v}</td>`).join('')}</tr>`).join('')}</table>`;
ADD4('S5-22',FB522, ()=>{ const a=rnd(1,9)*100+rnd(1,5), dr=rndPick(1,2,5,10,15,20), dd=rndPick(100,200,1000,10); if(dr===dd) return null;
  const R=3, C=4, ri=rnd(1,2), ci=rnd(1,3); const cell=(i,j)=>a+i*dd+j*dr; const rows=[...Array(R)].map((_,i)=>[...Array(C)].map((_,j)=>(i===ri&&j===ci)?'●':cell(i,j)));
  return W4('수 배열표의 규칙을 찾아 ●에 알맞은 수를 구하세요.',cell(ri,ci),[[a+ri*dr+ci*dr,'R4-04'],[a+ri*dd+ci*dd,'R4-04'],[cell(ri,ci)+dr,null]],'','오른쪽(→)으로 몇씩, 아래(↓)로 몇씩 변하는지 따로 찾아요.',grid4(rows,[ri,ci])); });
ADD4('S5-22',FB522, ()=>{ const k=rndPick(2,3,4), s=rnd(1,5); const seq=[s,s*k,s*k*k,s*k*k*k]; const nx=s*k**4; const dLast=seq[3]-seq[2];
  return MC4(`규칙을 찾아 다음에 올 수를 구하세요.<br><span class="nw">${seq.join(', ')}, □</span>`,'',nx,[[seq[3]+dLast,'R4-01'],[seq[3]+(seq[1]-seq[0]),'R4-03'],[seq[3]*2!==nx?seq[3]*2:seq[3]*5,null]]); });
ADD4('S5-22',FB522, ()=>{ const k=rndPick(2,3), n=rnd(3,4); let v=k**(n+1)*rnd(1,3); const seq=[v]; for(let i=0;i<3;i++){ v/=k; seq.push(v); } if(seq.some(x=>x%1)) return null; const nx=seq[3]/k; if(nx%1) return null;
  return MC4(`규칙을 찾아 다음에 올 수를 구하세요.<br><span class="nw">${seq.join(', ')}, □</span>`,'',nx,[[seq[3]-(seq[2]-seq[3])>0?seq[3]-(seq[2]-seq[3]):null,'R4-01'],[seq[3]-k,null],[seq[3]*k,null]]); });
ADD4('S5-22',FB522, ()=>{ const s=rnd(50,99)+rndPick(0,100,700), dir=rndPick(-1,1); const seq=[s]; for(let i=1;i<=4;i++) seq.push(seq[i-1]+dir*i); const nx=seq[4]+dir*5;
  return W4(`규칙을 찾아 □ 안에 알맞은 수를 구하세요.<br><span class="nw">${seq.join(', ')}, □</span>`,nx,[[seq[4]+dir*4,'R4-03'],[seq[4]+dir,'R4-03'],[seq[4]+dir*6,null]],'',`차이가 1, 2, 3, 4…씩 ${dir>0?'커져요':'작아져요'}. 다음은 ${dir>0?'+':'−'}5`); });
ADD4('S5-22',FB522, ()=>{ const a=rnd(1,8)*100+rnd(3,9)*10, dd=rndPick(100,200), rowsN=3; const rows=[...Array(rowsN)].map((_,i)=>{ const b=a+i*dd; return [b,b-1,b-3,b-6]; });
  const vis=grid4(rows); return MC4('수 배열에 대한 설명으로 옳은 것은?',vis,`오른쪽(→)으로 1, 2, 3씩 작아지고, 아래(↓)로 ${dd}씩 커져요`,[[`오른쪽(→)으로 1씩 작아지고, 아래(↓)로 ${dd}씩 커져요`,'R4-03'],[`오른쪽(→)으로 1, 2, 3씩 작아지고, 아래(↓)로 ${dd}, ${dd*2}, ${dd*3}씩 커져요`,'R4-04'],[`오른쪽(→)으로 1, 2, 3씩 작아지고, 아래(↓)로 ${dd}씩 작아져요`,null]]); });
ADD4('S5-22',FB522, ()=>{ const k=rndPick(2,3,5), a=rnd(1,4); const rows=[[a,a*k,a*k*k],[a*10,a*10*k,'●']]; const ans=a*10*k*k;
  return W4('수 배열표에서 오른쪽(→)과 아래(↓)의 규칙을 찾아 ●에 알맞은 수를 구하세요.',ans,[[a*10*k+(a*k*k-a*k),'R4-01'],[a*k*k+10,'R4-04'],[a*k*k*k,null]],'',`오른쪽으로 ${k}배씩, 아래로 10배씩이에요.`,grid4(rows,[1,2])); });
ADD4('S5-22',FB522, MT([
  ['수 배열 2, 6, 18, 54, …의 규칙으로 알맞은 것은?','앞의 수에 3을 곱해요',[['앞의 수에 4를 더해요','R4-03'],['앞의 수에 2를 곱해요',null],['차이가 12씩 커져요',null]]],
  ['수 배열표에서 오른쪽(→)으로 1씩, 아래(↓)로 100씩 커질 때, 바로 오른쪽 아래 칸의 수는 지금 칸보다 얼마 커질까요?','101',[['100','R4-04'],['1',null],['200','R4-04']]]]));
window.N4={J:J4n};
