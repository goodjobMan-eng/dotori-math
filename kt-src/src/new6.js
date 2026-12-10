
/* ===== new6.js — 6학년 문제지(6-1·6-2 전 단원)와 맞대어 개념 수업이 없던 4편 (12/10) =====
   S6-83 여러 가지 모양 만들기(6-2 공간과 입체) · S6-84 원을 어림해요(6-2 원의 넓이)
   S6-85 돌려서 만든 입체(6-2 원기둥, 원뿔, 구) · S4-23 그래프로 나타내요(6-1 여러 가지 그래프)
   영상이 올라오면 videos_patch.json에 주소만 넣으면 이어진다. */
EPS36['S6-83']=['여러 가지 모양 만들기','쌓기나무 4개로 모양 만들기'];
EPS36['S6-84']=['원을 어림해요','원주·원의 넓이 어림하기'];
EPS36['S6-85']=['돌려서 만든 입체','평면도형을 돌려 만든 입체'];
EPS36['S4-23']=['그래프로 나타내요','비율그래프 그리기·알맞은 그래프'];
['S6-83','S6-84','S6-85','S4-23'].forEach(e=>{ G36[e]=G36[e]||[]; });
/* '이것만 기억해요' 팁: 편 이름의 낱말로 자동으로 고르면 엉뚱한 팁이 나와서(어림 → 몇백·몇천 어림) 직접 쓴다 */
try{ if(typeof TIP_EP!=='undefined') Object.assign(TIP_EP,{
  'S6-81':'1 cm나 1 m가 얼마쯤인지 떠올려 몇 번쯤인지 어림하고, 자로 재어 실제 길이와 견주어요. 차가 작을수록 잘 어림한 거예요.',
  'S6-83':'쌓기나무는 면과 면을 맞대어 붙여요. 돌리거나 뒤집어서 똑같이 겹쳐지면 같은 모양이에요. 쌓기나무 4개로는 8가지를 만들 수 있어요.',
  'S6-84':'원주는 원 안 정육각형 둘레(지름의 3배)보다 길고 원 밖 정사각형 둘레(지름의 4배)보다 짧아요. 원의 넓이도 안쪽 도형보다 넓고 바깥 도형보다 좁아요.',
  'S6-85':'한 변을 축으로 한 바퀴 돌리면 밑면은 원이 돼요. 직사각형은 원기둥, 직각삼각형은 원뿔, 반원은 구! 축에서 떨어진 변이 밑면의 반지름이에요.',
  'S4-23':'백분율 = (항목의 수) ÷ (전체 수) × 100, 모두 더하면 100%예요. 비율은 띠·원그래프, 변화는 꺾은선그래프, 비교는 막대그래프!'}); }catch(e){}
{ const put=(title,ep,after)=>{ const u=UNITS36.find(u=>u.title===title); if(!u||u.eps.includes(ep)) return; const k=after?u.eps.indexOf(after):-1; if(k>=0) u.eps.splice(k+1,0,ep); else u.eps.push(ep); };
  put('6-2 공간과 입체','S6-83','S6-65'); put('6-2 원의 넓이','S6-84','S6-74'); put('6-2 원기둥, 원뿔, 구','S6-85','S6-63'); put('6-1 비율그래프','S4-23','S4-21'); }
Object.assign(MIS,{
'G6-23':['돌리거나 뒤집은 모양을 다른 모양으로 봄(또는 다른 모양을 같은 모양으로 봄)','모양을 머릿속에서 돌리거나 뒤집어 겹쳐 보세요. 똑같이 겹쳐지면 같은 모양이에요.'],
'G6-24':['쌓기나무의 개수를 세어 보지 않고 모양만 봄','먼저 쌓기나무가 모두 몇 개인지 세어 보세요. 개수가 다르면 다른 모양이에요.'],
'G6-25':['붙여 만든 모양에서 처음 두 모양을 찾지 못함','새 모양을 두 부분으로 나누어, 한 부분이 가 모양과 같은지 돌려 보며 찾아요.'],
'G6-27':['원의 둘레·넓이를 안쪽(또는 바깥쪽) 도형과 같다고 봄','원은 안쪽 도형보다 크고 바깥쪽 도형보다 작아요. 두 값 사이에 있어요.'],
'G6-28':['원 안·밖 도형의 한 변을 지름·반지름과 잘못 맞춤','원 안의 정육각형 한 변은 반지름과 같고, 원 밖의 정사각형 한 변은 지름과 같아요.'],
'G6-29':['원에 걸친 칸까지 원 안의 칸으로 셈','원 안에 꼭 들어간 칸만 세면 원의 넓이보다 작고, 걸친 칸까지 세면 원의 넓이보다 커요.'],
'G6-30':['원 안·밖 도형의 넓이를 구할 때 조각을 빠뜨리거나 대각선을 변으로 봄','정육각형은 삼각형 6개, 원 안의 정사각형은 대각선이 지름인 마름모예요(지름 × 지름 ÷ 2).'],
'G6-31':['돌리기 전 평면도형의 이름으로 입체를 정함','한 바퀴 돌리면 밑면이 원이 돼요. 직사각형은 원기둥, 직각삼각형은 원뿔, 반원은 구가 돼요.'],
'G6-32':['돌린 축에서 떨어진 변(반지름)을 지름으로 봄','축에서 떨어진 변의 길이는 밑면의 반지름이에요. 지름은 그 2배예요.']});
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['G6-23',[['GC17',.9]]],['G6-24',[['GC17',.9]]],['G6-25',[['GC17',.9]]],['G6-27',[['GC18',.9]]],['G6-28',[['GC18',.9]]],['G6-29',[['GC18',.9]]],['G6-30',[['GC18',.9]]],['G6-31',[['GC19',.9]]],['G6-32',[['GC19',.9]]]); }catch(e){}
try{ if(typeof CPL!=='undefined'){ const ad=(c,e)=>{ if(CPL[c]&&!CPL[c].includes(e)) CPL[c].push(e); }; ad('GC17','S6-83'); ad('GC18','S6-84'); ad('GC19','S6-85'); ad('DC06','S4-23'); } }catch(e){}

