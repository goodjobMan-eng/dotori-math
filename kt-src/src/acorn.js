
/* ---------- 도토리 모으기 · 내 친구 꾸미기 (교수님 12/01) ----------
   놀이터(퍼즐 모음) 대신: 문제를 풀면 도토리를 받고, 모은 도토리로 내 친구(색깔 동물)를 꾸민다.
   받는 기준(교수님 12/01 08:48 바꿈: 너무 많이 준다 → 끝낸 것에만)
   - 오늘의 문제를 끝까지 풀면 10개(하루 한 번). 한 편을 끝까지 풀면 5개(같은 편은 하루 한 번). '계속 풀기' 한 세트도 한 편으로 친다.
   - 문제마다 주던 도토리는 없앴다. 가볍게 풀기·다시 만나기·다시 다지기·종합 문제·도전 문장제·수준 찾기는 주지 않는다.
   - 맞힌 개수와 상관없이 준다(낙인 없게). 다만 세트의 절반 넘게 찍은 답(보기를 0.6초 안, 틀린 답은 1.5초 안)이면 주지 않는다. 아이에게 묻지 않고 조용히 거른다.
   - 하루 50개까지.
   - 살 때는 한 번 더 묻는다(교수님 12/01).
   꾸미기
   - 옷 9벌(한복·우비·잠옷·소방관·우주복·요리사·운동복·과학자 가운·마법사 망토) + 테두리 2 + 바탕 1. 옷·테두리·바탕 자리에 하나씩.
   - 캐릭터마다 원래 쓰고 있는 모자·리본·안경 같은 특징 소품은 그대로 두고 옷만 바꾼다(교수님 12/01).
     옷 그림은 Flow로 16마리 × 9벌을 실제로 입은 모습으로 그렸다: img/outfit/<동물번호>_<옷번호>.webp(동물번호는 ANIMALS 순서).
   - 산 것은 다시 잠기거나 없어지지 않는다(벗었다 입었다만).
   - 기록은 'dotori-acorn' 하나에 둔다. 'dotori-'로 시작하므로 친구를 바꾸면 친구마다 따로 접히고, 기록 옮기기에도 함께 실린다. 서버로는 보내지 않는다.
   - 도토리 표시는 시리즈 소품 그림(소품_도토리)을 그대로 쓴다. */
