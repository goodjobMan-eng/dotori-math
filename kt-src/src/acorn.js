
/* ---------- 도토리 모으기 · 내 친구 꾸미기 (교수님 12/01) ----------
   놀이터(퍼즐 모음) 대신: 문제를 풀면 도토리를 받고, 모은 도토리로 내 친구(색깔 동물)를 꾸민다.
   받는 기준(교수님 12/01 08:48 바꿈: 너무 많이 준다 → 끝낸 것에만)
   - 오늘의 문제를 끝까지 풀면 10개(하루 한 번). 한 편을 끝까지 풀면 5개(같은 편은 하루 한 번). '계속 풀기' 한 세트도 한 편으로 친다.
   - 문제마다 주던 도토리는 없앴다. 가볍게 풀기·다시 만나기·다시 다지기·종합 문제·도전 문장제·수준 찾기는 주지 않는다.
   - 맞힌 개수와 상관없이 준다(낙인 없게). 다만 세트의 절반 넘게 찍은 답(보기를 0.6초 안, 틀린 답은 1.5초 안)이면 주지 않는다. 아이에게 묻지 않고 조용히 거른다.
   - 하루 50개까지.
   - 살 때는 한 번 더 묻는다(교수님 12/01).
   꾸미기
   - 한 벌 옷 9벌(한복·우비·잠옷·소방관·우주복·요리사·운동복·과학자 가운·마법사 망토) + 윗옷 4·아래옷 4(치마 2) + 테두리 2 + 바탕 1.
     + 안경 4 · 목에 하는 것 5(옷 위에 얹으므로 어떤 옷과도 함께 입는다).
     한 벌 옷과 윗옷·아래옷은 함께 입지 않는다(하나를 입으면 다른 쪽을 벗음). 윗옷만 입으면 윗옷만, 아래옷만 입으면 아래옷만 입은 그림(img/tb/<동물>_t<번호>, _b<번호>).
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
  /* 윗옷·아래옷 따로 입기(교수님 12/01): 4 × 4 조합을 캐릭터마다 실제로 입은 그림으로 그렸다 img/tb/<동물>_<윗옷×4+아래옷>.webp */
  {id:'t-stripe',slot:'top',k:0,name:'줄무늬 티셔츠',p:12},
  {id:'t-hood',slot:'top',k:1,name:'노란 후드티',p:15},
  {id:'t-shirt',slot:'top',k:2,name:'하늘색 셔츠',p:15},
  {id:'t-knit',slot:'top',k:3,name:'분홍 스웨터',p:18},
  {id:'b-jeans',slot:'bot',k:0,name:'청바지',p:10},
  {id:'b-shorts',slot:'bot',k:1,name:'초록 반바지',p:10},
  {id:'b-plaid',slot:'bot',k:2,name:'빨간 체크 치마',p:15},
  {id:'b-tutu',slot:'bot',k:3,name:'보라 발레 치마',p:18},
  /* 꾸미개(교수님 12/01 '선글라스·머리띠 같은 것'): 머리띠는 친구 대부분이 모자·리본·귀를 하고 있어 겹치므로 얼굴(안경)·목(넥타이·메달·목걸이)으로.
     옷처럼 캐릭터마다 다시 그리지 않고 Flow로 그린 물건 그림(img/acc)을 눈·목 자리에 얹는다. 눈 자리는 그림마다 미리 찾아 둔 값(ACC_ANC) */
  {id:'e-black',slot:'eye',a:0,name:'까만 선글라스',p:15},
  {id:'e-rainbow',slot:'eye',a:7,name:'무지개 안경',p:15},
  {id:'e-heart',slot:'eye',a:1,name:'하트 선글라스',p:20},
  {id:'e-star',slot:'eye',a:2,name:'별 선글라스',p:20},
  {id:'n-red',slot:'neck',a:3,name:'빨간 나비넥타이',p:10},
  {id:'n-green',slot:'neck',a:6,name:'초록 나비넥타이',p:10},
  {id:'n-dot',slot:'neck',a:4,name:'물방울 나비넥타이',p:12},
  {id:'n-pearl',slot:'neck',a:8,name:'진주 목걸이',p:25},
  {id:'n-medal',slot:'neck',a:5,name:'금메달',p:30},
  {id:'gold',slot:'ring',name:'금빛 테두리',p:25},
  {id:'rainbow',slot:'ring',name:'무지개 테두리',p:40},
  {id:'stars',slot:'bg',name:'별빛 바탕',p:30}
];
const josa=w=>{ const c=w.charCodeAt(w.length-1); return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28?'을':'를'; };
const SLOTS=[['fit','한 벌 옷'],['top','윗옷'],['bot','아래옷'],['eye','안경'],['neck','목에 하는 것'],['ring','테두리'],['bg','바탕']];
const SEC_NOTE={top:'윗옷과 아래옷을 골라 마음대로 맞춰 입어 봐요.'};
const byId=id=>ACI.find(x=>x.id===id);
/* 한 벌 옷을 입으면 윗옷·아래옷을 벗고, 윗옷·아래옷을 입으면 한 벌 옷을 벗는다 */
function putOn(w,it){ w[it.slot]=it.id; if(it.slot==='fit'){ delete w.top; delete w.bot; } else if(it.slot==='top'||it.slot==='bot') delete w.fit; }
const OUT_DIR='img/outfit/';
const aniOf=id=>{ const a=+String(id||'0-0').split('-')[0]; return isNaN(a)?0:a; };
const outfitSrc=(id,k)=>`${OUT_DIR}${aniOf(id)}_${k}.webp`;
const tbSrc=(id,t,b)=>`img/tb/${aniOf(id)}_${t*4+b}.webp`;
/* 그림마다 [눈 가운데 x(폭 대비), 눈 높이 y(키 대비), 두 눈 사이(키 대비), 폭/키] ×1000: 원래 그림, 한 벌 옷 0~8, 윗옷·아래옷 조합 0~15, 윗옷만 0~3, 아래옷만 0~3 */
const ACC_ANC=[[[557,379,198,665],[556,372,195,658],[554,365,190,646],[557,371,192,654],[557,381,198,669],[558,378,196,662],[558,372,197,669],[560,379,199,669],[554,379,198,673],[505,379,199,742],[559,365,194,658],[561,364,194,658],[558,364,193,658],[518,364,192,708],[555,364,192,662],[557,364,191,658],[556,365,194,662],[517,366,193,715],[552,365,193,665],[556,377,201,677],[557,375,203,685],[516,377,201,731],[553,372,199,677],[553,372,199,677],[554,372,199,677],[515,372,200,727],[560,376,197,669],[553,377,196,673],[553,376,195,673],[557,371,197,669],[558,371,197,669],[558,371,198,673],[557,373,198,669],[518,373,199,723]],[[345,392,223,792],[348,383,222,804],[349,379,220,800],[346,383,223,804],[343,382,223,796],[354,381,220,808],[344,387,225,804],[345,387,231,819],[343,386,232,823],[372,386,232,858],[340,386,223,819],[339,385,222,815],[339,385,224,815],[374,386,224,846],[339,386,226,812],[341,385,226,808],[344,382,232,823],[376,382,231,865],[342,384,231,819],[344,389,226,808],[344,391,226,808],[364,390,223,827],[343,383,221,792],[346,383,221,792],[343,383,220,788],[372,383,221,831],[345,391,225,804],[347,391,226,804],[345,392,224,804],[346,392,224,800],[345,386,219,785],[346,386,219,785],[351,388,228,823],[381,390,229,862]],[[497,340,188,527],[497,334,188,608],[494,333,184,604],[497,334,186,612],[492,324,182,612],[496,324,179,631],[494,327,182,612],[493,326,185,604],[495,326,185,638],[494,326,183,688],[494,335,190,558],[493,336,188,562],[495,335,188,562],[495,316,181,708],[496,316,180,612],[496,316,181,612],[498,306,181,615],[500,307,180,715],[497,306,180,627],[497,326,182,604],[496,332,184,600],[500,332,185,681],[495,316,176,604],[497,316,176,604],[496,316,179,604],[496,313,176,677],[500,347,197,573],[496,347,198,577],[500,326,182,585],[497,339,192,573],[496,340,192,565],[496,339,193,565],[501,338,194,562],[494,338,195,585]],[[497,355,215,562],[493,345,207,573],[497,342,206,581],[494,345,207,581],[494,342,210,600],[496,342,209,600],[497,343,210,604],[497,339,207,592],[497,346,210,558],[499,348,211,688],[496,337,204,565],[496,337,204,562],[499,337,204,596],[494,325,192,727],[493,339,207,519],[494,325,193,519],[494,339,207,600],[494,325,197,758],[496,325,198,531],[499,339,207,600],[494,339,208,600],[496,339,205,635],[499,334,207,608],[494,335,208,608],[496,335,207,608],[498,335,208,635],[495,339,209,631],[495,339,209,642],[496,339,210,642],[496,337,209,642],[496,336,211,558],[494,337,210,554],[492,336,214,646],[495,336,214,788]],[[495,468,196,446],[496,449,186,450],[496,449,186,465],[496,449,186,454],[492,449,186,450],[492,449,186,469],[500,449,186,454],[492,449,186,450],[496,449,186,469],[497,449,186,650],[493,459,188,427],[495,460,187,423],[500,449,186,431],[495,444,185,569],[496,444,186,458],[493,443,184,458],[492,440,189,469],[496,440,188,577],[497,440,188,458],[494,459,189,462],[495,459,190,465],[494,459,189,496],[493,451,185,465],[491,451,184,462],[496,451,184,465],[491,447,188,500],[498,459,190,435],[495,459,191,442],[493,459,190,446],[496,458,191,446],[495,457,190,435],[488,457,189,435],[493,454,191,446],[493,454,191,527]],[[498,371,214,527],[496,363,209,538],[498,360,207,558],[498,363,211,538],[496,361,214,554],[498,361,212,592],[495,362,215,562],[493,364,218,550],[496,364,217,573],[497,363,219,692],[497,362,215,542],[494,361,214,538],[496,360,214,535],[498,356,209,615],[496,361,214,535],[496,361,214,531],[498,348,207,531],[494,348,207,608],[492,348,208,542],[497,359,218,569],[494,359,216,569],[496,359,218,642],[497,361,214,558],[494,351,211,558],[494,351,210,554],[493,346,213,627],[498,379,222,546],[496,379,222,554],[496,379,224,558],[498,376,222,554],[500,376,220,546],[492,376,222,546],[497,367,217,542],[498,367,216,650]],[[520,290,166,427],[495,269,150,365],[495,269,150,373],[494,269,150,346],[495,269,150,354],[495,269,150,358],[484,269,150,354],[484,269,150,362],[484,269,150,373],[484,269,150,481],[512,269,150,404],[506,269,150,404],[506,269,151,404],[500,256,147,515],[495,269,150,412],[506,258,147,408],[495,269,150,412],[492,269,150,504],[495,269,150,412],[512,277,150,400],[512,277,151,396],[501,277,150,492],[511,273,151,400],[511,273,151,400],[511,273,151,400],[498,269,152,496],[502,284,157,419],[477,269,150,423],[507,284,158,423],[509,284,154,415],[510,284,155,415],[508,285,156,415],[511,281,158,419],[501,279,158,581]],[[498,413,285,996],[498,380,260,904],[495,380,259,904],[496,381,259,904],[498,377,259,900],[496,377,257,900],[496,378,258,904],[497,398,272,950],[494,398,270,950],[494,398,272,950],[498,390,266,942],[496,390,267,942],[497,390,266,942],[498,388,265,946],[499,387,265,946],[499,387,267,946],[500,387,266,942],[499,387,266,938],[498,386,267,942],[498,388,266,958],[500,388,266,962],[496,388,266,962],[496,387,266,942],[496,388,267,935],[498,388,266,942],[496,388,270,950],[498,409,280,985],[497,409,278,985],[497,409,280,985],[498,409,279,985],[498,409,279,985],[496,408,279,985],[497,408,282,988],[498,408,280,985]],[[498,437,261,927],[498,422,257,912],[498,414,252,900],[498,422,257,912],[498,410,251,888],[499,406,248,885],[498,419,256,904],[497,423,258,904],[498,423,259,912],[498,423,257,904],[497,386,237,850],[498,386,237,850],[498,386,238,850],[497,384,239,850],[498,384,239,850],[499,384,240,850],[497,384,237,850],[498,384,238,850],[498,419,255,850],[497,422,254,904],[496,423,257,908],[496,423,256,908],[498,420,257,900],[497,421,257,904],[497,420,258,900],[498,419,257,904],[498,423,257,915],[498,422,257,915],[499,422,259,919],[496,422,258,919],[496,422,257,915],[500,422,257,915],[498,423,257,919],[496,423,258,915]],[[480,381,164,658],[477,369,157,654],[486,367,157,658],[480,376,161,662],[485,369,161,662],[480,368,159,673],[482,366,158,662],[476,368,160,654],[482,368,157,658],[482,368,162,681],[480,377,158,658],[483,378,159,662],[480,377,160,654],[490,366,156,669],[484,366,156,650],[485,366,156,654],[484,354,156,662],[484,354,155,677],[484,354,156,665],[491,368,157,662],[483,346,154,665],[484,368,157,719],[483,338,155,658],[483,337,156,662],[483,340,154,658],[481,337,154,723],[481,378,162,677],[483,378,162,673],[482,378,161,673],[485,371,166,685],[482,372,167,685],[487,372,167,685],[486,371,168,685],[488,371,168,742]],[[498,427,238,738],[498,411,232,731],[497,407,230,723],[495,410,233,731],[498,409,232,731],[497,404,230,723],[495,409,232,731],[497,408,235,731],[496,409,234,731],[498,409,234,735],[497,419,231,731],[499,420,231,731],[497,412,232,727],[496,419,232,731],[496,417,233,735],[498,419,232,731],[497,420,233,727],[496,420,234,731],[496,420,233,727],[500,412,232,738],[497,414,236,738],[497,414,235,738],[495,408,228,723],[495,408,229,727],[499,408,228,727],[497,405,229,731],[497,424,239,742],[496,421,240,746],[498,424,239,742],[497,423,239,742],[498,423,239,742],[496,423,238,742],[496,422,238,746],[497,422,239,750]],[[420,286,201,904],[498,286,201,858],[498,286,201,846],[496,286,201,854],[498,286,201,869],[498,286,201,881],[498,286,201,881],[500,286,201,904],[498,286,201,908],[498,286,201,908],[495,291,204,812],[498,292,203,812],[497,292,203,815],[496,284,201,815],[498,283,200,815],[500,284,201,815],[497,285,202,815],[498,286,201,815],[498,285,202,819],[498,286,201,819],[498,286,201,819],[495,286,201,842],[498,286,201,812],[498,286,201,808],[498,286,201,808],[495,286,201,831],[493,286,201,827],[495,286,201,831],[495,286,201,831],[498,286,201,815],[495,286,201,808],[495,286,201,812],[495,286,201,812],[498,286,201,869]],[[502,372,200,800],[498,360,200,800],[497,353,194,785],[498,357,195,792],[499,347,194,785],[500,345,192,785],[501,347,194,788],[495,363,198,835],[499,370,207,835],[495,363,198,842],[495,363,198,808],[498,363,198,804],[498,363,198,804],[500,354,197,808],[500,354,197,804],[500,354,198,804],[501,352,198,808],[501,352,198,804],[501,352,199,804],[501,365,196,804],[499,365,197,804],[499,365,198,800],[501,364,197,804],[499,364,197,804],[498,364,197,800],[500,362,198,808],[504,370,204,819],[502,370,203,815],[503,369,202,812],[502,369,202,815],[502,369,202,812],[502,369,202,812],[502,369,201,812],[501,369,202,808]],[[522,297,284,712],[500,271,266,823],[498,265,258,808],[495,269,263,819],[494,268,264,819],[495,269,263,819],[498,269,263,827],[497,285,284,865],[499,284,281,877],[500,285,282,881],[498,269,264,777],[496,268,264,777],[497,268,263,777],[499,262,254,819],[496,261,255,773],[498,263,254,773],[497,262,255,788],[502,269,263,831],[498,269,263,792],[500,277,275,812],[495,279,268,812],[498,276,270,808],[494,266,260,777],[494,270,256,777],[498,270,261,773],[499,270,267,792],[510,286,282,735],[507,286,280,738],[507,286,282,738],[511,295,282,731],[519,295,283,719],[517,295,285,723],[510,293,283,727],[499,293,286,812]],[[497,379,180,1004],[499,365,169,958],[497,365,168,954],[496,370,171,958],[497,367,169,958],[498,367,169,958],[496,370,171,958],[498,377,175,988],[498,377,175,988],[496,378,172,988],[498,368,170,958],[498,370,169,958],[498,369,168,958],[498,370,171,965],[497,370,170,965],[497,370,170,965],[497,368,173,973],[499,368,170,973],[499,368,170,973],[497,374,177,996],[498,374,176,996],[498,374,179,996],[496,366,173,973],[498,370,171,965],[498,365,173,973],[498,370,169,973],[498,374,168,958],[497,374,169,958],[498,374,170,958],[499,374,171,962],[497,374,170,962],[497,374,171,965],[498,376,172,962],[499,375,170,965]],[[497,377,209,554],[497,372,218,577],[496,377,214,573],[498,378,218,577],[496,375,220,577],[497,374,217,585],[497,372,218,577],[497,372,218,577],[496,374,219,577],[496,374,220,635],[499,370,216,569],[495,370,218,569],[497,370,217,569],[497,367,216,585],[495,367,218,569],[499,367,217,569],[497,367,220,569],[494,365,219,592],[497,366,220,573],[494,382,222,588],[497,372,218,588],[495,383,223,608],[494,371,216,569],[496,371,215,573],[496,371,216,569],[497,365,218,612],[497,359,220,577],[498,359,219,577],[500,372,218,573],[496,354,218,573],[494,356,216,569],[497,354,215,569],[499,348,222,569],[495,348,219,573]]];
const ACC_NECK=[219, 204, 185, 238, 165, 167, 267, 223, 204, 204, 185, 185, 173, 238, 186, 179];
/* 물건 그림: 폭(두 눈 사이의 몇 배), 기준점에서 위로 올릴 비율(그림 키 대비), 그림 키/폭 */
const ACC_ART={0:[2.1,.5,.417],1:[2.1,.5,.392],2:[2.0,.5,.471],7:[2.1,.5,.425],3:[1.15,.35,.538],4:[1.15,.35,.546],6:[1.15,.35,.542],5:[.9,.06,1.713],8:[1.45,.06,.988]};
function accHtml(w,id,fi){ const a=aniOf(id), an=ACC_ANC[a]&&ACC_ANC[a][fi]; if(!an) return '';
  const [x,y,d,asp]=an.map(v=>v/1000); let h='';
  for(const slot of ['neck','eye']){ const it=w[slot]&&byId(w[slot]); if(!it||it.slot!==slot) continue;
    let [k,oy,ia]=ACC_ART[it.a]; if(slot==='eye'&&a===13) k=1.55;   /* 두더지는 두 눈이 멀어 작게 */
    const wu=d*k, ay=slot==='neck'?y+ACC_NECK[a]/1000:y, top=ay-oy*wu*ia;
    h+=`<img class="ac-ov" src="img/acc/acc_${it.a}.webp" alt="" style="left:${((x-wu/asp/2)*100).toFixed(1)}%;top:${(top*100).toFixed(1)}%;width:${(wu/asp*100).toFixed(1)}%">`; }
  return h; }
