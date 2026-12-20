/* ===== fill7.js — 2차 레퍼런스(동아 단원평가: 3~6학년 기본·심화, 1~2학년 1~4회·수준별 A/B형)와 대조해 앱에 없던 문제 종류 (12/20) =====
   1~2학년 영상편(EP) 쪽 새 틀은 build.py(_T7)에서 G에 넣음. 이름은 모두 7을 붙여 다른 파일과 겹치지 않게 함. */
Object.assign(MIS,{
'G3-12':['겹쳐 이어 붙인 길이에서 겹친 부분을 빼지 않음','겹친 곳은 두 번 세어져요. 모두 더한 뒤 겹친 길이만큼 빼요.'],
'N4-32':['한 달의 날수를 잘못 앎(모든 달을 30일로 봄)','31일인 달: 1·3·5·7·8·10·12월, 30일인 달: 4·6·9·11월, 2월은 28일(또는 29일)'],
'N6-20':['그릇(가방)째 잰 무게에서 빈 그릇의 무게를 빼지 않음','먼저 빈 그릇의 무게를 빼서 물건만의 무게를 구해요.'] });
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['G3-12',[['C20',.6],['GC03',.5]]],['N4-32',[['GC02',.9]]],['N6-20',[['C30',.7],['C28',.5]]]); }catch(e){}

