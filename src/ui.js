/* MindGarden chess interface — shared by chess.html and xiangqi.html */
'use strict';
(function(){
const E=GameEngine,KIND=E.kind,XQ=KIND==='xiangqi',ROWS=E.rows,COLS=E.cols;
const $=id=>document.getElementById(id);
const STORE='mindgarden_'+KIND+'_v2',STORE_V1='mindgarden_'+KIND+'_v1';
/* ---------- language (shared with the MindGarden home page) ---------- */
function readLang(){let l=null;try{l=new URLSearchParams(location.search).get('lang');}catch(e){}
 if(!MG_TEXT[l]){try{l=localStorage.getItem('mindgarden-lang');}catch(e){}}
 if(!MG_TEXT[l]){try{const s=JSON.parse(localStorage.getItem('mindgarden-settings')||'null');l=s&&s.lang;}catch(e){}}
 return MG_TEXT[l]?l:'en';}
function writeLang(l){try{localStorage.setItem('mindgarden-lang',l);const s=JSON.parse(localStorage.getItem('mindgarden-settings')||'{}')||{};s.lang=l;localStorage.setItem('mindgarden-settings',JSON.stringify(s));}catch(e){}}
let lang=readLang();
const T=()=>MG_TEXT[lang],G=()=>MG_TEXT[lang][KIND];
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
/* ---------- pieces ---------- */
const VS='︎';
const CHESS_GLYPH={1:'♟',2:'♞',3:'♝',4:'♜',5:'♛',6:'♚'};
function glyph(p){const a=E.type(p);if(!XQ)return CHESS_GLYPH[a]+VS;
 const red=p>0;const set=lang==='zh'?(red?' 帅仕相马车炮兵':' 将士象马车炮卒'):(red?' 帥仕相傌俥炮兵':' 將士象馬車砲卒');return set[a];}
function pieceName(p){return G().pieces[E.type(p)][0];}
/* ---------- state ---------- */
const pos=new E.Position();
let moves=[],player=1,level='intermediate',selected=-1,targets=[],hint=null,message='',busy=false,reqId=0,promoChoices=null,confirming=false,over=null;
/* ---------- AI worker (keeps the page responsive) ---------- */
let worker=null,localSearch=null;const pending=new Map();
try{const src=$('engine-src').textContent+'\n'+$('search-src').textContent+'\n'+
 'var S=MGSearch.create(GameEngine),P=new GameEngine.Position();onmessage=function(e){var d=e.data;P.reset();for(var i=0;i<d.moves.length;i++)P.play(d.moves[i]);var r=S.think(P,d.level,d.opts);r.id=d.id;postMessage(r);};';
 const url=URL.createObjectURL(new Blob([src],{type:'text/javascript'}));worker=new Worker(url);
 worker.onmessage=e=>{const cb=pending.get(e.data.id);pending.delete(e.data.id);if(cb)cb(e.data);};
 worker.onerror=()=>{worker=null;for(const [id,cb] of pending){pending.delete(id);runLocal(cb.args,cb);}};
}catch(e){worker=null;}
function runLocal(args,cb){setTimeout(()=>{if(!localSearch)localSearch=MGSearch.create(E);const p=new E.Position();for(const m of args.moves)p.play(m);cb(localSearch.think(p,args.level,args.opts));},30);}
function ask(lv,opts){const id=++reqId;const args={id,moves:moves.slice(),level:lv,opts:opts||{}};
 return new Promise(res=>{const cb=r=>res(id===reqId?r:null);cb.args=args;if(worker){pending.set(id,cb);worker.postMessage(args);}else runLocal(args,cb);});}
/* ---------- persistence ---------- */
function save(){try{localStorage.setItem(STORE,JSON.stringify({schema:2,player,level,moves}));}catch(e){message=T().saveFail;}}
function findMove(f,t,promo){return pos.legal().find(m=>E.mFrom(m)===f&&E.mTo(m)===t&&(E.mPromo(m)||0)===(promo||0));}
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(STORE)||'null');}catch(e){}
 let list=null;
 if(d&&d.schema===2&&Array.isArray(d.moves)){list=d.moves.map(m=>[E.mFrom(m),E.mTo(m),E.mPromo(m)]);}
 else{try{const o=JSON.parse(localStorage.getItem(STORE_V1)||'null');if(o&&o.schema===1&&Array.isArray(o.moves)){d={player:o.player,level:{novice:'novice',intermediate:'intermediate',advanced:'advanced'}[o.difficulty]};list=o.moves.map(x=>[x[0],x[1],[0,5,4,3,2][x[2]]||0]);}}catch(e){}}
 if(!d)return false;
 player=d.player===-1?-1:1;if(MGSearch.LEVELS[d.level])level=d.level;
 if(!list||list.length>800)return false;
 for(const [f,t,pr] of list){const m=Number.isInteger(f)&&Number.isInteger(t)?findMove(f,t,pr):0;if(!m){pos.reset();moves=[];return false;}pos.play(m);moves.push(m);}
 return moves.length>0;}