/* 입은 것에 맞는 그림: 한 벌 옷 > 윗옷·아래옷 > 원래 그림(null) */
function wornPic(w,id){ const f=w.fit&&byId(w.fit); if(f&&f.slot==='fit') return [outfitSrc(id,f.k),1+f.k];
  const t=w.top&&byId(w.top), b=w.bot&&byId(w.bot), T=t&&t.slot==='top', B=b&&b.slot==='bot';
  return picTB(id,T?t.k:-1,B?b.k:-1); }
/* 윗옷·아래옷: 둘 다면 조합 그림, 하나만이면 그것만 입은 그림(교수님 12/01: 윗옷만 사면 아래는 안 입은 채로) */
function picTB(id,tk,bk){ const a=aniOf(id);
  if(tk>=0&&bk>=0) return [tbSrc(id,tk,bk),10+tk*4+bk];
  if(tk>=0) return [`img/tb/${a}_t${tk}.webp`,26+tk];
  if(bk>=0) return [`img/tb/${a}_b${bk}.webp`,30+bk];
  return [null,0]; }
const ACORN=`<img class="ac-ico" src="${(typeof A!=='undefined'&&A['소품_도토리'])||''}" alt="">`;   /* 시리즈 소품 그림(소품_도토리) 그대로 — 그림체를 맞춘다 */

