
/* ===== new5.js — 5학년 문제지(5-1·5-2 전 단원)와 맞대어 개념 수업이 없던 3편 (12/13) =====
   S3-114 거꾸로 풀어 어떤 수(5-1 자연수의 혼합 계산) · S3-115 공약수로 나누어 구해요(5-1 약수와 배수)
   S3-116 소수도 어림해요(5-2 수의 범위와 어림하기). 영상이 올라오면 videos_patch.json에 주소만 넣으면 이어진다. */
EPS36['S3-114']=['거꾸로 풀어 어떤 수','어떤 수 구하기·잘못 계산한 식'];
EPS36['S3-115']=['공약수로 나누어 구해요','나눗셈 사다리·곱셈식으로 최대공약수·최소공배수'];
EPS36['S3-116']=['소수도 어림해요','소수의 올림·버림·반올림'];
['S3-114','S3-115','S3-116'].forEach(e=>{ G36[e]=G36[e]||[]; });
try{ if(typeof TIP_EP!=='undefined') Object.assign(TIP_EP,{
  'S3-114':'모르는 수는 □로 놓고 식을 세워요. 한 일을 거꾸로 되짚으며 반대로 계산해요(더했으면 빼고, 곱했으면 나누고). 잘못 계산한 문제는 어떤 수를 구한 뒤 원래 계산을 다시 해요.',
  'S3-115':'두 수를 공약수로 더 나눌 수 없을 때까지 끝까지 나누어요. 왼쪽 수를 모두 곱하면 최대공약수, 왼쪽 수와 맨 아래 수를 모두 곱하면 최소공배수예요.',
  'S3-116':'소수도 자연수처럼! "…자리까지" 나타낼 때는 그 바로 아래 한 자리를 봐요. 올림·버림에서 아랫자리가 모두 0이면 그대로예요.'}); }catch(e){}
{ const put=(title,ep,after)=>{ const u=UNITS36.find(u=>u.title===title); if(!u||u.eps.includes(ep)) return; const k=after?u.eps.indexOf(after):-1; if(k>=0) u.eps.splice(k+1,0,ep); else u.eps.push(ep); };
  put('5-1 자연수의 혼합 계산','S3-114','S3-67'); put('5-1 약수와 배수','S3-115','S3-72'); put('5-2 수의 범위와 어림하기','S3-116','S3-87'); }
Object.assign(MIS,{
'N5-21':['어떤 수를 거꾸로 구할 때 연산을 반대로 바꾸지 않거나 순서를 되짚지 않음','마지막에 한 일부터 거꾸로 되짚어요. 더했으면 빼고, 곱했으면 나누어요.'],
'N5-22':['잘못 계산한 문제에서 어떤 수만 구하고 바르게 다시 계산하지 않음','어떤 수를 구했으면 끝이 아니에요. 원래 하려던 계산을 어떤 수로 다시 해요.'],
'N5-23':['공약수로 끝까지 나누지 않거나, 최대공약수에 아래 수까지 곱함','더 나눌 수 없을 때까지 끝까지 나누어요. 최대공약수는 왼쪽 수만, 최소공배수는 왼쪽 수와 아래 수를 모두 곱해요.'],
'N5-24':['수가 작을수록 약수가 적다고 봄','약수의 개수는 수의 크기와 상관없어요. 11처럼 1과 자기 자신뿐인 수도 있어요. 하나씩 나누어 보세요.'],
'N5-25':['약수·배수의 포함 관계를 거꾸로 앎','작은 수의 약수가 큰 수의 약수가 될 수는 있어도, 큰 수의 약수가 모두 작은 수의 약수인 것은 아니에요. 배수는 그 반대예요.'],
'N5-26':['소수 어림에서 "…자리까지"의 그 자리 숫자를 보고 어림함','"소수 둘째 자리까지"는 바로 아래 소수 셋째 자리 숫자를 보고 올리거나 버려요.'],
'N5-27':['올림·버림에서 아랫자리가 모두 0인데도 올리거나 바꿈','올림은 아랫자리에 0이 아닌 숫자가 있을 때만 올려요. 아랫자리가 모두 0이면 그대로예요.'],
'R5-04':['대응 관계를 거꾸로 구할 때 연산을 뒤집지 않음','△ = □ + 2이면 □ = △ − 2예요. 거꾸로 구할 때는 반대 연산을 써요.'],
'G5-18':['마름모·정다각형 둘레에서 변의 수를 잘못 셈','마름모는 네 변의 길이가 모두 같아요. 정다각형의 둘레는 (한 변) × (변의 수)예요.'],
'G5-19':['밑변과 높이가 같으면 모양이 달라도 넓이가 같다는 것을 모름','삼각형과 평행사변형의 넓이는 밑변과 높이로만 정해져요. 기울어진 정도는 상관없어요.']});
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['N5-21',[['C21',.9]]],['N5-22',[['C21',.9]]],['N5-23',[['C22',.9]]],['N5-24',[['C22',.9]]],['N5-25',[['C22',.9]]],['N5-26',[['C25',.9]]],['N5-27',[['C25',.9]]],['R5-04',[['RC03',.9]]],['G5-18',[['GC11',.9]]],['G5-19',[['GC11',.9]]]); }catch(e){}
try{ if(typeof CPL!=='undefined'){ const ad=(c,e)=>{ if(CPL[c]&&!CPL[c].includes(e)) CPL[c].push(e); }; ad('C21','S3-114'); ad('C22','S3-115'); ad('C25','S3-116'); } }catch(e){}

