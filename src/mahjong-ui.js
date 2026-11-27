/* MindGarden Mahjong Garden v3 — 100 levels, daily puzzle, stars, growing garden */
'use strict';
(function(){
const TXT={
en:{undoHint:'Tap Undo {n}× to get back on track.',shuffleHint:'Tap Shuffle to continue.',progOf:'{n} of 100 levels cleared',chapterN:'Chapter {n}',nextUp:'Next: level {n}',title:'Mahjong Garden',sub:'Relaxing tile matching. No timer, no penalties.',language:'Language',
 cont:'Continue',level:'Level',playLevel:'Play level {n}',resume:'Resume level {n}',daily:'Today’s puzzle',dailyPlay:'Play today’s puzzle',dailyDone:'Done for today ✓ — come back tomorrow!',
 streak:'{n}-day streak',noStreak:'Play daily to build a streak',garden:'My garden',stars:'stars',allDone:'All 100 levels cleared — wonderful! Replay any level or try today’s puzzle.',
 levels:'Levels',pairs:'{n} pairs left',hint:'Hint',undo:'Undo',shuffle:'Shuffle',restart:'Restart',
 start:'Tap two matching bright tiles. Grey tiles are blocked.',pick:'Now tap the matching tile.',match:'Lovely match! 🌿',notMatch:'Not the same — try another tile.',
 blocked:'That tile is blocked. A tile can be used when nothing is on top of it and its left or right side is open.',hintMsg:'Try these two: {name}',
 deadEnd:'This board can no longer be cleared.',undoN:'↶ Undo {n}',reshuffled:'Tiles shuffled — this layout can be cleared.',restarted:'Level restarted.',undone:'Last pair put back.',
 stuckTitle:'No more matches',stuckText:'Shuffle the remaining tiles, or undo a few moves.',
 won:'Garden cleared!',wonDaily:'Today’s puzzle done!',next:'Next level ▶',toLevels:'All levels',home:'Home',starNote:['','Cleared with help','A little help (up to 2) — 2 stars','No help at all — 3 stars!'],
 how:'How to play',howText:'Remove all tiles in pairs. Tap two identical tiles to remove them. Only bright tiles can be used: a tile is free when no tile lies on top of it and its left or right side is open. Tiles stacked higher must be cleared first. Hint always shows a pair that still lets you finish. Earn 3 stars by clearing a level without Hint, Undo, Shuffle or Restart; every star plants a flower in your garden.',
 notice:'No ads, no timers, no sound. Progress is saved on this device. For recreation, not medical treatment.',
 stages:['Seedling','Sprout','Budding garden','Blossoming garden','Flower grove','Garden paradise','Master gardener'],
 chapters:['Jasmine Path','Orchid Valley','Hibiscus Hill','Lotus Pond','Plum Blossom Court','Chrysanthemum Terrace','Rose Garden','Peony Pavilion','Sunflower Field','Lily Lake']},
ms:{undoHint:'Ketik Undur {n}× untuk kembali ke laluan betul.',shuffleHint:'Ketik Kocok untuk teruskan.',progOf:'{n} daripada 100 tahap selesai',chapterN:'Bab {n}',nextUp:'Seterusnya: tahap {n}',title:'Taman Mahjong',sub:'Padankan jubin dengan santai. Tiada pemasa, tiada penalti.',language:'Bahasa',
 cont:'Teruskan',level:'Tahap',playLevel:'Main tahap {n}',resume:'Sambung tahap {n}',daily:'Teka-teki hari ini',dailyPlay:'Main teka-teki hari ini',dailyDone:'Selesai hari ini ✓ — datang lagi esok!',
 streak:'{n} hari berturut-turut',noStreak:'Main setiap hari untuk kumpul rentetan',garden:'Taman saya',stars:'bintang',allDone:'Semua 100 tahap selesai — hebat! Main semula mana-mana tahap atau cuba teka-teki hari ini.',
 levels:'Tahap',pairs:'{n} pasangan lagi',hint:'Petunjuk',undo:'Undur',shuffle:'Kocok',restart:'Mula semula',
 start:'Ketik dua jubin cerah yang sama. Jubin kelabu terhalang.',pick:'Sekarang ketik jubin yang sepadan.',match:'Padanan yang bagus! 🌿',notMatch:'Tidak sama — cuba jubin lain.',
 blocked:'Jubin itu terhalang. Jubin boleh digunakan jika tiada jubin di atasnya dan sisi kiri atau kanannya terbuka.',hintMsg:'Cuba dua ini: {name}',
 deadEnd:'Dari sini papan tidak lagi boleh dikosongkan.',undoN:'↶ Undur {n}',reshuffled:'Jubin dikocok — susunan ini boleh diselesaikan.',restarted:'Tahap dimulakan semula.',undone:'Pasangan terakhir dikembalikan.',
 stuckTitle:'Tiada padanan lagi',stuckText:'Kocok jubin yang tinggal, atau undur beberapa langkah.',
 won:'Taman dikosongkan!',wonDaily:'Teka-teki hari ini selesai!',next:'Tahap seterusnya ▶',toLevels:'Semua tahap',home:'Utama',starNote:['','Selesai dengan bantuan','Sedikit bantuan — 2 bintang','Tanpa bantuan — 3 bintang!'],
 how:'Cara bermain',howText:'Keluarkan semua jubin secara berpasangan. Ketik dua jubin yang sama untuk mengeluarkannya. Hanya jubin cerah boleh digunakan: jubin bebas jika tiada jubin di atasnya dan sisi kiri atau kanannya terbuka. Jubin yang lebih tinggi perlu dikeluarkan dahulu. Petunjuk sentiasa menunjukkan pasangan yang masih boleh membawa anda ke penghujung. Dapatkan 3 bintang dengan menyelesaikan tahap tanpa Petunjuk, Undur, Kocok atau Mula semula; setiap bintang menanam bunga di taman anda.',
 notice:'Tiada iklan, tiada pemasa, tiada bunyi. Kemajuan disimpan dalam peranti ini. Untuk rekreasi, bukan rawatan perubatan.',
 stages:['Benih','Tunas','Taman berputik','Taman berbunga','Rimbunan bunga','Taman syurga','Pakar taman'],
 chapters:['Laluan Melati','Lembah Orkid','Bukit Bunga Raya','Kolam Teratai','Laman Bunga Plum','Teres Kekwa','Taman Ros','Wakaf Peoni','Ladang Bunga Matahari','Tasik Lili']},
zh:{undoHint:'点“撤销”{n}次即可回到正确路线。',shuffleHint:'点“洗牌”继续。',progOf:'已完成 {n} / 100 关',chapterN:'第{n}章',nextUp:'下一关：第{n}关',title:'麻将花园',sub:'轻松配对，无计时，无惩罚。',language:'语言',
 cont:'继续',level:'第{n}关',playLevel:'开始第{n}关',resume:'继续第{n}关',daily:'今日一局',dailyPlay:'玩今日一局',dailyDone:'今天已完成 ✓ 明天再来！',
 streak:'连续{n}天',noStreak:'每天玩一局，累积连续天数',garden:'我的花园',stars:'颗星',allDone:'100关全部完成，太棒了！可以重玩任何一关，或玩今日一局。',
 levels:'关卡',pairs:'剩{n}对',hint:'提示',undo:'撤销',shuffle:'洗牌',restart:'重来',
 start:'点两张相同的明亮的牌。灰色的牌被挡住了。',pick:'再点一张相同的牌。',match:'配对成功！🌿',notMatch:'不一样，换一张试试。',
 blocked:'这张牌被挡住了。上面没有牌、且左边或右边是空的，才可以用。',hintMsg:'试试这两张：{name}',
 deadEnd:'照现在的局面，已无法全部清空。',undoN:'↶ 撤销{n}步',reshuffled:'已洗牌，这个排列可以全部清空。',restarted:'本关已重来。',undone:'已放回上一对牌。',
 stuckTitle:'没有可配对的牌了',stuckText:'把剩下的牌洗一洗，或撤销几步。',
 won:'花园清空了！',wonDaily:'今日一局完成！',next:'下一关 ▶',toLevels:'全部关卡',home:'主页',starNote:['','在帮助下完成','只用了一点帮助 —— 2颗星','完全不靠帮助 —— 3颗星！'],
 how:'玩法说明',howText:'把所有牌两两配对拿走。点两张相同的牌就能拿走。只有明亮的牌能用：上面没有牌、且左边或右边是空的。叠得高的牌要先拿。“提示”给出的一对，一定还能让你完成整关。不用提示、撤销、洗牌或重来就能拿到3颗星；每颗星会在你的花园里种下一朵花。',
 notice:'无广告、无计时、无声音。进度保存在本设备。仅供休闲，不作医疗用途。',
 stages:['种子','发芽','含苞待放','花开满园','百花丛','花园天堂','园艺大师'],
 chapters:['茉莉小径','兰花谷','大红花山','莲花池','梅花庭','菊花台','玫瑰园','牡丹亭','向日葵田','百合湖']},
zt:{undoHint:'點「撤銷」{n}次即可回到正確路線。',shuffleHint:'點「洗牌」繼續。',progOf:'已完成 {n} / 100 關',chapterN:'第{n}章',nextUp:'下一關：第{n}關',title:'麻將花園',sub:'輕鬆配對，無計時，無懲罰。',language:'語言',
 cont:'繼續',level:'第{n}關',playLevel:'開始第{n}關',resume:'繼續第{n}關',daily:'今日一局',dailyPlay:'玩今日一局',dailyDone:'今天已完成 ✓ 明天再來！',
 streak:'連續{n}天',noStreak:'每天玩一局，累積連續天數',garden:'我的花園',stars:'顆星',allDone:'100關全部完成，太棒了！可以重玩任何一關，或玩今日一局。',
 levels:'關卡',pairs:'剩{n}對',hint:'提示',undo:'撤銷',shuffle:'洗牌',restart:'重來',
 start:'點兩張相同的明亮的牌。灰色的牌被擋住了。',pick:'再點一張相同的牌。',match:'配對成功！🌿',notMatch:'不一樣，換一張試試。',
 blocked:'這張牌被擋住了。上面沒有牌、且左邊或右邊是空的，才可以用。',hintMsg:'試試這兩張：{name}',
 deadEnd:'照現在的局面，已無法全部清空。',undoN:'↶ 撤銷{n}步',reshuffled:'已洗牌，這個排列可以全部清空。',restarted:'本關已重來。',undone:'已放回上一對牌。',
 stuckTitle:'沒有可配對的牌了',stuckText:'把剩下的牌洗一洗，或撤銷幾步。',
 won:'花園清空了！',wonDaily:'今日一局完成！',next:'下一關 ▶',toLevels:'全部關卡',home:'主頁',starNote:['','在幫助下完成','只用了一點幫助 —— 2顆星','完全不靠幫助 —— 3顆星！'],
 how:'玩法說明',howText:'把所有牌兩兩配對拿走。點兩張相同的牌就能拿走。只有明亮的牌能用：上面沒有牌、且左邊或右邊是空的。疊得高的牌要先拿。「提示」給出的一對，一定還能讓你完成整關。不用提示、撤銷、洗牌或重來就能拿到3顆星；每顆星會在你的花園裡種下一朵花。',
 notice:'無廣告、無計時、無聲音。進度儲存在本裝置。僅供休閒，不作醫療用途。',
 stages:['種子','發芽','含苞待放','花開滿園','百花叢','花園天堂','園藝大師'],
 chapters:['茉莉小徑','蘭花谷','大紅花山','蓮花池','梅花庭','菊花台','玫瑰園','牡丹亭','向日葵田','百合湖']}};
const CH_EMOJI=['🌼','🌸','🌺','🪷','💮','🏵️','🌹','🌷','🌻','💐'];
const CH_TINT=['#e8f3e4','#f3e9f1','#f7e6e3','#e4f0ee','#f6ecef','#f6f0df','#f5e6e6','#efe6f3','#f6f2dc','#e6eef6'];
const STAGE_AT=[0,10,30,70,130,200,280];
const $=id=>document.getElementById(id),KEY='mindgarden-mahjong-v3';
const fmt=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]);
function readLang(){let l=null;try{l=new URLSearchParams(location.search).get('lang');}catch(e){}
 if(!TXT[l]){try{l=localStorage.getItem('mindgarden-lang');}catch(e){}}
 if(!TXT[l]){try{const s=JSON.parse(localStorage.getItem('mindgarden-settings')||'null');l=s&&s.lang;}catch(e){}}return TXT[l]?l:'en';}
