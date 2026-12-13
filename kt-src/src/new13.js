
/* ===== new13.js — 1~3학년 문제지(1-1 ~ 3-2 기본 문제 35단원)와 맞대어 (12/13) =====
   새 편: S5-23 쌓기나무와 달력의 규칙(2-2 규칙 찾기). 1~2학년 영상편 EP54·EP55는 build.py(_T54)에서 G에 넣음.
   아래 ADDF13: 앱에 없던 문제 종류를 2·3학년 편에 더함. */
EPS36['S5-23']=['쌓기나무와 달력의 규칙','늘어나는 쌓기나무, 달력의 방향별 규칙'];
G36['S5-23']=G36['S5-23']||[];
try{ if(typeof TIP_EP!=='undefined') TIP_EP['S5-23']='쌓기나무는 몇 개씩 늘어나는지 차이를 적어 보고, 달력은 오른쪽 1씩·아래 7씩(같은 요일은 7일마다) 커져요.'; }catch(e){}
{ const u=UNITS36.find(u=>u.title==='2-2 규칙 찾기'); if(u&&!u.eps.includes('S5-23')){ const k=u.eps.indexOf('S5-04'); if(k>=0) u.eps.splice(k+1,0,'S5-23'); else u.eps.push('S5-23'); } }
Object.assign(MIS,{
'N1-16':['앞·뒤에서 센 순서로 전체 수를 구할 때 기준이 되는 한 명을 두 번 셈','앞에서 몇째 + 뒤에서 몇째 − 1 (나는 한 번만 세요)'],
'N1-17':['뒤에서 몇째를 앞에서 센 순서와 같다고 봄(세는 방향을 바꾸지 않음)','뒤에서 셀 때는 반대쪽 끝부터 첫째, 둘째… 다시 세요.'],
'N2-14':['네 자리 수를 뛰어 셀 때 9 다음에 윗자리로 올리지 않음','100씩 뛰어 세다 백의 자리가 9를 넘으면 천의 자리가 1 커져요. 2976 → 3076'],
'N2-15':['숫자가 나타내는 값을 숫자 그대로 읽음(자리를 보지 않음)','숫자가 있는 자리를 봐요. 백의 자리 4는 400을 나타내요.'],
'N3-47':['잘못 계산한 문제에서 어떤 수만 구하고 바르게 다시 계산하지 않음','어떤 수를 구한 다음, 처음 하려던 계산을 다시 해요.'],
'R2-01':['늘어나는 개수가 점점 커지는 규칙을 일정하게 늘어난다고 봄','차이를 적어 보세요. 2, 3, 4…처럼 차이도 커질 수 있어요.'],
'R2-02':['달력에서 아래 칸(같은 요일)은 7일 뒤라는 것을 모름','달력은 일주일이 한 줄! 아래로 한 칸 = 7일 뒤, ↘ 8, ↙ 6'] });
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['N1-16',[['C01',.9]]],['N1-17',[['C01',.9]]],['N2-14',[['C03',.9]]],['N2-15',[['C03',.9]]],['N3-47',[['C21',.6],['C08',.4]]],['R2-01',[['RC01',.9]]],['R2-02',[['RC01',.9]]]); }catch(e){}
try{ if(typeof CPL!=='undefined'){ const ad=(c,e)=>{ if(CPL[c]&&!CPL[c].includes(e)) CPL[c].push(e); }; ad('RC01','S5-23'); ad('C01','EP54'); ad('C03','EP55'); } }catch(e){}

