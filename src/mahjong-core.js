/* MindGarden Mahjong Solitaire core v3 — stacked (half-offset) layouts, 100 seeded levels,
   generation that is always solvable, solver, smart hints. Offline, deterministic (integer RNG). */
'use strict';
var MJ=(function(){
const NFACES=42,LEVELS=100;
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
/* Base shapes in whole-tile cells (max 7 wide x 8 tall so tiles stay large on a phone). */
const SHAPES={
 square:['####','####','####','####'],
 diamond:['..#..','.###.','#####','.###.','..#..'],
 heart:['.#.#.','#####','#####','.###.','..#..'],
 cross:['.###.','#####','#####','#####','.###.'],
 tower:['.##.','####','####','####','####','.##.'],
 house:['..##..','.####.','######','######','##..##','##..##'],
 tree:['..##..','.####.','######','..##..','.####.','######','..##..'],
 hourglass:['######','.####.','..##..','.####.','######'],
 flower:['..###..','.#####.','#######','#######','#######','.#####.','..###..'],
 butterfly:['##...##','###.###','#######','.#####.','#######','###.###','##...##'],
 turtle:['...#...','..###..','.#####.','#######','#######','#######','.#####.','.#...#.'],
 fish:['...##..','.####.#','#######','#######','.####.#','...##..'],
 pagoda:['...#...','.#####.','..###..','#######','.#####.','#######','#######'],
 bridge:['#######','#######','##...##','##...##','##...##','#######','#######'],
 star:['...#...','..###..','#######','.#####.','..###..','.##.##.','##...##'],
 cat:['#.....#','##...##','#######','#.#.#.#','#######','.#####.','..###..'],
 lotus:['...#...','.#.#.#.','#######','#######','.#####.','..###..'],
 fortress:['#.#.#.#','#######','#######','##...##','##...##','#######','#######','#.#.#.#'],
 garden:['.#####.','#######','#######','#######','#######','#######','#######','.#####.'],
 moon:['..####.','.###...','###....','###....','###....','.###...','..####.'],
 crown:['#..#..#','##.#.##','#######','#######','#######','.#####.'],
 castle:['#.#.#.#','#######','#######','#######','#######','#######','#######','###.###'],
 bigheart:['.##.##.','#######','#######','#######','#######','.#####.','..###..','...#...'],
 temple:['...#...','..###..','.#####.','#######','#######','#######','#######','#######'],
 wings:['##...##','###.###','#######','#######','#######','#######','###.###','##...##'],
 vase:['.#####.','..###..','.#####.','#######','#######','#######','#######','.#####.'],
 dragonfly:['##.#.##','#######','.#####.','#######','#######','..###..','..###..','..###..']};
const SHAPE_NAMES=Object.keys(SHAPES);
function parse(rows){const cells=[];rows.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]==='#')cells.push([x,y]);});return cells;}
/* Stack layers on a base shape. 'aligned' puts a tile exactly on top (pyramid), 'offset' puts it half a tile across on 4 tiles. */
function stack(cells,maxLayers,style){let layer=cells.map(([c,r])=>({x:2*c,y:2*r}));const all=layer.map(p=>({x:p.x,y:p.y,z:0}));
 for(let z=1;z<maxLayers;z++){const st=style==='mixed'?(z%2?'offset':'aligned'):style;const set=new Set(layer.map(p=>p.x+','+p.y));const has=(x,y)=>set.has(x+','+y);let next=[];
  if(st==='offset'){for(const p of layer)if(has(p.x+2,p.y)&&has(p.x,p.y+2)&&has(p.x+2,p.y+2))next.push({x:p.x+1,y:p.y+1});}
  else{for(const p of layer)if(has(p.x-2,p.y)&&has(p.x+2,p.y)&&has(p.x,p.y-2)&&has(p.x,p.y+2))next.push({x:p.x,y:p.y});}
  if(!next.length)break;for(const p of next)all.push({x:p.x,y:p.y,z});layer=next;}
 return all;}
