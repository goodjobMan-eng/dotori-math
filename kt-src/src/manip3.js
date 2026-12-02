
// ===== manip3.js — 수직선 뛰기 · 크기 순서로 줄 세우기 · 분류 칸에 넣기 (교수님 12/02: 칸 아카데미·Perseus 대조 빈칸 표의 ★ 조작) =====
// manip2.js의 공통 틀(m2make·m2q·m2b)을 그대로 쓴다: 누르기 중심, [다 했어요] 때의 마지막 상태로만 판정, 틀린 상태마다 오개념 코드, 두 번 틀리면 정답 상태를 보여 줌.
Object.assign(MIS,{
'N1-14':['일의 자리(끝자리) 숫자로 크기를 비교','큰 수는 높은 자리부터 견주어요. 백의 자리가 같을 때만 십의 자리, 그다음 일의 자리를 봐요.'],
'N1-15':['십의 자리 숫자로 짝수·홀수를 판단','짝수·홀수는 일의 자리만 보면 알아요. 일의 자리가 0, 2, 4, 6, 8이면 짝수예요.'],
'G3-11':['단위를 맞추지 않고 수만 비교','단위가 다르면 먼저 같은 단위로 바꾼 뒤에 견주어요.'],
'N5-20':['일의 자리 숫자만 보고 배수라고 판단','배수인지는 나누어떨어지는지로 알아요. 끝자리 숫자가 같다고 배수인 것은 아니에요.']});
try{ if(typeof window!=='undefined') (window.__MISC_ADD=window.__MISC_ADD||[]).push(['N1-14',[['C03',.9]]],['N1-15',[['C03',.9]]],['G3-11',[['GC03',.9]]],['N5-20',[['C22',.9]]]); }catch(e){}

const M3={};
/* 분수 글자: 분자 위, 분모 아래(대분수는 앞에 자연수) */
const m3fr=(n,d,w)=>`<span style="display:inline-flex;align-items:center;gap:2px;vertical-align:middle">${w?`<span style="font-size:1.15em">${w}</span>`:''}<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1.05;font-size:.92em"><span>${n}</span><span style="border-top:2px solid currentColor;padding:0 3px">${d}</span></span></span>`;
const m3ro=n=>{ const d=String(n).slice(-1); return '3601'.includes(d)&&d!=='1'?'으로':'로'; }; /* 숫자 뒤 '(으)로': 받침 ㅁ·ㄱ·ㅇ(3·6·0)은 '으로', ㄹ(1·7·8)과 받침 없음은 '로' */
const m3num=(v,dec)=>dec?(v/Math.pow(10,dec)).toFixed(dec):String(v);