const b13=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); return d==='0'||'013678'.includes(d); };
const J13=(s,a,b)=>`${s}${b13(s)?a:b}`;
const ADDF13=(ep,...gs)=>ADD(ep,...gs.map(f=>{ const g=()=>{ for(let i=0;i<40;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT([['도토리 10개씩 3묶음과 낱개 4개는 모두 몇 개일까요?','34개',[['7개','N1-10'],['304개','N1-10']]]])(); }; (window.__F13=window.__F13||[]).push([ep,g]); return g; }));
const W13=(q,ans,wr,post,hint,vis)=>{ const o=WM(q,vis||'',ans,wr.filter(w=>w[0]!=null&&String(w[0])!==String(ans)&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };
const MC13=(q,vis,ans,wr)=>{ const seen=new Set([String(ans)]), w=[]; for(const x of wr){ if(x[0]==null) continue; const s=String(x[0]); if(seen.has(s)) continue; seen.add(s); w.push(x); } if(w.length<2) return null; return MC(q,vis,ans,w.slice(0,3)); };
const K13=['㉠','㉡','㉢','㉣'];
const hb13=w=>{ const c=String(w).charCodeAt(String(w).length-1); return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0; };   /* 받침 */
const N13=(w,a,b)=>w+(hb13(w)?a:b);
const ORD13=['','첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째','여덟째','아홉째'];

/* ---------- S5-23 쌓기나무와 달력의 규칙 ---------- */
const cube13=(cols)=>{ /* cols: 각 칸의 높이 배열 → 앞에서 본 쌓기나무 그림 */ const s=26, W=cols.length*s+20, H=Math.max(...cols)*s+20; let g='';
  cols.forEach((h,i)=>{ for(let j=0;j<h;j++){ const x=10+i*s, y=H-10-(j+1)*s; g+=`<rect x="${x}" y="${y}" width="${s-2}" height="${s-2}" rx="3" fill="#F2C57C" stroke="#8A5A2B" stroke-width="1.5"/>`; } });
  return `<svg viewBox="0 0 ${W} ${H}" width="${Math.min(W,66)}" style="vertical-align:bottom;max-width:100%">${g}</svg>`; };
const row13=(shapes,lab)=>`<div style="display:flex;gap:10px;justify-content:center;align-items:flex-end;flex-wrap:nowrap;margin:6px 0">${shapes.map((s,i)=>`<div style="text-align:center">${s}<div style="font-size:.9rem">${lab[i]}</div></div>`).join('')}</div>`;
const cal13=(start,days,mark)=>{ /* start: 1일의 요일(0=일), mark: {날짜:'?'|'●'} */ const D=['일','월','화','수','목','금','토']; let h='<table style="margin:6px auto;border-collapse:collapse;font:600 1rem/1.6 inherit;text-align:center">'+'<tr>'+D.map(d=>`<th style="width:38px;color:#7A4A1E">${d}</th>`).join('')+'</tr><tr>';
  for(let i=0;i<start;i++) h+='<td></td>'; for(let d=1;d<=days;d++){ const m=mark[d]; h+=`<td style="border:1px solid #E5D3B5;${m?'background:#FFE9A8;':''}">${m||d}</td>`; if((start+d)%7===0&&d<days) h+='</tr><tr>'; } return h+'</tr></table>'; };
const FB523=[['달력에서 같은 요일은 며칠마다 돌아올까요?','7일',[['1일','R2-02'],['10일',null],['5일',null]]]];
ADDF13('S5-23', ()=>{ const n=rnd(3,4); const tri=k=>k*(k+1)/2; const sh=[1,2,3].slice(0,3).map(k=>cube13([...Array(k)].map((_,i)=>i+1)));   /* 계단: 1, 3, 6 */
  const lab=['첫째','둘째','셋째']; const ans=tri(n+1), last=tri(n), d=n;   /* 넷째 = 10 */
  if(n===4){ sh.push(cube13([1,2,3,4])); lab.push('넷째'); }
  return W13(`규칙에 따라 쌓기나무를 쌓았어요. 다음에 이어질 모양의 쌓기나무는 모두 몇 개일까요?`,ans,[[last+d,'R2-01'],[last+n+2,null],[last+1,null]],'개','1개, 3개, 6개… 늘어나는 수가 2, 3, 4…로 커져요.',row13(sh,lab)); });
ADDF13('S5-23', ()=>{ const k=rnd(2,4), m=rnd(5,9); const ans=1+(m-1)*k; return W13(`쌓기나무를 한 줄로 ${k}개씩 늘어나게 놓았어요(첫째 1개, 둘째 ${1+k}개, 셋째 ${1+2*k}개). ${ORD13[m]}에는 쌓기나무가 몇 개일까요?`,ans,[[1+m*k,'R2-01'],[m*k,null],[1+(m-2)*k,null]],'개',`첫째 1개에 ${k}개씩 ${m} − 1번 더해요.`); });
ADDF13('S5-23', ()=>{ const n=rnd(3,6), tot=n*(n+1)/2; return W13(`위층으로 갈수록 1개씩 적게 쌓는 계단 모양이에요(맨 아래층 ${n}개). 쌓기나무 ${tot}개로 만든 계단 모양은 몇 층일까요?`,n,[[n+1,null],[tot-n,null],[Math.round(tot/2),'R2-01']],'층',`${[...Array(n)].map((_,i)=>n-i).join(' + ')} = ${tot}`,cube13([...Array(Math.min(n,5))].map((_,i)=>i+1))); });
ADDF13('S5-23', ()=>{ const dir=rnd(0,2), st=rnd(0,6); const D=[['아래(↓)로',7],['↘ 방향으로',8],['↙ 방향으로',6]][dir]; const mk={}; return MC13(`달력에서 ${D[0]} 한 칸씩 가면 수는 몇씩 커질까요?`,cal13(st,30,mk),`${D[1]}씩`,[[`${dir?7:1}씩`,dir?'R2-02':'R1-03'],[`${dir===0?10:dir===1?7:8}씩`,dir===0?'R1-03':'R2-02'],[`${D[1]+1}씩`,null]]); });
ADDF13('S5-23', ()=>{ const D=['일','월','화','수','목','금','토']; const st=rnd(0,6), wd=rnd(0,6); const first=((wd-st+7)%7)+1, k=rnd(3,4); const ans=first+(k-1)*7; if(ans>30) return null;
  return W13(`어느 달 첫째 ${D[wd]}요일은 ${first}일이에요. 같은 달 ${['','첫째','둘째','셋째','넷째'][k]} ${D[wd]}요일은 며칠일까요?`,ans,[[first+k*7,'R2-02'],[first+(k-1),'R2-02'],[first+(k-1)*10,null]],'일','같은 요일은 7일마다 돌아와요.',cal13(st,30,{[first]:first})); });
ADDF13('S5-23', ()=>{ const st=rnd(0,6), d=rnd(2,20); const below=d+7, right=d+1; const which=rnd(0,1); const ans=which?below:d+8; const mk={[d]:'★',[ans]:'?'}; if(ans>30) return null;
  return W13(`달력에서 ★은 ${d}일이에요. ? 칸에 알맞은 날짜는 며칠일까요?`,ans,[[which?right:below,'R2-02'],[which?d+10:d+2,'R1-03'],[ans+1,null]],'일','아래로 한 칸은 7일 뒤, 오른쪽으로 한 칸은 1일 뒤예요.',cal13(st,30,mk)); });
ADDF13('S5-23', MT([
  ['♢ ♢ ♤ ♧가 되풀이되는 무늬를 ♢는 1, ♤는 2, ♧는 3으로 나타냈어요. 1, 1, 2, 3, 1, 1, 2, 3, … 열째 수는?','1',[['2','R1-02'],['3','R1-01']]],
  ['쌓기나무가 1개, 4개, 9개, 16개로 늘어나요. 다음은 몇 개일까요?','25개',[['23개','R2-01'],['20개','R2-01'],['32개',null]]],
  ['달력에서 ↘ 방향으로 놓인 수 3, 11, 19, 27은 몇씩 커질까요?','8씩',[['7씩','R2-02'],['1씩','R1-03'],['6씩','R2-02']]],
  ['쌓기나무를 1층에 1개, 2층까지 3개, 3층까지 6개로 쌓았어요. 5층까지 쌓으려면 모두 몇 개?','15개',[['10개','R2-01'],['12개','R2-01'],['20개',null]]]]));

/* ===== 2학년 KT 편 ===== */
ADDF13('S6-16', ()=>{ const a=[rnd(10,19),rnd(50,95)], u=[rnd(1,a[0]-6),rnd(10,a[1]-5)]; const r=[a[0]-u[0],a[1]-u[1]]; const t=(m,c)=>`${m} m ${c} cm`;
  return MC13(`리본 ${t(...a)} 중에서 일부를 잘라 썼더니 ${t(...r)}가 남았어요. 사용한 리본은 몇 m 몇 cm일까요?`,'',t(...u),[[t(a[0]+r[0],a[1]+r[1]>99?a[1]+r[1]-100:a[1]+r[1]),'N1-03'],[t(u[0],u[1]+10),null],[t(u[0]+1,u[1]),'G2-13']]); });
ADDF13('S6-16', ()=>{ const real=[rnd(5,8),rnd(10,90)]; const d1=rnd(20,60), d2=d1+rnd(10,40); const cm=real[0]*100+real[1]; const s=rnd(0,1); const g=[cm+(s?d1:-d1), cm+(s?-d2:d2)]; const t=v=>`약 ${Math.floor(v/100)} m ${v%100} cm`; const nm=shuffle(['지우','동석','하윤','서진']).slice(0,2);
  return MC13(`칠판의 실제 길이는 ${real[0]} m ${real[1]} cm예요. ${N13(nm[0],'은','는')} ${t(g[0])}, ${N13(nm[1],'은','는')} ${t(g[1])}로 어림했어요. 실제 길이에 더 가깝게 어림한 사람은?`,'',nm[0],[[nm[1],'G2-20'],['둘 다 같아요',null]]); });
ADDF13('S6-12', ()=>{ const h1=rnd(7,11), h2=rnd(1,9); const ans=24-h1+12+h2; return W13(`첫째 날 오전 ${h1}시에 출발해서 둘째 날 오후 ${h2}시에 집에 도착했어요. 걸린 시간은 몇 시간일까요?`,ans,[[ans-12,'G2-12'],[12-h1+h2,'G2-11'],[ans-24,'G2-12']],'시간',`첫째 날 오전 ${h1}시 → 둘째 날 오전 ${h1}시는 24시간, 거기서 오후 ${h2}시까지 더 세요.`); });
ADDF13('S6-12', MT([
  ['지금은 7일 오전 8시 20분이에요. 짧은바늘이 한 바퀴 돌면 몇 일 몇 시일까요?','7일 오후 8시 20분',[['8일 오전 8시 20분','G2-12'],['7일 오전 9시 20분','G2-10']]],
  ['지금은 3일 오후 2시예요. 짧은바늘이 두 바퀴 돌면 몇 일 몇 시일까요?','4일 오후 2시',[['3일 오후 4시','G2-10'],['5일 오후 2시','G2-12']]],
  ['멈춘 시계가 12시를, 지금 시각은 3시예요. 시계를 맞추려면 긴바늘을 몇 바퀴 돌려야 할까요?','3바퀴',[['1바퀴','G2-10'],['12바퀴',null],['15바퀴',null]]]]));
ADDF13('S6-13', ()=>{ const m=[[6,30],[4,30],[5,31],[7,31],[9,30],[10,31]][rnd(0,5)]; const a=rnd(m[1]-12,m[1]-3), b=rnd(2,9); const ans=m[1]-a+1+b; const nx=m[0]+1;
  return W13(`${m[0]}월 ${a}일부터 ${nx}월 ${b}일까지 나눔 장터가 열려요. 장터가 열리는 기간은 며칠일까요? (${m[0]}월은 ${m[1]}일까지)`,ans,[[ans-1,'N1-09'],[ans+1,null],[m[1]-a+b,'N1-09']],'일',`${m[0]}월에 ${m[1]} − ${a} + 1 = ${m[1]-a+1}일, ${nx}월에 ${b}일이에요.`); });
ADDF13('S6-10', ()=>{ const h=rnd(2,11), m=rndPick(5,10,15); const ans=`${h-1}시 ${60-m}분`; return MC13(`'${h}시 ${m}분 전'과 같은 시각은?`,'',ans,[[`${h}시 ${60-m}분`,'G2-06'],[`${h}시 ${m}분`,'G2-15'],[`${h-1}시 ${m}분`,null]]); });
ADDF13('S4-05', ()=>{ const it=shuffle(['수박','사과','딸기','포도']); const a=rnd(2,3), v=[a*2,a,rnd(1,6),rnd(1,6)]; if(v[2]===a*2||v[3]===a*2||v[2]===a||v[3]===a) return null; const vis=`<div style="text-align:left;line-height:1.7">${it.map((x,i)=>`${x}: ${'○'.repeat(v[i])} (${v[i]}명)`).join('<br>')}</div>`;
  return MC13(`좋아하는 학생 수가 ${it[1]}의 2배인 과일은 무엇일까요?`,vis,it[0],[[it[2],null],[it[3],null],[it[1],'D1-02']]); });

/* ===== 3학년 KT 편 ===== */
ADDF13('S2-07', ()=>{ const s=rnd(120,399), r=rnd(300,599); return W13(`어떤 수에서 ${s}을(를) 뺐더니 ${r}이(가) 되었어요. 어떤 수는 얼마일까요?`.replace(/(\d+)을\(를\)/,(m,n)=>J13(n,'을','를')).replace(/(\d+)이\(가\)/,(m,n)=>J13(n,'이','가')),s+r,[[r-s,'N1-03'],[s+r-100,'N2-01'],[s+r+10,null]],'','뺀 수를 다시 더하면 처음 수예요. □ − '+s+' = '+r); });
ADDF13('S2-04', ()=>{ const ns=shuffle([...new Set([...Array(8)].map(()=>rnd(205,898)))]).slice(0,5); if(ns.length<5) return null; const mx=Math.max(...ns), mn=Math.min(...ns);
  return W13(`가장 큰 수와 가장 작은 수의 차는 얼마일까요?   ${ns.join('   ')}`,mx-mn,[[mx+mn,'N1-03'],[ns[0]-ns[1]>0?ns[0]-ns[1]:ns[1]-ns[0],null]],'','가장 큰 수 − 가장 작은 수'); });
ADDF13('S2-11', ()=>{ const n=rndPick(24,36,40,48,42,30), cand=shuffle([2,3,4,5,6,7,8,9].filter(d=>n%d!==0)); if(!cand.length) return null; const ok=shuffle([2,3,4,6,8,9,5,7].filter(d=>n%d===0)).slice(0,3); if(ok.length<2) return null;
  return MC13(`과자 ${n}개를 상자에 똑같이 나누어 담으려고 해요. 남김없이 똑같이 나누어 담을 수 없는 상자의 수는?`,'',`${cand[0]}상자`,ok.map(d=>[`${d}상자`,null])); });
ADDF13('S2-10', ()=>{ const k=rnd(5,9), ds=shuffle([2,3,4,5,6,7,8,9].filter(d=>d!==k)).slice(0,4); const odd=ds[0]; const ex=ds.slice(1).map(q=>`${k*q} ÷ □ = ${q}`), o=`${odd*(k+1)} ÷ □ = ${odd}`; const all=shuffle([...ex,o]);
  return MC13(`□ 안에 들어갈 수가 나머지와 다른 하나는?`,'',o,ex.map(e=>[e,'N3-01'])); });
ADDF13('S2-16', ()=>{ const a=rnd(3,9), x=rnd(12,29); const wrong=x-a; return W13(`어떤 수에 ${a}을(를) 곱해야 할 것을 잘못하여 뺐더니 ${wrong}이(가) 되었어요. 바르게 계산하면 얼마일까요?`.replace(/(\d+)을\(를\)/,(m,n)=>J13(n,'을','를')).replace(/(\d+)이\(가\)/,(m,n)=>J13(n,'이','가')),x*a,[[x,'N3-47'],[wrong*a,'N3-47'],[x+a,'N2-05']],'',`어떤 수 = ${wrong} + ${a} = ${x}, 바르게: ${x} × ${a}`); });
ADDF13('S2-16', ()=>{ const a=rnd(31,69), t=rndPick(200,250,300,350,400); const ok=[1,2,3,4,5,6,7,8,9].filter(d=>a*d>t).length; if(ok===0||ok===9) return null;
  return W13(`1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 몇 개일까요?   ${a} × □ > ${t}`,ok,[[ok+1,'N1-07'],[9-ok,'N1-13'],[ok-1,'N1-07']],'개',`${a} × □를 차례로 계산해 ${t}보다 큰 것을 세어요.`); });
ADDF13('S3-27', ()=>{ const a=rnd(12,45), x=rnd(12,49); const wrong=x+a; return W13(`어떤 수에 ${a}을(를) 곱해야 하는데 잘못하여 더했더니 ${wrong}이(가) 되었어요. 바르게 계산한 답은 얼마일까요?`.replace(/(\d+)을\(를\)/,(m,n)=>J13(n,'을','를')).replace(/(\d+)이\(가\)/,(m,n)=>J13(n,'이','가')),x*a,[[x,'N3-47'],[wrong*a,'N3-47'],[wrong-a,'N3-47']],'',`어떤 수 = ${wrong} − ${a} = ${x}, 바르게: ${x} × ${a}`); });
ADDF13('S3-27', ()=>{ const ns=shuffle([...new Set([rnd(5,9),rnd(11,29),rnd(30,59),rnd(60,79),rnd(80,99)])]); if(ns.length<5) return null; const mx=Math.max(...ns), mn=Math.min(...ns); const s=ns.slice().sort((a,b)=>a-b);
  return W13(`가장 작은 수와 가장 큰 수의 곱은 얼마일까요?   ${ns.join('   ')}`,mx*mn,[[mx+mn,'N2-05'],[s[3]*s[4],null],[mx*s[1],null]],'','가장 작은 수 × 가장 큰 수'); });
ADDF13('S3-33', ()=>{ const d=rnd(3,6), q=rnd(11,19), e=rnd(3,9), f=rnd(12,24); const A=d*q, B=e*f; return W13(`◆ + △는 얼마일까요?   ${A} ÷ ${d} = ◆,   △ × ${e} = ${B}`,q+f,[[q+B*e,'N3-30'],[A*d+f,'N3-30'],[q+f+1,null]],'',`◆ = ${q}, △ = ${B} ÷ ${e} = ${f}`); });
ADDF13('S3-32', ()=>{ const d1=rnd(3,6), q1=rnd(40,99), d2=rnd(3,7), q2=rnd(40,99); if(q1===q2) return null; return W13(`두 나눗셈의 몫의 차는 얼마일까요?   ${d1*q1} ÷ ${d1}     ${d2*q2} ÷ ${d2}`,Math.abs(q1-q2),[[q1+q2,'N1-03'],[Math.abs(d1*q1-d2*q2),null]],'','몫을 먼저 구하고 큰 몫 − 작은 몫'); });
ADDF13('S3-30', ()=>{ const r=rnd(1,3), r2=rnd(4,5); const mk=rr=>{ const d=rnd(rr+1,9), q=rnd(10,15); return [d*q+rr,d]; }; const E=[mk(r),mk(r),mk(r)], o=mk(r2); if(new Set([...E,o].map(e=>e.join())).size<4) return null;
  return MC13('나머지가 다른 하나는 어느 것일까요?','',`${o[0]} ÷ ${o[1]}`,E.map(e=>[`${e[0]} ÷ ${e[1]}`,'N3-02'])); });
ADDF13('S3-22', ()=>{ const a=rnd(1,9), b=rnd(2,8); const ok=9-b; return W13(`1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 몇 개일까요?   ${a}.□ > ${a}.${b}`,ok,[[ok+1,'N1-07'],[b,'N1-13'],[b-1,'N1-13']],'개',`${a}.${b}보다 커야 하니까 □는 ${b}보다 큰 수예요.`); });
ADDF13('S3-22', ()=>{ const nm=shuffle(['은호','유은','하선','지민']).slice(0,3); const t=shuffle([...new Set([...Array(5)].map(()=>rnd(78,99)/10))]).slice(0,3); if(t.length<3) return null; const i=t.indexOf(Math.min(...t)), j=t.indexOf(Math.max(...t));
  return MC13(`50 m 달리기 기록이에요. 가장 빠른 학생은 누구일까요?   ${nm.map((n,k)=>`${n}: ${t[k]}초`).join(',  ')}`,'',nm[i],[[nm[j],'N1-13'],[nm[3-i-j],null]]); });
ADDF13('S3-19', ()=>{ const d=rnd(9,15), a=rnd(1,d-6), b=rnd(a+3,d-1); const ans=b-a-1; return W13(`분모가 ${d}인 분수 중에서 ${d}분의 ${a}보다 크고 ${d}분의 ${b}보다 작은 분수는 몇 개일까요?`,ans,[[b-a+1,'N1-07'],[b-a,'N1-07'],[b,null]],'개',`분자가 ${a}보다 크고 ${b}보다 작은 수: ${[...Array(ans)].map((_,i)=>a+1+i).join(', ')}`); });
ADDF13('S3-35', ()=>{ const d=rndPick(5,6,8,9,4), k=rnd(2,4), n=d*k; const a=rnd(1,d-3), b=rnd(1,d-a-1); const left=n-n*(a+b)/d; return W13(`밀가루 ${n} kg의 ${d}분의 ${a}는 쿠키에, ${d}분의 ${b}는 빵에 썼어요. 남은 밀가루는 몇 kg일까요?`,left,[[d-a-b,'N3-25'],[n*(a+b)/d,'N1-08'],[n-a-b,'N3-26']],'kg',`쓴 것: ${n}의 ${d}분의 ${a+b} = ${n*(a+b)/d} kg`); });
ADDF13('S3-35', ()=>{ const p=[[10,5,2],[12,6,3],[15,5,3],[18,6,2],[20,4,3],[16,8,5],[14,7,3]]; const A=rndPick(...p), B=rndPick(...p); const va=A[0]/A[1]*A[2], vb=B[0]/B[1]*B[2]; if(va===vb) return null; const s=`${A[0]} m의 ${A[1]}분의 ${A[2]}`, t=`${B[0]} m의 ${B[1]}분의 ${B[2]}`;
  return MC13(`길이를 비교했을 때 더 긴 것은?   ${K13[0]} ${s}    ${K13[1]} ${t}`,'',va>vb?K13[0]:K13[1],[[va>vb?K13[1]:K13[0],null],['길이가 같아요',null]]); });
ADDF13('S3-38', ()=>{ const d=rnd(4,8), w=rnd(1,2), r=rnd(1,d-1), hi=rnd((w+1)*d+1,(w+2)*d-1); const lo=w*d+r; const ans=hi-lo-1; if(ans<1) return null;
  return W13(`분모가 ${d}인 분수 중에서 ${w}과(와) ${d}분의 ${r}보다 크고 ${d}분의 ${hi}보다 작은 분수는 모두 몇 개일까요?`.replace(/(\d)과\(와\)/,(m,n)=>J13(n,'과','와')),ans,[[hi-r-1,'N3-19'],[ans+1,'N1-07'],[hi-lo,'N1-07']],'개',`${w}과 ${d}분의 ${r} = ${d}분의 ${lo}. 분자가 ${lo}보다 크고 ${hi}보다 작은 수를 세요.`); });
ADDF13('S6-34', ()=>{ const m=rnd(3,5), s=rnd(5,55), o=m*60+s+rndPick(-40,-30,-20,20,30,45); const me=m*60+s; const nm=shuffle(['수빈','희주','태오','나래']).slice(0,2); const faster=me<o?nm[0]:nm[1];
  return MC13(`오래달리기 기록이에요. 누가 몇 초 더 빠를까요?   ${nm[0]}: ${m}분 ${s}초,  ${nm[1]}: ${o}초`,'',`${faster}, ${Math.abs(me-o)}초`,[[`${faster===nm[0]?nm[1]:nm[0]}, ${Math.abs(me-o)}초`,'N1-13'],[`${faster}, ${Math.abs(m*100+s-o)}초`,'G2-03'],[`${faster===nm[0]?nm[1]:nm[0]}, ${Math.abs(m*100+s-o)}초`,'G2-03']]); });
ADDF13('S6-42', ()=>{ const v=shuffle([rnd(21,29)*100,1000+rnd(1,9)*100,2000+rnd(1,9)*100,1000+rnd(1,9)*5]); const tx=x=>x%1000===0||rnd(0,1)?`${x} mL`:`${Math.floor(x/1000)} L ${x%1000} mL`; const lab=v.map(x=>x>=2000&&x%100===0&&rnd(0,1)?`${Math.floor(x/1000)} L ${x%1000} mL`:`${x} mL`); const s=Math.max(...v)+Math.min(...v); const L=n=>`${Math.floor(n/1000)} L ${n%1000} mL`;
  return MC13(`들이가 가장 많은 것과 가장 적은 것의 합은 몇 L 몇 mL일까요?   ${lab.join(',  ')}`,'',L(s),[[L(Math.max(...v)-Math.min(...v)),'N1-03'],[`${Math.floor(s/1000)} L ${Math.floor(s%1000/10)} mL`,'G3-05'],[L(s+100),null]]); });
ADDF13('S6-46', ()=>{ const a=[rnd(4,7),rnd(1,8)*100], b=[1,rnd(1,8)*100]; const g=(a[0]+b[0])*1000+a[1]+b[1];
  return MC13(`${a[0]} kg ${a[1]} g인 수박과 ${b[0]} kg ${b[1]} g인 멜론이 있어요. 두 과일의 무게는 모두 몇 g일까요?`,'',`${g} g`,[[`${(a[0]+b[0])*100+(a[1]+b[1])/10} g`,'G3-05'],[`${a[0]+b[0]}${a[1]+b[1]} g`,'N3-27'],[`${g+100} g`,null]]); });
window.N13={J:J13};