const overlaps=(a,b)=>Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2;
function trim(P,target,rnd){P=P.slice();while(P.length>target){
  const tops=P.filter(a=>!P.some(b=>b.z>a.z&&overlaps(a,b)));const mz=Math.max(...tops.map(t=>t.z));const c=tops.filter(t=>t.z===mz);
  const kill=c[Math.floor(rnd()*c.length)];P.splice(P.indexOf(kill),1);}return P;}
/* Level settings: size, layers, stacking style, how tricky the pairing is. */
function params(level){const n=Math.max(1,Math.min(LEVELS,level|0));
 return {n,target:2*Math.round((32+0.86*(n-1))/2),maxLayers:Math.min(5,2+Math.floor(n/8)),
  style:n<4?'aligned':['offset','mixed','aligned'][n%3],spread:n<10?2:3,distinct:n<10?0.75:n<40?0.62:0.52,open:n<10?[3,4]:[2,3],
  hard:1+n/25};}
function layoutFor(p,rnd){const opts=[];for(const name of SHAPE_NAMES){const cells=parse(SHAPES[name]);const full=stack(cells,p.maxLayers,p.style);if(full.length>=p.target)opts.push({name,cells,full,area:cells.length});}
 let pick;if(opts.length){opts.sort((a,b)=>a.area-b.area||(a.name<b.name?-1:1));const k=Math.min(3,opts.length);pick=opts[Math.floor(rnd()*k)];}
 else{let best=null;for(const name of SHAPE_NAMES){const cells=parse(SHAPES[name]);const full=stack(cells,5,'mixed');if(!best||full.length>best.full.length)best={name,cells,full};}pick=best;}
 let P=trim(pick.full,Math.min(p.target,pick.full.length-(pick.full.length%2)),rnd);
 P.sort((a,b)=>a.z-b.z||a.y-b.y||a.x-b.x);return {shape:pick.name,P};}
/* ---------- topology & game state ---------- */
class Board{
 constructor(P,F){this.P=P;this.F=F;const N=P.length;this.N=N;
  this.covers=[...Array(N)].map(()=>[]);this.lblk=[...Array(N)].map(()=>[]);this.rblk=[...Array(N)].map(()=>[]);
  this.ac=new Int16Array(N);this.lc=new Int16Array(N);this.rc=new Int16Array(N);this.alive=new Uint8Array(N).fill(1);this.left=N;
  this.zl=new Int32Array(N);this.zh=new Int32Array(N);const r=rng(N*977+13);for(let i=0;i<N;i++){this.zl[i]=(r()*4294967296)|0;this.zh[i]=(r()*4294967296)|0;}this.hl=0;this.hh=0;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){if(i===j)continue;const a=P[i],b=P[j];
   if(b.z>a.z&&overlaps(a,b)){this.covers[j].push(i);this.ac[i]++;}
   if(b.z===a.z&&Math.abs(a.y-b.y)<2){if(b.x===a.x-2){this.lblk[j].push(i);this.lc[i]++;}if(b.x===a.x+2){this.rblk[j].push(i);this.rc[i]++;}}}}
 free(i){return this.alive[i]&&!this.ac[i]&&(!this.lc[i]||!this.rc[i]);}
 remove(i){this.alive[i]=0;this.left--;this.hl^=this.zl[i];this.hh^=this.zh[i];for(const k of this.covers[i])this.ac[k]--;for(const k of this.lblk[i])this.lc[k]--;for(const k of this.rblk[i])this.rc[k]--;}
 restore(i){this.alive[i]=1;this.left++;this.hl^=this.zl[i];this.hh^=this.zh[i];for(const k of this.covers[i])this.ac[k]++;for(const k of this.lblk[i])this.lc[k]++;for(const k of this.rblk[i])this.rc[k]++;}
 frees(){const o=[];for(let i=0;i<this.N;i++)if(this.free(i))o.push(i);return o;}
 matches(){const by=new Map(),out=[];for(const i of this.frees()){const f=this.F[i];if(!by.has(f))by.set(f,[]);by.get(f).push(i);}
  for(const l of by.values())for(let a=0;a<l.length;a++)for(let b=a+1;b<l.length;b++)out.push([l[a],l[b]]);return out;}
 hkey(){return this.hl*4294967296+(this.hh>>>11);}
 /* tiles this tile is currently holding down (covering or blocking a side) */
 weight(i){return this.covers[i].length*2+this.lblk[i].length+this.rblk[i].length+this.P[i].z;}
 key(){let s='';for(let i=0;i<this.N;i+=30){let w=0;for(let k=i;k<Math.min(i+30,this.N);k++)w=w*2+this.alive[k];s+=w.toString(36)+'.';}return s;}
}
/* Simulate a legal clearing order; returns pairs of tile indexes. spread>1 pairs recently-freed tiles, so players must uncover partners. */
function removalOrder(board,rnd,spread){for(let attempt=0;attempt<60;attempt++){const B=new Board(board.P,board.F);for(let i=0;i<board.N;i++)if(!board.alive[i])B.remove(i);
  const since=new Int32Array(B.N);let step=0;const pairs=[];let ok=true;
  while(B.left){const fr=B.frees();if(fr.length<2){ok=false;break;}step++;for(const i of fr)if(!since[i])since[i]=step;
   const w=i=>{let v=1;for(let k=0;k<spread;k++)v*=since[i];return v*(1+B.P[i].z);};
   const pick=list=>{let s=0;for(const i of list)s+=w(i);let x=rnd()*s;for(const i of list){x-=w(i);if(x<=0)return i;}return list[list.length-1];};
   const a=pick(fr),b=pick(fr.filter(i=>i!==a));pairs.push([a,b]);B.remove(a);B.remove(b);}
  if(ok)return pairs;}return null;}