/* ---------- 1. 수직선 뛰기: 출발점에서 100·10·1(또는 1·0.1) 단추로 뛰어 덧셈·뺄셈 ---------- */
// cfg: {start, target, steps:[양의 정수(소수는 10^dec배)], dec:소수 자리, b:더하거나 빼는 수(정수 단위), op:'+'|'-'}
M3.jump=cfg=>{ const {start,target,steps,dec=0,op='+'}=cfg; let pos=start; const hist=[];
  const acornImg=(typeof A!=='undefined'&&A['소품_도토리'])||'';
  const o={ draw(){ const pts=[start,target,pos,...(()=>{ let p=start; return hist.map(v=>(p+=v)); })()];
      let lo=Math.min(...pts), hi=Math.max(...pts); const span0=Math.max(hi-lo,Math.max(...steps)); const big=Math.max(...steps);
      /* 눈금: 가장 작은 뜀이 너무 촘촘하면 한 단계 큰 뜀으로 */
      const sorted=steps.slice().sort((a,b)=>a-b); let tick=sorted[0]; for(const s of sorted){ tick=s; if(span0/s<=48) break; }
      const pad=Math.max(tick*2,Math.round(span0*0.08/tick)*tick||tick); lo=Math.floor((lo-pad)/tick)*tick; hi=Math.ceil((hi+pad)/tick)*tick; if(lo<0&&start>=0&&target>=0) lo=0;
      const W=320, X0=14, X1=W-14, sc=(X1-X0)/Math.max(1,hi-lo), X=v=>X0+(v-lo)*sc, Y=96;
      let lab=big; for(const s of [big,big*5,big*10,big*50,big*100]){ lab=s; if((hi-lo)/s<=7) break; }
      let g=`<line x1="${X0-6}" y1="${Y}" x2="${X1+6}" y2="${Y}" stroke="#7A4A1E" stroke-width="2.5"/><path d="M${X1+6} ${Y-5}L${X1+12} ${Y}L${X1+6} ${Y+5}" fill="#7A4A1E"/>`;
      for(let v=Math.ceil(lo/tick)*tick; v<=hi; v+=tick){ const isLab=v%lab===0; g+=`<line x1="${X(v).toFixed(1)}" y1="${Y-(isLab?8:5)}" x2="${X(v).toFixed(1)}" y2="${Y+(isLab?8:5)}" stroke="#7A4A1E" stroke-width="${isLab?2:1.2}"/>`; if(isLab&&Math.abs(X(v)-X(start))>22) g+=`<text x="${X(v).toFixed(1)}" y="${Y+24}" font-size="12" text-anchor="middle" fill="#7A6A5A">${m3num(v,dec)}</text>`; }
      g+=`<text x="${X(start).toFixed(1)}" y="${Y+24}" font-size="13" text-anchor="middle" font-weight="700" fill="#2E6FA8">${m3num(start,dec)}</text><circle cx="${X(start).toFixed(1)}" cy="${Y}" r="4.5" fill="#2E6FA8"/>`;
      /* 뛴 자국: 위로 둥근 화살표, 크기에 따라 높이 */
      let p=start; hist.forEach((v,i)=>{ const a=X(p), b=X(p+v), h=Math.min(46,10+Math.abs(b-a)*.45), c=v>0?'#D45F16':'#7A57B8'; g+=`<path d="M${a.toFixed(1)} ${Y-4} Q${((a+b)/2).toFixed(1)} ${(Y-4-h).toFixed(1)} ${b.toFixed(1)} ${Y-4}" fill="none" stroke="${c}" stroke-width="2"/>`; if(Math.abs(b-a)>16||i===hist.length-1) g+=`<text x="${((a+b)/2).toFixed(1)}" y="${(Y-8-h/2).toFixed(1)}" font-size="11" text-anchor="middle" fill="${c}">${v>0?'+':'−'}${m3num(Math.abs(v),dec)}</text>`; p+=v; });
      const px=X(pos); g+=acornImg?`<image href="${acornImg}" x="${(px-11).toFixed(1)}" y="${Y-34}" width="22" height="26"/>`:`<circle cx="${px.toFixed(1)}" cy="${Y-14}" r="8" fill="#B5651D"/>`;
      if(pos!==start) g+=`<text x="${px.toFixed(1)}" y="${Y+40}" font-size="14" text-anchor="middle" font-weight="700" fill="#D45F16">${m3num(pos,dec)}</text>`;   /* 출발점에서는 파란 출발 숫자와 겹치지 않게 */
      const btn=steps.slice().sort((a,b)=>b-a);
      return `<svg viewBox="0 0 ${W+16} 146" style="width:100%;max-width:360px">${g}</svg><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${btn.map(s=>m2b('f'+s,'+'+m3num(s,dec),'background:#FFE9D6')).join('')}</div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${btn.map(s=>m2b('b'+s,'−'+m3num(s,dec),'background:#EEE6F7')).join('')}${m2b('u','하나 취소')}${m2b('x','처음부터')}</div>`; },
    on(a){ if(a==='x'){ pos=start; hist.length=0; return; } if(a==='u'){ const v=hist.pop(); if(v!=null) pos-=v; return; } const v=(a[0]==='f'?1:-1)*(+a.slice(1)); if(hist.length<60){ hist.push(v); pos+=v; } },
    check(){ return pos===target; },
    wrong(){ if(pos===target||!hist.length) return null; const b=Math.abs(target-start);
      if(pos===start+(op==='+'?-b:b)) return '반대 방향으로 뛰었어요';
      /* 자리마다 몇 번 뛰었는지: 같은 숫자들을 다른 자리로 뛰었으면 자릿값 혼동 */
      const cnt=steps.map(s=>Math.abs(hist.filter(v=>Math.abs(v)===s).reduce((p,v)=>p+Math.sign(v),0))).sort().join(','), need=steps.map(s=>Math.floor((b%(s*10))/s)).sort().join(',');
      if(cnt===need) return '자리를 바꿔서 뛰었어요';
      return null; },
    reveal(){ pos=start; hist.length=0; let r=Math.abs(target-start); const sg=target>=start?1:-1; for(const s of steps.slice().sort((a,b)=>b-a)){ while(r>=s){ hist.push(sg*s); pos+=sg*s; r-=s; } } },
    goal(){ let r=Math.abs(target-start); const sg=target>=start?1:-1, taps=[]; for(const s of steps.slice().sort((a,b)=>b-a)) while(r>=s){ taps.push((sg>0?'f':'b')+s); r-=s; } return {taps,mis:taps.map(t=>(t[0]==='f'?'b':'f')+t.slice(1)),misName:'반대 방향으로 뛰었어요'}; },
    state:()=>({p:m3num(pos,dec)}) };
  const m=m2make(o); m._o=o; return m; };
/* 문제 만들기: a ± b, 단추는 steps */
const m3jumpQ=(a,b,op,steps,dec,tail)=>{ const t=op==='+'?a+b:a-b, A=m3num(a,dec), B=m3num(b,dec), T=m3num(t,dec);
  const q=m2q(`수직선에서 ${A} ${op==='+'?'+':'−'} ${B}를 구해 보세요. ${A}에서 출발해 단추로 뛰어 ${B}만큼 ${op==='+'?'앞으로':'뒤로'} 가요.${tail||''}`,
    `${B}를 자리마다 나누어 뛰어요. ${op==='+'?'더하면 오른쪽(앞)으로':'빼면 왼쪽(뒤)으로'} 가요.`,M3.jump({start:a,target:t,steps,dec,op}),`${A} ${op==='+'?'+':'−'} ${B} = ${T}`,{'반대 방향으로 뛰었어요':'N1-03','자리를 바꿔서 뛰었어요':'N1-10'});
  q._ansV=T; return q; };