(function(){
const AK='dotori-acorn', CAP=50, DAILY=10, EP=5;
const dayStr=()=>{ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); };
const blank=()=>({n:0,tot:0,d:'',dn:0,got:[],own:[],wear:{}});
const parse=t=>{ try{ const o=JSON.parse(t||'{}'); const a=Object.assign(blank(),o&&typeof o==='object'?o:{}); if(!Array.isArray(a.own)) a.own=[]; if(!a.wear||typeof a.wear!=='object') a.wear={}; return a; }catch(e){ return blank(); } };
const load=()=>{ try{ return parse(localStorage.getItem(AK)); }catch(e){ return blank(); } };
const save=a=>{ try{ localStorage.setItem(AK,JSON.stringify(a)); }catch(e){} };
const today=a=>{ const t=dayStr(); if(a.d!==t){ a.d=t; a.dn=0; a.got=[]; } if(!Array.isArray(a.got)) a.got=[]; return a; };
function give(a,g){ today(a); g=Math.max(0,Math.min(g,CAP-a.dn)); a.n+=g; a.tot+=g; a.dn+=g; return g; }

/* 문제 하나에 답한 뒤(첫 답만) — afterRec에서 부른다. 이제 도토리는 주지 않고 찍은 답인지만 표시해 둔다 */
window.acornEarn=function(q,ok){ try{ if(!q||q._acorn) return; q._acorn=1;
  const ms=q._t0?Date.now()-q._t0:0, nOpt=(q.opts&&q.opts.length)||0;
  q._acGuess=(nOpt>=2&&!q.manip&&ms>0&&(ms<600||(!ok&&ms<1500)))?1:0; }catch(e){} };
/* 끝낸 세트가 무엇인지: 오늘의 문제(하루 한 번 10개) / 한 편(같은 편 하루 한 번 5개) / 그 밖(0개) */
function setReward(S0){ if(!S0||!S0.acts) return null;
  if(S0.kt==='daily'&&S0.title==='오늘의 문제') return {key:'daily',g:DAILY,what:'오늘의 문제'};
  if(S0.kt==='daily') return {key:'cont:'+(S0.acts.length?S0.acts[0].q&&(S0.acts[0].q._ep||S0.acts[0].q._e):'')+':'+Date.now(),g:EP,what:'한 편'};
  if((S0.mode==='ep'||S0.mode==='ep36')&&!S0.kt&&!S0.retry&&!S0.diagRun&&String(S0.saveKey||'').startsWith('EP')) return {key:S0.saveKey,g:EP,what:'한 편'};
  return null; }
/* ---------- 꾸미기 물건 ---------- */
/* k: 옷 그림 번호(Flow 판의 칸 순서와 같음). 값은 싼 것부터 */
const ACI=[
  {id:'pajama',slot:'fit',k:2,name:'잠옷',p:10},
  {id:'rain',slot:'fit',k:1,name:'우비',p:15},
  {id:'sport',slot:'fit',k:6,name:'운동복',p:15},
  {id:'chef',slot:'fit',k:5,name:'요리사 옷',p:20},
  {id:'lab',slot:'fit',k:7,name:'과학자 가운',p:20},
  {id:'fire',slot:'fit',k:3,name:'소방관 옷',p:25},
  {id:'hanbok',slot:'fit',k:0,name:'한복',p:30},
  {id:'cape',slot:'fit',k:8,name:'마법사 망토',p:35},
  {id:'space',slot:'fit',k:4,name:'우주복',p:40},
  {id:'gold',slot:'ring',name:'금빛 테두리',p:25},
  {id:'rainbow',slot:'ring',name:'무지개 테두리',p:40},
  {id:'stars',slot:'bg',name:'별빛 바탕',p:30}
];
const josa=w=>{ const c=w.charCodeAt(w.length-1); return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'을':'를'; };
const SLOTS=[['fit','옷'],['ring','테두리'],['bg','바탕']];
const byId=id=>ACI.find(x=>x.id===id);
const OUT_DIR='img/outfit/';
const outfitSrc=(id,k)=>{ const a=+String(id||'0-0').split('-')[0]; return `${OUT_DIR}${isNaN(a)?0:a}_${k}.webp`; };
const ACORN=`<img class="ac-ico" src="${(typeof A!=='undefined'&&A['소품_도토리'])||''}" alt="">`;   /* 시리즈 소품 그림(소품_도토리) 그대로 — 그림체를 맞춘다 */

/* 친구 얼굴(slotFace가 만든 html)에 입은 것을 입힌다. id가 지금 친구가 아니면 접어 둔 기록에서 읽는다 */
function wearOf(id){ try{ const cur=window.KT?KT.curSlot():'0'; if(id===cur) return load().wear;
  const pk=JSON.parse(localStorage.getItem('dotori-slot-'+id)||'{}'); return parse(pk[AK]).wear; }catch(e){ return {}; } }
function dress(inner,w,id){ w=w||{}; let face=inner; const cl=[];
  if(w.bg==='stars') cl.push('ac-bg-stars'); if(w.ring&&byId(w.ring)) cl.push('ac-ring-'+w.ring);
  if(cl.length) face=face.replace('class="kt-face','class="kt-face '+cl.join(' '));
  const f=w.fit&&byId(w.fit); if(f&&f.slot==='fit') face=face.replace(/<img src="[^"]*"/,`<img src="${outfitSrc(id,f.k)}"`);
  return face; }
window.acornDeco=function(id,inner){ try{ if(!inner||id==='0') return inner; return dress(inner,wearOf(id),id); }catch(e){ return inner; } };

/* 처음 화면 맨 위 줄의 도토리 수 */
function pill(){ const b=document.getElementById('ac-pill'); if(!b) return; const a=load();
  b.innerHTML=`${ACORN}<b>${a.n}</b>`; b.setAttribute('aria-label',`도토리 ${a.n}개, 내 친구 꾸미기`); b.onclick=()=>shop(); }
window.acornPill=pill;
/* 내 친구 표시(맨 위)를 입은 옷으로 다시 그린다: 처음 켤 때(이 파일보다 먼저 그려짐)와 옷을 바꿀 때 */
function badge(){ try{ window.KT&&KT.myBadge&&KT.myBadge(); }catch(e){} }

/* ---------- 꾸미기 가게 ---------- */
function curId(){ try{ return window.KT?KT.curSlot():'0'; }catch(e){ return '0'; } }
function bigFace(w){ const id=curId(); let inner='';
  try{ inner=id!=='0'&&KT.slotFace?KT.slotFace(id,'ac-big',true):''; }catch(e){}
  if(!inner) inner=`<span class="kt-face ac-big" style="--fc:#E9D2A6"><img src="${JU['도토']['기본']}" alt=""></span>`;
  return dress(inner,w,id==='0'?'0-0':id); }
function preview(it){ const id=curId();
  if(it.slot==='fit') return `<span class="ac-thumb fit"><img src="${outfitSrc(id==='0'?'0-0':id,it.k)}" alt="" loading="lazy"></span>`;
  const cls=it.slot==='bg'?'ac-bg-stars':'ac-ring-'+it.id; return `<span class="ac-thumb"><span class="ac-dot ${cls}"></span></span>`; }
function shop(msg,ask){ if(typeof msg!=='string') msg='';   /* 단추에서 바로 불리면 이벤트가 들어오므로 글자만 받는다 */
  const askIt=typeof ask==='string'?byId(ask):null;   /* 살 때 한 번 더 묻기(교수님 12/01) */
  const confirmBox=askIt?`<div class="ac-ask">${preview(askIt)}<p>${askIt.name}${josa(askIt.name)} 도토리 <b>${askIt.p}</b>개로 살까요?</p><div class="ac-ask-b"><button class="ac-yes" id="ac-yes" type="button">살게요</button><button class="ac-no" id="ac-no" type="button">아니요</button></div></div>`:'';
  if(askIt) msg=' ';
  try{ hush(); }catch(e){} app.className='wrap'; const a=today(load()), id=window.KT?KT.curSlot():'0';
  const card=it=>{ const own=a.own.includes(it.id), on=a.wear[it.slot]===it.id, can=a.n>=it.p;
    const tag=on?'입는 중':own?'입기':`${ACORN}<b>${it.p}</b>`;
    return `<button class="ac-card${own?' own':''}${on?' on':''}${!own&&!can?' far':''}" data-it="${it.id}" type="button">${preview(it)}<span class="ac-nm">${it.name}</span><span class="ac-tag">${tag}</span></button>`; };
  const left=CAP-a.dn;
  app.innerHTML=`<div class="top"><button class="back" id="back">← 처음</button><div class="crumb">내 친구 꾸미기</div><span style="width:70px"></span></div>
    <div class="stage ac-shop">
      <div class="ac-hero">${bigFace(a.wear)}<div class="ac-bank">${ACORN}<b>${a.n}</b><span>개</span></div>
        <p class="ac-msg">${msg||(left>0?'오늘의 문제를 끝내면 도토리 10개, 한 편을 끝내면 5개를 받아요.':'오늘 받을 도토리는 다 모았어요. 문제는 더 풀어도 좋아요.')}</p>${confirmBox}
        ${id==='0'?'<button class="ghost" id="ac-pick" type="button">내 친구 고르기</button>':''}</div>
      ${SLOTS.map(([s,nm])=>`<div class="kt-sec">${nm}</div><div class="ac-grid">${ACI.filter(x=>x.slot===s).map(card).join('')}</div>`).join('')}
      <p class="kt-ex" style="margin-top:14px">산 것은 없어지지 않아요. 입은 것을 다시 누르면 벗어요.</p></div>`;
  document.getElementById('back').onclick=home;
  const pk=document.getElementById('ac-pick'); if(pk) pk.onclick=()=>KT.slotPage(false);
  app.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{ const it=byId(b.dataset.it), a2=load();
    if(a2.own.includes(it.id)){ if(a2.wear[it.slot]===it.id) delete a2.wear[it.slot]; else a2.wear[it.slot]=it.id; save(a2); badge(); return shop(); }
    if(a2.n<it.p) return shop(`${it.name}까지 도토리 ${it.p-a2.n}개 남았어요.`);
    shop('',it.id); });
  const yes=document.getElementById('ac-yes'), no=document.getElementById('ac-no');
  if(yes) yes.onclick=()=>{ const it=askIt, a2=load(); if(a2.own.includes(it.id)) return shop(); if(a2.n<it.p) return shop(`${it.name}까지 도토리 ${it.p-a2.n}개 남았어요.`);
    a2.n-=it.p; a2.own.push(it.id); a2.wear[it.slot]=it.id; save(a2); badge(); pill(); shop(`${it.name}${josa(it.name)} 샀어요!`); };
  if(no) no.onclick=()=>shop();
  if(yes) try{ yes.closest('.ac-hero').scrollIntoView({block:'start',behavior:'smooth'}); yes.focus({preventScroll:true}); }catch(e){}
  try{ placeBadge(); }catch(e){} }