function assignFaces(board,rnd,spread,distinct,facePairs){const order=removalOrder(board,rnd,spread);if(!order)return null;let faces;
 if(facePairs){faces=facePairs.slice();}else{const kinds=[...Array(NFACES).keys()];shuffle(kinds,rnd);const k=Math.max(1,Math.min(NFACES,Math.ceil(order.length*distinct)));faces=kinds.slice(0,k);const extra=shuffle(faces.slice(),rnd);let j=0;while(faces.length<order.length)faces.push(extra[j++%extra.length]);}
 shuffle(faces,rnd);const F=board.F.slice();order.forEach((pr,i)=>{F[pr[0]]=faces[i];F[pr[1]]=faces[i];});return {F,order};}
function shuffle(a,rnd){for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));const t=a[i];a[i]=a[j];a[j]=t;}return a;}
/* Build a level (1..100) or a daily puzzle (seed = yyyymmdd). Always the same board for the same level. */
function make(kind,id){const p=kind==='daily'?Object.assign(params(30+(id%41)),{n:0}):params(id);const rnd=rng(kind==='daily'?id*2654435761:id*7919+17);
 const {shape,P}=layoutFor(p,rnd);let best=null,bestScore=-1e9;
 // Build several solvable candidates and keep the trickiest: few obvious pairs at the start,
 // and a high chance that careless play runs into a dead end (still always solvable).
 for(let t=0;t<14;t++){const B=new Board(P,new Array(P.length).fill(-1));const AF=assignFaces(B,rnd,p.spread,p.distinct);if(!AF)continue;const F=AF.F;const m=new Board(P,F).matches().length;
  let dead=0;const R=8;for(let k=0;k<R;k++){const X=new Board(P,F);for(;;){const ms=X.matches();if(!ms.length)break;const q=ms[Math.floor(rnd()*ms.length)];X.remove(q[0]);X.remove(q[1]);}if(X.left)dead++;}
  const sc=-(m<p.open[0]?(p.open[0]-m)*3:m>p.open[1]?(m-p.open[1])*1.5:0)+p.hard*dead/R*4;if(sc>bestScore){best=AF;bestScore=sc;}}
 return {shape,P,F:best.F,solution:best.order,params:p};}