function writeLang(l){try{localStorage.setItem('mindgarden-lang',l);const s=JSON.parse(localStorage.getItem('mindgarden-settings')||'{}')||{};s.lang=l;localStorage.setItem('mindgarden-settings',JSON.stringify(s));}catch(e){}}
let lang=readLang();const T=()=>TXT[lang];
const levelLabel=n=>(lang==='zh'||lang==='zt')?fmt(T().level,{n}):T().level+' '+n;
/* ---------- progress ---------- */
let prog={unlocked:1,stars:{},daily:{streak:0,last:0,best:0},game:null};
function today(d){d=d||new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();}
function yesterday(){const d=new Date();d.setDate(d.getDate()-1);return today(d);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(Object.assign({schema:3},prog)));}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');
 if(d&&d.schema===3){prog.unlocked=Math.max(1,Math.min(MJ.LEVELS,d.unlocked|0));for(const k in d.stars||{}){const n=+k,v=d.stars[k]|0;if(n>=1&&n<=MJ.LEVELS&&v>=1&&v<=3)prog.stars[n]=v;}
  if(d.daily)prog.daily={streak:Math.max(0,d.daily.streak|0),last:d.daily.last|0,best:Math.max(0,d.daily.best|0)};
  if(d.game&&(d.game.kind==='level'||d.game.kind==='daily')&&Number.isInteger(d.game.id))prog.game=d.game;return;}
 // earlier versions: let returning players skip ahead
 let cleared=0;const v2=JSON.parse(localStorage.getItem('mindgarden-mahjong-v2')||'null');
 if(v2&&v2.stats){for(const k in v2.stats.cleared||{})cleared+=v2.stats.cleared[k]|0;cleared+=v2.stats.earlier|0;}
 else{const v1=JSON.parse(localStorage.getItem('mindgarden-mahjong-v1')||'null');if(v1&&v1.completedRecords)cleared=Object.keys(v1.completedRecords).length;}
 prog.unlocked=Math.max(1,Math.min(MJ.LEVELS,1+cleared));}catch(e){}}