const FB6={};
const ADD6=(ep,...gs)=>ADD(ep,...gs.map(f=>()=>{ for(let i=0;i<8;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return FB6[ep](); }));
/* ---------- 0. 쌓기나무 모양(폴리큐브) 도우미 ---------- */
const PC6={};
PC6.norm=S=>{ const m=[0,1,2].map(k=>Math.min(...S.map(c=>c[k]))); return S.map(c=>c.map((v,k)=>v-m[k])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]); };
PC6.key=S=>PC6.norm(S).map(c=>c.join(',')).join(';');
PC6.ROT=(()=>{ const mul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])); const I=[[1,0,0],[0,1,0],[0,0,1]], X=[[1,0,0],[0,0,-1],[0,1,0]], Y=[[0,0,1],[0,1,0],[-1,0,0]]; const out=[I], seen=new Set([JSON.stringify(I)]); for(let i=0;i<out.length;i++) for(const G of [X,Y]){ const M=mul(G,out[i]), k=JSON.stringify(M); if(!seen.has(k)){ seen.add(k); out.push(M); } } return out; })();
PC6.rot=(S,M)=>S.map(c=>[0,1,2].map(i=>M[i][0]*c[0]+M[i][1]*c[1]+M[i][2]*c[2]));
PC6.canon=S=>S.length?PC6.ROT.map(M=>PC6.key(PC6.rot(S,M))).sort()[0]:'';
PC6.mirror=S=>S.map(([x,y,z])=>[-x,y,z]);
PC6.has=(S,c)=>S.some(d=>d[0]===c[0]&&d[1]===c[1]&&d[2]===c[2]);
PC6.D6=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
PC6.conn=S=>{ if(!S.length) return false; const seen=[S[0]], st=[S[0]]; while(st.length){ const c=st.pop(); for(const d of PC6.D6){ const n=[c[0]+d[0],c[1]+d[1],c[2]+d[2]]; if(PC6.has(S,n)&&!PC6.has(seen,n)){ seen.push(n); st.push(n); } } } return seen.length===S.length; };
PC6.ground=S=>S.every(c=>c[2]===0||PC6.has(S,[c[0],c[1],c[2]-1]));
/* 바닥에 놓을 수 있는(위층 아래가 비지 않은) 방향들 */
PC6.orients=S=>{ const m=new Map(); for(const M of PC6.ROT){ const T=PC6.norm(PC6.rot(S,M)); if(PC6.ground(T)) m.set(PC6.key(T),T); } return [...m.values()]; };
/* 등각 그림에서 쌓기나무마다 보이는 삼각형 조각 수(화면 격자: L=(x−z, y−z), 앞쪽일수록 x+y+z가 큼) */
PC6.vis=S=>{ const L=S.map(c=>[c[0]-c[2],c[1]-c[2]]), dep=S.map(c=>c[0]+c[1]+c[2]); const tri=new Map();
  const NB=[[1,0],[1,1],[0,1],[-1,0],[-1,-1],[0,-1]];
  S.forEach((c,i)=>{ for(let j=0;j<6;j++){ const a=L[i], b=[a[0]+NB[j][0],a[1]+NB[j][1]], d=[a[0]+NB[(j+1)%6][0],a[1]+NB[(j+1)%6][1]]; const k=[a,b,d].map(p=>p.join(',')).sort().join('|'); const cur=tri.get(k); if(cur==null||dep[cur]<dep[i]) tri.set(k,i); } });
  const cnt=S.map(()=>0); for(const v of tri.values()) cnt[v]++; return cnt; };
PC6.allVis=(S,t=2)=>PC6.vis(S).every(v=>v>=t);
/* 보기 좋은 방향 하나(바닥에 놓이고 모두 보임) */
PC6.pose=(S,avoid,t)=>{ const os=shuffle(PC6.orients(S)).filter(T=>PC6.allVis(T,t||2)&&!(avoid||[]).includes(PC6.key(T))); return os[0]||null; };
PC6.svg=(S,{s=15,w=88}={})=>{ const k=s*0.866, P=(x,y,z)=>[(x-y)*k,(x+y)*s/2-z*s]; let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
  S.forEach(([x,y,z])=>{ for(const dx of [0,1]) for(const dy of [0,1]) for(const dz of [0,1]){ const p=P(x+dx,y+dy,z+dz); mnx=Math.min(mnx,p[0]); mxx=Math.max(mxx,p[0]); mny=Math.min(mny,p[1]); mxy=Math.max(mxy,p[1]); } });
  const pts=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
  const g=S.slice().sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2])||a[2]-b[2]).map(([x,y,z])=>`<polygon points="${pts([P(x,y+1,z),P(x+1,y+1,z),P(x+1,y+1,z+1),P(x,y+1,z+1)])}" fill="#E3A866" stroke="#7A4A1E" stroke-width="1.2"/><polygon points="${pts([P(x+1,y,z),P(x+1,y+1,z),P(x+1,y+1,z+1),P(x+1,y,z+1)])}" fill="#C98742" stroke="#7A4A1E" stroke-width="1.2"/><polygon points="${pts([P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)])}" fill="#F7D7A0" stroke="#7A4A1E" stroke-width="1.2"/>`).join('');
  const W=mxx-mnx+6, H=mxy-mny+6; return `<svg viewBox="${(mnx-3).toFixed(1)} ${(mny-3).toFixed(1)} ${W.toFixed(1)} ${H.toFixed(1)}" width="${w}" style="max-width:100%;display:block;margin:0 auto">${g}</svg>`; };
PC6.fromH=H=>{ const S=[]; H.forEach((row,r)=>row.forEach((h,c)=>{ for(let z=0;z<h;z++) S.push([c,r,z]); })); return S; };
PC6.toH=S=>{ const H=[[0,0,0],[0,0,0],[0,0,0]]; for(const [x,y,z] of S){ if(x>2||y>2) return null; H[y][x]=Math.max(H[y][x],z+1); } return H; };
/* S를 가(A) 한 덩어리 + 나(B) 한 덩어리로 나눌 수 있는가 */
PC6.decomp=(S,A,B)=>{ if(S.length!==A.length+B.length) return false; const cb=PC6.canon(B); const seen=new Set();
  for(const M of PC6.ROT){ const R=PC6.rot(A,M); for(const s of S){ const d=[s[0]-R[0][0],s[1]-R[0][1],s[2]-R[0][2]]; const P=R.map(c=>[c[0]+d[0],c[1]+d[1],c[2]+d[2]]); const kk=PC6.key(P); if(seen.has(kk)) continue; seen.add(kk); if(!P.every(c=>PC6.has(S,c))) continue; const rest=S.filter(c=>!PC6.has(P,c)); if(PC6.conn(P)&&PC6.conn(rest)&&PC6.canon(rest)===cb) return true; } } return false; };
PC6.T4={I:[[0,0,0],[1,0,0],[2,0,0],[3,0,0]],O:[[0,0,0],[1,0,0],[0,1,0],[1,1,0]],L:[[0,0,0],[1,0,0],[2,0,0],[2,1,0]],T:[[0,0,0],[1,0,0],[2,0,0],[1,1,0]],S:[[0,0,0],[1,0,0],[1,1,0],[2,1,0]],B:[[0,0,0],[1,0,0],[0,1,0],[0,0,1]],A:[[0,0,0],[1,0,0],[1,1,0],[1,1,1]],C:[[0,0,0],[1,0,0],[1,1,0],[0,0,1]]};
PC6.T3={I3:[[0,0,0],[1,0,0],[2,0,0]],L3:[[0,0,0],[1,0,0],[0,1,0]]};
/* 가와 나를 붙인 모양(바닥에 놓이고 모두 보이게) */
PC6.join=(A,B)=>{ for(let t=0;t<300;t++){ const a=PC6.pose(A), b=PC6.pose(B); if(!a||!b) return null; const d=[rnd(-2,3),rnd(-2,3),rndPick(0,0,0,1)]; const bb=b.map(c=>[c[0]+d[0],c[1]+d[1],c[2]+d[2]]); if(bb.some(c=>PC6.has(a,c))) continue; const U=PC6.norm([...a,...bb]); if(!PC6.conn(U)||!PC6.ground(U)||!PC6.allVis(U,3)) continue; if(Math.max(...U.map(c=>c[0]))>3||Math.max(...U.map(c=>c[1]))>3||Math.max(...U.map(c=>c[2]))>1) continue; return U; } return null; };
const pc6J=['㉠','㉡','㉢','㉣'];
const pc6Row=(cards,lab)=>`<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;align-items:flex-end">${cards.map((c,i)=>`<div style="display:flex;flex-direction:column;align-items:center;gap:2px;background:#fff;border:1.5px solid #EBD9BC;border-radius:10px;padding:4px 6px;min-width:72px">${c}<b style="font-size:.95rem;color:#4A2E14">${lab?lab[i]:pc6J[i]}</b></div>`).join('')}</div>`;