window.acornShop=shop;

/* 세트가 끝나 결과 화면이 뜨면: 끝까지 푼 보너스 + 이번에 모은 도토리 한 줄 */
function onResult(){ const box=document.querySelector('#app .result'); if(!box||box.dataset.ac) return; box.dataset.ac='1';
  let S0=null; try{ S0=S; }catch(e){} const r=setReward(S0); if(!r) return;
  const qs=S0.acts.map(x=>x&&x.q).filter(Boolean), guess=qs.filter(q=>q._acGuess).length;
  if(qs.length&&guess*2>qs.length) return;                               /* 절반 넘게 찍었으면 조용히 넘어간다 */
  const a=today(load()); if(a.got.includes(r.key)) return;              /* 오늘 이미 받은 오늘의 문제·같은 편 */
  const got=give(a,r.g); a.got.push(r.key); save(a); pill(); if(!got) return;
  setTimeout(()=>{ if(!box.isConnected) return; box.insertAdjacentHTML('beforeend',`<div class="ac-res">${ACORN}<span>${r.what}${josa(r.what)} 끝내서 도토리 <b>${got}</b>개! · 모두 <b>${a.n}</b>개</span><button class="ac-go" id="ac-go" type="button">꾸미러 가기</button></div>`);
    const g=document.getElementById('ac-go'); if(g) g.onclick=()=>shop(); },0); }