const totalStars=()=>Object.values(prog.stars).reduce((a,b)=>a+b,0);
/* ---------- background solver (keeps the screen responsive) ---------- */
let worker=null,reqId=0;const waiting=new Map();
try{const src=document.getElementById('core-src').textContent+`
onmessage=function(e){var d=e.data,B=new MJ.Board(d.P,d.F),i;for(i=0;i<B.N;i++)if(!d.alive[i])B.remove(i);
 var r=MJ.solvable(B,d.limit),path=r?MJ.solvable.path:null,undo=0;
 if(r===false){var h=d.history;for(var k=1;k<=h.length;k++){B.restore(h[h.length-k][0]);B.restore(h[h.length-k][1]);if(MJ.solvable(B,d.limit)!==false){undo=k;break;}}}
 postMessage({id:d.id,state:r,path:path,undo:undo});};`;
 worker=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));worker.onmessage=e=>{const cb=waiting.get(e.data.id);waiting.delete(e.data.id);if(cb)cb(e.data);};
}catch(e){worker=null;}
function pathOK(sol){if(!G||!sol)return false;const B=new MJ.Board(G.P,G.F);for(let i=0;i<B.N;i++)if(!G.B.alive[i])B.remove(i);for(const [a,b] of sol){if(!B.alive[a]||!B.alive[b]||!B.free(a)||!B.free(b)||G.F[a]!==G.F[b])return false;B.remove(a);B.remove(b);}return B.left===0;}
function analyse(cb){if(!G)return;const id=++reqId;const msg={id,P:G.P,F:G.F,alive:Array.from(G.B.alive),history:G.history,limit:worker?400000:60000};
 const done=r=>{if(id===reqId&&G)cb(r);};
 if(worker){waiting.set(id,done);worker.postMessage(msg);}
 else setTimeout(()=>{const B=new MJ.Board(msg.P,msg.F);for(let i=0;i<B.N;i++)if(!msg.alive[i])B.remove(i);const r=MJ.solvable(B,msg.limit);const path=r?MJ.solvable.path:null;let undo=0;
  if(r===false){const h=msg.history;for(let k=1;k<=h.length;k++){B.restore(h[h.length-k][0]);B.restore(h[h.length-k][1]);if(MJ.solvable(B,msg.limit)!==false){undo=k;break;}}}done({state:r,path,undo});},40);}
