/* ===== fill8.js — 2차 레퍼런스에서 그림·조작이 필요해 미뤘던 종류 (12/20) =====
   180° 돌린 수 카드(디지털 숫자 + 카드 아래 도토리 표시로 위아래 구분), 점대칭 숫자, 정육면체 전개도 마주 보는 면,
   크고 작은 직사각형·정사각형 세기, 쌓기나무(남는 개수·층별 개수), 그림그래프 완성. 이름은 모두 8을 붙임. */
Object.assign(MIS,{
'G4-24':['수 카드를 통째로 180° 돌리면 숫자의 자리 순서도 거꾸로 된다는 것을 놓침','통째로 돌리면 맨 오른쪽 카드가 맨 왼쪽으로 와요. 카드 아래 도토리가 위로 가요.'],
'G4-25':['180° 돌리면 6은 9, 9는 6처럼 다른 숫자가 되는 것을 놓침','숫자를 머릿속에서 거꾸로 세워 보세요. 6을 돌리면 9가 돼요.'],
'G5-20':['180° 돌렸을 때 다른 모양이 되는 것(6·9 등)도 점대칭이라고 봄','점대칭은 180° 돌렸을 때 처음 모양과 똑같아야 해요. 6은 돌리면 9가 되니 점대칭이 아니에요.'],
'G5-21':['전개도에서 이웃한 면을 접었을 때 마주 보는(평행한) 면이라고 봄','전개도에서 한 칸 건너뛴 면이 마주 봐요. 맞닿은 면은 접으면 수직으로 만나요.'],
'G2-24':['크고 작은 도형을 셀 때 가장 작은 조각만 세고 합쳐진 도형을 빠뜨림','작은 칸 1개짜리, 2개짜리, 3개짜리…처럼 크기별로 나누어 빠짐없이 세요.'] });
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['G4-24',[['GC07',.9]]],['G4-25',[['GC07',.9]]],['G5-20',[['GC13',.9]]],['G5-21',[['GC14',.9]]],['G2-24',[['GC04',.9]]]); }catch(e){}

const ADDF8=(ep,...gs)=>ADD(ep,...gs.map(f=>{ const g=()=>{ for(let i=0;i<60;i++){ let q=null; try{ q=f(); }catch(e){ q=null; } if(q) return q; } return MT([['정사각형의 네 변의 길이는 모두 같을까요?','같아요',[['다를 수 있어요','G4-06'],['두 변만 같아요',null]]]])(); }; (window.__F8=window.__F8||[]).push([ep,g]); return g; }));
const W8=(q,ans,wr,post,hint,vis)=>{ const o=WM(q,vis||'',ans,wr.filter(w=>w[0]!=null&&String(w[0])!==String(ans)&&!(typeof w[0]==='number'&&(!isFinite(w[0])||w[0]<0||w[0]%1))),'',post||''); if(hint) o.hint=hint; return o; };
const MC8=(q,vis,ans,wr,hint)=>{ const seen=new Set([String(ans)]), w=[]; for(const x of wr){ if(x[0]==null) continue; const s=String(x[0]); if(seen.has(s)) continue; seen.add(s); w.push(x); } if(w.length<2) return null; const o=MC(q,vis,ans,w.slice(0,3)); if(hint) o.hint=hint; return o; };
const MCA8=(q,vis,ans,wr,hint)=>{ const seen=new Set([String(ans)]), w=[]; for(const x of wr){ if(x[0]==null) continue; const s=String(x[0]); if(seen.has(s)) continue; seen.add(s); w.push(x); } if(w.length<2) return null; const o=CF(q,vis,ans,[ans,...w.map(x=>x[0])]); o.mis={}; w.forEach(([v,c])=>{ if(c) o.mis[String(v)]=c; }); o.diag=1; o._v=0; if(hint) o.hint=hint; return o; };
const K8=['㉠','㉡','㉢','㉣'];
const b8=s=>{ s=String(s).replace(/[^0-9]/g,''); const d=s.slice(-1); return d==='0'||'013678'.includes(d); };
const J8=(s,a,b)=>`${s}${b8(s)?a:b}`;