/* ---------- S6-83 여러 가지 모양 만들기 ---------- */
/* ① 돌리거나 눕히면 같은 모양 찾기 */
ADD6('S6-83', ()=>{ for(let t=0;t<60;t++){ const names=Object.keys(PC6.T4), tn=rndPick(...names), T=PC6.T4[tn]; const p0=PC6.pose(T); if(!p0) continue; const p1=PC6.pose(T,[PC6.key(p0)]); if(!p1) continue;
    const ct=PC6.canon(T), chiral=PC6.canon(PC6.mirror(T))!==ct; const others=shuffle(names.filter(n=>n!==tn&&PC6.canon(PC6.T4[n])!==ct)); let ds=[]; if(chiral) ds.push(PC6.mirror(T)); for(const n of others){ if(ds.length>=2) break; if(!ds.some(d=>PC6.canon(d)===PC6.canon(PC6.T4[n]))) ds.push(PC6.T4[n]); }
    const dp=ds.map(d=>PC6.pose(d)); if(dp.some(x=>!x)) continue; const ord=shuffle([0,1,2]); const pics=[p1,...dp]; const cards=ord.map(i=>PC6.svg(pics[i])); const ans=pc6J[ord.indexOf(0)];
    const vis=`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${pc6Row([PC6.svg(p0,{w:96})],['처음 모양'])}${pc6Row(cards)}</div>`;
    const o=CF('처음 모양을 돌리거나 눕혀서 놓은 것을 찾아 기호를 고르세요.',vis,ans,pc6J.slice(0,3)); o.mis={}; pc6J.slice(0,3).forEach(j=>{ if(j!==ans) o.mis[j]='G6-23'; }); o.diag=1;
    o.hint='쌓기나무 4개가 어떻게 이어져 있는지 보세요. 한 줄로 몇 개가 이어졌는지, 위로 올라간 것이 있는지 견주어요.'; return o; } return null; });
/* ② 쌓기나무 4개로 만든 모양이 아닌 것 */
ADD6('S6-83', ()=>{ for(let t=0;t<60;t++){ const ns=shuffle(Object.keys(PC6.T4)).slice(0,3); const odd=rndPick(3,5); let X;
    if(odd===3) X=PC6.T3[rndPick('I3','L3')]; else { const base=PC6.T4[rndPick('L','T','S','O')]; const c=rndPick(...base), d=rndPick(...PC6.D6.filter(d=>d[2]===0)); const n=[c[0]+d[0],c[1]+d[1],0]; if(PC6.has(base,n)) continue; X=[...base,n]; }
    const pics=[...ns.map(n=>PC6.pose(PC6.T4[n],null,3)),PC6.pose(X,null,3)]; if(pics.some(p=>!p)) continue; const ord=shuffle([0,1,2,3]); const ans=pc6J[ord.indexOf(3)];
    const o=CF('쌓기나무 4개로 만든 모양이 아닌 것을 찾아 기호를 고르세요.',pc6Row(ord.map(i=>PC6.svg(pics[i])))   ,ans,pc6J.slice()); o.mis={}; pc6J.forEach(j=>{ if(j!==ans) o.mis[j]='G6-24'; }); o.diag=1;
    o.hint='모양마다 쌓기나무를 하나씩 세어 보세요.'; return o; } return null; });
/* ③ 몇 가지·같은 모양의 뜻 */
FB6['S6-83']=MT([
  ['쌓기나무 4개를 면끼리 이어 붙여 만들 수 있는 서로 다른 모양은 모두 몇 가지일까요? (돌리거나 뒤집어서 같은 모양은 한 가지로 세요.)','8가지',[['12가지','G6-23'],['4가지',null],['6가지',null]]],
  ['쌓기나무 3개를 면끼리 이어 붙여 만들 수 있는 서로 다른 모양은 모두 몇 가지일까요? (돌리거나 뒤집어서 같은 모양은 한 가지로 세요.)','2가지',[['4가지','G6-23'],['1가지',null],['3가지',null]]],
  ['쌓기나무 모양 하나를 돌려서 눕혔더니 처음과 놓인 방향이 달라졌어요. 두 모양은 어떨까요?','같은 모양이에요',[['방향이 달라졌으니 다른 모양이에요','G6-23'],['쌓기나무 수가 달라졌어요','G6-24']]],
  ['모양 가는 쌓기나무 3개, 모양 나는 쌓기나무 4개로 만들었어요. 가와 나를 붙여 만든 새 모양은 쌓기나무 몇 개로 되어 있을까요?','7개',[['4개','G6-24'],['12개',null],['1개',null]]]]); ADD('S6-83',FB6['S6-83']);
/* ④ 그림과 같은 모양 만들기(돌려 놓아도 돼요) — 쌓기 판 */
ADD6('S6-83', ()=>{ for(let t=0;t<60;t++){ const tn=rndPick('O','L','T','S','B','A','C'), T=PC6.T4[tn]; const p=PC6.pose(T); if(!p) continue; const R=PC6.orients(T).map(PC6.toH).find(h=>h); if(!R) continue; const ct=PC6.canon(T), cm=PC6.canon(PC6.mirror(T));
    return MQ('쌓기나무 4개로 그림과 같은 모양을 만들어 보세요. 방향은 돌려 놓아도 돼요.','바닥을 누르면 놓이고, 놓인 쌓기나무를 누르면 위에 얹혀요. 길게 누르면 빠져요. 다 만들면 돌려 보며 그림과 견주어요.',
      stack3D({cond:skCond(skBox(`<div style="width:120px">${PC6.svg(p,{w:110})}</div>`,'이 모양')), check:H=>{ const S=PC6.fromH(H); return S.length===4&&PC6.canon(S)===ct; }, reveal:R,
        mcode:H=>{ const S=PC6.fromH(H); if(S.length!==4) return 'G6-24'; if(cm!==ct&&PC6.canon(S)===cm) return 'G6-23'; return null; }}),'그림과 같은 모양이에요'); } return null; });
/* ⑤ 보기와 다른 모양 만들기 */
ADD6('S6-83', ()=>{ for(let t=0;t<60;t++){ const shown=shuffle(['O','L','T','S','B','A','C']).slice(0,rndPick(2,3)); const cs=shown.map(n=>PC6.canon(PC6.T4[n])); const pics=shown.map(n=>PC6.pose(PC6.T4[n])); if(pics.some(p=>!p)) continue;
    const rest=['O','L','T','S','B','A','C'].filter(n=>!cs.includes(PC6.canon(PC6.T4[n]))); const R=PC6.orients(PC6.T4[rest[0]]).map(PC6.toH).find(h=>h); if(!R) continue;
    return MQ(`쌓기나무 4개로 아래 ${shown.length}가지와 다른 모양을 하나 만들어 보세요.`,'돌리거나 뒤집어서 겹쳐지면 같은 모양이에요. 쌓기나무 4개를 모두 면끼리 붙여요.',
      stack3D({cond:skCond(pc6Row(pics.map(p=>PC6.svg(p,{w:72})))), check:H=>{ const S=PC6.fromH(H); return S.length===4&&PC6.conn(S)&&!cs.includes(PC6.canon(S)); }, reveal:R,
        mcode:H=>{ const S=PC6.fromH(H); if(S.length!==4) return 'G6-24'; if(PC6.conn(S)&&cs.includes(PC6.canon(S))) return 'G6-23'; return null; }}),'다른 모양을 만들었어요'); } return null; });