/* ---------- game state ---------- */
let G=null; // {kind,id,P,F,B,history,helps,dims}
let selected=-1,hinted=[],busy=false,warnUndo=0,warnShown=false,els=[];
function startGame(kind,id,resume){$('win').hidden=true;$('petals').innerHTML='';const L=MJ.make(kind,id);let F=L.F;const g=resume&&prog.game&&prog.game.kind===kind&&prog.game.id===id?prog.game:null;
 if(g&&Array.isArray(g.F)&&g.F.length===L.P.length&&g.F.every(f=>Number.isInteger(f)&&f>=0&&f<MJ.NFACES))F=g.F.slice();
 const B=new MJ.Board(L.P,F);const history=[];let helps=0;
 if(g&&Array.isArray(g.removed)){for(const p of g.removed){if(!Array.isArray(p)||p.length!==2)break;const [a,b]=p;if(!(a>=0&&b>=0&&a<B.N&&b<B.N&&a!==b&&B.free(a)&&B.free(b)&&F[a]===F[b]))break;B.remove(a);B.remove(b);history.push([a,b]);}helps=Math.max(0,g.helps|0);}
 G={kind,id,P:L.P,F,B,history,helps,chapter:kind==='level'?Math.floor((id-1)/10):0,sol:(history.length||F!==L.F)?null:L.solution.map(p=>p.slice()),solStack:[]};selected=-1;hinted=[];busy=false;warnUndo=0;
 prog.game={kind,id,F,removed:history,helps};save();show('game');buildBoard();setMsg(history.length?'':T().start);render();checkDead();}