try{ new MutationObserver(onResult).observe(document.getElementById('app'),{childList:true,subtree:true}); }catch(e){}

const css=document.createElement('style'); css.textContent=`
.ac-ico{width:auto;height:1.3em;flex:none;vertical-align:-.3em;object-fit:contain}
.ac-pill{order:-2;margin-left:auto;display:inline-flex;flex:none;white-space:nowrap;align-items:center;gap:5px;padding:5px 12px 5px 9px;border:2px solid #7A4A1E;border-radius:999px;background:#FFE9B8;font-family:"Jua",sans-serif;font-size:1rem;color:#5A3516;cursor:pointer}
.ac-pill b{font-weight:400;min-width:1ch}.ac-pill span{font-size:.85rem;color:#8A5A2B}
.kt-hometop .ac-pill~.kt-gear{margin-left:8px}.kt-hometop>*{flex:none;white-space:nowrap}
.ac-ring-gold{border-color:#C9961A!important;box-shadow:0 0 0 2px #F2C94C,0 0 0 4px #C9961A}
.ac-ring-rainbow{border-color:#7A4A1E!important;box-shadow:0 0 0 2px #E4604E,0 0 0 4px #EE9A3A,0 0 0 6px #F2C94C,0 0 0 8px #6BAF5B,0 0 0 10px #4F8FD9}
.kt-face.tiny.ac-ring-gold{box-shadow:0 0 0 2px #F2C94C}.kt-face.tiny.ac-ring-rainbow{box-shadow:0 0 0 1px #E4604E,0 0 0 2px #F2C94C,0 0 0 3px #4F8FD9}
.ac-bg-stars{background-image:radial-gradient(circle at 20% 25%,#FFF7D6 0 6%,transparent 7%),radial-gradient(circle at 78% 18%,#FFF7D6 0 4%,transparent 5%),radial-gradient(circle at 85% 60%,#FFF7D6 0 5%,transparent 6%),radial-gradient(circle at 12% 70%,#FFF7D6 0 4%,transparent 5%),radial-gradient(circle at 50% 10%,#FFF7D6 0 3%,transparent 4%)}
.kt-face.ac-big{width:132px;height:132px;border-width:4px}.kt-face.ac-big img{height:114px;margin-bottom:-6px}
.ac-shop{text-align:left}
.ac-hero{display:flex;flex-direction:column;align-items:center;gap:8px;padding:30px 0 10px;text-align:center}
.ac-bank{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-family:"Jua",sans-serif;font-size:1.5rem;color:#5A3516}.ac-bank b{font-weight:400}.ac-bank span{font-size:1rem}
.ac-msg{margin:0;font-size:.95rem;color:#7B5632;line-height:1.5;word-break:keep-all}
.ac-ask{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:6px;padding:12px 16px 14px;border:3px solid #7A4A1E;border-radius:18px;background:#FFF1D2;font-family:"Jua",sans-serif;color:#5A3516}
.ac-ask p{margin:0;font-size:1.1rem;word-break:keep-all}.ac-ask b{font-weight:400;color:#B5541A}
.ac-ask-b{display:flex;gap:10px}.ac-ask-b button{min-width:96px;padding:9px 16px;border:2px solid #7A4A1E;border-radius:999px;font-family:"Jua",sans-serif;font-size:1.05rem;color:#5A3516;cursor:pointer}
.ac-yes{background:#FFD36E}.ac-no{background:#FFF8EC}
.ac-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:4px 0 12px}
.ac-card{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px 8px;border:2px solid #E3CFA8;border-radius:16px;background:#FFF8EC;font-family:"Jua",sans-serif;color:#5A3516;cursor:pointer}
.ac-card.own{border-color:#B98B4E}.ac-card.on{border-color:#3F7A34;background:#EEF7E6}.ac-card.far{opacity:.6}
.ac-card:focus-visible{outline:3px solid #3F7A34;outline-offset:2px}
.ac-thumb{display:grid;place-items:center;width:64px;height:64px}.ac-thumb.fit img{height:64px;width:auto;max-width:64px;object-fit:contain}
.ac-dot{width:34px;height:34px;border-radius:50%;border:3px solid #7A4A1E;background-color:#E9D2A6}
.ac-nm{font-size:.95rem;white-space:nowrap}.ac-tag{display:inline-flex;align-items:center;gap:3px;font-size:.85rem;color:#8A5A2B;white-space:nowrap}.ac-tag b{font-weight:400}
.ac-card.on .ac-tag{color:#3F7A34}
.ac-res{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:16px;padding:10px 12px;border-radius:14px;background:#FFF1D2;font-family:"Jua",sans-serif;color:#5A3516}
.ac-res b{font-weight:400;color:#B5541A}.ac-res .ac-ico{height:1.6em}
.ac-go{padding:6px 14px;border:2px solid #7A4A1E;border-radius:999px;background:#FFF8EC;font-family:"Jua",sans-serif;font-size:.95rem;color:#5A3516;cursor:pointer}`;
document.head.appendChild(css);
pill(); badge();
})();