M3.qJump3=op=>()=>{ /* 3-1: 세 자리 ± 백·십·일 */ for(let t=0;t<40;t++){ const a=rnd(130,780), h=rnd(1,3), tt=rnd(1,4), oo=rnd(0,3), b=h*100+tt*10+oo; if(op==='-'&&a-b<20) continue; if(op==='+'&&a+b>990) continue; if(tt===oo||h===tt) continue; return m3jumpQ(a,b,op,[100,10,1]); } return m3jumpQ(245,132,'+',[100,10,1]); };
M3.qJump2=op=>()=>{ /* 1~2학년: 두 자리 ± 십·일 */ for(let t=0;t<40;t++){ const a=rnd(12,68), tt=rnd(1,3), oo=rnd(1,7), b=tt*10+oo; if(tt===oo) continue; if(op==='+'&&a+b>99) continue; if(op==='-'&&a-b<1) continue; return m3jumpQ(a,b,op,[10,1]); } return m3jumpQ(34,25,'+',[10,1]); };
M3.qJump1=()=>{ /* 1-2: 두 자리 + 한 자리(이어 세기) */ const a=rnd(21,85), b=rnd(3,9); return m3jumpQ(a,Math.min(b,99-a),'+',[10,1]); };
M3.qJumpDec=op=>()=>{ /* 4-2: 소수 한 자리 ± (1과 0.1) — 10배 한 정수로 다룬다 */ for(let t=0;t<40;t++){ const a=rnd(12,48), oo=rnd(1,4), b=rnd(0,2)*10+rnd(3,9); if(op==='-'&&a-b<3) continue; if(b<3) continue; void oo; return m3jumpQ(a,b,op,[10,1],1); } return m3jumpQ(14,8,'+',[10,1],1); };
M3.qJumpBig=()=>{ /* 4-1 만씩 폴짝: 몇만에서 10000·1000씩 뛰어 세기 */ const a=rnd(2,6)*10000+rnd(1,8)*1000, n=rnd(2,4), s=rndPick(10000,1000), t=a+n*s;
  const q=m2q(`${a}에서 ${s}씩 ${n}번 뛰어 세어 보세요. 단추로 수직선을 뛰어요.`,`${s}씩 뛰면 ${s===10000?'만':'천'}의 자리 숫자가 하나씩 커져요.`,M3.jump({start:a,target:t,steps:[10000,1000],op:'+'}),`${a}에서 ${s}씩 ${n}번 → ${t}`,{'반대 방향으로 뛰었어요':'N1-03','자리를 바꿔서 뛰었어요':'N4-10'}); q._ansV=String(t); return q; };

/* ---------- 2. 크기 순서로 줄 세우기 ---------- */
// items:[{lab(html), v(값)}], dir:'asc'|'desc', traps:[{name, key:item=>수}] — 아이가 그 잘못된 기준으로 줄 세웠으면 그 이름을 돌려준다
M3.order=(items,dir,traps)=>{ const line=[]; const n=items.length, sgn=dir==='desc'?-1:1;
  const right=items.map((_,i)=>i).sort((a,b)=>sgn*(items[a].v-items[b].v));
  const o={ draw(){ const slot=k=>{ const i=line[k]; return i==null?`<div style="min-width:0;min-height:52px;border:2px dashed #E3CFA8;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#C9B08A">${k+1}</div>`:m2b('s'+k,items[i].lab,'min-width:0;width:100%;min-height:52px;padding:4px 2px;background:#FFD98A;border-color:#D45F16;border-width:3px'); };
      return `<div style="font-size:.95rem;color:#8A6A4A">${dir==='desc'?'큰 것부터 작은 것 순서로':'작은 것부터 큰 것 순서로'} 눌러서 줄을 세워요.</div><div style="width:100%;max-width:340px"><div style="display:flex;justify-content:space-between;font-size:.85rem;color:#8A6A4A;padding:0 4px"><span>${dir==='desc'?'큰 것':'작은 것'}</span><span>→</span><span>${dir==='desc'?'작은 것':'큰 것'}</span></div><div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:6px">${Array.from({length:n},(_,k)=>slot(k)).join('')}</div></div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;min-height:56px">${items.map((it,i)=>line.includes(i)?'':m2b('p'+i,it.lab,'min-width:62px;min-height:52px;background:#fff')).join('')}</div><div style="display:flex;gap:6px">${m2b('x','처음부터')}</div><div style="font-size:.85rem;color:#8A6A4A">줄에 선 것을 누르면 다시 빠져요.</div>`; },
    on(a){ if(a==='x'){ line.length=0; return; } if(a[0]==='p'){ const i=+a.slice(1); if(!line.includes(i)&&line.length<n) line.push(i); } else if(a[0]==='s'){ line.splice(+a.slice(1),1); } },
    check(){ return line.length===n&&line.every((i,k)=>k===0||sgn*(items[line[k-1]].v-items[i].v)<0); },
    wrong(){ if(line.length<n) return null; /* 함정(잘못된 기준)을 먼저 본다: 단위분수처럼 함정 줄이 바로 거꾸로 줄과 같을 수 있음 */
      for(const t of (traps||[])){ const tr=items.map((_,i)=>i).sort((a,b)=>sgn*(t.key(items[a])-t.key(items[b]))); if(line.every((i,k)=>i===tr[k])) return t.name; }
      const rev=right.slice().reverse(); if(line.every((i,k)=>items[i].v===items[rev[k]].v)) return '거꾸로 줄 세웠어요'; return null; },
    reveal(){ line.length=0; line.push(...right); },
    goal(){ const taps=right.map(i=>'p'+i); let mis=null, misName=null; for(const t of (traps||[])){ const tr=items.map((_,i)=>i).sort((a,b)=>sgn*(t.key(items[a])-t.key(items[b]))); if(tr.join()!==right.join()){ mis=tr.map(i=>'p'+i); misName=t.name; break; } } if(!mis){ mis=right.slice().reverse().map(i=>'p'+i); misName='거꾸로 줄 세웠어요'; } return {taps,mis,misName}; },
    state:()=>({o:line.join('')}) };
  const m=m2make(o); m._o=o; return m; };