function persist(){if(!G)return;prog.game={kind:G.kind,id:G.id,F:G.F,removed:G.history,helps:G.helps};save();}
/* ---------- screens ---------- */
function show(which){$('home').hidden=which!=='home';$('game').hidden=which!=='game';document.body.classList.toggle('playing',which==='game');if(which==='home')renderHome();window.scrollTo(0,0);}
function renderHome(){const t=T();document.documentElement.lang=lang==='zh'?'zh-Hans':lang==='zt'?'zh-Hant':lang;document.title='MindGarden — '+t.title;
 $('title').textContent='🀄 '+t.title;$('subtitle').textContent=t.sub;$('langLabel').textContent='🌐 '+t.language;$('lang').value=lang;
 const g=prog.game,cur=Math.min(prog.unlocked,MJ.LEVELS);
 $('contBtn').textContent='▶ '+(g&&g.kind==='level'&&g.removed&&g.removed.length?fmt(t.resume,{n:g.id}):fmt(t.playLevel,{n:cur}));
 $('allDone').hidden=!(prog.stars[MJ.LEVELS]);$('allDone').textContent=t.allDone;
 const done=prog.daily.last===today();$('dailyTitle').textContent='🌅 '+t.daily;
 $('dailyBtn').textContent=done?t.dailyDone:(g&&g.kind==='daily'&&g.id===today()&&g.removed&&g.removed.length?'▶ '+t.cont:'▶ '+t.dailyPlay);$('dailyBtn').disabled=done;
 const st=(prog.daily.last===today()||prog.daily.last===yesterday())?prog.daily.streak:0;$('streak').textContent=st?'🔥 '+fmt(t.streak,{n:st}):t.noStreak;
 const ts=totalStars();let stage=0;for(let i=0;i<STAGE_AT.length;i++)if(ts>=STAGE_AT[i])stage=i;
 $('gardenTitle').textContent='🌿 '+t.garden+' · '+t.stages[stage];$('gardenStars').textContent=`★ ${ts} / 300 ${t.stars}`;
 $('gardenBar').style.width=Math.min(100,ts/3)+'%';
 const fl=[];for(let c=0;c<10;c++){let s=0;for(let n=c*10+1;n<=c*10+10;n++)s+=prog.stars[n]||0;const bloom=Math.floor(s/6);for(let k=0;k<bloom;k++)fl.push(CH_EMOJI[c]);}
 $('gardenFlowers').textContent=fl.length?fl.join(''):'🌱';
 const cleared=Object.keys(prog.stars).length,nextLv=Math.min(prog.unlocked,MJ.LEVELS),ch=Math.floor((nextLv-1)/10);
 $('progTitle').textContent=(lang==='zh'||lang==='zt')?fmt(t.progOf,{n:cleared}):fmt(t.progOf,{n:cleared});$('progBar').style.width=cleared+'%';
 let dots='';for(let n=ch*10+1;n<=ch*10+10;n++){const st=prog.stars[n]||0;dots+=`<span class="${st?'done':n===nextLv?'here':''}" title="${levelLabel(n)}">${st?'★'.repeat(st):n===nextLv?'▶':'·'}</span>`;}
 $('progChapter').innerHTML=`${CH_EMOJI[ch]} <b>${fmt(t.chapterN,{n:ch+1})} · ${t.chapters[ch]}</b>`;$('progDots').innerHTML=dots;
 $('progNext').textContent=prog.stars[MJ.LEVELS]?'':fmt(t.nextUp,{n:nextLv});
$('howTitle').textContent=t.how;$('howText').textContent=t.howText;$('notice').textContent=t.notice;}
/* ---------- board layout ---------- */
function buildBoard(){const root=$('board');root.innerHTML='';els=[];
 const order=G.P.map((p,i)=>i).sort((a,b)=>G.P[a].z-G.P[b].z||G.P[a].y-G.P[b].y||G.P[a].x-G.P[b].x);
 order.forEach((i,k)=>{const b=document.createElement('button');b.type='button';b.className='tile';b.style.zIndex=String(k+1);b.innerHTML=MJTiles.svg(G.F[i]);b.addEventListener('click',()=>tap(i));root.appendChild(b);els[i]=b;});
 $('stage').style.background=G.kind==='level'?CH_TINT[G.chapter]:'#f6f0df';layout();}