/* Solver: depth-first with memo and safe moves (all remaining copies of a face free). true / false / null (gave up). */
function solvable(board,limit){limit=limit||40000;const B=board;const remain=new Map();for(let i=0;i<B.N;i++)if(B.alive[i])remain.set(B.F[i],(remain.get(B.F[i])||0)+1);
 const dead=new Set();let nodes=0;const path=[];solvable.path=null;
 function rec(){if(!B.left)return true;const k=B.hkey();if(dead.has(k))return false;if(++nodes>limit)throw 0;
  const by=new Map();for(const i of B.frees()){const f=B.F[i];if(!by.has(f))by.set(f,[]);by.get(f).push(i);}
  for(const [f,l] of by){const n=remain.get(f);if(l.length===n&&n>=2){for(const i of l)B.remove(i);remain.set(f,0);for(let q=0;q<l.length;q+=2)path.push([l[q],l[q+1]]);const r=rec();for(const i of l)B.restore(i);remain.set(f,n);if(r)return true;for(let q=0;q<l.length;q+=2)path.pop();dead.add(k);return false;}}
  const moves=[];for(const [f,l] of by){if(l.length<2)continue;for(let a=0;a<l.length;a++)for(let b=a+1;b<l.length;b++)moves.push([l[a],l[b],f,B.weight(l[a])+B.weight(l[b])]);}
  moves.sort((x,y)=>y[3]-x[3]); // unblock the most tiles first
  for(const [a,b,f] of moves){B.remove(a);B.remove(b);remain.set(f,remain.get(f)-2);path.push([a,b]);const r=rec();B.restore(a);B.restore(b);remain.set(f,remain.get(f)+2);if(r)return true;path.pop();}
  dead.add(k);return false;}
 const snap=B.alive.slice();try{const r=rec();if(r)solvable.path=path.slice();return r;}catch(e){for(let i=0;i<B.N;i++)if(B.alive[i]!==snap[i])(snap[i]?B.restore(i):B.remove(i));return null;}}
/* Smart hint: a pair that keeps the board clearable; otherwise how many pairs to undo. */
function hint(B,history,budgetMs,sol){if(sol&&sol.length&&B.free(sol[0][0])&&B.free(sol[0][1]))return {pair:sol[0].slice(),sol};const t0=Date.now(),budget=budgetMs||900;const ms=B.matches().sort((x,y)=>(B.weight(y[0])+B.weight(y[1]))-(B.weight(x[0])+B.weight(x[1])));let unknown=null;
 for(const [a,b] of ms){if(Date.now()-t0>budget){if(!unknown)unknown=[a,b];break;}B.remove(a);B.remove(b);const s=solvable(B,30000);B.restore(a);B.restore(b);if(s===true)return {pair:[a,b],sol:[[a,b]].concat(solvable.path)};if(s===null&&!unknown)unknown=[a,b];}
 if(unknown)return {pair:unknown};
 const undone=[];let k=0,res={deadEnd:true,undo:0,noMoves:!ms.length};
 for(k=1;k<=history.length;k++){const [a,b]=history[history.length-k];B.restore(a);B.restore(b);undone.push([a,b]);if(solvable(B,20000)!==false){res.undo=k;break;}}
 for(const [a,b] of undone){B.remove(a);B.remove(b);}return res;}
/* Re-deal the faces of the remaining tiles into a clearable layout. */
function reshuffle(B,seed){const rnd=rng(seed>>>0);const cnt=new Map();for(let i=0;i<B.N;i++)if(B.alive[i])cnt.set(B.F[i],(cnt.get(B.F[i])||0)+1);
 const fp=[];for(const [f,n] of cnt)for(let k=0;k<n/2;k++)fp.push(f);return assignFaces(B,rnd,2,1,fp);} // {F, order}
/* After the player removes (a,b): if it is a pair of the winning path, the rest of the path stays valid
   (removing tiles earlier never blocks anything that path needs). Otherwise ask the solver for a new path. */
function advance(B,sol,a,b){if(sol){const k=sol.findIndex(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a));if(k>=0)return {sol:sol.slice(0,k).concat(sol.slice(k+1)),state:true};}
 const r=solvable(B,40000);return {sol:r?solvable.path:null,state:r};}
return {advance,NFACES,LEVELS,SHAPES,params,make,Board,solvable,hint,reshuffle,rng};
})();
if(typeof module!=='undefined')module.exports=MJ;