/* ⑥ 가와 나를 붙여 만들 수 있는 모양 */
ADD6('S6-83', ()=>{ for(let t=0;t<80;t++){ const an=rndPick('I3','L3'), A=PC6.T3[an], bn=rndPick('O','L','T','S'), B=PC6.T4[bn]; const U=PC6.join(A,B); if(!U) continue;
    const cn=rndPick(...['O','L','T','S','B'].filter(n=>PC6.canon(PC6.T4[n])!==PC6.canon(B))); const D1=PC6.join(A,PC6.T4[cn]); const D2=PC6.join(A,PC6.T3[an==='I3'?'L3':'I3']); if(!D1||!D2) continue;
    const cu=PC6.canon(U); if(PC6.canon(D1)===cu||PC6.decomp(D1,A,B)) continue; const pa=PC6.pose(A), pb=PC6.pose(B); if(!pa||!pb) continue;
    const ord=shuffle([0,1,2]), pics=[U,D1,D2], codes=[null,'G6-25','G6-24']; const ans=pc6J[ord.indexOf(0)];
    const vis=`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${pc6Row([PC6.svg(pa,{w:70}),PC6.svg(pb,{w:76})],['가','나'])}${pc6Row(ord.map(i=>PC6.svg(pics[i],{w:98})))}</div>`;
    const o=CF('가와 나를 한 번씩 써서 붙여 만들 수 있는 모양을 찾아 기호를 고르세요.',vis,ans,pc6J.slice(0,3)); o.mis={}; ord.forEach((i,k)=>{ if(codes[i]) o.mis[pc6J[k]]=codes[i]; }); o.diag=1;
    o.hint='먼저 쌓기나무 수가 3 + 4 = 7개인지 세어 보세요. 그다음 가 모양을 찾아 떼어 내고, 남은 부분이 나와 같은지 돌려 보세요.'; return o; } return null; });
/* ⑦ 가에 어떤 모양을 붙였을까 */
ADD6('S6-83', ()=>{ for(let t=0;t<80;t++){ const an=rndPick('I3','L3'), A=PC6.T3[an], bn=rndPick('O','L','T','S'), B=PC6.T4[bn]; const U=PC6.join(A,B); if(!U) continue;
    const cn=rndPick(...['O','L','T','S','B'].filter(n=>PC6.canon(PC6.T4[n])!==PC6.canon(B))), C=PC6.T4[cn], E=PC6.T3[an==='I3'?'L3':'I3'];
    if(PC6.decomp(U,A,C)) continue; const pa=PC6.pose(A), pu=PC6.pose(U)||U, p1=PC6.pose(B), p2=PC6.pose(C), p3=PC6.pose(E); if(!pa||!p1||!p2||!p3) continue;
    const ord=shuffle([0,1,2]), pics=[p1,p2,p3], codes=[null,'G6-25','G6-24']; const ans=pc6J[ord.indexOf(0)];
    const vis=`<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${pc6Row([PC6.svg(pa,{w:70}),PC6.svg(U,{w:100})],['가','가에 붙여 만든 모양'])}${pc6Row(ord.map(i=>PC6.svg(pics[i],{w:76})))}</div>`;
    const o=CF('가 모양에 어떤 모양을 붙여서 만든 것일까요? 붙인 모양을 찾아 기호를 고르세요.',vis,ans,pc6J.slice(0,3)); o.mis={}; ord.forEach((i,k)=>{ if(codes[i]) o.mis[pc6J[k]]=codes[i]; }); o.diag=1;
    o.hint='만든 모양의 쌓기나무 수에서 가의 쌓기나무 수를 빼 보세요. 그리고 가를 떼어 낸 나머지 모양을 떠올려요.'; return o; } return null; });

/* ---------- S6-84 원을 어림해요 ---------- */
const c84=(d,{hexIn=false,hexOut=false,sqIn=false,sqOut=false,tri=null,lab=true}={})=>{ const R=62, cx=80, cy=78; let g='';
  const hex=(r,rot)=>Array.from({length:6},(_,i)=>{ const a=(i*60+rot)*Math.PI/180; return [cx+r*Math.cos(a),cy+r*Math.sin(a)]; });
  const poly=(P,f,st)=>`<polygon points="${P.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="${st}" stroke-width="1.8"/>`;
  if(sqOut) g+=poly([[cx-R,cy-R],[cx+R,cy-R],[cx+R,cy+R],[cx-R,cy+R]],'#FDECEA','#D2477A');
  const Ro=R/Math.cos(Math.PI/6); if(hexOut) g+=poly(hex(Ro,0),'#FDECEA','#D2477A');
  g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${(sqOut||hexOut)?'#FFF8EC':'#FFF3D6'}" stroke="${GX_S}" stroke-width="2"/>`;
  if(hexIn) g+=poly(hex(R,0),'#E4F2D8','#3F8A3A'); if(sqIn) g+=poly([[cx,cy-R],[cx+R,cy],[cx,cy+R],[cx-R,cy]],'#E4F2D8','#3F8A3A');
  if(tri==='in'){ const H=hex(R,0); g+=poly([[cx,cy],H[0],H[1]],'#9ED36A','#3F8A3A'); }
  if(tri==='out'){ const H=hex(Ro,0); g+=poly([[cx,cy],H[4],H[5]],'#F6B3C5','#D2477A'); }
  g+=`<circle cx="${cx}" cy="${cy}" r="2.6" fill="${GX_S}"/>`;
  if(lab&&d!=null){ g+=`<line x1="${cx-R}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="#2F6FA8" stroke-width="1.6" stroke-dasharray="4 3"/>`+gxT(cx,cy-6,`${d} cm`,12,'#2F6FA8'); }
  return cpWrap(cpSvg(g,160,158,180)); };
/* ① 원 안 정육각형·원 밖 정사각형의 둘레 */
ADD6('S6-84', ()=>{ const d=rndPick(4,6,8,10,12,14,16,20), k=rnd(0,1);
  const vis=c84(d,{hexIn:true,sqOut:true}); const q=k?`지름이 ${d} cm인 원 안에 꼭 맞는 정육각형(초록)을 그렸어요. 정육각형의 둘레는 몇 cm일까요?`:`지름이 ${d} cm인 원 밖에 꼭 맞는 정사각형(분홍)을 그렸어요. 정사각형의 둘레는 몇 cm일까요?`;
  const ans=k?3*d:4*d, wr=k?[[6*d,'G6-28'],[4*d,null]]:[[2*d,'G6-28'],[3*d,null]];
  const o=WM(q,vis,ans,wr,'','cm'); o.hint=k?'원 안의 정육각형은 정삼각형 6개로 나뉘어요. 한 변은 반지름과 같아요.':'원 밖의 정사각형 한 변은 원의 지름과 같아요.'; return o; });
/* ② 원주는 지름의 몇 배쯤 */
ADD6('S6-84', ()=>{ const d=rndPick(3,5,6,7,9,10,12); const vis=c84(d,{hexIn:true,sqOut:true});
  return MC(`지름이 ${d} cm인 원이에요. 원 안의 정육각형 둘레와 원 밖의 정사각형 둘레를 이용하면, 원주는 어떻다고 말할 수 있을까요?`,vis,`${3*d} cm보다 길고 ${4*d} cm보다 짧아요`,[[`${3*d} cm와 같아요`,'G6-27'],[`${4*d} cm보다 길어요`,null],[`${2*d} cm보다 길고 ${3*d} cm보다 짧아요`,'G6-28']]); });