function layout(){if(!G)return;const st=$('stage'),W=st.clientWidth-12,Hh=st.clientHeight-12;
 const maxX=Math.max(...G.P.map(p=>p.x)),maxY=Math.max(...G.P.map(p=>p.y)),maxZ=Math.max(...G.P.map(p=>p.z));
 const cols=maxX/2+1,rows=maxY/2+1;const k=0.085;
 let tw=Math.min(W/(cols+maxZ*k),Hh/(rows*4/3+maxZ*k),110);tw=Math.max(24,Math.floor(tw));const th=Math.round(tw*4/3),dz=Math.max(2,Math.round(tw*k));
 const bw=cols*tw+maxZ*dz,bh=rows*th+maxZ*dz;const root=$('board');root.style.width=bw+'px';root.style.height=bh+'px';
 G.dims={tw,th,dz};
 G.P.forEach((p,i)=>{const e=els[i];e.style.width=tw+'px';e.style.height=th+'px';e.style.left=(p.x/2*tw+(maxZ-p.z)*dz)+'px';e.style.top=(p.y/2*th+(maxZ-p.z)*dz)+'px';
  e.style.setProperty('--d',dz+'px');e.style.borderRadius=Math.round(tw*0.13)+'px';});}
window.addEventListener('resize',()=>{if(G&&!$('game').hidden)layout();});
if(window.ResizeObserver)new ResizeObserver(()=>{if(G&&!$('game').hidden)layout();}).observe($('stage'));
/* ---------- rendering ---------- */
let msg='';function setMsg(m){msg=m;}
function render(){const t=T();if(!G)return;const B=G.B;
 $('lvlTitle').textContent=G.kind==='daily'?'🌅 '+t.daily:(CH_EMOJI[G.chapter]+' '+levelLabel(G.id));
 $('pairsLeft').textContent=fmt(t.pairs,{n:B.left/2});$('backBtn').textContent='← '+t.levels;
 $('hintBtn').innerHTML='💡<span>'+t.hint+'</span>';$('undoBtn').innerHTML='↶<span>'+t.undo+'</span>';$('shufBtn').innerHTML='🔀<span>'+t.shuffle+'</span>';$('restBtn').innerHTML='⟲<span>'+t.restart+'</span>';
 $('undoBtn').disabled=!G.history.length||busy;$('restBtn').disabled=!G.history.length||busy;$('hintBtn').disabled=!B.left||busy;$('shufBtn').disabled=!B.left||busy;
 for(let i=0;i<B.N;i++){const e=els[i];if(!B.alive[i]){if(!e.classList.contains('gone'))e.hidden=true;continue;}e.hidden=false;
  e.className='tile'+(B.free(i)?' free':' blocked')+(i===selected?' sel':'')+(hinted.includes(i)?' hint':'');
  e.setAttribute('aria-label',MJTiles.name(G.F[i],lang)+(B.free(i)?'':' — blocked'));}
 const dead=warnShown||warnUndo>0;$('msg').textContent=dead?t.deadEnd+' '+(warnUndo?fmt(t.undoHint,{n:warnUndo}):t.shuffleHint):msg;$('msg').classList.toggle('alert',dead);
 const stuck=B.left&&!B.matches().length&&!busy;$('stuck').hidden=!stuck;$('stuckTitle').textContent=t.stuckTitle;$('stuckText').textContent=t.stuckText;$('stuckShuf').textContent='🔀 '+t.shuffle;$('stuckUndo').textContent='↶ '+t.undo;$('stuckUndo').disabled=!G.history.length;}
