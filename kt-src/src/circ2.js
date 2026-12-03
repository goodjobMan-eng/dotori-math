/* ===== 색칠한 부분의 둘레·넓이 (원주·원의 넓이 심화) + 조각 옮기기/둘레 따라가기 움직임 ===== */
Object.assign(MIS,{
 'G6-21':['색칠한 부분의 둘레에서 곡선이나 안쪽 선을 빠뜨리거나, 둘레가 아닌 곧은 선까지 더함','색칠한 부분의 가장자리만 손가락으로 한 바퀴 따라가며, 지나는 선을 빠짐없이 하나씩 더해요.'],
 'G6-22':['색칠한 부분의 넓이를 구할 때 조각을 빠뜨리거나, 빼야 할 부분을 빼지 않음','조각을 옮기거나 잘라서 아는 모양(원·반원·정사각형)으로 만든 뒤, 더할 것과 뺄 것을 나누어 계산해요.']});
try{ (window.__MISC_ADD=window.__MISC_ADD||[]).push(['G6-21',[['GC18',.9]]],['G6-22',[['GC18',.9]]]); }catch(e){}
window._mvGo=function(btn,ev){ try{ ev&&ev.stopPropagation&&ev.stopPropagation(); const box=btn.closest('.cpa'); if(!box) return; const on=btn.dataset.on!=='1'; btn.dataset.on=on?'1':'0'; btn.textContent=on?'↩ 처음으로':btn.dataset.lab;
  const P=s=>s.split(',').map(Number), t0=performance.now(), D=1300, ez=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
  const gs=[...box.querySelectorAll('[data-a]')], tr=[...box.querySelectorAll('[data-tr]')];
  tr.forEach(p=>{ p.style.strokeDasharray='100'; });
  const step=now=>{ const k=ez(Math.min(1,(now-t0)/D)), f=on?k:1-k;
    gs.forEach(g=>{ const a=P(g.dataset.a), b=P(g.dataset.b); const v=a.map((x,i)=>x+(b[i]-x)*f); g.setAttribute('transform',`translate(${v[0]} ${v[1]}) rotate(${v[2]})`); });
    tr.forEach(p=>{ p.style.strokeDashoffset=String(100-100*f); });
    box.querySelectorAll('[data-show]').forEach(e=>{ e.style.opacity=String(f); });
    if(k<1) requestAnimationFrame(step); };
  requestAnimationFrame(step); }catch(e){} };
{ const S=GX_S, SH='#C9C3EA', W0='#fff';
  const btn=lab=>`<button type="button" class="kt-mvbtn" data-lab="${lab}" onclick="_mvGo(this,event)" style="font:inherit;font-size:.85rem;padding:5px 12px;border-radius:14px;border:1.5px solid #7A6AC0;background:#F1EEFF;color:#4A3A90;cursor:pointer">${lab}</button>`;
  const box=(g,W,H,lab,cap)=>cpWrap(cpSvg(g,W,H,300)+btn(lab),cap||'');
  const pc=(d,a,b,fill)=>`<g data-a="${a}" data-b="${b}" transform="translate(${a.split(',')[0]} ${a.split(',')[1]}) rotate(${a.split(',')[2]})"><path d="${d}" fill="${fill||SH}" stroke="${S}" stroke-width="1.6"/></g>`;
  const half=R=>`M ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0 Z`;
  const tx=(x,y,s,sz)=>gxT(x,y,s,sz||11);
  const kw=(ans,arr)=>{ const seen=new Set([ans]); return arr.filter(x=>x&&Number.isInteger(x[0])&&x[0]>0&&!seen.has(x[0])&&seen.add(x[0])); };
  const mk=(q,ans,wr,post,vis,h)=>{ const o=WM(q,vis,ans,kw(ans,wr),'',post); if(o&&h) o.hint1=h; return o; };
  const C={};
  /* 바람개비: 반원 4개 → 원 2개 */
  C.pinwheel=()=>{ const a=hqP(8,16), L=120, R=30, x=12, y=12, cx=x+60, cy=y+60, ox=x+L+52;
    const g=`<rect x="${x}" y="${y}" width="${L}" height="${L}" fill="${W0}" stroke="${S}" stroke-width="1.8"/><line x1="${x}" y1="${cy}" x2="${x+L}" y2="${cy}" stroke="${S}" stroke-width="1.4"/><line x1="${cx}" y1="${y}" x2="${cx}" y2="${y+L}" stroke="${S}" stroke-width="1.4"/>`
      +pc(half(R),`${x+30},${cy},0`,`${ox},${y+30},0`)+pc(half(R),`${x+90},${cy},180`,`${ox},${y+30},180`)+pc(half(R),`${cx},${y+30},90`,`${ox},${y+98},0`)+pc(half(R),`${cx},${y+90},270`,`${ox},${y+98},180`)
      +tx(x+L/2,y+L+15,a+' cm')+`<g data-show="1" style="opacity:0">${tx(ox,y+L+15,'원 2개!',11)}</g>`;
    return mk(`한 변이 ${a} cm인 정사각형 안에 똑같은 반원 4개를 바람개비 모양으로 그렸어요. 색칠한 부분의 넓이는 몇 cm²일까요? (원주율: 3)`,3*a*a/8,
      [[3*a*a/4,'G6-22'],[a*a-3*a*a/8,'N1-08'],[3*a*a/2,'G3-04'],[3*a,'G6-12']],'cm²',box(g,L+110,L+30,'🔄 조각 옮겨 보기','반원 두 개를 맞붙이면 무엇이 될까요?'),'반원 두 개를 돌려서 맞붙이면 원 하나가 돼요. 반원의 지름은 정사각형 한 변의 반이에요.'); };
  /* 큰 원 속 두 원 */
  C.twoIn=()=>{ const d=hqP(2,4,6), R=60, r=30, x=12, cx=x+R, cy=12+R;
    const g=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${SH}" stroke="${S}" stroke-width="1.8"/>`+pc(`M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 Z`,`${cx-r},${cy},0`,`${cx+R+46},${cy-30},0`,W0)+pc(`M ${-r} 0 A ${r} ${r} 0 1 1 ${r} 0 A ${r} ${r} 0 1 1 ${-r} 0 Z`,`${cx+r},${cy},0`,`${cx+R+46},${cy+34},0`,W0)
      +`<line x1="${x}" y1="${cy}" x2="${x+2*R}" y2="${cy}" stroke="${S}" stroke-width="1.3"/>`+tx(cx-r,cy-6,d+' cm',10)+tx(cx+r,cy-6,d+' cm',10);
    return mk(`큰 원 안에 지름이 ${d} cm인 똑같은 원 2개를 꼭 맞게 그렸어요. 색칠한 부분의 넓이는 몇 cm²일까요? (원주율: 3)`,3*d*d/2,
      [[3*d*d,'N1-08'],[3*d*d-3*d*d/4,'G6-22'],[6*d*d,'G3-04'],[3*2*d-2*3*d,null],[3*d*2-3*d,'G6-12']],'cm²',box(g,2*R+110,2*R+26,'🔄 작은 원 꺼내 보기','작은 원 2개를 꺼내면 몇 cm²가 남을까요?'),'큰 원의 지름은 작은 원 지름의 2배예요. (큰 원) − (작은 원 2개)로 구해요.'); };
  /* 하트: 반원 2개 + 큰 반원 */
  C.heart=()=>{ const d=hqP(4,8), r=30, R=60, x=12, by=12+r+4, cx=x+R;
    const g=pc(half(r),`${x+r},${by},0`,`${x+r-8},${by-10},0`)+pc(half(r),`${x+3*r},${by},0`,`${x+3*r+8},${by-10},0`)+pc(half(R),`${cx},${by},180`,`${cx},${by+12},180`)
      +tx(x+r,by-6,d+' cm',10)+tx(x+3*r,by-6,d+' cm',10);
    return mk(`지름이 ${d} cm인 반원 2개와 큰 반원 1개를 붙여 하트 모양을 만들었어요. 색칠한 부분의 넓이는 몇 cm²일까요? (원주율: 3)`,9*d*d/4,
      [[3*d*d/2,'G6-22'],[3*d*d,'G6-22'],[9*d*d,'G3-04'],[9*d/2,'G6-12']],'cm²',box(g,2*R+24,R+r+30,'✂️ 세 조각으로 나눠 보기','작은 반원 2개와 큰 반원 1개'),'세 조각으로 나누어 생각해요. 큰 반원의 지름은 작은 반원 지름의 2배예요.'); };
  /* 반원 안의 두 반원: 둘레 */
  C.arcs=()=>{ let a=hqP(6,8,10,16), b=hqP(4,6,10,12); if(a===b) b+=2; const T=a+b, Wd=200, u=Wd/T, x=12, by=12+Wd/2+2, ra=a*u/2, rb=b*u/2;
    const out=`M ${x} ${by} A ${Wd/2} ${Wd/2} 0 0 1 ${x+Wd} ${by} A ${rb} ${rb} 0 0 0 ${x+2*ra} ${by} A ${ra} ${ra} 0 0 0 ${x} ${by} Z`;
    const g=`<path d="${out}" fill="${SH}" stroke="${S}" stroke-width="1.6"/><path d="${out}" pathLength="100" data-tr="1" fill="none" stroke="#D43F2A" stroke-width="3.5" style="stroke-dasharray:100;stroke-dashoffset:100"/>`+tx(x+ra,by+15,a+' cm')+tx(x+2*ra+rb,by+15,b+' cm');
    return mk(`큰 반원 안에 지름이 ${a} cm, ${b} cm인 반원 2개를 그렸어요. 색칠한 부분의 둘레는 몇 cm일까요? (원주율: 3)`,3*T,
      [[3*T/2,'G6-21'],[3*T+T,'G6-21'],[6*T,'G3-04'],[3*T*T/4,'G6-12']],'cm',box(g,Wd+24,Wd/2+34,'✏️ 둘레 따라가기','빨간 선이 색칠한 부분의 둘레예요'),'둘레는 곡선 3개예요. 작은 반원 두 개의 곡선을 합하면 큰 반원의 곡선과 길이가 같아요.'); };
  /* 달팽이: 위 작은 반원 + 아래 큰 반원 − 안쪽 작은 반원 : 둘레 */
  C.snail=()=>{ const d=hqP(4,5,6,7,8,10), r=48, x=12, cy=12+r, X0=x, X1=x+2*r, X2=x+4*r;
    const out=`M ${X0} ${cy} A ${r} ${r} 0 0 1 ${X1} ${cy} A ${r} ${r} 0 0 0 ${X2} ${cy} A ${2*r} ${2*r} 0 0 1 ${X0} ${cy} Z`;
    const g=`<path d="${out}" fill="${SH}" stroke="${S}" stroke-width="1.6"/><line x1="${X0}" y1="${cy}" x2="${X1}" y2="${cy}" stroke="${S}" stroke-width="1.2"/><path d="${out}" pathLength="100" data-tr="1" fill="none" stroke="#D43F2A" stroke-width="3.5" style="stroke-dasharray:100;stroke-dashoffset:100"/>`+tx(X1+r,cy-6,d+' cm',11);
    return mk(`지름이 ${d} cm인 반원 2개와 지름이 ${2*d} cm인 반원 1개로 만든 모양이에요. 색칠한 부분의 둘레는 몇 cm일까요? (원주율: 3)`,6*d,
      [[9*d/2,'G6-21'],[6*d+d,'G6-21'],[12*d,'G3-04'],[3*d,'G6-21']],'cm',box(g,4*r+24,3*r+24,'✏️ 둘레 따라가기','안쪽 곡선도 둘레예요'),'색칠한 부분 가장자리를 따라가 보세요. 작은 곡선 2개와 큰 곡선 1개를 지나요. 가운데 곧은 선은 둘레가 아니에요.'); };
  /* 정사각형 안의 원: 남은 부분 둘레 */
  C.sqCircle=()=>{ const a=hqP(6,8,10,12), L=120, x=12, y=12, c=x+60;
    const g=`<rect x="${x}" y="${y}" width="${L}" height="${L}" fill="#DDEBC4" stroke="${S}" stroke-width="1.6"/><circle cx="${c}" cy="${y+60}" r="60" fill="${W0}" stroke="${S}" stroke-width="1.6"/><rect x="${x}" y="${y}" width="${L}" height="${L}" pathLength="100" data-tr="1" fill="none" stroke="#D43F2A" stroke-width="3.5" style="stroke-dasharray:100;stroke-dashoffset:100"/><circle cx="${c}" cy="${y+60}" r="60" pathLength="100" data-tr="1" fill="none" stroke="#D43F2A" stroke-width="3.5" style="stroke-dasharray:100;stroke-dashoffset:100"/>`+tx(c,y+L+15,a+' cm');
    return mk(`한 변이 ${a} cm인 정사각형 안에 꼭 맞는 원을 그렸어요. 색칠한 부분의 둘레는 몇 cm일까요? (원주율: 3)`,7*a,
      [[4*a,'G6-21'],[3*a,'G6-21'],[10*a,'G3-04'],[a*a-3*a*a/4,'G5-01']],'cm',box(g,L+24,L+30,'✏️ 둘레 따라가기','바깥 네 변과 안쪽 원이 모두 둘레예요'),'색칠한 부분은 바깥쪽(정사각형 네 변)과 안쪽(원)으로 둘러싸여 있어요. 둘 다 더해요.'); };
  /* 직사각형에서 사분원 2개를 빼고 반원을 붙인 모양 */
  C.quarterSemi=()=>{ const w=hqP(2,3,4,5,6), u=60, x=34, yt=12, yb=yt+2*u, X1=x+u;
    const out=`M ${X1} ${yt} A ${u} ${u} 0 0 1 ${X1} ${yb} A ${u} ${u} 0 0 0 ${x} ${yt+u} A ${u} ${u} 0 0 0 ${X1} ${yt} Z`;
    const g=`<rect x="${x}" y="${yt}" width="${2*u}" height="${2*u}" fill="none" stroke="#9A9A9A" stroke-width="1" stroke-dasharray="3 3"/><rect x="${x}" y="${yt}" width="${u}" height="${2*u}" fill="${W0}" stroke="${S}" stroke-width="1.4"/><path d="${out}" fill="#C4E3F3" stroke="${S}" stroke-width="1.6"/><line x1="${X1}" y1="${yt}" x2="${X1}" y2="${yb}" stroke="${S}" stroke-width="1.2"/><path d="${out}" pathLength="100" data-tr="1" fill="none" stroke="#D43F2A" stroke-width="3.5" style="stroke-dasharray:100;stroke-dashoffset:100"/>`+tx(x+u/2,yt-1,w+' cm',10)+tx(x-16,yt+u+4,2*w+' cm',10);
    return mk(`가로 ${w} cm, 세로 ${2*w} cm인 직사각형 안에 반지름이 ${w} cm인 원의 4분의 1을 2개 그리고, 오른쪽에 지름이 ${2*w} cm인 반원을 붙였어요. 색칠한 부분의 둘레는 몇 cm일까요? (원주율: 3)`,6*w,
      [[3*w,'G6-21'],[8*w,'G6-21'],[12*w,'G3-04'],[9*w,'G6-21']],'cm',box(g,2*u+46,2*u+24,'✏️ 둘레 따라가기','가운데 세로 선은 둘레가 아니에요'),'원의 4분의 1 곡선 2개는 합하면 반원의 곡선 하나와 같아요. 가운데 곧은 선은 색칠한 부분 안쪽이라 더하지 않아요.'); };
  window._CIRC2=C;
  hq('C6G6',[6],'도형과 측정','S6-74',['원주','둘레 따라가기'],C.sqCircle); hq('C6G7',[6],'도형과 측정','S6-74',['원주','둘레 따라가기'],C.quarterSemi);
  try{ [['S6-74',C.sqCircle],['S6-74',C.quarterSemi]].forEach(([e,g])=>{ if(G36[e]) G36[e].push(g); }); }catch(e){}
  hq('C6G1',[6],'도형과 측정','S6-75',['원의 넓이','조각 옮기기'],C.pinwheel); hq('C6G2',[6],'도형과 측정','S6-75',['원의 넓이','전체에서 빼기'],C.twoIn); hq('C6G3',[6],'도형과 측정','S6-75',['원의 넓이','나누어 더하기'],C.heart);
  hq('C6G4',[6],'도형과 측정','S6-74',['원주','둘레 따라가기'],C.arcs); hq('C6G5',[6],'도형과 측정','S6-74',['원주','둘레 따라가기'],C.snail);
  try{ [['S6-75',C.pinwheel],['S6-75',C.twoIn],['S6-75',C.heart],['S6-74',C.arcs],['S6-74',C.snail]].forEach(([e,g])=>{ if(G36[e]) G36[e].push(g); }); }catch(e){}
}