/* 공통 도움: 받침 조사, 재시도 */
const n5bat=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); if(d!=='0') return '013678'.includes(d); return true; };   // 0으로 끝나면 십·백·천·만 → 받침
const J5=(s,a,b)=>`${s}${n5bat(s)?a:b}`;            // J5(12,'과','와')
const n5g=(a,b)=>b?n5g(b,a%b):a, n5l=(a,b)=>a/n5g(a,b)*b;
const ADD5=(ep,fb,...gs)=>ADD(ep,...gs.map(f=>()=>{ for(let i=0;i<40;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT(fb)(); }));
const W5=(q,ans,wr,post,hint)=>{ const o=WM(q,'',ans,wr.filter(w=>w[0]!=null&&w[0]!==ans&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };

/* ---------- S3-114 거꾸로 풀어 어떤 수 ---------- */
const FB114=[['어떤 수에 3을 더했더니 10이 되었어요. 어떤 수는?','7',[['13','N5-21'],['30',null]]]];
ADD5('S3-114',FB114, ()=>{ const a=rnd(2,9), b=rnd(2,9), m=rnd(2,9); if(a===b) return null; const x=a*m, c=m*b;
  return W5(`어떤 수를 ${a}로 나눈 다음 ${b}를 곱했더니 ${c}가 되었어요. 어떤 수는 얼마일까요?`.replace(/(\d+)로/,(s,v)=>J5(v,'으로','로')).replace(/(\d+)를/,(s,v)=>J5(v,'을','를')).replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    x,[[c*b%a===0?c*b/a:null,'N5-21'],[m,null],[c*a*b,'N5-21']],'',`□ ÷ ${a} × ${b} = ${c}예요. 거꾸로! ${c} ÷ ${b}를 먼저 하고, 그 수에 ${a}를 곱해요.`); });
ADD5('S3-114',FB114, ()=>{ const a=rnd(2,15), b=rnd(2,6), x=rnd(2,20), c=(x+a)*b; const w1=c/b+a, w2=(c-a)%b===0?(c-a)/b:null;
  return W5(`어떤 수에 ${a}를 더한 다음 ${b}를 곱했더니 ${c}가 되었어요. 어떤 수는 얼마일까요?`.replace(/(\d+)를 더/,(s,v)=>J5(v,'을','를')+' 더').replace(/(\d+)를 곱/,(s,v)=>J5(v,'을','를')+' 곱').replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    x,[[w1,'N5-21'],[w2,'N5-21'],[c/b,null]],'',`(□ + ${a}) × ${b} = ${c}. 마지막에 곱했으니 먼저 ${b}로 나누고, 그다음 ${a}를 빼요.`); });
ADD5('S3-114',FB114, ()=>{ const a=rnd(3,9), b=rnd(2,30), x=rnd(3,15), c=x*a-b; if(c<=0) return null; const w=(c-b)%a===0?(c-b)/a:null;
  return W5(`어떤 수에 ${a}를 곱한 다음 ${b}를 뺐더니 ${c}가 되었어요. 어떤 수는 얼마일까요?`.replace(/(\d+)를 곱/,(s,v)=>J5(v,'을','를')+' 곱').replace(/(\d+)를 뺐/,(s,v)=>J5(v,'을','를')+' 뺐').replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    x,[[w,'N5-21'],[c+b,null],[(c+b)*a,'N5-21']],'',`□ × ${a} − ${b} = ${c}. 거꾸로! ${c} + ${b}를 먼저 하고 ${a}로 나누어요.`); });
ADD5('S3-114',FB114, ()=>{ const a=rnd(6,29), x=rnd(a+5,90), k=rnd(0,1);
  if(k===0){ const c=x+a; return W5(`어떤 수에서 ${a}를 빼야 할 것을 잘못하여 더했더니 ${c}가 되었어요. 바르게 계산하면 얼마일까요?`.replace(/(\d+)를 빼/,(s,v)=>J5(v,'을','를')+' 빼').replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    x-a,[[x,'N5-22'],[c,null],[c+a,'N5-21']],'',`먼저 어떤 수를 구해요: □ + ${a} = ${c}, □ = ${x}. 그다음 원래 계산 ${x} − ${a}를 해요.`); }
  const c=x-a; return W5(`어떤 수에 ${a}를 더해야 할 것을 잘못하여 뺐더니 ${c}가 되었어요. 바르게 계산하면 얼마일까요?`.replace(/(\d+)를 더/,(s,v)=>J5(v,'을','를')+' 더').replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    x+a,[[x,'N5-22'],[c,null],[c-a>0?c-a:null,'N5-21']],'',`먼저 어떤 수를 구해요: □ − ${a} = ${c}, □ = ${x}. 그다음 원래 계산 ${x} + ${a}를 해요.`); });
ADD5('S3-114',FB114, ()=>{ const a=rnd(2,9), c=rnd(2,12), x=c*a, k=rnd(0,1);
  if(k===0) return W5(`어떤 수에 ${a}를 곱해야 할 것을 잘못하여 ${a}로 나누었더니 ${c}가 되었어요. 바르게 계산하면 얼마일까요?`.replace(/(\d+)를 곱/,(s,v)=>J5(v,'을','를')+' 곱').replace(/(\d+)로 나/,(s,v)=>J5(v,'으로','로')+' 나').replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    x*a,[[x,'N5-22'],[c,null],[c*a+a,null]],'',`□ ÷ ${a} = ${c}이니 어떤 수는 ${x}예요. 바르게: ${x} × ${a}`);
  const y=a*rnd(2,9), cc=y*a; return W5(`어떤 수를 ${a}로 나누어야 할 것을 잘못하여 ${a}를 곱했더니 ${cc}가 되었어요. 바르게 계산하면 얼마일까요?`.replace(/(\d+)로 나/,(s,v)=>J5(v,'으로','로')+' 나').replace(/(\d+)를 곱/,(s,v)=>J5(v,'을','를')+' 곱').replace(/(\d+)가 되/,(s,v)=>J5(v,'이','가')+' 되'),
    y/a,[[y,'N5-22'],[cc,null],[cc*a,'N5-21']],'',`□ × ${a} = ${cc}이니 어떤 수는 ${y}예요. 바르게: ${y} ÷ ${a}`); });
ADD5('S3-114',FB114, ()=>{ const a=rnd(3,8), b=rnd(2,9), c=rnd(3,15), x=(c+b)*a; const nm=rndPick('도토리','구슬','사탕');
  return W5(`할머니가 ${nm}를 ${a}봉지에 똑같이 나누어 담았어요. 그중 한 봉지에서 ${b}개를 꺼내 먹었더니 그 봉지에 ${c}개가 남았어요. 처음 ${nm}는 모두 몇 개였을까요?`,
    x,[[c*a+b,'N5-21'],[(c>b?(c-b)*a:null),'N5-21'],[c+b,null]],'개',`한 봉지에 처음 있던 수는 ${c} + ${b}개예요. 봉지가 ${a}개니까 곱해요.`); });
ADD5('S3-114',FB114, MT([
  ['어떤 수를 4로 나눈 다음 5를 더했더니 9가 되었어요. 어떤 수를 구하는 바른 방법은?','(9 − 5) × 4',[['9 ÷ 4 + 5','N5-21'],['(9 + 5) × 4','N5-21'],['9 × 4 − 5','N5-21']]],
  ['"빼야 할 것을 잘못하여 더했더니 50"인 문제에서 □ + 12 = 50으로 □ = 38을 구했어요. 다음에 할 일은?','38 − 12를 계산해요',[['38이 답이에요','N5-22'],['50 − 12를 다시 해요',null],['38 + 12를 계산해요','N5-21']]]]));

/* ---------- S3-115 공약수로 나누어 구해요 ---------- */
const FB115=[['12와 18을 공약수로 나누었더니 왼쪽에 2, 3이 남고 아래에 2, 3이 남았어요. 최대공약수는?','6',[['2','N5-23'],['36','N5-23']]]];
const PAIRS115=[[36,48],[24,36],[30,45],[42,56],[48,72],[18,30],[40,60],[54,72],[36,60],[28,42],[45,60],[24,40],[32,48],[60,90],[20,30],[16,24],[30,42]];
const ladder=(a,b)=>{ const st=[]; let x=a, y=b; while(true){ let d=0; for(const p of [2,3,5,7]) if(x%p===0&&y%p===0){ d=p; break; } if(!d) break; st.push([d,x,y]); x/=d; y/=d; } return {st,x,y}; };
const ladderVis=(L,hideLast)=>{ const rows=L.st.map(([d,x,y])=>`<tr><td style="padding:2px 8px;border-right:2px solid #8a6;text-align:right;color:#c60;font-weight:700">${d}</td><td style="padding:2px 10px;border-bottom:2px solid #8a6">${x}</td><td style="padding:2px 10px;border-bottom:2px solid #8a6">${y}</td></tr>`).join('');
  return `<table style="margin:6px auto;font-size:1.25rem;border-collapse:collapse">${rows}<tr><td></td><td style="padding:2px 10px">${hideLast?'?':L.x}</td><td style="padding:2px 10px">${hideLast?'?':L.y}</td></tr></table>`; };
ADD5('S3-115',FB115, ()=>{ const [a,b]=rndPick(...PAIRS115); const L=ladder(a,b); if(L.st.length<2) return null; const g=n5g(a,b), l=n5l(a,b);
  const o=W5(`${J5(a,'과','와')} ${b}${n5bat(b)?'을':'를'} 공약수로 끝까지 나누었어요. 최대공약수는 얼마일까요?`,g,[[L.st[0][0],'N5-23'],[l,'N5-23'],[g*L.x,'N5-23']],'',`왼쪽에 쓴 수 ${L.st.map(s=>s[0]).join(', ')}을 모두 곱해요.`); o.visual=ladderVis(L); return o; });
ADD5('S3-115',FB115, ()=>{ const [a,b]=rndPick(...PAIRS115); const L=ladder(a,b); if(L.st.length<2) return null; const g=n5g(a,b), l=n5l(a,b);
  const o=W5(`${J5(a,'과','와')} ${b}${n5bat(b)?'을':'를'} 공약수로 끝까지 나누었어요. 최소공배수는 얼마일까요?`,l,[[g,'N5-02'],[a*b,'N5-12'],[g*L.x,'N5-23']],'',`왼쪽 수 ${L.st.map(s=>s[0]).join(', ')}과 맨 아래 수 ${L.x}, ${L.y}를 모두 곱해요.`); o.visual=ladderVis(L); return o; });
ADD5('S3-115',FB115, ()=>{ const base=shuffle([2,2,3,3,5,7]).slice(0,rnd(1,2)); const ea=shuffle([2,3,5]).slice(0,rnd(1,2)), eb=shuffle([2,3,7]).slice(0,rnd(1,2));
  const A=[...base,...ea].sort((x,y)=>x-y), B=[...base,...eb].sort((x,y)=>x-y); const pa=A.reduce((m,v)=>m*v,1), pb=B.reduce((m,v)=>m*v,1); if(pa===pb||pa>200||pb>200) return null;
  const g=n5g(pa,pb), l=n5l(pa,pb), k=rnd(0,1); const vis=`<div style="font-size:1.2rem;line-height:1.8">㉠ = ${A.join(' × ')}<br>㉡ = ${B.join(' × ')}</div>`;
  const allProd=[...A,...B].reduce((m,v)=>m*v,1);
  const o=k?W5('곱셈식을 보고 ㉠과 ㉡의 최대공약수를 구하세요.',g,[[l,'N5-02'],[allProd,'N5-23'],[base[0]!==g?base[0]:null,'N5-23']],'','두 곱셈식에 똑같이 들어 있는 수를 모두 곱해요.')
          :W5('곱셈식을 보고 ㉠과 ㉡의 최소공배수를 구하세요.',l,[[g,'N5-02'],[allProd!==l?allProd:null,'N5-23'],[pa*pb!==l&&pa*pb!==allProd?pa*pb:null,'N5-12']],'','공통인 수는 한 번만, 나머지 수는 모두 곱해요. (최대공약수) × (남은 수들)');
  o.visual=vis; return o; });
ADD5('S3-115',FB115, ()=>{ const [a,b]=rndPick(...PAIRS115); const L=ladder(a,b); if(L.st.length<2) return null; const d0=L.st[0][0], g=n5g(a,b); const x1=a/d0, y1=b/d0;
  const o=MC(`도토가 ${J5(a,'과','와')} ${b}의 최대공약수를 구하다가 ${d0}로 한 번 나누어 ${J5(x1,'과','와')} ${y1}${n5bat(y1)?'이':'가'} 나오자 멈추고 "최대공약수는 ${d0}!"라고 했어요. 바르게 고친 것은?`.replace(/ (\d)로 한/,(s,v)=>' '+J5(v,'으로','로')+' 한'),'',`${J5(x1,'과','와')} ${y1}도 공약수가 있으니 더 나누어야 해요. 최대공약수는 ${g}`,
    [[`한 번 나누었으니 ${d0}${n5bat(d0)?'이':'가'} 맞아요`,'N5-23'],[`${x1} × ${y1} = ${x1*y1}${n5bat(x1*y1)?'이':'가'} 최대공약수예요`,'N5-23'],[`${d0} × ${x1} × ${y1} = ${d0*x1*y1}${n5bat(d0*x1*y1)?'이':'가'} 최대공약수예요`,'N5-02']]); o.hint='두 수를 함께 나누는 수가 1밖에 없을 때까지 나누어요.'; return o; });
ADD5('S3-115',FB115, ()=>{ const p=rndPick(2,3,5), q=rndPick(2,3,5,7), r=rnd(2,5), s=rnd(2,7); if(r===s||n5g(r,s)!==1) return null; const m=q*r, n=q*s, A=p*m, B=p*n;
  const vis=`<table style="margin:6px auto;font-size:1.25rem;border-collapse:collapse"><tr><td style="padding:2px 8px;border-right:2px solid #8a6;color:#c60;font-weight:700">${p}</td><td style="padding:2px 10px;border-bottom:2px solid #8a6">㉠</td><td style="padding:2px 10px;border-bottom:2px solid #8a6">㉡</td></tr><tr><td style="padding:2px 8px;border-right:2px solid #8a6;color:#c60;font-weight:700">${q}</td><td style="padding:2px 10px;border-bottom:2px solid #8a6">${m}</td><td style="padding:2px 10px;border-bottom:2px solid #8a6">${n}</td></tr><tr><td></td><td style="padding:2px 10px">${r}</td><td style="padding:2px 10px">${s}</td></tr></table>`;
  const o=W5('공약수로 나눈 모양을 보고 ㉠과 ㉡의 합을 구하세요.',A+B,[[m+n,'N5-21'],[p*q*(r+s)===A+B?null:p*q*(r+s),null],[A*B,null]],'','㉠은 바로 아래 수에 왼쪽 수를 곱한 수예요: ㉠ = '+p+' × '+m+'.'); o.visual=vis; return o; });
ADD5('S3-115',FB115, ()=>{ const [a,b]=rndPick([36,48],[24,36],[42,56],[48,72],[54,72],[36,60],[45,60],[60,90]); const g=n5g(a,b), it=rndPick('도토리','사탕','연필');
  const it2=rndPick('밤','젤리','지우개');
  return W5(`${it} ${a}개와 ${it2} ${b}개를 남김없이 똑같이, 될 수 있는 대로 많은 봉지에 나누어 담으려고 해요. 한 봉지에 담는 ${it}는 몇 개일까요?`,a/g,[[g,'N5-12'],[a/(ladder(a,b).st[0][0]),'N5-23'],[b/g,null]],'개',`먼저 봉지 수(최대공약수 ${g})를 구하고, ${a} ÷ ${g}를 해요.`); });

/* ---------- S3-116 소수도 어림해요 ---------- */
const FB116=[['1.374를 반올림하여 소수 둘째 자리까지 나타내면?','1.37',[['1.4','N5-26'],['1.38',null]]]];
const fx5=(v,d)=>v.toFixed(d);
const r116=(x,d,mode)=>{ const k=Math.pow(10,d), t=Math.round(x*k*1000)/1000; const v=mode==='up'?Math.ceil(t-1e-9)/k:mode==='down'?Math.floor(t+1e-9)/k:Math.round(t+1e-9)/k; return fx5(v,d); };
const PL=['','소수 첫째','소수 둘째'], MD={round:'반올림',up:'올림',down:'버림'};
const uniqN=(ans,list)=>{ const seen=new Set([+ans]), out=[]; for(const w of list){ if(w[0]==null) continue; const v=+String(w[0]).replace(/[^0-9.]/g,''); if(!isFinite(v)||seen.has(v)) continue; seen.add(v); out.push(w); } return out; };
const step116=d=>Math.pow(10,-d);
ADD5('S3-116',FB116, ()=>{ const x=rnd(1000,9999)/1000, d=rnd(1,2), dg=Math.floor(x*Math.pow(10,d+1)+1e-9)%10; if(dg===0) return null; const s=fx5(x,3);
  const ans=r116(x,d,'round'); if(/\.0+$/.test(ans)) return null; const wp=r116(x,d-1,'round');
  const wr=uniqN(ans,[[d===1?fx5(+wp,0):wp,'N5-26'],[r116(x,d,dg>=5?'down':'up'),null],[fx5(+ans+(dg>=5?step116(d):-step116(d)),d),null],[fx5(x,d+1),'N5-14']]); if(wr.length<2) return null;
  const o=MC(`${s}를 반올림하여 ${PL[d]} 자리까지 나타내면?`,'',ans,wr); o.hint=`${PL[d]} 자리까지 → 바로 아래 ${d===1?'소수 둘째':'소수 셋째'} 자리 숫자를 봐요.`; return o; });
ADD5('S3-116',FB116, ()=>{ const x=rnd(1000,9999)/1000, d=rnd(1,2), mode=rndPick('up','down'); const rest=Math.round(x*1000)%Math.pow(10,3-d); if(rest===0) return null; const s=fx5(x,3);
  const ans=r116(x,d,mode); if(/\.0+$/.test(ans)) return null; const other=r116(x,d,mode==='up'?'down':'up');
  const wr=uniqN(ans,[[other,'N5-14'],[d===2?r116(x,1,mode):r116(x,2,mode),'N5-26'],[fx5(+ans+(mode==='up'?step116(d):-step116(d)),d),null],[fx5(x,d+1),null]]); if(wr.length<2) return null;
  return MC(`${s}를 ${MD[mode]}하여 ${PL[d]} 자리까지 나타내면?`,'',ans,wr); });
ADD5('S3-116',FB116, ()=>{ const a=rnd(10,99)/10, mode=rndPick('up','down'); if(Math.round(a*10)%10===0) return null; const s=fx5(a,1)+'0'; const up=fx5(a+0.1,1), dn=fx5(a-0.1,1);
  const o=MC(`${s}을 ${MD[mode]}하여 소수 첫째 자리까지 나타내면?`.replace(/(\d)을/,(m,v)=>J5(v,'을','를')),'',fx5(a,1),[[mode==='up'?up:dn,'N5-27'],[mode==='up'?dn:up,null],[fx5(Math.round(a),0)==fx5(a,1)?fx5(a+1,1):fx5(Math.round(a),0),null]]); o.hint='아랫자리(소수 둘째 자리)가 0이에요. 올리거나 버릴 것이 없어요.'; return o; });
ADD5('S3-116',FB116, ()=>{ const k=rnd(0,2); const h=rnd(1300,1699)/1000; const w=rnd(2100,4999)/100;
  if(k===0){ if(Math.round(h*1000)%10===0) return null; return MC(`람이의 키는 ${fx5(h,3)} m예요. 반올림하여 소수 둘째 자리까지 나타내면 몇 m일까요?`,'',r116(h,2,'round')+' m',[[r116(h,1,'round')+' m','N5-26'],[r116(h,2,Math.round(h*1000)%10>=5?'down':'up')+' m',null],[fx5(h,1)+' m',null]]); }
  if(k===1){ if(Math.round(w*100)%10===0) return null; return MC(`도토리 한 자루의 무게는 ${fx5(w,2)} kg이에요. 버림하여 소수 첫째 자리까지 나타내면 몇 kg일까요?`,'',r116(w,1,'down')+' kg',[[r116(w,1,'up')+' kg','N5-14'],[fx5(Math.floor(w),0)+' kg','N5-26'],[fx5(w,2)+' kg',null]]); }
  if(Math.round(w*100)%10===0) return null; return MC(`리본 ${fx5(w,2)} m가 필요해요. 가게에서 0.1 m 단위로만 판다면 적어도 몇 m를 사야 할까요?`,'',r116(w,1,'up')+' m',[[r116(w,1,'down')+' m','N5-14'],[r116(w,1,'round')!==r116(w,1,'up')?r116(w,1,'round')+' m':fx5(Math.ceil(w),0)+' m',null],[fx5(w,2)+' m',null]]); });
ADD5('S3-116',FB116, ()=>{ const t=rnd(20,79)/10, mode=rndPick('up','down','round'); const tt=fx5(t,1);
  let yes, no;
  if(mode==='up'){ yes=[fx5(t-0.03,2),fx5(t-0.07,2),tt]; no=[fx5(t+0.02,2),fx5(t-0.1,1)]; }
  else if(mode==='down'){ yes=[fx5(t+0.03,2),fx5(t+0.08,2),tt]; no=[fx5(t-0.02,2),fx5(t+0.1,1)]; }
  else { yes=[fx5(t-0.04,2),fx5(t+0.04,2),fx5(t-0.05,2)]; no=[fx5(t+0.05,2),fx5(t-0.06,2)]; }
  const pick=rndPick(...no); return MC(`${MD[mode]}하여 소수 첫째 자리까지 나타내면 ${tt}${n5bat(tt)?'이':'가'} 되는 수가 아닌 것은?`,'',pick,shuffle(yes).slice(0,3).map(v=>[v,mode==='round'?'N5-14':(v===tt?'N5-27':'N5-14')])); });
ADD5('S3-116',FB116, MT([
  ['"소수 둘째 자리까지" 나타내려고 할 때 보아야 하는 숫자는?','소수 셋째 자리 숫자',[['소수 둘째 자리 숫자','N5-26'],['소수 첫째 자리 숫자',null],['일의 자리 숫자',null]]],
  ['5.40을 올림하여 소수 첫째 자리까지 나타낸 수는?','5.4',[['5.5','N5-27'],['6','N5-26'],['5.41',null]]]]));
window.N5={J:J5,ladder};