FB6['S6-84']=MT([
  ['원 안에 꼭 맞는 정육각형의 둘레는 지름의 3배, 원 밖에 꼭 맞는 정사각형의 둘레는 지름의 4배예요. 원주는 지름의 몇 배쯤일까요?','3배보다 크고 4배보다 작아요',[['꼭 3배예요','G6-27'],['4배보다 커요',null],['2배쯤이에요','G6-28']]],
  ['원 안에 꼭 맞는 정사각형의 넓이는 (반지름 × 반지름)의 2배, 원 밖에 꼭 맞는 정사각형의 넓이는 (반지름 × 반지름)의 4배예요. 원의 넓이는 (반지름 × 반지름)의 몇 배쯤일까요?','2배보다 크고 4배보다 작아요',[['꼭 4배예요','G6-27'],['2배보다 작아요',null],['1배쯤이에요',null]]]]); ADD('S6-84',FB6['S6-84']);
/* ③ 원 안·밖 정육각형으로 넓이 어림 */
ADD6('S6-84', ()=>{ const a=rndPick(12,15,18,20,24,27,30), b=a+rndPick(3,4,5,6); const k=rnd(0,2);
  const vis=c84(null,{hexIn:true,hexOut:true,tri:k===1?'out':'in',lab:false});
  if(k===0){ const o=WM(`원 안에 꼭 맞는 정육각형을 그렸어요. 초록 삼각형 하나의 넓이가 ${a} cm²일 때, 원 안의 정육각형의 넓이는 몇 cm²일까요?`,vis,6*a,[[a,'G6-30'],[4*a,null],[3*a,null]],'','cm²'); o.hint='원 안의 정육각형은 초록 삼각형과 똑같은 삼각형 6개로 나뉘어요.'; return o; }
  if(k===1){ const o=WM(`원 밖에 꼭 맞는 정육각형을 그렸어요. 분홍 삼각형 하나의 넓이가 ${b} cm²일 때, 원 밖의 정육각형의 넓이는 몇 cm²일까요?`,vis,6*b,[[b,'G6-30'],[4*b,null],[3*b,null]],'','cm²'); o.hint='원 밖의 정육각형도 분홍 삼각형과 똑같은 삼각형 6개로 나뉘어요.'; return o; }
  return MC(`원 안의 정육각형 넓이는 ${6*a} cm², 원 밖의 정육각형 넓이는 ${6*b} cm²예요. 원의 넓이를 바르게 어림한 것은?`,vis,`${6*a} cm²보다 넓고 ${6*b} cm²보다 좁아요`,[[`${6*b} cm²와 같아요`,'G6-27'],[`${6*b} cm²보다 넓어요`,null],[`${6*a} cm²보다 좁아요`,null]]); });
/* ④ 원 안·밖 정사각형으로 넓이 어림(지름 × 지름 ÷ 2, 지름 × 지름) */
ADD6('S6-84', ()=>{ const d=rndPick(4,6,8,10,12,14,20), k=rnd(0,1); const vis=c84(d,{sqIn:true,sqOut:true});
  if(k===0){ const o=WM(`지름이 ${d} cm인 원 안에 꼭 맞는 정사각형(초록)을 그렸어요. 이 정사각형의 넓이는 몇 cm²일까요?`,vis,d*d/2,[[d*d,'G6-30'],[d*d/4,null]],'','cm²'); o.hint='초록 정사각형은 두 대각선이 모두 지름이에요. 마름모의 넓이처럼 (지름) × (지름) ÷ 2로 구해요.'; return o; }
  return MC(`지름이 ${d} cm인 원 안과 밖에 꼭 맞는 정사각형을 그렸어요. 원의 넓이를 바르게 어림한 것은?`,vis,`${d*d/2} cm²보다 넓고 ${d*d} cm²보다 좁아요`,[[`${d*d} cm²와 같아요`,'G6-27'],[`${d*d} cm²보다 넓고 ${2*d*d} cm²보다 좁아요`,'G6-30'],[`${d*d/2} cm²보다 좁아요`,null]]); });
/* ⑤ 모눈에서 원 안에 꼭 들어간 칸 칠하기(조작) */
const M84={};
M84.grid=r=>{ const N=2*r, u=r===3?42:34; const cells=[]; for(let i=0;i<N;i++) for(let j=0;j<N;j++){ const xs=[j-r,j+1-r], ys=[i-r,i+1-r]; const far=Math.max(...xs.map(Math.abs))**2+Math.max(...ys.map(Math.abs))**2; const nx=xs[0]>0?xs[0]:xs[1]<0?xs[1]:0, ny=ys[0]>0?ys[0]:ys[1]<0?ys[1]:0; const near=nx*nx+ny*ny; cells.push({i,j,inside:far<=r*r+1e-9,edge:far>r*r+1e-9&&near<r*r-1e-9}); }
  const sel=cells.map(()=>false), inN=cells.filter(c=>c.inside).length;
  const o={ draw(){ let g=''; cells.forEach((c,k)=>{ g+=`<rect data-ma="c${k}" x="${c.j*u}" y="${c.i*u}" width="${u}" height="${u}" fill="${sel[k]?'#9ED36A':'#fff'}" stroke="#C9BBA6" stroke-width="1" style="cursor:pointer"/>`; });
      g+=`<circle cx="${r*u}" cy="${r*u}" r="${r*u}" fill="none" stroke="#7A4A1E" stroke-width="2.4" pointer-events="none"/><circle cx="${r*u}" cy="${r*u}" r="3" fill="#7A4A1E" pointer-events="none"/>`;
      const n=sel.filter(Boolean).length;
      return `<svg viewBox="-2 -2 ${N*u+4} ${N*u+4}" width="${N*u+4}" style="max-width:100%;background:#fff;border-radius:8px;touch-action:manipulation">${g}</svg><div style="font-size:1.05rem">칠한 칸: <b>${n}</b>칸 (한 칸 = 1 cm²)</div>${m2b('clr','모두 지우기','font-size:.9rem;min-height:38px')}`; },
    on(a){ if(a==='clr'){ sel.fill(false); } else if(a[0]==='c'){ const k=+a.slice(1); sel[k]=!sel[k]; try{ sfx('pop'); }catch(e){} } },
    check(){ return cells.every((c,k)=>sel[k]===c.inside); },
    wrong(){ if(cells.some((c,k)=>sel[k]&&c.edge)) return '원에 걸친 칸까지 칠했어요'; return null; },
    reveal(){ cells.forEach((c,k)=>sel[k]=c.inside); },
    goal(){ const taps=cells.map((c,k)=>c.inside?'c'+k:null).filter(Boolean); const e=cells.findIndex(c=>c.edge); return {taps,mis:[...taps,'c'+e],misName:'원에 걸친 칸까지 칠했어요'}; },
    state:()=>({n:sel.filter(Boolean).length}) };
  const m=m2make(o); m._o=o; m._inN=inN; return m; };
ADD6('S6-84', ()=>{ const r=rndPick(3,4); const m=M84.grid(r); const inN=m._inN;
  return m2q(`반지름이 ${r} cm인 원을 1 cm 모눈 위에 그렸어요. 원 안에 꼭 들어가는 칸만 모두 눌러 칠해 보세요.`,'원의 선에 걸친 칸은 원 밖으로 조금 나가요. 칸 전체가 원 안에 있는 칸만 칠해요.',m,`원 안에 꼭 들어가는 칸은 ${inN}칸 → 원의 넓이는 ${inN} cm²보다 넓어요`,{'원에 걸친 칸까지 칠했어요':'G6-29'}); });