const b7=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); return d==='0'||'013678'.includes(d); };
const J7=(s,a,b)=>`${s}${b7(s)?a:b}`;
const RO7=s=>`${s}${/[360]$/.test(String(s))?'으로':'로'}`;
const JX7=q=>String(q).replace(/(\d)(을\(를\)|이\(가\)|와\(과\))/g,(m,d,j)=>d+(b7(d)?j[0]:j[2])).replace(/(\d)예요/g,(m,d)=>d+(b7(d)?'이에요':'예요'));
const g7=(a,b)=>b?g7(b,a%b):a;
const l7=(a,b)=>a/g7(a,b)*b;
const fr7=(n,d)=>{ const g=g7(Math.abs(n),d)||1; return [n/g,d/g]; };          /* 약분한 분수 [n,d] */
const fs7=(n,d,keep)=>{ if(!keep){ [n,d]=fr7(n,d); } const w=Math.floor(n/d), r=n%d; if(!w) return `${d}분의 ${r}`; if(!r) return String(w); return `${w}${/[2459]$/.test(String(w))?'와':'과'} ${d}분의 ${r}`; };
const ds7=x=>String(Math.round(x*1000)/1000);
const ADDF7=(ep,...gs)=>ADD(ep,...gs.map(f=>{ const g=()=>{ for(let i=0;i<60;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT([['36 ÷ 4는 얼마일까요?','9',[['8','N2-09'],['32','N1-03']]]])(); }; (window.__F7=window.__F7||[]).push([ep,g]); return g; }));
const W7=(q,ans,wr,post,hint,vis)=>{ const o=WM(JX7(q),vis||'',ans,wr.filter(w=>w[0]!=null&&String(w[0])!==String(ans)&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };
const MC7=(q,vis,ans,wr,hint)=>{ const seen=new Set([String(ans)]), w=[]; for(const x of wr){ if(x[0]==null) continue; const s=String(x[0]); if(seen.has(s)) continue; seen.add(s); w.push(x); } if(w.length<2) return null; const o=MC(JX7(q),vis,ans,w.slice(0,3)); if(hint) o.hint=hint; return o; };
const K7=['㉠','㉡','㉢','㉣'];
const MCA7=(q,vis,ans,wr,hint)=>{ const o=CF(JX7(q),vis,ans,[ans,...wr.map(x=>x[0])]); o.mis={}; wr.forEach(([v,c])=>{ if(c) o.mis[String(v)]=c; }); o.diag=1; o._v=0; if(hint) o.hint=hint; return o; };
const L7=a=>`<div style="text-align:left;font-size:1.05rem;line-height:1.8;display:inline-block">${a.map((s,i)=>`${K7[i]} ${s}`).join('<br>')}</div>`;
const NM7=()=>shuffle(['서준','하린','지호','민아','도윤','수아','태오','예린']);

/* ===== 4-1 큰 수 ===== */
ADDF7('S3-41', ()=>{ const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,5); const desc=[...ds].sort((a,b)=>b-a); if(desc[4]%2===0) return null; const ev=ds.filter(x=>x%2===0); if(!ev.length) return null;
  const e=Math.min(...ev); const ans=[...desc.filter(x=>x!==e),e].join(''); const eB=Math.max(...ev); const w2=[...desc.filter(x=>x!==eB),eB].join('');
  return MC7(`수 카드 ${ds.join(', ')}을(를) 한 번씩만 사용하여 다섯 자리 수를 만들려고 해요. 일의 자리 숫자가 짝수인 수 가운데 가장 큰 수는?`,'',ans,[[desc.join(''),'N5-12'],[w2,null],[[...desc.slice(0,3),desc[4],desc[3]].join(''),null]],'짝수 카드 가운데 가장 작은 것을 일의 자리에 두고, 나머지를 큰 수부터 놓아요.'); });
ADDF7('S3-42', ()=>{ const k=rnd(2,9); const ok=[`1조가 ${k}개인 수`,`${k}000억의 10배인 수`,`1000억이 ${k}0개인 수`,`${k}00억의 100배인 수`]; const odd=rndPick(`100억이 ${k}0개인 수`,`${k}000억의 100배인 수`,`1000억이 ${k}개인 수`,`1억이 ${k}000개인 수`);
  const it=shuffle([...shuffle(ok).slice(0,3),odd]); const ai=it.indexOf(odd);
  return MCA7('나타내는 수가 다른 하나는 어느 것일까요?',L7(it),K7[ai],it.map((s,i)=>i===ai?null:[K7[i],'N4-07']).filter(Boolean),`모두 '몇 조 몇 억'으로 바꿔 보세요. ${k}조 = 1000억이 ${k}0개`); });

/* ===== 4-1 곱셈과 나눗셈 ===== */
ADDF7('S3-118', ()=>{ const a=rnd(11,29), b=rnd(11,29); if(a===b) return null; const q=rnd(10,35), r=rnd(1,b-1); const X=b*q+r; const Q=Math.floor(X/a), R=X%a; if(Q<2) return null;
  const s=(x,y)=>`몫 ${x}, 나머지 ${y}`;
  return MC7(`어떤 수를 ${a}로 나누어야 할 것을 잘못하여 ${b}로 나누었더니 몫이 ${q}, 나머지가 ${r}이(가) 되었어요. 바르게 계산했을 때의 몫과 나머지는?`.replace(/(\d+)로 나누어야/,(m,v)=>RO7(v)+' 나누어야').replace(/(\d+)로 나누었더니/,(m,v)=>RO7(v)+' 나누었더니'),'',s(Q,R),[[s(q,r),'N3-47'],[s(Q,(R+1)%a||1),'N3-15'],[s(Q+1,R),null],[s(Math.floor((a*q+r)/b),(a*q+r)%b),'N5-21']],`먼저 어떤 수를 구해요: ${b} × ${q} + ${r} = ${X}`); });
ADDF7('S3-46', ()=>{ const c=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,5).sort((x,y)=>y-x); const top=+c.slice(0,3).join(''), dv=+[c[4],c[3]].join(''), dvW=+[c[3],c[4]].join('');
  const Q=Math.floor(top/dv), R=top%dv; const Qw=Math.floor(top/dvW);
  return W7(`수 카드 ${shuffle([...c]).join(', ')}을(를) 모두 한 번씩 사용하여 몫이 가장 큰 (세 자리 수) ÷ (두 자리 수)를 만들었어요. 이때 몫은 얼마일까요?`,Q,[[Qw,'N5-12'],[R,'N4-16'],[Q+1,null]],'','나누어지는 수는 가장 크게, 나누는 수는 가장 작게 만들어요.'); });
ADDF7('S3-45', ()=>{ const M=rndPick([1,31],[3,31],[5,31],[7,31],[8,31],[10,31],[12,31],[4,30],[6,30],[9,30],[11,30]); const n=rnd(12,48)*5; const ans=M[1]*n, alt=(M[1]===31?30:31)*n;
  return W7(`신문을 매일 ${n}부씩 배달해요. ${M[0]}월 한 달 동안 배달하는 신문은 모두 몇 부일까요?`,ans,[[alt,'N4-32'],[7*n,null],[ans+n,'N1-07']],'부',`${M[0]}월은 ${M[1]}일까지 있어요.`); });

/* ===== 4-1 각도 ===== */
ADDF7('S6-50', ()=>{ const nm=NM7().slice(0,4); const quad=()=>{ const a=rnd(6,14)*5, b=rnd(14,24)*5, c=rnd(10,20)*5; const d=360-a-b-c; return d>20&&d<170?[a,b,c,d]:null; }; const L=[]; while(L.length<3){ const q=quad(); if(q) L.push(shuffle(q)); }
  const bad=quad(); if(!bad) return null; const k=rnd(0,3); bad[k]+=rndPick(-15,-10,10,15,20); const all=[...L]; const bi=rnd(0,3); all.splice(bi,0,shuffle(bad));
  const vis=`<div style="text-align:left;font-size:1.02rem;line-height:1.8;display:inline-block">${all.map((v,i)=>`${nm[i]}: ${v.map(x=>x+'°').join(', ')}`).join('<br>')}</div>`;
  return MCA7('네 친구가 각자 그린 사각형의 네 각을 재었어요. 잘못 잰 친구는 누구일까요?',vis,nm[bi],nm.filter((_,i)=>i!==bi).map(n=>[n,'G4-12']),'사각형의 네 각의 크기의 합은 360°예요.'); });

/* ===== 4-1 규칙 찾기 ===== */
ADDF7('S5-08', ()=>{ const k=rnd(5,8); const row=j=>`${'3'.repeat(j)}4 × 3 = 1${'0'.repeat(j)}2`; const vis=`<div style="font-size:1.05rem;line-height:1.7">${[1,2,3].map(row).join('<br>')}</div>`; const A=`1${'0'.repeat(k)}2`;
  return MC7(`계산 결과의 규칙을 찾아, 3이 ${k}개 있는 ${'3'.repeat(k)}4 × 3의 값을 구해 보세요.`,vis,A,[[`1${'0'.repeat(k-1)}2`,'R1-04'],[`1${'0'.repeat(k+1)}2`,'R1-04'],[`${'1'.repeat(k)}02`,null]],'3이 하나 늘 때마다 0이 하나씩 늘어나요.'); });
ADDF7('S5-10', ()=>{ const a=rnd(6,24)*2, b=rnd(3,9); const ok=`${a/2} × ${b*2}`;
  return MC7(`${a} × ${b}와(과) 계산 결과가 같은 곱셈식은 어느 것일까요?`,'',ok,[[`${a/2} × ${b}`,null],[`${a} × ${b*2}`,null],[`${a/2} × ${b+2}`,'N2-05']],'곱하는 한 수를 2로 나누고 다른 수에 2를 곱하면 곱은 그대로예요.'); });

/* ===== 4-2 분수의 덧셈과 뺄셈 ===== */
ADDF7('S3-55', ()=>{ const d=rnd(5,9), w=rnd(1,2), n=rnd(1,d-1), W=rnd(w+2,w+4); const A=w*d+n; const ans=W*d-A;
  return MC7(`어떤 수보다 ${fs7(A,d,1)}만큼 더 큰 수가 ${W}일 때, 어떤 수는 얼마일까요?`,'',fs7(ans,d,1),[[fs7(W*d+A,d,1),'N5-21'],[fs7((W-w)*d+n,d,1),'N4-25'],[fs7(ans+d,d,1),'N4-27']],`어떤 수 = ${W} − ${fs7(A,d,1)}`); });
ADDF7('S3-53', ()=>{ const d=rnd(7,12); const mk=big=>{ for(let t=0;t<30;t++){ const a=rnd(1,d-1), b=rnd(1,d-1); if((a+b>d)===!!big&&a+b!==d) return [a,b]; } return null; };
  const P=[mk(1),mk(0),mk(0),mk(0)]; if(P.some(x=>!x)) return null; const it=shuffle(P.map(([a,b])=>`${d}분의 ${a} + ${d}분의 ${b}`)); const ai=it.indexOf(`${d}분의 ${P[0][0]} + ${d}분의 ${P[0][1]}`); if(new Set(it).size<4) return null;
  return MCA7('계산 결과가 1보다 큰 것은 어느 것일까요?',L7(it),K7[ai],it.map((s,i)=>i===ai?null:[K7[i],null]).filter(Boolean),`분자끼리 더한 값이 ${d}보다 크면 1보다 커요.`); });
ADDF7('S3-53', ()=>{ const d=rnd(4,9), w=rnd(1,3), n=rnd(1,d-1); const A=w*d+n;
  return MC7(`네 변의 길이가 모두 ${fs7(A,d,1)} cm인 사각형이 있어요. 이 사각형의 네 변의 길이를 모두 더하면 몇 cm일까요?`,'',fs7(4*A,d,1)+' cm',[[fs7(2*A,d,1)+' cm','G5-18'],[fs7(4*w*d+n,d,1)+' cm','N3-35'],[fs7(3*A,d,1)+' cm','G5-18']],'같은 길이를 4번 더해요.'); });
ADDF7('S3-54', ()=>{ const d=rnd(5,9), c=rnd(1,d-1), a=rnd(1,d-1), b=rnd(1,d-1); const s=a+b+c;
  const vis=`<div style="font-size:1.05rem">가 ◆ 나 = 가 + 나 + ${d}분의 ${c}</div>`;
  return MC7(`약속을 보고 ${d}분의 ${a} ◆ ${d}분의 ${b}를 계산하면 얼마일까요?`.replace(/분의 (\d+)를/,(m,v)=>'분의 '+J7(v,'을','를')),vis,fs7(s,d,1),[[fs7(a+b,d,1),'N3-47'],[`${d*3}분의 ${s}`,'N4-04'],[fs7(s+d,d,1),null]],'두 수를 더한 다음 약속한 수를 한 번 더 더해요.'); });

/* ===== 4-2 소수의 덧셈과 뺄셈 ===== */
ADDF7('S3-59', ()=>{ const X=rnd(101,999); const t=X/10; const ans=ds7(X/1000);
  return MC7(`어떤 수의 10배는 ${ds7(t)}예요. 어떤 수의 10분의 1은 얼마일까요?`,'',ans,[[ds7(X/100),'N4-23'],[ds7(t),'N4-23'],[ds7(X),'N4-23']],`어떤 수 = ${ds7(t)}의 10분의 1 = ${ds7(X/100)}. 그 10분의 1을 한 번 더 구해요.`); });
ADDF7('S3-62', ()=>{ const a=rnd(105,895); if(a%10===0) return null; const X=10*a+rnd(150,900); const R=X-10*a, ok=X-a;   /* 단위: 0.01 */
  const f=v=>ds7(v/100);
  return MC7(`어떤 수에서 ${f(a)}을(를) 빼야 할 것을 잘못하여 ${f(10*a)}을(를) 뺐더니 ${f(R)}이(가) 되었어요. 바르게 계산한 값은?`,'',f(ok),[[f(X),'N3-47'],[f(R+a),'N5-21'],[f(R-a>0?R-a:R+2*a),null]],`어떤 수 = ${f(R)} + ${f(10*a)} = ${f(X)}`); });
ADDF7('S3-61', ()=>{ const T=rnd(30,60), a=rnd(8,15), b=rnd(5,45); if(b%10===0) return null; const ok=T*10-a*10-(a*10+b); if(ok<=0) return null; const f=v=>ds7(v/100);   /* 단위 0.01 L: T(0.1 L) */
  const Tt=T*10, A=a*10;
  return MC7(`물통에 물이 ${f(Tt)} L 있었어요. 오전에 ${f(A)} L를 마셨고, 오후에는 오전보다 ${f(b)} L 더 많이 마셨어요. 남은 물은 몇 L일까요?`,'',f(ok)+' L',[[f(Tt-A-b)+' L','N1-03'],[f(Tt-A)+' L','N3-39'],[f(Tt-2*A+b)+' L','N1-03']],`오후에 마신 물 = ${f(A)} + ${f(b)}`); });

/* ===== 4-2 삼각형 ===== */
ADDF7('S6-28', ()=>{ const p=rnd(3,9), q=rnd(p+1,2*p-1); if(q===p) return null; const s=(...v)=>v.join(', ');
  return MC7(`길이가 ${p} cm, ${q} cm, ★ cm인 막대 3개로 이등변삼각형을 만들려고 해요. ★이 될 수 있는 수를 모두 고르면?`,'',s(p,q),[[s(p),'G4-06'],[s(q),'G4-06'],[s(p+q),null]],'두 변의 길이가 같으면 이등변삼각형이에요. ★이 어느 쪽과 같아도 돼요.'); });
const strip7=k=>{ const s=30, h=26; let pts='', ps=[]; for(let i=0;i<k;i++){ const x=10+i*s/2; const up=i%2===0; const P=up?[[x,10+h],[x+s/2,10],[x+s,10+h]]:[[x,10],[x+s/2,10+h],[x+s,10]]; ps.push(`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#FFE9A8" stroke="#B5701F" stroke-width="1.2"/>`); }
  const W=20+(k+1)*s/2; return `<svg viewBox="0 0 ${W} ${h+20}" width="${Math.min(W*1.6,320)}" style="max-width:100%">${ps.join('')}</svg>`; };
ADDF7('S6-28', ()=>{ const k=rnd(3,7), a=rnd(3,9); const L=a*(k+2);
  return W7(`크기가 같은 정삼각형 ${k}개를 그림처럼 이어 붙였어요. 이어 붙인 모양의 둘레가 ${L} cm일 때, 정삼각형의 한 변은 몇 cm일까요?`,a,[[L/(3*k),'G5-18'],[L/k,'G5-18'],[L/(k+1),'G5-18']],'cm',`둘레에 있는 변을 세어 보세요. ${k+2}개예요.`,strip7(k)); });

/* ===== 4-2 사각형 ===== */
ADDF7('S6-30', ()=>{ const a=rnd(6,18), b=rnd(3,a-1); if((a+b)%2) return null; const ans=(a+b)/2;
  return W7(`가로 ${a} cm, 세로 ${b} cm인 직사각형과 둘레가 같은 정사각형을 만들려고 해요. 정사각형의 한 변은 몇 cm일까요?`,ans,[[a+b,'R6-20'],[2*(a+b),'G5-18']],'cm',`직사각형의 둘레 = (${a} + ${b}) × 2. 정사각형은 4로 나눠요.`); });
ADDF7('S6-30', ()=>{ const s=rnd(5,19), r=rnd(0,1)?0:rnd(2,9); const L=4*s+r;
  return W7(`끈 ${L} cm${r?`로 가장 큰 마름모를 한 개 만들었더니 ${r} cm가 남았어요`:`를 남김없이 모두 사용하여 마름모를 한 개 만들었어요`}. 마름모의 한 변은 몇 cm일까요?`,s,[[(L-r)/2,'G5-18'],[r?L/4%1?null:L/4:null,null],[r?Math.floor(L/4)+1:null,null]],'cm','마름모는 네 변의 길이가 모두 같아요.'); });

/* ===== 4-2 꺾은선그래프 ===== */
ADDF7('S4-12', ()=>{ const y=rnd(2019,2021); const v=[rnd(2,9),rnd(2,9),rnd(2,9),rnd(2,9)]; const T=v.reduce((a,b)=>a+b,0);
  const vis=`<div style="font-size:1.02rem;line-height:1.7">${[0,1,2].map(i=>`${y+i}년: ${v[i]}건`).join(' · ')} · ${y+3}년: ?</div>`;
  return W7(`어느 마을의 해마다 일어난 화재 건수를 꺾은선그래프로 나타내려고 해요. ${y}년부터 ${y+3}년까지 화재가 모두 ${T}건이라면, ${y+3}년의 화재는 몇 건일까요?`,v[3],[[T,'D5-04'],[T-v[0]-v[1],null],[v[3]+1,null]],'건','',vis); });
ADDF7('S4-13', ()=>{ const m=rnd(3,8); const c=[rnd(8,30),rnd(8,30),rnd(8,30),rnd(8,30)]; const mx=Math.max(...c); if(c.filter(x=>x===mx).length>1) return null; const p=rndPick(500,1000,2000); const mi=c.indexOf(mx);
  const vis=`<div style="font-size:1.02rem;line-height:1.7">월별 판매량 (꺾은선그래프로 나타낸 값)<br>${c.map((x,i)=>`${m+i}월 ${x}개`).join(' · ')}</div>`;
  return W7(`인형을 한 개에 ${p}원씩 팔았어요. 판매량이 가장 많았던 달의 판매 금액은 얼마일까요?`,mx*p,[[mx,'D5-07'],[c.reduce((a,b)=>a+b,0)*p,'D5-04'],[(mx-Math.min(...c))*p,null]],'원',`${m+mi}월: ${mx}개 × ${p}원`,vis); });

/* ===== 4-2 다각형 ===== */
ADDF7('S6-32', ()=>{ const P=['','','','삼','사','오','육','칠','팔','구','십']; const m=rnd(3,8), n=rnd(3,10); if(m===n) return null; const a=rnd(3,15); if((m*a)%n) return null;
  return W7(`한 변이 ${a} cm인 정${P[m]}각형을 만든 철사를 펴서 겹치지 않게 모두 사용하여 정${P[n]}각형을 한 개 만들었어요. 정${P[n]}각형의 한 변은 몇 cm일까요?`,m*a/n,[[m*a,'G5-18'],[a,null],[(m*a)%(n-1)?null:m*a/(n-1),'G5-18']],'cm',`철사의 길이 = ${a} × ${m}`); });
ADDF7('S6-32', ()=>{ const P=['','','','삼','사','오','육','칠','팔','구','십','십일','십이']; const k=rnd(2,9); const ans=`${P[k+3]}각형`;
  return MC7(`한 꼭짓점에서 그을 수 있는 대각선이 ${k}개인 다각형의 이름은?`,'',ans,[[`${P[k]}각형`.replace(/^각형$/,'이각형'),'G4-19'],[`${P[k+2]}각형`,'G4-19'],[`${P[k+1]}각형`,null]].filter(x=>!/^이각형$/.test(x[0])),'자기 자신과 양옆 꼭짓점에는 대각선을 그을 수 없어요. (꼭짓점 수 − 3)'); });

/* ===== 5-1 자연수의 혼합 계산 ===== */
ADDF7('S3-66', ()=>{ const c=rnd(2,6), q=rnd(3,9); const b=c*q; const a=rnd(2,6)*b; if(a/b-c<=0) return null; const e1=a-b/c, e2=a/b-c; const mn=Math.min(e1,e2), mx=Math.max(e1,e2); if(e1===e2) return null;
  const vis=`<div style="font-size:1.15rem">${a} ○ ${b} ○ ${c}</div>`;
  return W7(`○ 안에 −, ÷를 한 번씩만 써넣어 계산 결과가 가장 작게 되도록 하려고 해요. 이때 계산 결과는 얼마일까요?`,mn,[[mx,'G2-15'],[(a-b)/c%1?null:(a-b)/c,'N5-09']],'',`두 가지로 넣어 보고 비교해요. ÷를 먼저 계산!`,vis); });
ADDF7('S3-67', ()=>{ const x=rnd(8,13), d=rnd(2,5), m=rnd(3,4), e=rnd(3,9); const ob=x+d, ans=ob*m-e;
  return W7(`현재 지아는 ${x}살이고, 오빠는 지아보다 ${d}살 더 많아요. 삼촌의 나이는 오빠 나이의 ${m}배보다 ${e}살 더 적어요. 삼촌은 몇 살일까요?`,ans,[[x*m-e,'N3-47'],[ob*m+e,'N1-03'],[x+d*m-e,'N5-09']],'살',`(${x} + ${d}) × ${m} − ${e}`); });
ADDF7('S3-114', ()=>{ const k=rndPick(2,3,4), c=rnd(3,9); const X=rnd(2,15), A=X+k*rnd(2,6); const R=(A+X)*k-c; const ok=(A-X)/k+c;
  return W7(`${A}와(과) 어떤 수의 차를 ${RO7(k)} 나누고 ${c}를 더해야 하는데, 잘못하여 ${A}와(과) 어떤 수의 합에 ${k}를 곱하고 ${c}를 뺐더니 ${R}이(가) 되었어요. 바르게 계산한 값은?`.replace(/(\d+)를 더해야/,(m,v)=>J7(v,'을','를')+' 더해야').replace(/(\d+)를 곱하고/,(m,v)=>J7(v,'을','를')+' 곱하고').replace(/(\d+)를 뺐더니/,(m,v)=>J7(v,'을','를')+' 뺐더니'),ok,[[X,'N5-22'],[(R+c)/k,'N5-22'],[(A-X)/k,null]],'',`거꾸로: (${R} + ${c}) ÷ ${k} − ${A} = 어떤 수`); });

/* ===== 5-1 약수와 배수 ===== */
ADDF7('S3-73', ()=>{ const [p,q]=rndPick([3,4],[2,5],[4,6],[3,5],[2,7],[4,5],[6,8],[3,8]); const L=l7(p,q); const M=rndPick([9,30],[4,30],[6,30],[11,30],[3,31],[5,31],[7,31],[10,31]); const cnt=Math.floor((M[1]-1)/L)+1;
  return W7(`도윤이는 ${p}일마다, 수아는 ${q}일마다 수영장에 가요. 두 사람이 ${M[0]}월 1일에 수영장에서 만났다면, ${M[0]}월 한 달 동안 수영장에서 만나는 날은 모두 며칠일까요? (1일 포함)`,cnt,[[Math.floor(M[1]/L),'N1-07'],[cnt-1,'N1-07'],[Math.floor(M[1]/(p*q))+1===cnt?null:Math.floor((M[1]-1)/(p*q))+1,'N5-02']],'일',`${p}와 ${q}의 최소공배수 ${L}일마다 만나요: 1일, ${1+L}일, …`); });
ADDF7('S3-72', ()=>{ const a=rnd(11,33); const ans=Math.floor(99/a);
  return W7(`${a}의 배수 가운데 두 자리 수는 모두 몇 개일까요?`,ans,[[ans+1,'N1-07'],[Math.floor(100/a)===ans?ans-1:Math.floor(100/a),null]],'개',`${a} × 1, ${a} × 2, … 가 99보다 크지 않을 때까지`); });

/* ===== 5-1 약분과 통분 ===== */
ADDF7('S3-77', ()=>{ const d=rndPick(10,12,14,15,18,20); const lo=rnd(1,4)/10, hiN=rnd(3,4), hiD=5; const hi=hiN/hiD; if(lo>=hi) return null; const L=[], A=[]; for(let n=1;n<d;n++){ const v=n/d; if(v>lo&&v<hi){ A.push(n); if(g7(n,d)===1) L.push(n); } } if(L.length<1||A.length===L.length) return null;
  return W7(`${ds7(lo)}보다 크고 ${hiD}분의 ${hiN}보다 작은 분수 가운데 분모가 ${d}인 기약분수는 모두 몇 개일까요?`,L.length,[[A.length,'N5-12'],[L.length+1,'N5-16']],'개',`분모가 ${d}인 분수로 바꿔 범위를 정한 뒤, 약분이 되지 않는 것만 세요.`); });
ADDF7('S3-76', ()=>{ const a=rndPick(3,4,5,7), b=rnd(1,a-1), k=rnd(2,4); const D=a*k; const lim=b*k; const M=rndPick(10,12,15); const ans=Math.min(lim-1,M);
  if(lim-1>=M) return null;
  return W7(`1부터 ${M}까지의 자연수 가운데 □ 안에 들어갈 수 있는 수는 모두 몇 개일까요?<br><span class="nw">${D}분의 □ &lt; ${a}분의 ${b}</span>`,ans,[[b,'N5-13'],[ans+1,'N5-16'],[b-1>0&&b-1!==ans?b-1:null,'N5-13']],'개',`${a}분의 ${b} = ${D}분의 ${lim}`); });

/* ===== 5-1 분수의 덧셈과 뺄셈 ===== */
ADDF7('S3-80', ()=>{ const c=shuffle([2,3,4,5,6,7,8,9]).slice(0,3).sort((x,y)=>x-y); const [a,b,C]=c; const L2_7=(b,C,a)=>(b*C+a)*l7(b,C)/C+(a*C+b)*l7(b,C)/C; const big=[C*b+a,b], sm=[a*C+b,C]; const L=l7(b,C); const s=big[0]*L/b+sm[0]*L/C;
  return MC7(`수 카드 ${shuffle([...c]).join(', ')}을(를) 한 번씩 모두 사용하여 대분수를 만들려고 해요. 만들 수 있는 가장 큰 대분수와 가장 작은 대분수의 합은?`,'',fs7(s,L),[[fs7(big[0]*L/b,L),'N3-47'],[fs7(L2_7(b,C,a),L),'N5-12'],[`${C+a}와 ${b+C}분의 ${a+b}`.replace(/(\d+)와/,(m,v)=>/[2459]$/.test(v)?v+'와':v+'과'),'N5-04']],`가장 큰 대분수: ${fs7(big[0],b,1)}, 가장 작은 대분수: ${fs7(sm[0],C,1)}`); });
ADDF7('S3-82', ()=>{ const [p,q]=rndPick([3,5],[4,6],[3,4],[2,5],[4,5],[6,9],[5,10],[2,3],[3,6]); const L=l7(p,q); const A=rnd(2,4)*L+rnd(1,L-1), B=rnd(1,2)*L+rnd(1,L-1), o=rnd(1,Math.floor(L/2)); const ok=A+B-o;
  return MC7(`길이가 ${fs7(A,L)} m인 파란 테이프와 ${fs7(B,L)} m인 노란 테이프를 ${fs7(o,L)} m만큼 겹치게 이어 붙였어요. 이어 붙인 테이프의 전체 길이는 몇 m일까요?`,'',fs7(ok,L)+' m',[[fs7(A+B,L)+' m','G3-12'],[fs7(A+B+o,L)+' m','G3-12'],[fs7(A+B-2*o,L)+' m',null]],'두 테이프 길이를 더한 다음 겹친 부분을 한 번 빼요.'); });

/* ===== 5-1 다각형의 둘레와 넓이 ===== */
ADDF7('S6-67', ()=>{ const b=rnd(3,9), a=rnd(b+1,b+12); const P=2*(a+b);
  return W7(`세로가 ${b} cm이고 둘레가 ${P} cm인 직사각형의 넓이는 몇 cm²일까요?`,a*b,[[(P-b)*b,'R6-20'],[P*b/2,'R6-20'],[(P-2*b)*b,'R6-20']],'cm²',`가로 = ${P} ÷ 2 − ${b}`); });
ADDF7('S6-69', ()=>{ const a=rnd(4,12), h=rnd(3,10), c=rndPick(2,3,4,5,6,8); if((a*h)%c||a===c) return null; const ans=a*h/c;
  return W7(`평행사변형 가는 밑변 ${a} cm, 높이 ${h} cm예요. 평행사변형 나는 밑변이 ${c} cm이고 넓이가 가와 같아요. 나의 높이는 몇 cm일까요?`,ans,[[a*h,'G5-01'],[a*h/2%1?null:a*h/2/c%1?null:a*h/2/c,'G5-16'],[h,'G5-19']],'cm',`가의 넓이 = ${a} × ${h}`); });

/* ===== 5-2 수의 범위와 어림하기 ===== */
ADDF7('S3-85', ()=>{ const base=rndPick(30,20), unit=10, p=rndPick(300,500,1000); const t=rnd(base+11,base+90); const up=Math.ceil((t-base)/unit)*p, dn=Math.floor((t-base)/unit)*p; if(up===dn) return null; const h=Math.floor(t/60), mm=t%60;
  return W7(`주차 요금표예요. 기본 ${base}분까지 무료이고, ${base}분을 넘으면 ${unit}분마다 ${p}원씩 내요. ${h?`${h}시간 ${mm?mm+'분':''}`:`${mm}분`} 동안 주차했다면 요금은 얼마일까요?`.replace(/시간 \s*동안/,'시간 동안'),up,[[dn,'N6-10'],[Math.ceil(t/unit)*p,'N5-16'],[up+p,null]],'원',`${base}분을 넘은 시간: ${t-base}분. 10분이 안 되는 시간도 10분으로 쳐요(올림).`); });

/* ===== 5-2 분수의 곱셈 ===== */
ADDF7('S3-92', ()=>{ const q=rndPick(3,4,5,6,8), p=rnd(1,q-1); if(g7(p,q)!==1) return null; const D=rnd(2,9); const okN=D*(q-p);
  return MC7(`집에서 ${D} km 떨어진 도서관에 갔어요. 전체 거리의 ${q}분의 ${p}는 버스를 타고 갔고, 나머지는 걸어서 갔어요. 걸어서 간 거리는 몇 km일까요?`,'',fs7(okN,q)+' km',[[fs7(D*p,q)+' km','N3-39'],[fs7(q-p,q)+' km','N3-25'],[fs7(D*q-p,q)+' km','N3-26']],`걸어간 부분은 전체의 ${q}분의 ${q-p}예요.`); });

/* ===== 5-2 소수의 곱셈 ===== */
ADDF7('S3-95', ()=>{ const g=rnd(15,85), n=rnd(8,30); const ok=g*(n-1), w=g*n;
  return MC7(`둘레길에 ${ds7(g/100)} km 간격으로 안내판을 ${n}개 세웠어요. 둘레길의 처음과 끝에도 안내판을 세웠다면, 둘레길의 길이는 몇 km일까요?`,'',ds7(ok/100)+' km',[[ds7(w/100)+' km','N4-29'],[ds7(g*(n+1)/100)+' km','N4-29'],[ds7(ok/10)+' km','N5-07']],`간격의 수 = 안내판 수 − 1 = ${n-1}`); });

/* ===== 5-2 직육면체 ===== */
ADDF7('S6-58', ()=>{ const a=rnd(3,12), b=rnd(2,10), c=rnd(2,10); const s=a+b+c; if(s%3) return null;
  return W7(`가로 ${a} cm, 세로 ${b} cm, 높이 ${c} cm인 직육면체와 모든 모서리의 길이의 합이 같은 정육면체가 있어요. 정육면체의 한 모서리는 몇 cm일까요?`,s/3,[[s,'G5-13'],[(4*s)%6?null:4*s/6,'G5-11'],[(4*s)%8?null:4*s/8,'G5-11']],'cm',`직육면체의 모서리 합 = (${a} + ${b} + ${c}) × 4, 정육면체는 12로 나눠요.`); });

/* ===== 5-2 평균과 가능성 ===== */
ADDF7('S4-16', ()=>{ const M=rndPick(80,84,85,88,90); const s=[0,0,0,0].map(()=>rnd(M-12,M+8)); const need=5*M-s.reduce((a,b)=>a+b,0); if(need<60||need>100) return null;
  const vis=`<div style="font-size:1.02rem">1회 ${s[0]}점 · 2회 ${s[1]}점 · 3회 ${s[2]}점 · 4회 ${s[3]}점</div>`;
  return W7(`은주의 수학 점수예요. 5회까지의 점수의 평균이 ${M}점이 되려면 5회에 몇 점을 받아야 할까요?`,need,[[M,'D5-01'],[4*M-s.slice(0,3).reduce((a,b)=>a+b,0),'D5-04'],[Math.round(s.reduce((a,b)=>a+b,0)/4),null]],'점',`5회까지 점수의 합이 ${M} × 5 = ${5*M}점이어야 해요.`,vis); });
ADDF7('S4-15', ()=>{ const k=rnd(4,9), avg=rnd(21,29); const T=k*avg; const boys=rnd(Math.floor(T/2)-8,Math.floor(T/2)+8), girls=T-boys;
  return W7(`어느 학교 5학년은 남학생이 ${boys}명, 여학생이 ${girls}명이고 ${k}개 반이 있어요. 한 반의 학생 수의 평균은 몇 명일까요?`,avg,[[T,'D5-04'],[boys%k?null:boys/k,'D5-04'],[avg+1,null]],'명',`(${boys} + ${girls}) ÷ ${k}`); });

/* ===== 6-1 분수의 나눗셈 ===== */
ADDF7('S3-98', ()=>{ const k=rnd(2,5), d=rndPick(3,4,5,7,8); const w=rnd(1,4), n=rnd(1,d-1); const N=w*d+n; const ans=[N,d*3*k];
  return MC7(`길이가 ${fs7(N,d,1)} m인 철사를 겹치지 않게 모두 사용하여 똑같은 정삼각형 ${k}개를 만들었어요. 정삼각형의 한 변은 몇 m일까요?`,'',fs7(...ans)+' m',[[fs7(N,d*k)+' m','G5-18'],[fs7(N,d*3)+' m','G5-18'],[fs7(N*3,d*k)+' m','N6-04']],`철사를 먼저 ${k}개로 나누고, 그것을 다시 3으로 나눠요.`); });
ADDF7('S3-99', ()=>{ const q=rndPick(4,5,6,8), bp=rnd(1,q-1), bw=rnd(0,1); const book=bw*q+bp; const n=rnd(3,8), m=rnd(2,n-1); const e=rndPick([1,2],[3,5],[1,4],[2,5],[1,5]); const D=l7(q,e[1]);
  const totN=book*n*D/q+e[0]*D/e[1]; const okN=book*m;
  return MC7(`무게가 같은 사전 ${n}권이 담긴 가방의 무게는 ${fs7(totN,D)} kg이에요. 빈 가방의 무게가 ${fs7(e[0],e[1])} kg일 때, 사전 ${m}권의 무게는 몇 kg일까요?`,'',fs7(okN,q)+' kg',[[fs7(totN*m,D*n)+' kg','N6-20'],[fs7(book,q)+' kg','N3-47'],[fs7(totN*m-e[0]*D/e[1]*n,D*n)===fs7(okN,q)?null:fs7(totN*m-e[0]*D/e[1]*n,D*n)+' kg',null]],'사전만의 무게 = 가방째 무게 − 빈 가방 무게'); });
ADDF7('S3-98', ()=>{ const n=rnd(5,17), d=rndPick(3,4,5,7,9); const N=rnd(1,d-1)+d*rnd(0,2);
  return MC7(`길이가 ${fs7(N,d)} km인 도로의 한쪽에 처음부터 끝까지 같은 간격으로 나무 ${n}그루를 심었어요. 나무 사이의 간격은 몇 km일까요?`,'',fs7(N,d*(n-1))+' km',[[fs7(N,d*n)+' km','N4-29'],[fs7(N,d*(n+1))+' km','N4-29'],[fs7(N*(n-1),d)+' km','N6-12']],`간격의 수 = 나무 수 − 1 = ${n-1}`); });

/* ===== 6-1 소수의 나눗셈 ===== */
ADDF7('S3-103', ()=>{ const n=rnd(6,12), g=rnd(105,995); if(g%100===0) return null; const L=g*(n-1);   /* 단위 0.01 m */
  return MC7(`길이가 ${ds7(L/100)} m인 도로의 한쪽에 처음부터 끝까지 같은 간격으로 나무 ${n}그루를 심었어요. 나무 사이의 간격은 몇 m일까요?`,'',ds7(g/100)+' m',[[ds7(Math.round(L/n)/100)+' m','N4-29'],[ds7(g/10)+' m','N6-07'],[ds7(Math.round(L/(n+1))/100)+' m','N4-29']],`간격의 수 = ${n} − 1`); });
ADDF7('S3-102', ()=>{ const n=rnd(3,9), X=rnd(101,899)/10; const v=X/n; if(Math.abs(v-Math.round(v))<1e-9) return null; const ans=Math.floor(v);
  return W7(`□ 안에 들어갈 수 있는 가장 큰 자연수를 구해 보세요.<br><span class="nw">${ds7(X)} ÷ ${n} &gt; □</span>`,ans,[[ans+1,'N5-16'],[Math.floor(X)%n===0&&Math.floor(X)/n!==ans?Math.floor(X)/n:null,null]],'',`${ds7(X)} ÷ ${n} = ${ds7(Math.round(v*1000)/1000)}…`); });

/* ===== 6-1 각기둥과 각뿔 ===== */
ADDF7('S6-60', ()=>{ const P=['','','','삼','사','오','육','칠','팔','구','십','십일']; const n=rnd(3,9); const m=n+1;
  return W7(`${P[n]}각기둥과 면의 수가 같은 각뿔이 있어요. 이 각뿔의 모서리는 몇 개일까요?`,2*m,[[2*n,'G6-03'],[3*n,'G6-03'],[m+1,'G6-03']],'개',`${P[n]}각기둥의 면: ${n+2}개 → 면이 ${n+2}개인 각뿔은 ${P[m]}각뿔`); });
ADDF7('S6-60', ()=>{ const P=['','','','삼','사','오','육','칠','팔','구','십']; const m=rnd(3,9); const S=2*m+2;
  return MC7(`(면의 수) + (꼭짓점의 수) = ${S}인 각뿔의 이름은?`,'',`${P[m]}각뿔`,[[`${P[m+1]}각뿔`,'G6-03'],[`${P[m-1]}각뿔`.replace(/^각뿔$/,''),'G6-03'],[`${P[m]}각기둥`,'G6-02']].filter(x=>x[0]),'□각뿔의 면은 □ + 1개, 꼭짓점도 □ + 1개'); });

/* ===== 6-1 직육면체의 부피와 겉넓이 ===== */
ADDF7('S6-78', ()=>{ const s=rnd(2,9); const L=12*s;
  return W7(`모든 모서리의 길이의 합이 ${L} cm인 정육면체의 겉넓이는 몇 cm²일까요?`,6*s*s,[[s*s,'G6-06'],[s*s*s,'G6-05'],[4*s*s,'G6-06']],'cm²',`한 모서리 = ${L} ÷ 12`); });
ADDF7('S6-79', ()=>{ const a=rnd(10,30), b=rnd(10,25), h=rnd(2,6);
  return W7(`가로 ${a} cm, 세로 ${b} cm인 직육면체 모양 수조에 돌이 잠겨 있어요. 돌을 꺼냈더니 물의 높이가 ${h} cm 낮아졌어요. 돌의 부피는 몇 cm³일까요?`,a*b*h,[[a*b,'G6-05'],[(a+b)*2*h,'G6-05'],[a*b*h*2,null]],'cm³','낮아진 물의 부피 = 돌의 부피'); });

/* ===== 6-1 비와 비율 ===== */
ADDF7('S5-15', ()=>{ const a=rndPick(10,20,25,40,50), r=rndPick(0.2,0.4,0.5,0.6,0.8,1.2,1.5); const b=a*r; if(b%1) return null; const S=a*b;
  return MC7(`가로가 ${a} cm이고 넓이가 ${S} cm²인 직사각형이 있어요. 가로에 대한 세로의 비율을 소수로 나타내면?`,'',ds7(r),[[(a/b*1000)%1?null:ds7(a/b),'R6-01'],[ds7(r/10),'R6-04'],[ds7(r*10),'R6-04'],[ds7(b),null]],`세로 = ${S} ÷ ${a}. 비율 = 세로 ÷ 가로`); });
window.F7={fs:fs7};