/* ---------- board building ---------- */
const board=$('board');const cells=[];
function buildBoard(){board.innerHTML='';board.className='board '+(XQ?'xq':'cb');
 if(XQ){board.insertAdjacentHTML('beforeend',xqLines());}
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const b=document.createElement('button');b.type='button';b.className='cell';
  b.style.gridRow=String(r+1);b.style.gridColumn=String(c+1);b.addEventListener('click',()=>tap(cellIndex(r,c)));board.appendChild(b);cells.push({el:b,r,c});}}
function cellIndex(r,c){const rr=player===1?r:ROWS-1-r,cc=player===1?c:COLS-1-c;return E.idx(rr,cc);}
function xqLines(){const L=[],x=c=>50+100*c,y=r=>50+100*r,ln=(a,b,c,d)=>L.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`);
 for(let r=0;r<10;r++)ln(x(0),y(r),x(8),y(r));
 for(let c=0;c<9;c++){if(c===0||c===8)ln(x(c),y(0),x(c),y(9));else{ln(x(c),y(0),x(c),y(4));ln(x(c),y(5),x(c),y(9));}}
 ln(x(3),y(0),x(5),y(2));ln(x(5),y(0),x(3),y(2));ln(x(3),y(7),x(5),y(9));ln(x(5),y(7),x(3),y(9));
 const mark=(r,c)=>{const X=x(c),Y=y(r),g=9,l=20;for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){if((c===0&&sx<0)||(c===8&&sx>0))continue;
  L.push(`<polyline points="${X+sx*(g+l)},${Y+sy*g} ${X+sx*g},${Y+sy*g} ${X+sx*g},${Y+sy*(g+l)}"/>`);}};
 for(const c of [1,7]){mark(2,c);mark(7,c);}for(const c of [0,2,4,6,8]){mark(3,c);mark(6,c);}
 return `<svg class="xq-lines" viewBox="0 0 900 1000" aria-hidden="true"><rect x="50" y="50" width="800" height="900" class="xq-frame"/>${L.join('')}<text x="250" y="518" class="river">楚 河</text><text x="650" y="518" class="river">漢 界</text></svg>`;}
/* ---------- rendering ---------- */
function render(){const t=T(),g=G();const legal=over?[]:pos.legal();
 const last=moves.length?moves[moves.length-1]:0;const chkSq=(!over||over.reason==='checkmate')&&pos.inCheck()?pos.king[pos.side===1?0:1]:-1;
 for(const cell of cells){const sq=cellIndex(cell.r,cell.c),p=pos.b[sq],el=cell.el;
  let cls='cell';if(!XQ)cls+=((cell.r+cell.c)%2?' dark':' light');
  if(sq===selected)cls+=' sel';if(targets.includes(sq))cls+=p?' cap':' dot';
  if(last&&(E.mFrom(last)===sq||E.mTo(last)===sq))cls+=' last';
  if(hint&&(hint[0]===sq||hint[1]===sq))cls+=' hint';if(sq===chkSq)cls+=' check';
  el.className=cls;
  const html=p?`<span class="pc ${p>0?'w':'b'}">${glyph(p)}</span>`:'';
  let coord='';if(!XQ){if(cell.c===0)coord+=`<i class="rk">${8-(sq>>4)}</i>`;if(cell.r===7)coord+=`<i class="fl">${'abcdefgh'[sq&7]}</i>`;}
  if(el._h!==html+coord){el.innerHTML=html+coord;el._h=html+coord;}
  const [rr,cc]=E.rc(sq);el.setAttribute('aria-label',(XQ?`${rr+1}-${cc+1}`:'abcdefgh'[cc]+(8-rr))+': '+(p?`${g.sideNames[p>0?0:1]} ${pieceName(p)}`:'—'));}
 // status
 const st=$('status');st.className='status';
 if(over){const won=over.winner===player,lost=over.winner===-player;st.textContent=won?t.youWin:lost?t.compWin:t.draw;st.classList.add(won?'win':lost?'lose':'drawn');
  $('substatus').textContent=t.reasons[over.reason]||'';}
 else if(busy){st.textContent=t.thinking;st.classList.add('busy');$('substatus').textContent='';}
 else{const chk=pos.inCheck();if(pos.side===player){st.textContent=chk?fmt(t.checkYou,{king:Array.isArray(g.king)?g.king[player===1?0:1]:g.king}):t.yourMove;if(chk)st.classList.add('alert');}else{st.textContent=chk?t.checkComp:t.thinking;}
  $('substatus').textContent=g.sideNames[pos.side===1?0:1];}
 $('message').textContent=message;$('turn').textContent='#'+(Math.floor(moves.length/2)+1);
 $('undoBtn').disabled=!moves.length;$('hintBtn').disabled=busy||!!over||pos.side!==player;
 $('newBtn').classList.toggle('primary',!!over);$('newBtn').textContent=(over?'↻ '+t.playAgain:'↻ '+t.newGame);
 $('confirm').hidden=!confirming;$('promo').hidden=!promoChoices;
 renderHistory();}
function renderCaptured(caps){const t=T();const order=XQ?[5,4,6,3,2,7]:[5,4,3,2,1];
 const row=side=>{const list=caps.filter(p=>E.sideOf(p)===side).sort((x,y)=>order.indexOf(E.type(x))-order.indexOf(E.type(y)));return list.map(p=>`<span class="pc mini ${p>0?'w':'b'}">${glyph(p)}</span>`).join('')||t.none;};
 $('capYou').innerHTML=`<b>${t.youCaptured}:</b> ${row(-player)}`;$('capComp').innerHTML=`<b>${t.compCaptured}:</b> ${row(player)}`;}
function notation(p,m,list){return XQ?p.notation(m,lang):p.san(m,list);}
function renderHistory(){const p=new E.Position();const out=[],caps=[];for(let i=0;i<moves.length;i++){const m=moves[i];const s=notation(p,m,p.legal());
  const c=(E.mFlag(m)&1)?-p.side*1:p.b[E.mTo(m)];if(c)caps.push(c);p.play(m);out.push((i%2===0?((i/2|0)+1)+'. ':'')+s);}
 $('history').textContent=out.join('  ')||'—';renderCaptured(caps);}
function renderText(){const t=T(),g=G();document.documentElement.lang=lang==='zh'?'zh-Hans':lang==='zt'?'zh-Hant':lang;
 document.title='MindGarden — '+g.title;$('title').textContent=(XQ?'🀄 ':'♟️ ')+g.title;$('subtitle').textContent=g.sub;$('backLink').textContent='← '+t.back;
 $('otherLink').textContent=g.other;$('otherLink').href=(XQ?'./chess.html':'./xiangqi.html')+'?lang='+lang;$('backLink').href='./index.html?lang='+lang;
 $('langLabel').textContent='🌐 '+t.language;$('lang').value=lang;$('sideLabel').textContent=t.yourSide;$('levelLabel').textContent=t.level;
 $('side').innerHTML=`<option value="1">${g.first}</option><option value="-1">${g.second}</option>`;$('side').value=String(player);
 $('level').innerHTML=['novice','intermediate','advanced'].map(k=>`<option value="${k}">${t.levels[k]}</option>`).join('');$('level').value=level;$('levelDesc').textContent=t.levelDesc[level];
 $('undoBtn').textContent='↶ '+t.undo;$('hintBtn').textContent='💡 '+t.hint;
 $('confirmText').textContent=t.confirmNew;$('confirmYes').textContent=t.yes;$('confirmNo').textContent=t.no;
 $('promoText').textContent=t.promote;$('promoCancel').textContent=t.cancel;
 if(!XQ)for(const b of document.querySelectorAll('[data-promo]')){const a=+b.dataset.promo;b.innerHTML=`<span class="pc ${player>0?'w':'b'}">${CHESS_GLYPH[a]+VS}</span><small>${g.pieces[a][0]}</small>`;}
 $('movesTitle').textContent=t.moves;$('howTitle').textContent=t.howTo;$('rules').textContent=g.rules;$('guideTitle').textContent=t.pieceGuide;$('notice').textContent=t.notice;
 const order=XQ?[1,2,3,4,5,6,7]:[6,5,4,3,2,1];
 $('guide').innerHTML=order.map(a=>`<div class="g-row"><span class="pc ${XQ?'w':'w'} g-pc">${glyph(a)}</span>${XQ?`<span class="pc b g-pc">${glyph(-a)}</span>`:''}<div><b>${g.pieces[a][0]}</b><br>${g.pieces[a][1]}</div></div>`).join('');}
/* ---------- game flow ---------- */
function refreshOver(){const s=pos.status();over=s.over?s:null;}
function play(m){pos.play(m);moves.push(m);selected=-1;targets=[];hint=null;message='';refreshOver();save();render();if(!over&&pos.side!==player)computerMove();}
async function computerMove(){busy=true;render();const t0=Date.now();const r=await ask(level);if(!r)return;
 const wait=Math.max(0,350-(Date.now()-t0));setTimeout(()=>{busy=false;const m=r.move&&pos.legal().includes(r.move)?r.move:pos.legal()[0];if(m)play(m);else render();},wait);}
function tap(sq){if(busy||over||confirming||promoChoices||pos.side!==player)return;const p=pos.b[sq];
 if(selected>=0&&targets.includes(sq)){const ms=pos.legal().filter(m=>E.mFrom(m)===selected&&E.mTo(m)===sq);
  if(ms.length>1){promoChoices=ms;render();return;}play(ms[0]);return;}
 if(p&&E.sideOf(p)===player){if(selected===sq){selected=-1;targets=[];message='';}else{selected=sq;targets=pos.legal().filter(m=>E.mFrom(m)===sq).map(E.mTo);const g=G().pieces[E.type(p)];message=g[0]+': '+g[1];}render();return;}
 if(selected>=0){message=T().illegal;}selected=-1;targets=[];render();}
function undo(){if(!moves.length)return;reqId++;busy=false;confirming=false;promoChoices=null;
 do{pos.takeback();moves.pop();}while(moves.length&&pos.side!==player);
 if(pos.side!==player&&!moves.length){/* playing second: let the computer open again */}
 selected=-1;targets=[];hint=null;message='';refreshOver();save();render();if(!over&&pos.side!==player)computerMove();}
function newGame(){reqId++;busy=false;confirming=false;promoChoices=null;pos.reset();moves=[];selected=-1;targets=[];hint=null;message='';over=null;save();render();if(pos.side!==player)computerMove();}
async function getHint(){if(busy||over||pos.side!==player)return;busy=true;render();const r=await ask('intermediate',{noise:0,depth:6,time:1200});busy=false;if(!r||!r.move){render();return;}
 hint=[E.mFrom(r.move),E.mTo(r.move)];selected=-1;targets=[];const nm=(lang==='zh'||lang==='zt')&&XQ?'':pieceName(pos.b[E.mFrom(r.move)])+' — ';message=fmt(T().hintMsg,{move:nm+notation(pos,r.move)});render();}
/* ---------- events ---------- */
$('lang').addEventListener('change',e=>{lang=e.target.value;writeLang(lang);message='';renderText();render();});
$('side').addEventListener('change',e=>{const v=+e.target.value;if(moves.length&&!over){pendingSide=v;confirming=true;e.target.value=String(player);render();return;}player=v;buildBoard();renderText();newGame();});
let pendingSide=null;
$('level').addEventListener('change',e=>{level=e.target.value;$('levelDesc').textContent=T().levelDesc[level];save();});
$('undoBtn').addEventListener('click',undo);$('hintBtn').addEventListener('click',getHint);
$('newBtn').addEventListener('click',()=>{if(over||!moves.length){newGame();return;}confirming=true;render();});
$('confirmYes').addEventListener('click',()=>{confirming=false;if(pendingSide!==null){player=pendingSide;pendingSide=null;buildBoard();renderText();}newGame();});
$('confirmNo').addEventListener('click',()=>{confirming=false;pendingSide=null;render();});
for(const b of document.querySelectorAll('[data-promo]'))b.addEventListener('click',()=>{const m=promoChoices&&promoChoices.find(x=>E.mPromo(x)===+b.dataset.promo);promoChoices=null;if(m)play(m);else render();});
if($('promoCancel'))$('promoCancel').addEventListener('click',()=>{promoChoices=null;render();});
/* ---------- start ---------- */
const restored=load();if(restored)message=T().restored;
buildBoard();renderText();refreshOver();render();if(!over&&pos.side!==player)computerMove();
window.MG_GAME={pos,get moves(){return moves},play:m=>play(m)}; // used by automated tests
if('serviceWorker' in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
})();