/* ---------- S6-85 돌려서 만든 입체 ---------- */
const r85=(kind,{a=3,b=5,c=null,lab=true}={})=>{ const u=kind==='semi'?13:15, ox=40, oy=16; let g='', H=0;
  const ax=(y1,y2)=>`<line x1="${ox}" y1="${y1-12}" x2="${ox}" y2="${y2+12}" stroke="#D2477A" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M${ox-13} ${y1-8} a13 5 0 1 0 26 0" fill="none" stroke="#D2477A" stroke-width="1.6"/><path d="M${ox+13} ${y1-8} l-5 -4 M${ox+13} ${y1-8} l-6 2" stroke="#D2477A" stroke-width="1.6"/>`;
  if(kind==='rect'){ const W=a*u, Hh=b*u; H=Hh+2*oy+12; g+=`<rect x="${ox}" y="${oy+12}" width="${W}" height="${Hh}" fill="${GX_F}" stroke="${GX_S}" stroke-width="2"/>`+ax(oy+12,oy+12+Hh); if(lab) g+=gxT(ox+W/2,oy+12+Hh+16,`${a} cm`,12)+gxT(ox+W+6,oy+12+Hh/2+4,`${b} cm`,12,'#4A2E14','start'); }
  if(kind==='tri'){ const W=a*u, Hh=b*u; H=Hh+2*oy+12; const y0=oy+12; g+=`<polygon points="${ox},${y0} ${ox},${y0+Hh} ${ox+W},${y0+Hh}" fill="${GX_F}" stroke="${GX_S}" stroke-width="2"/><path d="M${ox} ${y0+Hh-9} h9 v9" fill="none" stroke="${GX_S}"/>`+ax(y0,y0+Hh); if(lab){ g+=gxT(ox+W/2,y0+Hh+16,`${a} cm`,12)+gxT(ox-6,y0+Hh/2+4,`${b} cm`,12,'#4A2E14','end'); if(c) g+=gxT(ox+W/2+8,y0+Hh/2-2,`${c} cm`,12,'#4A2E14','start'); } }
  if(kind==='semi'){ const R=a*u, y0=oy+12; H=2*R+2*oy+12; g+=`<path d="M${ox} ${y0} A${R} ${R} 0 0 1 ${ox} ${y0+2*R} Z" fill="${GX_F}" stroke="${GX_S}" stroke-width="2"/>`+ax(y0,y0+2*R); if(lab) g+=gxT(ox-6,y0+R+4,`${2*a} cm`,12,'#4A2E14','end'); }
  const W=ox+(kind==='semi'?a*u:a*u)+62; return cpWrap(cpSvg(g,Math.max(W,150),H+8,220),'분홍 점선을 축으로 한 바퀴 돌려요'); };
FB6['S6-85']=MT([
  ['직사각형을 한 변을 축으로 하여 한 바퀴 돌리면 어떤 입체도형이 될까요?','원기둥',[['사각기둥','G6-31'],['원뿔',null],['구',null]]],
  ['직각삼각형을 직각을 낀 한 변을 축으로 하여 한 바퀴 돌리면 어떤 입체도형이 될까요?','원뿔',[['삼각뿔','G6-31'],['원기둥',null],['구',null]]],
  ['반원을 지름을 축으로 하여 한 바퀴 돌리면 어떤 입체도형이 될까요?','구',[['원','G6-31'],['원기둥',null],['원뿔',null]]],
  ['직사각형을 한 변을 축으로 돌려 원기둥을 만들었어요. 축이 된 변의 길이는 원기둥의 무엇과 같을까요?','높이',[['밑면의 지름','G6-32'],['밑면의 둘레',null]]]]); ADD('S6-85',FB6['S6-85']);
/* ① 어떤 입체가 될까 */
ADD6('S6-85', ()=>{ const k=rndPick('rect','tri','semi'); const vis=r85(k,{a:k==='semi'?3:rnd(2,4),b:rnd(4,6),lab:false});
  const ans={rect:'원기둥',tri:'원뿔',semi:'구'}[k], trap={rect:'사각기둥',tri:'삼각뿔',semi:'원뿔'}[k];
  return MC('평면도형을 분홍 점선을 축으로 한 바퀴 돌렸어요. 어떤 입체도형이 될까요?',vis,ans,[[trap,k==='semi'?null:'G6-31'],...['원기둥','원뿔','구'].filter(x=>x!==ans).map(x=>[x,null])]); });
/* ② 직사각형 → 원기둥 */
ADD6('S6-85', ()=>{ const a=rnd(2,6), b=rnd(3,8), k=rnd(0,1); if(a===b) return null; const vis=r85('rect',{a,b});
  if(k===0){ const o=WM(`가로 ${a} cm, 세로 ${b} cm인 직사각형을 세로를 축으로 한 바퀴 돌려 원기둥을 만들었어요. 원기둥의 밑면의 지름은 몇 cm일까요?`,vis,2*a,[[a,'G6-32'],[b,null],[2*b,null]],'','cm'); o.hint='축에서 떨어진 가로가 밑면의 반지름이 돼요. 지름은 반지름의 2배예요.'; return o; }
  const o=WM(`가로 ${a} cm, 세로 ${b} cm인 직사각형을 세로를 축으로 한 바퀴 돌려 원기둥을 만들었어요. 원기둥의 높이는 몇 cm일까요?`,vis,b,[[a,'G6-32'],[2*a,null],[2*b,null]],'','cm'); o.hint='축이 된 변의 길이가 원기둥의 높이가 돼요.'; return o; });