/* ---------- play ---------- */
function tap(i){if(busy||!G)return;const B=G.B;if(!B.alive[i])return;
 if(!B.free(i)){setMsg(T().blocked);wiggle(i);render();return;}
 if(selected===-1){selected=i;setMsg(T().pick);render();return;}
 if(selected===i){selected=-1;setMsg('');render();return;}
 if(G.F[selected]!==G.F[i]){setMsg(T().notMatch);wiggle(i);selected=i;render();return;}
 const a=selected,b=i;selected=-1;hinted=[];busy=true;els[a].classList.add('gone');els[b].classList.add('gone');
 setTimeout(()=>{B.remove(a);B.remove(b);els[a].hidden=els[b].hidden=true;els[a].classList.remove('gone');els[b].classList.remove('gone');G.history.push([a,b]);reqId++;G.solStack.push(G.sol);if(G.sol){const k=G.sol.findIndex(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a));G.sol=k>=0?G.sol.slice(0,k).concat(G.sol.slice(k+1)):null;}busy=false;setMsg(T().match);warnUndo=0;warnShown=false;persist();
  if(!B.left){win();return;}render();setTimeout(checkDead,30);},260);}
function wiggle(i){const e=els[i];e.classList.remove('wig');void e.offsetWidth;e.classList.add('wig');}
function checkDead(){if(!G||!G.B.left||G.sol)return;if(!G.B.matches().length){render();return;}
 analyse(r=>{if(r.state===true){if(pathOK(r.path))G.sol=r.path;}else if(r.state===false){warnUndo=r.undo||0;warnShown=true;render();}});}
function undo(n){if(busy||!G)return;n=n||1;for(let k=0;k<n&&G.history.length;k++){const [a,b]=G.history.pop();G.B.restore(a);G.B.restore(b);G.sol=G.solStack.length?G.solStack.pop():null;}reqId++;G.helps++;selected=-1;hinted=[];warnUndo=0;warnShown=false;setMsg(T().undone);persist();render();setTimeout(checkDead,30);}
function restart(){if(busy||!G)return;for(const [a,b] of G.history){G.B.restore(a);G.B.restore(b);}G.history=[];G.helps++;
 // restore the level's original faces too (undoing any shuffle)
 const L=MJ.make(G.kind,G.id);G.F=L.F;G.B=new MJ.Board(G.P,G.F);G.sol=L.solution.map(p=>p.slice());G.solStack=[];reqId++;for(let i=0;i<G.B.N;i++)els[i].innerHTML=MJTiles.svg(G.F[i]);
 selected=-1;hinted=[];warnUndo=0;warnShown=false;setMsg(T().restarted);persist();render();}