const m3orderQ=(text,hint,items,dir,traps,mis)=>{ const m=M3.order(shuffle(items),dir,traps); return m2q(text,hint,m,'순서대로 줄을 세웠어요',Object.assign({'거꾸로 줄 세웠어요':'N1-13'},mis||{})); };
/* 서로 다른 값 n개 뽑기 */
const m3pickN=(n,gen,ok)=>{ for(let t=0;t<200;t++){ const a=[]; let g=0; while(a.length<n&&g++<80){ const x=gen(); if(!a.some(y=>y.v===x.v)) a.push(x); } if(a.length===n&&(!ok||ok(a))) return a; } return null; };
/* 잘못된 기준으로 세운 줄이 바른 줄과 달라야 함정이 된다 */
const m3differs=(items,key)=>{ const r=items.map((_,i)=>i).sort((a,b)=>items[a].v-items[b].v).join(), t=items.map((_,i)=>i).sort((a,b)=>key(items[a])-key(items[b])).join(); return r!==t&&new Set(items.map(key)).size===items.length; };
M3.qOrder3d=()=>{ /* 세 자리 수: 일의 자리로 견주는 실수 */ const key=it=>it.v%10+(Math.floor(it.v/10)%10)*.01; const it=m3pickN(4,()=>{ const v=rnd(105,989); return {v,lab:String(v)}; },a=>m3differs(a,key)&&new Set(a.map(x=>x.v%10)).size===4) ;
  return m3orderQ('세 자리 수를 작은 수부터 큰 수 순서로 줄 세워 보세요.','백의 자리부터 견주어요. 백의 자리가 같으면 십의 자리를 봐요.',it,'asc',[{name:'일의 자리 숫자로 견주었어요',key}],{'일의 자리 숫자로 견주었어요':'N1-14'}); };
M3.qOrderUnit=()=>{ /* 3-1 단위분수 */ const ds=shuffle([2,3,4,5,6,8,9,10]).slice(0,4); const it=ds.map(d=>({v:1/d,lab:m3fr(1,d)}));
  return m3orderQ('단위분수를 작은 것부터 큰 것 순서로 줄 세워 보세요.','단위분수는 분모가 클수록 더 잘게 나눈 한 조각이라 작아요.',it,'asc',[{name:'분모가 클수록 크다고 봤어요',key:x=>-x.v}],{'분모가 클수록 크다고 봤어요':'N3-06'}); };
M3.qOrderMixed=()=>{ /* 3-2 진분수·가분수·대분수 (분모 같음) */ const d=rndPick(5,6,7,8,9); for(let t=0;t<50;t++){ const p=rnd(2,d-1), im=rnd(d+1,2*d-1), mw=1, mn=rnd(1,p-1), big=rnd(2*d+1,3*d-1);
    if(mw*d+mn===im) continue; const it=[{v:p/d,lab:m3fr(p,d),n:p},{v:im/d,lab:m3fr(im,d),n:im},{v:(mw*d+mn)/d,lab:m3fr(mn,d,mw),n:mn},{v:big/d,lab:m3fr(big,d),n:big}]; const key=x=>x.n; if(!m3differs(it,key)) continue;
    return m3orderQ(`분모가 ${d}인 분수들을 작은 것부터 큰 것 순서로 줄 세워 보세요.`,'대분수는 가분수로 바꾸거나, 자연수 부분부터 견주어요.',it,'asc',[{name:'대분수의 자연수를 빼고 분자만 견주었어요',key}],{'대분수의 자연수를 빼고 분자만 견주었어요':'N3-19'}); } return null; };