/* ---------- 디지털(7개 막대) 숫자 카드 ---------- */
const SEG8={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg'};
const ROT8={a:'d',b:'e',c:'f',d:'a',e:'b',f:'c',g:'g'};
const rot8=n=>{ const s=[...SEG8[n]].map(x=>ROT8[x]).sort().join(''); const k=Object.keys(SEG8).find(d=>[...SEG8[d]].sort().join('')===s); return k==null?null:+k; };   /* 180° 돌린 숫자(숫자가 안 되면 null) */
const card8=(n,x,flip)=>{ const W=46,H=70, sx=x+11, sy=10, L=24, T=5; const on=new Set(SEG8[n]);
  const S={a:[sx,sy,L,T],g:[sx,sy+L-T/2+2,L,T],d:[sx,sy+2*L,L,T],f:[sx-T+1,sy+2,T,L-2],b:[sx+L-1,sy+2,T,L-2],e:[sx-T+1,sy+L+3,T,L-2],c:[sx+L-1,sy+L+3,T,L-2]};
  let g=`<rect x="${x+1}" y="1" width="${W-2}" height="${H-2}" rx="7" fill="#FFF8EA" stroke="#B5701F" stroke-width="2"/>`;
  for(const k of 'abcdefg'){ const [a,b,c,d]=S[k]; g+=`<rect x="${a}" y="${b}" width="${c}" height="${d}" rx="2" fill="${on.has(k)?'#5A3418':'#F1E4CC'}"/>`; }
  const ax=x+W/2, ay=H-9; g+=`<ellipse cx="${ax}" cy="${ay+1}" rx="4.2" ry="4.6" fill="#B5701F"/><path d="M${ax-5},${ay-1} Q${ax},${ay-7} ${ax+5},${ay-1} Z" fill="#6B3E1C"/>`;   /* 카드 아래 도토리 = 바로 놓인 쪽 */
  return flip?`<g transform="rotate(180 ${x+W/2} ${H/2})">${g}</g>`:g; };
const cards8=(ds,flip)=>{ const W=ds.length*52; return `<svg viewBox="0 0 ${W} 72" width="${Math.min(W*1.15,330)}" style="max-width:100%">${ds.map((d,i)=>card8(d,i*52,flip)).join('')}</svg><div style="font-size:.85rem;color:#8A6A4A">카드 아래쪽에 도토리 표시가 있어요.</div>`; };

/* S6-24 돌려 보아요: 수 카드를 통째로 180° */
ADDF8('S6-24', ()=>{ const P=[2,5,6,8,9]; const k=rnd(3,4); const ds=[...Array(k)].map(()=>rndPick(...P)); if(ds[0]===0) return null; if(!ds.some(d=>d===6||d===9)) return null;
  const ans=ds.slice().reverse().map(rot8).join(''), noRev=ds.map(rot8).join(''), noMap=ds.slice().reverse().join(''), same=ds.join('');
  if(ans===same) return null;
  return MCA8('수 카드를 늘어놓았어요. 카드를 한꺼번에 시계 방향으로 180° 돌리면 어떤 수가 될까요?',cards8(ds),ans,[[noRev,'G4-24'],[noMap,'G4-25'],[same,'G4-24']],'맨 오른쪽 카드가 맨 왼쪽으로 가고, 숫자도 거꾸로 서요.'); });
/* S6-24: 카드를 한 장씩 제자리에서 180° 돌려 가장 작은 수 */
ADDF8('S6-24', ()=>{ const ds=shuffle([2,5,6,8,9]).slice(0,3); if(!ds.some(d=>d===6||d===9)) return null; const r=ds.map(rot8);
  const ans=+r.slice().sort((a,b)=>a-b).join(''), noRot=+ds.slice().sort((a,b)=>a-b).join(''), big=+r.slice().sort((a,b)=>b-a).join('');
  if(ans===noRot) return null;
  return W8('수 카드 3장을 각각 제자리에서 180° 돌린 다음, 한 번씩 모두 사용하여 세 자리 수를 만들려고 해요. 만들 수 있는 가장 작은 수는 얼마일까요?',ans,[[noRot,'G4-25'],[big,'N5-12']],'','돌리면 6은 9, 9는 6이 돼요. 2·5·8은 그대로예요.',cards8(ds)); });

/* S6-55 점대칭도형: 점대칭인 숫자 카드로 가장 큰 수 */
ADDF8('S6-55', ()=>{ const sym=[0,2,5,8], non=[3,4,6,7,9]; const s=shuffle(sym).slice(0,rnd(2,3)), n=shuffle(non).slice(0,5-s.length); if(n.every(d=>d!==6&&d!==9)) return null; const ds=shuffle([...s,...n]);
  const use=s.slice().sort((a,b)=>b-a); if(use[0]===0) return null; const ans=+use.join(''); const w69=+[...s,...n.filter(d=>d===6||d===9)].sort((a,b)=>b-a).join(''); const allD=+ds.slice().sort((a,b)=>b-a).join('');
  return W8('디지털 숫자 카드예요. 이 가운데 점대칭도형인 숫자만 골라 한 번씩 모두 사용하여 만들 수 있는 가장 큰 수는 얼마일까요?',ans,[[w69,'G5-20'],[allD,'G5-20'],[+use.slice().reverse().join('')||null,'N5-12']],'','180° 돌렸을 때 처음과 똑같은 숫자만 골라요. 카드 아래 도토리가 위로 가도 숫자 모양이 같아야 해요.',cards8(ds)); });
ADDF8('S6-55', ()=>{ const ds=shuffle([0,2,3,4,5,6,7,8,9]).slice(0,4); const sy=ds.filter(d=>rot8(d)===d); if(sy.length!==1) return null; const ans=String(sy[0]);
  return MCA8('디지털 숫자 카드 가운데 점대칭도형인 숫자는 어느 것일까요?',cards8(ds),ans,ds.filter(d=>d!==sy[0]).map(d=>[String(d),(d===6||d===9)?'G5-20':null]),'180° 돌렸을 때 처음과 똑같은 모양이어야 해요.'); });

/* ---------- 정육면체 전개도 ---------- */
const NETS8=(()=>{ const L=[]; for(let t=0;t<4;t++) for(let b=0;b<4;b++) L.push([[t,0],[0,1],[1,1],[2,1],[3,1],[b,2]]);
  L.push([[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]); return L; })();
const fold8=cells=>{ /* 정육면체를 굴려 칸마다 면 번호(0~5)를 매김. 0↔1, 2↔3, 4↔5가 마주 보는 면 */
  const key=(x,y)=>x+','+y, S=new Set(cells.map(c=>key(...c))), F={}; const st=[[cells[0][0],cells[0][1],{U:0,D:1,N:2,S:3,E:4,W:5}]];
  while(st.length){ const [x,y,m]=st.pop(); const k=key(x,y); if(k in F) continue; F[k]=m.D;
    const mv=[[1,0,o=>({...o,D:o.E,E:o.U,U:o.W,W:o.D})],[-1,0,o=>({...o,D:o.W,W:o.U,U:o.E,E:o.D})],[0,-1,o=>({...o,D:o.N,N:o.U,U:o.S,S:o.D})],[0,1,o=>({...o,D:o.S,S:o.U,U:o.N,N:o.D})]];
    for(const [dx,dy,f] of mv){ const nk=key(x+dx,y+dy); if(S.has(nk)&&!(nk in F)) st.push([x+dx,y+dy,f(m)]); } }
  return cells.map(c=>F[key(...c)]); };
const netSvg8=(cells,lab)=>{ const u=40, mx=Math.max(...cells.map(c=>c[0]))+1, my=Math.max(...cells.map(c=>c[1]))+1; let g='';
  cells.forEach(([x,y],i)=>{ g+=`<rect x="${6+x*u}" y="${6+y*u}" width="${u}" height="${u}" fill="#FFE9A8" stroke="#8A5A2B" stroke-width="2"/><text x="${6+x*u+u/2}" y="${6+y*u+u/2+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#5A3418">${lab[i]}</text>`; });
  return `<svg viewBox="0 0 ${mx*u+12} ${my*u+12}" width="${Math.min((mx*u+12)*1.2,320)}" style="max-width:100%">${g}</svg>`; };
const tf8=(cells)=>{ let c=cells.map(p=>p.slice()); if(rnd(0,1)) c=c.map(([x,y])=>[-x,y]); if(rnd(0,1)) c=c.map(([x,y])=>[x,-y]); if(rnd(0,1)) c=c.map(([x,y])=>[y,x]); const ax=Math.min(...c.map(p=>p[0])), ay=Math.min(...c.map(p=>p[1])); return c.map(([x,y])=>[x-ax,y-ay]); };
ADDF8('S6-58', ()=>{ const cells=tf8(rndPick(...NETS8)); const f=fold8(cells); if(new Set(f).size!==6) return null; const lab=['가','나','다','라','마','바'];
  const i=rnd(0,5), opp=f.findIndex(v=>v===(f[i]^1)); const near=cells.map((c,j)=>j).filter(j=>j!==i&&Math.abs(cells[j][0]-cells[i][0])+Math.abs(cells[j][1]-cells[i][1])===1);
  const others=[0,1,2,3,4,5].filter(j=>j!==i&&j!==opp);
  return MCA8(`전개도를 접어서 정육면체를 만들었어요. 면 ${lab[i]}와(과) 평행한 면은 어느 것일까요?`.replace(/면 (.)와\(과\)/,(m,c)=>`면 ${c}${(c.charCodeAt(0)-0xAC00)%28?'과':'와'}`),netSvg8(cells,lab),lab[opp],[...shuffle(near).map(j=>[lab[j],'G5-21']),...shuffle(others).map(j=>[lab[j],null])].slice(0,3),'한 줄로 이어진 네 면에서는 한 칸 건너뛴 면끼리 마주 봐요.'); });
ADDF8('S6-58', ()=>{ const cells=tf8(rndPick(...NETS8)); const f=fold8(cells); if(new Set(f).size!==6) return null; const lab=['가','나','다','라','마','바']; const i=rnd(0,5), opp=f.findIndex(v=>v===(f[i]^1));
  const per=[0,1,2,3,4,5].filter(j=>j!==i&&j!==opp);
  return MCA8(`전개도를 접어서 정육면체를 만들 때, 면 ${lab[i]}와(과) 수직으로 만나지 않는 면은 어느 것일까요?`.replace(/면 (.)와\(과\)/,(m,c)=>`면 ${c}${(c.charCodeAt(0)-0xAC00)%28?'과':'와'}`),netSvg8(cells,lab),lab[opp],shuffle(per).slice(0,3).map(j=>[lab[j],'G5-21']),'마주 보는 면 하나만 빼고 나머지 4면은 모두 수직으로 만나요.'); });

/* ---------- 크고 작은 직사각형·정사각형 세기 (3-1) ---------- */
const grid8=(a,b,sq)=>{ const u=sq?44:Math.min(60,Math.floor(260/a)), h=sq?44:38; let g=`<rect x="6" y="6" width="${a*u}" height="${b*h}" fill="#FFF3D6" stroke="#8A5A2B" stroke-width="2.5"/>`;
  for(let i=1;i<a;i++) g+=`<line x1="${6+i*u}" y1="6" x2="${6+i*u}" y2="${6+b*h}" stroke="#8A5A2B" stroke-width="2"/>`; for(let j=1;j<b;j++) g+=`<line x1="6" y1="${6+j*h}" x2="${6+a*u}" y2="${6+j*h}" stroke="#8A5A2B" stroke-width="2"/>`;
  return `<svg viewBox="0 0 ${a*u+12} ${b*h+12}" width="${Math.min(a*u+12,300)}" style="max-width:100%">${g}</svg>`; };
ADDF8('S6-19', ()=>{ const a=rnd(2,4), b=rndPick(1,1,2); if(a*b<3) return null; const ans=a*(a+1)/2*b*(b+1)/2;
  return W8('그림에서 찾을 수 있는 크고 작은 직사각형은 모두 몇 개일까요?',ans,[[a*b,'G2-24'],[a*b+1,'G2-24'],[ans-1,null]],'개','작은 칸 1개짜리, 2개짜리, … 전체까지 크기별로 세어요.',grid8(a,b)); });
ADDF8('S6-19', ()=>{ const n=rndPick(2,3); const ans=n===2?5:14;
  return W8('그림에서 찾을 수 있는 크고 작은 정사각형은 모두 몇 개일까요?',ans,[[n*n,'G2-24'],[n*n+1,'G2-24'],[n===3?10:4,null]],'개','작은 정사각형, 작은 칸 4개짜리 정사각형, …을 차례로 세어요.',grid8(n,n,1)); });

/* ---------- 쌓기나무 (2-1) ---------- */
const stk8=hs=>{ const s=26, dx=10, dy=8, H=Math.max(...hs); const W=hs.length*s+dx+8, Ht=H*s+dy+8; let g='';
  hs.forEach((h,i)=>{ for(let j=0;j<h;j++){ const x=4+i*s, y=Ht-4-(j+1)*s; g+=`<polygon points="${x},${y} ${x+dx},${y-dy} ${x+s+dx},${y-dy} ${x+s},${y}" fill="#FBE3B0" stroke="#8A5A2B" stroke-width="1.3"/><polygon points="${x+s},${y} ${x+s+dx},${y-dy} ${x+s+dx},${y+s-dy} ${x+s},${y+s}" fill="#E2B067" stroke="#8A5A2B" stroke-width="1.3"/><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#F2C57C" stroke="#8A5A2B" stroke-width="1.3"/>`; } });
  return `<svg viewBox="0 0 ${W} ${Ht}" width="${Math.min(W*1.2,150)}" style="vertical-align:bottom;max-width:100%">${g}</svg>`; };
ADDF8('S6-02', ()=>{ const k=rnd(3,5); const hs=[...Array(k)].map(()=>rnd(1,3)); const t=hs.reduce((a,b)=>a+b,0); const have=t+rnd(1,6); const top=hs.length;
  return W8(`한 줄로 쌓은 쌓기나무 모양이에요(뒤에 숨은 쌓기나무는 없어요). 쌓기나무 ${have}개로 똑같은 모양을 만들면 몇 개가 남을까요?`,have-t,[[have-top,'G6-24'],[t,'N1-03'],[have-t+1,'N1-07']],'개','층마다, 또는 줄마다 쌓기나무를 빠짐없이 세어 보세요.',stk8(hs)); });
ADDF8('S6-02', ()=>{ const mk=()=>{ const k=rnd(3,4); return [...Array(k)].map(()=>rnd(1,3)); }; const fl=hs=>[hs.filter(h=>h>=1).length,hs.filter(h=>h>=2).length,hs.filter(h=>h>=3).length];
  const A=mk(); const [f1,f2,f3]=fl(A); if(f2<1) return null; const L=[A]; let t=0; while(L.length<3&&t<80){ t++; const B=mk(); const fb=fl(B); if(L.every(x=>fl(x).join()!==fb.join())) L.push(B); } if(L.length<3) return null;
  const it=shuffle(L); const ai=it.indexOf(A); const vis=`<div style="display:flex;gap:14px;justify-content:center;align-items:flex-end;flex-wrap:nowrap">${it.map((h,i)=>`<div style="text-align:center">${stk8(h)}<div style="font-weight:700">${K8[i]}</div></div>`).join('')}</div>`;
  const desc=`1층에 ${f1}개, 2층에 ${f2}개${f3?`, 3층에 ${f3}개`:''}`;
  return MCA8(`쌓기나무를 ${desc}가 되도록 쌓은 모양은 어느 것일까요?`,vis,K8[ai],it.map((h,i)=>i===ai?null:[K8[i],'G6-24']).filter(Boolean),'1층부터 층마다 쌓기나무 수를 세어 보세요.'); });

/* ---------- 그림그래프 완성 (3-2) ---------- */
const pic8=(n,big,small)=>{ const B=Math.floor(n/big), S=Math.round((n%big)/small); let g='', x=4; for(let i=0;i<B;i++){ g+=`<circle cx="${x+11}" cy="14" r="11" fill="#E8913A" stroke="#8A4A1E" stroke-width="1.2"/>`; x+=25; } for(let i=0;i<S;i++){ g+=`<circle cx="${x+6}" cy="19" r="6" fill="#F5C26B" stroke="#8A4A1E" stroke-width="1.2"/>`; x+=15; }
  return `<svg viewBox="0 0 ${Math.max(x,30)+4} 28" height="24" style="vertical-align:middle">${g}</svg>`; };
ADDF8('S4-07', ()=>{ const [big,small]=rndPick([100,10],[10,1]); const days=['월','화','수','목']; const v=days.map(()=>rnd(11,39)*small); const add=rnd(2,8)*small+rndPick(0,1)*big; const fri=v[3]+add; if(Math.floor(fri/big)>6) return null;
  const ex=n=>`큰 그림 ${Math.floor(n/big)}개, 작은 그림 ${Math.round(n%big/small)}개`;
  const bad1=`큰 그림 ${Math.floor(v[3]/big)+Math.floor(add/big)}개, 작은 그림 ${Math.round(v[3]%big/small)+Math.round(add%big/small)}개`;
  const vis=`<div style="text-align:left;display:inline-block;line-height:2">${days.map((d,i)=>`<div><b>${d}요일</b> ${pic8(v[i],big,small)}</div>`).join('')}<div><b>금요일</b> ?</div><div style="font-size:.88rem;color:#8A6A4A">큰 그림 ${big}명, 작은 그림 ${small}명</div></div>`;
  return MC8(`요일별 체험관 방문객 수를 그림그래프로 나타냈어요. 금요일 방문객은 목요일보다 ${add}명 더 많아요. 금요일을 그림으로 바르게 나타낸 것은?`,vis,ex(fri),[[bad1===ex(fri)?null:bad1,'G2-17'],[ex(v[3]),'N3-47'],[ex(fri+big),null]],`목요일 방문객 수를 먼저 읽고 ${add}명을 더해요.`); });
window.F8={rot:rot8,fold:fold8,nets:NETS8};