function shuffleTiles(){if(busy||!G||!G.B.left)return;const RS=MJ.reshuffle(G.B,(Date.now()^(G.B.left*7919))>>>0);if(!RS)return;const NF=RS.F;G.sol=RS.order;G.solStack=[];reqId++;
 for(let i=0;i<G.B.N;i++)if(G.B.alive[i]&&NF[i]!==G.F[i]){G.F[i]=NF[i];els[i].innerHTML=MJTiles.svg(NF[i]);}
 G.B.F=G.F;G.history=[];G.helps++;selected=-1;hinted=[];warnUndo=0;warnShown=false;setMsg(T().reshuffled);persist();render();}
function showHint(pair){hinted=pair;selected=-1;setMsg(fmt(T().hintMsg,{name:MJTiles.name(G.F[pair[0]],lang)}));render();}
function hint(){if(busy||!G||!G.B.left)return;G.helps++;persist();
 if(G.sol&&G.sol.length&&G.B.free(G.sol[0][0])&&G.B.free(G.sol[0][1])){showHint(G.sol[0].slice());return;}
 setMsg('…');render();
 analyse(r=>{if(r.state===true&&pathOK(r.path)){G.sol=r.path;showHint(G.sol[0].slice());}
  else if(r.state===false){hinted=[];warnUndo=r.undo||0;warnShown=true;setMsg('');render();}
  else{const h=MJ.hint(G.B,G.history,600);if(h.pair){if(h.sol)G.sol=h.sol;showHint(h.pair);}else{warnUndo=h.undo||0;warnShown=true;render();}}});}
function win(){const t=T();const stars=G.helps===0?3:G.helps<=2?2:1;
 if(G.kind==='level'){prog.stars[G.id]=Math.max(prog.stars[G.id]||0,stars);prog.unlocked=Math.min(MJ.LEVELS,Math.max(prog.unlocked,G.id+1));}
 else{const d=prog.daily;if(d.last!==today()){d.streak=d.last===yesterday()?d.streak+1:1;d.last=today();d.best=Math.max(d.best,d.streak);}}
 prog.game=null;save();
 $('winStars').innerHTML=[1,2,3].map(k=>`<span class="${k<=stars?'on':''}" style="animation-delay:${k*0.25}s">★</span>`).join('');
 $('winTitle').textContent=G.kind==='daily'?t.wonDaily:t.won;
 $('winNote').textContent=G.kind==='daily'?'🔥 '+fmt(t.streak,{n:prog.daily.streak}):t.starNote[stars];
 const hasNext=G.kind==='level'&&G.id<MJ.LEVELS;$('winNext').hidden=!hasNext;$('winNext').textContent=t.next;$('winHome').textContent=G.kind==='daily'?t.home:t.toLevels;
 $('win').hidden=false;petals();render();}
function petals(){const box=$('petals');box.innerHTML='';if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const set=['🌸','🌼','🌺','🍃','🌷'];for(let k=0;k<26;k++){const s=document.createElement('span');s.textContent=set[k%set.length];s.style.left=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*1.5)+'s';s.style.fontSize=(18+Math.random()*18)+'px';box.appendChild(s);}}
/* ---------- events ---------- */
$('lang').addEventListener('change',e=>{lang=e.target.value;writeLang(lang);renderHome();});
$('contBtn').addEventListener('click',()=>{const g=prog.game;if(g&&g.kind==='level'&&g.removed&&g.removed.length)startGame('level',g.id,true);else startGame('level',Math.min(prog.unlocked,MJ.LEVELS),true);});
$('dailyBtn').addEventListener('click',()=>startGame('daily',today(),true));
$('backBtn').addEventListener('click',()=>{persist();G=null;show('home');});
$('hintBtn').addEventListener('click',hint);$('undoBtn').addEventListener('click',()=>undo(1));$('shufBtn').addEventListener('click',shuffleTiles);$('restBtn').addEventListener('click',restart);
$('stuckShuf').addEventListener('click',shuffleTiles);$('stuckUndo').addEventListener('click',()=>undo(1));
$('winNext').addEventListener('click',()=>{$('win').hidden=true;startGame('level',G.id+1,false);});
$('winHome').addEventListener('click',()=>{$('win').hidden=true;G=null;show('home');});
/* ---------- start ---------- */
load();show('home');
window.MG_MAHJONG={get G(){return G},tap,startGame,checkDead:()=>checkDead(),analyse:cb=>analyse(cb),hint:()=>MJ.hint(G.B,G.history),prog:()=>prog};
if('serviceWorker' in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
})();