M3.qOrderBig=()=>{ /* 4-1 큰 수: 맨 앞 숫자만 견주는 실수 */ const key=x=>+String(x.v)[0]+(+String(x.v)[1])*.1; const it=m3pickN(4,()=>{ const dig=rndPick(5,5,6,6,7); const v=rnd(1,9)*Math.pow(10,dig-1)+rnd(0,9)*Math.pow(10,dig-2)+rnd(0,99)*100; return {v,lab:String(v)}; },a=>m3differs(a,key)&&new Set(a.map(x=>String(x.v).length)).size>=2);
  return m3orderQ('큰 수를 큰 것부터 작은 것 순서로 줄 세워 보세요.','먼저 자리 수를 세어요. 자리 수가 많을수록 큰 수예요. 자리 수가 같으면 높은 자리부터 견주어요.',it,'desc',[{name:'자리 수를 보지 않고 맨 앞 숫자만 견주었어요',key}],{'자리 수를 보지 않고 맨 앞 숫자만 견주었어요':'N4-10'}); };
M3.qOrderDec=()=>{ /* 4-2 소수: 자릿수가 많으면 크다고 보는 실수 */ const key=x=>+x.lab.replace('0.','').replace(/^0+/,''); const it=m3pickN(4,()=>{ const two=Math.random()<.55, v=two?rnd(1,99)/100:rnd(1,9)/10; return {v:+v.toFixed(2),lab:two?v.toFixed(2):v.toFixed(1)}; },a=>m3differs(a,key)&&a.some(x=>x.lab.length===3)&&a.some(x=>x.lab.length===4)&&a.every(x=>!/0$/.test(x.lab)));
  return m3orderQ('소수를 작은 것부터 큰 것 순서로 줄 세워 보세요.','소수 첫째 자리부터 견주어요. 자릿수가 많다고 큰 수가 아니에요.',it,'asc',[{name:'자릿수가 많으면 크다고 봤어요',key}],{'자릿수가 많으면 크다고 봤어요':'N4-02'}); };