/* ③ 직각삼각형 → 원뿔 */
ADD6('S6-85', ()=>{ const [a,b,c]=rndPick([3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[9,12,15],[12,9,15],[8,15,17]); const k=rnd(0,2); /* 그림은 비율만 맞추고(축소), 길이는 아래 글로 */
  const pic=r85('tri',{a:Math.min(6,Math.max(2,Math.round(a*5/Math.max(a,b)))),b:Math.min(6,Math.max(2,Math.round(b*5/Math.max(a,b)))),lab:false});
  const box=`<div style="text-align:center">${pic}<div style="font-size:.95rem;color:#4A2E14">밑변 ${a} cm · 높이(축) ${b} cm · 빗변 ${c} cm</div></div>`;
  if(k===0){ const o=WM(`밑변 ${a} cm, 높이 ${b} cm, 빗변 ${c} cm인 직각삼각형을 높이를 축으로 한 바퀴 돌려 원뿔을 만들었어요. 원뿔의 밑면의 지름은 몇 cm일까요?`,box,2*a,[[a,'G6-32'],[2*b,null],[c,null]],'','cm'); o.hint='축에서 떨어진 밑변이 밑면의 반지름이 돼요.'; return o; }
  if(k===1){ const o=WM(`밑변 ${a} cm, 높이 ${b} cm, 빗변 ${c} cm인 직각삼각형을 높이를 축으로 한 바퀴 돌려 원뿔을 만들었어요. 원뿔의 모선의 길이는 몇 cm일까요?`,box,c,[[b,'G6-04'],[a,null],[2*a,null]],'','cm'); o.hint='원뿔의 꼭짓점과 밑면 둘레의 한 점을 이은 선분이 모선이에요. 빗변이 돌면서 모선이 돼요.'; return o; }
  const o=WM(`밑변 ${a} cm, 높이 ${b} cm, 빗변 ${c} cm인 직각삼각형을 높이를 축으로 한 바퀴 돌려 원뿔을 만들었어요. 원뿔의 높이는 몇 cm일까요?`,box,b,[[c,'G6-04'],[a,null],[2*a,null]],'','cm'); o.hint='원뿔의 높이는 꼭짓점에서 밑면에 수직인 선분, 곧 축이 된 변이에요.'; return o; });
/* ④ 반원 → 구 */
ADD6('S6-85', ()=>{ const d=rndPick(4,6,8,10,12,14,16,20), k=rnd(0,1); const vis=r85('semi',{a:3,lab:false}); const box=`<div style="text-align:center">${vis}<div style="font-size:.95rem;color:#4A2E14">반원의 지름 ${d} cm</div></div>`;
  if(k===0){ const o=WM(`지름이 ${d} cm인 반원을 지름을 축으로 한 바퀴 돌려 구를 만들었어요. 구의 반지름은 몇 cm일까요?`,box,d/2,[[d,'G6-32'],[2*d,null]],'','cm'); o.hint='반원의 지름이 구의 지름이 돼요. 반지름은 그 반이에요.'; return o; }
  return MC(`지름이 ${d} cm인 반원을 지름을 축으로 한 바퀴 돌렸어요. 만들어진 입체도형과 그 지름을 바르게 말한 것은?`,box,`구, 지름 ${d} cm`,[[`구, 지름 ${2*d} cm`,'G6-32'],[`원, 지름 ${d} cm`,'G6-31'],[`원뿔, 지름 ${d} cm`,null]]); });
/* ⑤ 원기둥을 만들려면 어떤 직사각형을 */
ADD6('S6-85', ()=>{ const r=rnd(2,6), h=rnd(3,9); if(r===h||2*r===h) return null;
  return MC(`밑면의 지름이 ${2*r} cm, 높이가 ${h} cm인 원기둥을 만들려고 해요. 어떤 직사각형을 세로를 축으로 한 바퀴 돌려야 할까요?`,'',`가로 ${r} cm, 세로 ${h} cm인 직사각형`,[[`가로 ${2*r} cm, 세로 ${h} cm인 직사각형`,'G6-32'],[`가로 ${h} cm, 세로 ${r} cm인 직사각형`,null],[`가로 ${h} cm, 세로 ${2*r} cm인 직사각형`,null]]); });
/* ⑥ 돌리면 어떤 입체? 칸에 나누기(조작) */
ADD6('S6-85', ()=>{ const mini=(k,v)=>{ const X=14, T=8, B=60; let g=`<line x1="${X}" y1="${T-5}" x2="${X}" y2="${B+5}" stroke="#D2477A" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    if(k==='rect'){ const w=v?24:40, h=v?52:30; g+=`<rect x="${X}" y="${B-h}" width="${w}" height="${h}" fill="${GX_F}" stroke="${GX_S}" stroke-width="2"/>`; }
    if(k==='tri'){ const w=v?26:40, h=v?52:34; g+=`<polygon points="${X},${B-h} ${X},${B} ${X+w},${B}" fill="${GX_F}" stroke="${GX_S}" stroke-width="2"/>`; }
    if(k==='semi'){ const R=v?20:26, c=(T+B)/2; g+=`<path d="M${X} ${c-R} A${R} ${R} 0 0 1 ${X} ${c+R} Z" fill="${GX_F}" stroke="${GX_S}" stroke-width="2"/>`; }
    return `<svg viewBox="0 0 64 68" width="62" style="display:block">${g}</svg>`; };
  const it=shuffle([{lab:mini('rect',0),bin:0},{lab:mini('rect',1),bin:0},{lab:mini('tri',0),bin:1,trap:{bin:0,name:'삼각형도 돌리면 원뿔이 돼요'}},{lab:mini('tri',1),bin:1},{lab:mini('semi',0),bin:2},{lab:mini('semi',1),bin:2,trap:{bin:1,name:'반원을 돌리면 구가 돼요'}}]).slice(0,5);
  if(!it.some(x=>x.trap)) it[0]=Object.assign({},it[0],it[0].bin===1?{trap:{bin:0,name:'삼각형도 돌리면 원뿔이 돼요'}}:it[0].bin===2?{trap:{bin:1,name:'반원을 돌리면 구가 돼요'}}:{trap:{bin:1,name:'직사각형을 돌리면 원기둥이 돼요'}});
  return m3binsQ('평면도형을 분홍 점선을 축으로 한 바퀴 돌리면 어떤 입체가 될까요? 알맞은 칸에 넣어 보세요.','직사각형 → 원기둥, 직각삼각형 → 원뿔, 반원 → 구예요.',it,['원기둥','원뿔','구'],{'삼각형도 돌리면 원뿔이 돼요':'G6-31','반원을 돌리면 구가 돼요':'G6-31','직사각형을 돌리면 원기둥이 돼요':'G6-31'}); });

/* ---------- S4-23 그래프로 나타내요 ---------- */
const g23Sets=[['아카시아꿀','유채꿀','밤꿀','그 밖의 꿀'],['사과','딸기','귤','복숭아'],['축구','줄넘기','피구','수영'],['강아지','고양이','햄스터','그 밖의 동물'],['장미','튤립','국화','무궁화']];
const g23Col=['#F2A65A','#7FB8E6','#9ED36A','#E79AC0'];
const g23Data=()=>{ for(let t=0;t<200;t++){ const n=rndPick(3,4), T=rndPick(40,50,200); const cells=[]; let left=20; for(let i=0;i<n-1;i++){ const v=rnd(2,Math.min(9,left-2*(n-1-i))); cells.push(v); left-=v; } cells.push(left); if(left<2||left>10) continue; cells.sort((a,b)=>b-a);
    const per=T/20; if(cells.some(c=>!Number.isInteger(c*per))) continue; if(new Set(cells).size<2) continue; const names=rndPick(...g23Sets).slice(0,n); if(n===3&&/그 밖/.test(names[2])) names[2]='기타';
    return {T,cats:cells.map((c,i)=>({n:names[i],cells:c,pct:c*5,cnt:c*per,col:g23Col[i]}))}; } return null; };
const g23Table=D=>`<table style="border-collapse:collapse;font-size:.9rem;margin:0 auto;background:#fff"><tr>${['항목',...D.cats.map(c=>c.n),'합계'].map(h=>`<th style="border:1px solid #D8C6A6;padding:3px 6px;background:#FFF3D6">${h}</th>`).join('')}</tr><tr>${['수',...D.cats.map(c=>c.cnt),D.T].map(h=>`<td style="border:1px solid #D8C6A6;padding:3px 6px;text-align:center">${h}</td>`).join('')}</tr></table>`;
const M23={};
M23.prop=(D,mode)=>{ const n=D.cats.length, cells=D.cats.map(()=>0);
  const o={ draw(){ const tot=cells.reduce((a,b)=>a+b,0); let g='';
      const owner=[]; cells.forEach((c,i)=>{ for(let k=0;k<c;k++) owner.push(i); });
      if(mode==='band'){ const u=15; for(let k=0;k<20;k++){ const i=owner[k]; g+=`<rect x="${k*u}" y="0" width="${u}" height="34" fill="${i!=null?D.cats[i].col:'#fff'}" stroke="#7A4A1E" stroke-width="${k%2?0.6:0.6}"/>`; }
        g+=`<rect x="0" y="0" width="${20*u}" height="34" fill="none" stroke="#7A4A1E" stroke-width="1.8"/>`; for(let k=0;k<=20;k+=2) g+=gxT(k*u,48,String(k*5),9,'#8A6A4A');
        let x=0; cells.forEach((c,i)=>{ if(c) g+=gxT((x+c/2)*u,22,`${c*5}%`,c>=2?11:8); x+=c; });
        g=`<svg viewBox="-8 -4 ${20*u+16} 58" width="${20*u+16}" style="max-width:100%">${g}</svg>`; }
      else { const R=70, cx=80, cy=80; for(let k=0;k<20;k++){ const i=owner[k], a0=(k*18-90)*Math.PI/180, a1=((k+1)*18-90)*Math.PI/180; g+=`<path d="M${cx} ${cy} L${(cx+R*Math.cos(a0)).toFixed(1)} ${(cy+R*Math.sin(a0)).toFixed(1)} A${R} ${R} 0 0 1 ${(cx+R*Math.cos(a1)).toFixed(1)} ${(cy+R*Math.sin(a1)).toFixed(1)} Z" fill="${i!=null?D.cats[i].col:'#fff'}" stroke="#C9A56B" stroke-width="0.7"/>`; }
        g+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#7A4A1E" stroke-width="1.8"/>`; let s=0; cells.forEach((c,i)=>{ if(c){ const am=((s+c/2)*18-90)*Math.PI/180; g+=gxT(cx+R*0.6*Math.cos(am),cy+R*0.6*Math.sin(am)+4,`${c*5}%`,c>=2?11:8); } s+=c; });
        g=`<svg viewBox="0 0 160 160" width="170" style="max-width:100%">${g}</svg>`; }
      const rows=D.cats.map((c,i)=>`<div style="display:flex;align-items:center;gap:6px;justify-content:center"><span style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${c.col};border:1px solid #7A4A1E"></span><span style="min-width:86px;text-align:left">${c.n}</span>${m2b('m'+i,'−','min-width:40px;min-height:40px;padding:2px 8px')}<b style="min-width:52px">${cells[i]}칸</b>${m2b('p'+i,'+','min-width:40px;min-height:40px;padding:2px 8px')}</div>`).join('');
      return `${g23Table(D)}${g}<div style="font-size:.9rem;color:#8A6A4A">한 칸 = 5% · 칠한 칸 ${tot}/20</div><div style="display:flex;flex-direction:column;gap:4px">${rows}</div>`; },
    on(a){ const i=+a.slice(1), tot=cells.reduce((x,y)=>x+y,0); if(a[0]==='p'&&tot<20){ cells[i]++; try{ sfx('pop'); }catch(e){} } if(a[0]==='m'&&cells[i]>0) cells[i]--; },
    check(){ return D.cats.every((c,i)=>cells[i]===c.cells); },
    wrong(){ if(D.cats.some((c,i)=>cells[i]===c.cnt&&c.cnt!==c.cells)) return '자료의 수만큼 칸을 칠했어요'; return null; },
    reveal(){ D.cats.forEach((c,i)=>cells[i]=c.cells); },
    goal(){ const taps=D.cats.flatMap((c,i)=>Array(c.cells).fill('p'+i)); const j=D.cats.findIndex(c=>c.cnt!==c.cells&&c.cnt<=20); let mis=null; if(j>=0){ mis=Array(D.cats[j].cnt).fill('p'+j); } return {taps,mis,misName:'자료의 수만큼 칸을 칠했어요'}; },
    state:()=>({c:cells.join('')}) };
  const m=m2make(o); m._o=o; return m; };