/* 친구 얼굴(slotFace가 만든 html)에 입은 것을 입힌다. id가 지금 친구가 아니면 접어 둔 기록에서 읽는다 */
function wearOf(id){ try{ const cur=window.KT?KT.curSlot():'0'; if(id===cur) return load().wear;
  const pk=JSON.parse(localStorage.getItem('dotori-slot-'+id)||'{}'); return parse(pk[AK]).wear; }catch(e){ return {}; } }
function dress(inner,w,id){ w=w||{}; let face=inner; const cl=[];
  if(w.bg==='stars') cl.push('ac-bg-stars'); if(w.ring&&byId(w.ring)) cl.push('ac-ring-'+w.ring);
  if(cl.length) face=face.replace('class="kt-face','class="kt-face '+cl.join(' '));
  const [src,fi]=wornPic(w,id); if(src) face=face.replace(/<img src="[^"]*"/,`<img src="${src}"`);
  const ov=accHtml(w,id,fi); if(ov) face=face.replace(/(<img [^>]*>)/,`<span class="ac-fig">$1${ov}</span>`);
  return face; }
window.acornDeco=function(id,inner){ try{ if(!inner||id==='0') return inner; return dress(inner,wearOf(id),id); }catch(e){ return inner; } };
window._acDress=dress;   /* 점검(t50)용 */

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
  const pid=id==='0'?'0-0':id;
  if(it.slot==='fit') return `<span class="ac-thumb fit"><img src="${outfitSrc(pid,it.k)}" alt="" loading="lazy"></span>`;
  if(it.slot==='top'||it.slot==='bot'){ const w=load().wear, t=byId(w.top), b=byId(w.bot);   /* 지금 입은 다른 쪽과 짝지어 보여 준다 */
    const tk=it.slot==='top'?it.k:(t&&t.slot==='top'?t.k:-1), bk=it.slot==='bot'?it.k:(b&&b.slot==='bot'?b.k:-1);
    return `<span class="ac-thumb fit"><img src="${picTB(pid,tk,bk)[0]}" alt="" loading="lazy"></span>`; }
  if(it.slot==='eye'||it.slot==='neck') return `<span class="ac-thumb acc"><img src="img/acc/acc_${it.a}.webp" alt="" loading="lazy"></span>`;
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
      ${SLOTS.map(([s,nm])=>`<div class="kt-sec">${nm}</div>${SEC_NOTE[s]?`<p class="kt-ex ac-note">${SEC_NOTE[s]}</p>`:''}<div class="ac-grid">${ACI.filter(x=>x.slot===s).map(card).join('')}</div>`).join('')}
      <p class="kt-ex" style="margin-top:14px">산 것은 없어지지 않아요. 입은 것을 다시 누르면 벗어요.</p></div>`;
  document.getElementById('back').onclick=home;
  const pk=document.getElementById('ac-pick'); if(pk) pk.onclick=()=>KT.slotPage(false);
  app.querySelectorAll('[data-it]').forEach(b=>b.onclick=()=>{ const it=byId(b.dataset.it), a2=load();
    if(a2.own.includes(it.id)){ if(a2.wear[it.slot]===it.id) delete a2.wear[it.slot]; else putOn(a2.wear,it); save(a2); badge(); return shop(); }
    if(a2.n<it.p) return shop(`${it.name}까지 도토리 ${it.p-a2.n}개 남았어요.`);
    shop('',it.id); });
  const yes=document.getElementById('ac-yes'), no=document.getElementById('ac-no');
  if(yes) yes.onclick=()=>{ const it=askIt, a2=load(); if(a2.own.includes(it.id)) return shop(); if(a2.n<it.p) return shop(`${it.name}까지 도토리 ${it.p-a2.n}개 남았어요.`);
    a2.n-=it.p; a2.own.push(it.id); putOn(a2.wear,it); save(a2); badge(); pill(); shop(`${it.name}${josa(it.name)} 샀어요!`); };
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
.ac-bg-stars,.kt-face.ac-bg-stars,.ac-dot.ac-bg-stars{background-color:#2B3467;background-image:radial-gradient(circle at 18% 24%,#FFE680 0 5%,transparent 6%),radial-gradient(circle at 80% 16%,#FFFFFF 0 3.5%,transparent 4.5%),radial-gradient(circle at 86% 58%,#FFE680 0 4.5%,transparent 5.5%),radial-gradient(circle at 10% 64%,#FFFFFF 0 3%,transparent 4%),radial-gradient(circle at 50% 9%,#FFE680 0 3%,transparent 4%),radial-gradient(circle at 34% 44%,#FFFFFF 0 2%,transparent 3%),radial-gradient(circle at 66% 38%,#FFFFFF 0 2%,transparent 3%)} /* 12/11: 가게 그림(베이지)과 입힌 얼굴(친구 색 위 연노랑 점, 노란 친구는 거의 안 보임)이 달랐음 → 둘 다 같은 밤하늘 */
.kt-face.ac-big{width:132px;height:132px;border-width:4px}.kt-face.ac-big img{height:114px;margin-bottom:-6px}
.ac-shop{text-align:left}
.ac-hero{display:flex;flex-direction:column;align-items:center;gap:8px;padding:30px 0 10px;text-align:center}
.ac-bank{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-family:"Jua",sans-serif;font-size:1.5rem;color:#5A3516}.ac-bank b{font-weight:400}.ac-bank span{font-size:1rem}
.ac-msg{margin:0;font-size:.95rem;color:#7B5632;line-height:1.5;word-break:keep-all}
.ac-ask{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:6px;padding:12px 16px 14px;border:3px solid #7A4A1E;border-radius:18px;background:#FFF1D2;font-family:"Jua",sans-serif;color:#5A3516}
.ac-ask p{margin:0;font-size:1.1rem;word-break:keep-all}.ac-ask b{font-weight:400;color:#B5541A}
.ac-ask-b{display:flex;gap:10px}.ac-ask-b button{min-width:96px;padding:9px 16px;border:2px solid #7A4A1E;border-radius:999px;font-family:"Jua",sans-serif;font-size:1.05rem;color:#5A3516;cursor:pointer}
.ac-yes{background:#FFD36E}.ac-no{background:#FFF8EC}
.kt-face .ac-fig{position:relative;display:inline-block;line-height:0;margin-bottom:-4px}
.kt-face .ac-fig>img:first-child{margin:0!important;display:block}
.kt-face.tiny .ac-fig{margin-bottom:-3px}.kt-face.ac-big .ac-fig,.kt-face.kt-who-face .ac-fig{margin-bottom:-6px}
.kt-face .ac-fig>.ac-ov{position:absolute;height:auto!important;margin:0!important;max-width:none;pointer-events:none}
.ac-thumb.acc img{width:60px;height:auto;max-height:60px;object-fit:contain}
.ac-note{margin:-2px 0 4px;font-size:.85rem}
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