M3.qOrderFrac=()=>{ /* 5-1 분모가 다른 분수 */ const pool=[[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[4,5],[1,6],[5,6],[3,8],[5,8],[7,12],[5,12]]; const key=x=>x.d; const it=m3pickN(4,()=>{ const [n,d]=rndPick(...pool); return {v:n/d,lab:m3fr(n,d),d}; },a=>m3differs(a,key)&&new Set(a.map(x=>x.d)).size===4);
  return m3orderQ('분수를 작은 것부터 큰 것 순서로 줄 세워 보세요.','통분해서 분모를 같게 만들거나, 2분의 1과 견주어 보세요.',it,'asc',[{name:'분모가 클수록 크다고 봤어요',key:x=>x.d}],{'분모가 클수록 크다고 봤어요':'N3-06'}); };
M3.qOrderLen=()=>{ /* 3-1 cm·mm 섞인 길이 */ const key=x=>x.shown; const it=m3pickN(4,()=>{ const k=rnd(0,2); if(k===0){ const c=rnd(2,6), mm=rnd(1,9); return {v:c*10+mm,lab:`${c}cm ${mm}mm`,shown:c}; } if(k===1){ const v=rnd(18,69); return {v,lab:`${v}mm`,shown:v}; } const c=rnd(2,7); return {v:c*10,lab:`${c}cm`,shown:c}; },a=>m3differs(a,key)&&a.some(x=>/mm$/.test(x.lab)&&!/cm/.test(x.lab)));
  return m3orderQ('길이를 짧은 것부터 긴 것 순서로 줄 세워 보세요.','1cm = 10mm예요. 모두 mm로 바꾸어 견주어요.',it,'asc',[{name:'단위를 맞추지 않고 수만 견주었어요',key}],{'단위를 맞추지 않고 수만 견주었어요':'G3-11'}); };
M3.qOrderVol=()=>{ /* 3-2 L·mL 섞인 들이 */ const key=x=>x.shown; const it=m3pickN(4,()=>{ const k=rnd(0,2); if(k===0){ const l=rnd(1,3), ml=rnd(1,9)*100; return {v:l*1000+ml,lab:`${l}L ${ml}mL`,shown:l}; } if(k===1){ const v=rnd(4,29)*100; return {v,lab:`${v}mL`,shown:v}; } const l=rnd(1,4); return {v:l*1000,lab:`${l}L`,shown:l}; },a=>m3differs(a,key)&&a.some(x=>/^\d+mL$/.test(x.lab)));
  return m3orderQ('들이를 적은 것부터 많은 것 순서로 줄 세워 보세요.','1L = 1000mL예요. 모두 mL로 바꾸어 견주어요.',it,'asc',[{name:'단위를 맞추지 않고 수만 견주었어요',key}],{'단위를 맞추지 않고 수만 견주었어요':'G3-11'}); };

/* ---------- 3. 분류 칸에 넣기 ---------- */
// items:[{lab(html), bin(정답 칸), trap:{bin,name}?}], bins:['이름',...]. 카드를 누른 뒤 칸을 누르거나, 카드를 끌어 칸에 놓는다. 칸 안의 카드를 누르면 다시 빠진다.
M3.bins=(items,bins)=>{ const asg=items.map(()=>-1); let sel=null;
  const o={ draw(){ const chip=(i,inBin)=>m2b((inBin?'c':'i')+i,items[i].lab,`padding:3px 6px;min-height:48px;min-width:48px;background:${sel===i?'#FFD98A':'#fff'};border-color:${sel===i?'#D45F16':'#E3CFA8'};border-width:${sel===i?3:2}px`).replace('data-ma=',inBin?'data-ma=':'data-dg="1" data-ma=');
      const binHtml=bins.map((b,j)=>`<div style="flex:1;min-width:96px;display:flex;flex-direction:column;gap:4px">${m2b('b'+j,b,`width:100%;background:${sel!=null?'#FFF1C9':'#FFF8EC'};font-size:.95rem`)}<div data-binbox="${j}" style="min-height:64px;border:2px dashed #E3CFA8;border-radius:12px;padding:4px;display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:flex-start">${items.map((_,i)=>asg[i]===j?chip(i,1):'').join('')}</div></div>`).join('');
      const rest=items.map((_,i)=>asg[i]<0?chip(i,0):'').join('');
      return `<div style="display:flex;gap:6px;width:100%;max-width:360px">${binHtml}</div><div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;min-height:52px;max-width:360px">${rest||'<span style="color:#8A6A4A;font-size:.9rem">다 넣었어요! [다 했어요]를 눌러요.</span>'}</div><div style="font-size:.85rem;color:#8A6A4A">카드를 누르고 칸 이름을 누르거나, 칸으로 끌어다 놓아요.</div>`; },
    on(a){ const k=a[0], i=+a.slice(1); if(k==='i'){ sel=sel===i?null:i; } else if(k==='c'){ asg[i]=-1; sel=null; } else if(k==='b'){ if(sel!=null){ asg[sel]=i; sel=null; } } },
    check(){ return items.every((it,i)=>asg[i]===it.bin); },
    wrong(){ if(asg.some(x=>x<0)) return null; const t=items.find((it,i)=>it.trap&&asg[i]===it.trap.bin); if(t) return t.trap.name; const w=items.find((it,i)=>asg[i]!==it.bin&&it.missName); return w?w.missName:null; },
    reveal(){ sel=null; items.forEach((it,i)=>asg[i]=it.bin); },
    goal(){ const taps=items.flatMap((it,i)=>['i'+i,'b'+it.bin]); const ti=items.findIndex(it=>it.trap); let mis=null, misName=null; if(ti>=0){ mis=items.flatMap((it,i)=>['i'+i,'b'+(i===ti?it.trap.bin:it.bin)]); misName=items[ti].trap.name; } return {taps,mis,misName}; },
    state:()=>({a:asg.map(x=>x<0?'-':x).join('')}) };
  const m=m2make(o); m._o=o;
  /* 끌어서 칸에 놓기: manip2의 끌기는 그림판 한 곳에만 놓을 수 있어 여기서 따로 맡는다 */
  const mount0=m.mount; m.mount=root=>{ mount0(root); let d=null;
    root.addEventListener('pointerdown',e=>{ const b=e.target&&e.target.closest?e.target.closest('[data-dg]'):null; if(!b||m._lock) return; d={i:+b.dataset.ma.slice(1),sx:e.clientX,sy:e.clientY,moved:false,src:b,g:null}; });
    root.addEventListener('pointermove',e=>{ if(!d) return; const dx=e.clientX-d.sx, dy=e.clientY-d.sy; if(!d.moved&&dx*dx+dy*dy<100) return; if(!d.moved){ d.moved=true; const g=d.src.cloneNode(true); g.removeAttribute('data-ma'); const r=d.src.getBoundingClientRect(); d.w=r.width; d.h=r.height; g.style.cssText+=`;position:fixed;left:0;top:0;width:${r.width}px;margin:0;z-index:9999;pointer-events:none;opacity:.92;box-shadow:0 8px 18px rgba(0,0,0,.25)`; document.body.appendChild(g); d.g=g; } if(d.g) d.g.style.transform=`translate(${e.clientX-d.w/2}px,${e.clientY-d.h/2}px) scale(1.08)`; e.preventDefault(); },{passive:false});
    const end=(e,cancel)=>{ if(!d) return; const dd=d; d=null; try{ dd.g&&dd.g.remove(); }catch(x){} if(!dd.moved||cancel) return; m._skipClick=Date.now()+80; let el=null; try{ el=document.elementFromPoint(e.clientX,e.clientY); }catch(x){} const bx=el&&el.closest?(el.closest('[data-binbox]')||el.closest('[data-ma^="b"]')):null; if(!bx||!root.contains(bx)||m._lock) return; const j=bx.dataset.binbox!=null?+bx.dataset.binbox:+bx.dataset.ma.slice(1); if(m._log.length<78) m._log.push('i'+dd.i,'b'+j); try{ sel=dd.i; o.on('b'+j); }catch(x){} m.redraw(); try{ sfx('pop'); }catch(x){} };
    root.addEventListener('pointerup',e=>end(e,false)); root.addEventListener('pointercancel',e=>end(e,true)); };
  return m; };
const m3binsQ=(text,hint,items,bins,mis)=>m2q(text,hint,M3.bins(shuffle(items),bins),'알맞은 칸에 모두 넣었어요',mis);
M3.qEvenOdd=()=>{ /* 1-2: 짝수·홀수 — 십의 자리로 판단하는 실수 */ const vs=new Set(); const it=[]; const want=[[0,0],[0,1],[1,0],[1,1],[0,1],[1,0]]; /* [십의 자리 홀?, 일의 자리 홀?] */
  for(const [th,oh] of shuffle(want)){ for(let t=0;t<30;t++){ const tn=rndPick(...(th?[1,3,5,7,9]:[2,4,6,8])), on=rndPick(...(oh?[1,3,5,7,9]:[0,2,4,6,8])), v=tn*10+on; if(vs.has(v)) continue; vs.add(v); const bin=oh?1:0; it.push({lab:String(v),bin,trap:th!==oh?{bin:th?1:0,name:'십의 자리 숫자로 짝수·홀수를 정했어요'}:null}); break; } }
  return m3binsQ('수를 짝수와 홀수 칸에 나누어 넣어 보세요.','둘씩 짝을 지어 남는 것이 없으면 짝수예요. 일의 자리 숫자만 보면 알 수 있어요.',it,['짝수','홀수'],{'십의 자리 숫자로 짝수·홀수를 정했어요':'N1-15'}); };
M3.qFracKind=()=>{ /* 3-2 진분수·가분수·대분수 */ const d=rndPick(4,5,6,7,8,9), it=[]; const used=new Set(), add=(x,k)=>{ if(used.has(k)) return; used.add(k); it.push(x); };
  add({lab:m3fr(d,d),bin:1,trap:{bin:0,name:'분자와 분모가 같은 분수를 진분수로 넣었어요'}},'dd'); for(let t=0;it.length<3&&t<20;t++){ const n=rnd(1,d-1); add({lab:m3fr(n,d),bin:0},'p'+n); }
  for(let t=0;it.length<5&&t<20;t++){ const n=rnd(d+1,2*d+3); add({lab:m3fr(n,d),bin:1},'i'+n); } for(let t=0;it.length<7&&t<20;t++){ const w=rnd(1,3), n=rnd(1,d-1); add({lab:m3fr(n,d,w),bin:2,missName:'대분수를 다른 칸에 넣었어요'},'m'+w+n); }
  return m3binsQ('분수를 진분수, 가분수, 대분수 칸에 나누어 넣어 보세요.','분자가 분모보다 작으면 진분수, 분자가 분모와 같거나 크면 가분수, 자연수와 진분수로 된 것은 대분수예요.',it,['진분수','가분수','대분수'],{'분자와 분모가 같은 분수를 진분수로 넣었어요':'N3-18','대분수를 다른 칸에 넣었어요':'N3-32'}); };
const m3triKind=P=>{ /* 가장 큰 각: 0 예각, 1 직각, 2 둔각 */ let mx=0; for(let i=0;i<3;i++){ const a=P[i], b=P[(i+1)%3], c=P[(i+2)%3], u=[b[0]-a[0],b[1]-a[1]], v=[c[0]-a[0],c[1]-a[1]], ang=Math.acos((u[0]*v[0]+u[1]*v[1])/Math.hypot(...u)/Math.hypot(...v))*180/Math.PI; mx=Math.max(mx,ang); } return Math.abs(mx-90)<2?1:mx>90?2:0; };
M3.qTriKind=()=>{ /* 4-2 예각·직각·둔각삼각형 */ const ks=['triEq','triIso','triAcute','triRight','triRightIso','triObt','triThin']; const it=shuffle(ks).slice(0,6).map(k=>{ const bin=m3triKind(SHP2[k]); return {lab:_m2S(k,rndPick(0,0,90,180,270)).replace('width="84" height="66"','width="58" height="46"'),bin,trap:bin>0?{bin:0,name:'예각이 있기만 하면 예각삼각형이라고 봤어요'}:null}; });
  if(new Set(it.map(x=>x.bin)).size<3) return M3.qTriKind();
  return m3binsQ('삼각형을 예각삼각형, 직각삼각형, 둔각삼각형 칸에 나누어 넣어 보세요.','가장 큰 각을 보세요. 직각이면 직각삼각형, 둔각이면 둔각삼각형, 세 각이 모두 예각이어야 예각삼각형이에요.',it,['예각','직각','둔각'],{'예각이 있기만 하면 예각삼각형이라고 봤어요':'G4-09'}); };
M3.qMultiple=()=>{ /* 5-1 배수 — 끝자리 숫자만 보는 실수 */ const n=rndPick(3,4,6,7,8,9), it=[], used=new Set();
  for(let k=0;k<3;k++){ for(let t=0;t<30;t++){ const v=n*rnd(2,12); if(used.has(v)) continue; used.add(v); it.push({lab:String(v),bin:0}); break; } }
  for(let t=0;t<40&&it.length<5;t++){ const v=rnd(1,9)*10+n; if(v%n===0||used.has(v)) continue; used.add(v); it.push({lab:String(v),bin:1,trap:{bin:0,name:'일의 자리 숫자만 보고 배수라고 봤어요'}}); }
  for(let t=0;t<40&&it.length<6;t++){ const v=rnd(10,99); if(v%n===0||used.has(v)) continue; used.add(v); it.push({lab:String(v),bin:1}); }
  return m3binsQ(`수를 ${n}의 배수와 ${n}의 배수가 아닌 수로 나누어 넣어 보세요.`,`${n}${m3ro(n)} 나누어떨어지면 ${n}의 배수예요. ${n}단 곱셈구구로 확인해 보세요.`,it,[`${n}의 배수`,'아닌 수'],{'일의 자리 숫자만 보고 배수라고 봤어요':'N5-20'}); };
M3.qShapeSort=()=>{ /* 2-1 분류하기: 모양을 기준으로(색은 섞여 있음) */ const cols=['#F6A5A5','#9CC9F2','#B8E0A0'], shp=[k=>`<svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="15" fill="${cols[k]}" stroke="#7A4A1E" stroke-width="2"/></svg>`,k=>`<svg viewBox="0 0 40 40" width="40" height="40"><polygon points="20,5 36,34 4,34" fill="${cols[k]}" stroke="#7A4A1E" stroke-width="2" stroke-linejoin="round"/></svg>`,k=>`<svg viewBox="0 0 40 40" width="40" height="40"><rect x="6" y="8" width="28" height="24" rx="2" fill="${cols[k]}" stroke="#7A4A1E" stroke-width="2"/></svg>`];
  const pairs=shuffle([[0,0],[0,1],[1,1],[1,2],[2,2],[2,0],[0,2]]).slice(0,6); if(new Set(pairs.map(p=>p[0])).size<3) return M3.qShapeSort();
  const it=pairs.map(([s,c])=>({lab:shp[s](c),bin:s,trap:c!==s?{bin:c,name:'모양이 아니라 색깔로 나누었어요'}:null}));
  return m3binsQ('모양을 기준으로 동그라미, 세모, 네모 칸에 나누어 넣어 보세요.','색깔은 보지 말고 모양만 보아요.',it,['동그라미','세모','네모'],{'모양이 아니라 색깔로 나누었어요':'D1-01'}); };

/* ---------- 편에 넣기 ---------- */
try{ const add=(ep,g)=>{ if(G36[ep]&&g){ (window._NTW=window._NTW||[]).push([ep,G36[ep].length,g]); G36[ep].push(g); } };
  add('S2-01',M3.qJump3('+')); add('S2-03',M3.qJump3('+')); add('S2-05',M3.qJump3('-')); add('S2-06',M3.qJump3('-'));
  add('S3-43',M3.qJumpBig); add('S3-44',M3.qOrderBig); add('S3-41',M3.qOrderBig);
  add('S3-60',M3.qJumpDec('+')); add('S3-62',M3.qJumpDec('-')); add('S3-58',M3.qOrderDec); add('S3-56',M3.qOrderDec);
  add('S3-20',M3.qOrderUnit); add('S3-19',M3.qOrderUnit); add('S3-38',M3.qOrderMixed); add('S3-37',M3.qOrderMixed); add('S3-77',M3.qOrderFrac);
  add('S3-36',M3.qFracKind); add('S6-29',M3.qTriKind); add('S3-69',M3.qMultiple); add('S3-68',M3.qMultiple); add('S4-01',M3.qShapeSort);
  add('S6-37',M3.qOrderLen); add('S6-39',M3.qOrderLen); add('S6-40',M3.qOrderVol); add('S6-42',M3.qOrderVol);
}catch(e){}
/* 1~2학년 수 편(EP): 문제 세트를 만들 때 G[편]에서 고르므로 여기에 생성기를 더한다(편마다 1~2개만, 계산 문제가 가려지지 않게) */
try{ if(typeof G!=='undefined'){ const addE=(e,g)=>{ if(G[e]) G[e].push(g); };
  addE(17,M3.qEvenOdd); addE(17,M3.qEvenOdd); addE(29,M3.qJump1); addE(30,M3.qJump2('+')); addE(31,M3.qJump2('+')); addE(32,M3.qJump2('-')); addE(38,M3.qOrder3d); addE(38,M3.qOrder3d); } }catch(e){}
window.M3=M3;