const g23Q=mode=>()=>{ const D=g23Data(); if(!D) return null; const m=M23.prop(D,mode);
  return m2q(`표를 보고 ${mode==='band'?'띠그래프':'원그래프'}로 나타내 보세요. 항목마다 백분율을 구해 그만큼 칸을 칠해요.`,`백분율 = (항목의 수) ÷ ${D.T} × 100이에요. 한 칸이 5%이니까 백분율을 5로 나누면 칸 수예요.`,m,D.cats.map(c=>`${c.n} ${c.pct}%`).join(', '),{'자료의 수만큼 칸을 칠했어요':'D6-01'}); };
ADD6('S4-23', g23Q('band'), g23Q('circle'));
/* ③ 표의 백분율 채우기 */
ADD6('S4-23', ()=>{ const D=g23Data(); if(!D) return null; const i=rnd(0,D.cats.length-1), c=D.cats[i];
  const o=WM(`조사한 자료를 표로 나타냈어요. ${c.n}${/[가-힣]$/.test(c.n)&&((c.n.charCodeAt(c.n.length-1)-0xAC00)%28)?'은':'는'} 전체의 몇 %일까요?`,g23Table(D),c.pct,[[c.cnt,'D6-01'],[100-c.pct,null]],'','%'); o.hint=`(${c.n}의 수) ÷ (전체 수 ${D.T}) × 100으로 구해요.`; return o; });
/* ④ 알맞은 그래프 칸에 나누기(조작) */
ADD6('S4-23', ()=>{ const P=[
    ['반별 학생 수 비교',0],['마을별 사과 생산량 비교',0],['나라별 수출액 비교',0],['좋아하는 운동별 학생 수 비교',0],
    ['내 키가 해마다 자란 모습',1],['한 달 동안 기온의 변화',1],['시간에 따른 화분 식물의 키',1],['요일별 체온의 변화',1],
    ['좋아하는 과일별 학생 수의 비율',2],['용돈을 쓴 곳별 비율',2],['우리 반 혈액형별 학생 수의 비율',2],['하루 생활 시간의 비율',2]];
  const pick=[0,1,2].flatMap(b=>shuffle(P.filter(p=>p[1]===b)).slice(0,2)); const tr=rnd(0,1)?4:5;
  const it=pick.map((p,k)=>({lab:`<span style="font-size:.85rem;line-height:1.25">${p[0]}</span>`,bin:p[1],trap:k===tr?{bin:0,name:'비율은 띠·원그래프가 알맞아요'}:null,missName:'자료의 목적에 맞는 그래프를 골라요'}));
  return m3binsQ('자료를 나타내기에 가장 알맞은 그래프 칸에 넣어 보세요.','여러 가지를 비교하면 막대그래프, 시간에 따라 변하면 꺾은선그래프, 전체에 대한 비율이면 띠·원그래프예요.',it,['막대그래프','꺾은선그래프','띠·원그래프'],{'비율은 띠·원그래프가 알맞아요':'D6-05','자료의 목적에 맞는 그래프를 골라요':'D6-05'}); });
/* ⑤ 그래프의 이름과 쓰임 */
FB6['S4-23']=MT([
  ['전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프를 무엇이라고 할까요?','띠그래프',[['꺾은선그래프','D6-05'],['막대그래프',null],['그림그래프',null]]],
  ['전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프를 무엇이라고 할까요?','원그래프',[['막대그래프','D6-05'],['띠그래프',null],['그림그래프',null]]],
  ['막대그래프와 원그래프 중, 전체 학생 수에서 각 혈액형별 학생 수가 차지하는 비율을 한눈에 알아보기 편리한 것은?','원그래프',[['막대그래프','D6-05']]],
  ['자료와 알맞은 그래프를 바르게 짝 지은 것은?','좋아하는 책의 종류별 학생 수의 비율 → 원그래프',[['나라별 수출 금액 비교 → 꺾은선그래프','D6-05'],['한 달 동안 기온의 변화 → 원그래프',null]]],
  ['띠그래프나 원그래프에서 항목들의 백분율을 모두 더하면 몇 %일까요?','100%',[['조사한 사람 수와 같아요','D6-01'],['50%',null],['360%',null]]]]); ADD('S4-23',FB6['S4-23']);
window.PC6=PC6; window.M84=M84; window.M23=M23;
