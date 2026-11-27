const {MGChess,MGXiangqi}=require('./engines.js');let kind='chess',engine=MGChess;
const LEVELS={novice:{depth:2,root:12,width:7,budget:550},intermediate:{depth:3,root:15,width:9,budget:2300},advanced:{depth:4,root:20,width:12,budget:6200}};
let difficulty='intermediate';
function movePriority(s,m){const target=s.b[m.to],v=target==='.'?0:(engine.value[target.toLowerCase()]||90);const attacker=s.b[m.f],av=engine.value[attacker.toLowerCase()]||100;return v*11-av+(m.prom?8800:0);}
function positional(s,side){
 let base=engine.score(s)*side;
 const width=kind==='xiangqi'?9:8;
 for(let i=0;i<s.b.length;i++){
  if(kind==='chess'&&(i&0x88))continue;
  const piece=s.b[i];if(!piece||piece==='.')continue;
  const p=piece.toLowerCase(),who=piece===piece.toUpperCase()?1:-1;
  const c=kind==='xiangqi'?i%9:i%16,r=kind==='xiangqi'?Math.floor(i/9):Math.floor(i/16);
  const center=(width-1)/2-Math.abs(c-(width-1)/2);
  const advancement=who===1?(kind==='xiangqi'?9-r:7-r):r;
  const bonus=(p==='p'?advancement*(kind==='xiangqi'?8:5):0)+(['n','h','b','c'].includes(p)?center*7:0);
  base+=who*side*bonus;
 }
 return base;
}
function bestMove(s,level=difficulty){
 const cfg=LEVELS[level]||LEVELS.intermediate,rootSide=s.t;
 const roots=engine.legal(s);if(!roots.length)return null;
 // Every candidate is legal; search budget caps the amount of work on phones.
 let nodes=0;
 const evaluate=x=>positional(x,x.t);
 const ordered=(pos,moves)=>moves.map(m=>({m,order:movePriority(pos,m)+positional(engine.put(pos,m),pos.t)*.055})).sort((a,b)=>b.order-a.order);
 function negamax(pos,depth,alpha,beta,ply){
  const moves=engine.legal(pos);nodes++;
  if(!moves.length)return engine.checked(pos)?-100000+ply:kind==='xiangqi'?-100000+ply:0;
  if(depth<=0||nodes>=cfg.budget)return evaluate(pos);
  let best=-Infinity;
  const top=ordered(pos,moves).slice(0,cfg.width);
  for(const e of top){
   const next=engine.put(pos,e.m);
   const value=-negamax(next,depth-1,-beta,-alpha,ply+1);
   if(value>best)best=value;
   if(value>alpha)alpha=value;
   if(alpha>=beta||nodes>=cfg.budget)break;
  }
  return best===-Infinity?evaluate(pos):best;
 }
 // Prioritise forcing captures and checks, but still consider quiet positional moves.
 const ranked=ordered(s,roots).slice(0,cfg.root);
 let chosen=ranked[0].m,best=-Infinity,alpha=-Infinity;
 for(const entry of ranked){
  const after=engine.put(s,entry.m);
  const val=-negamax(after,cfg.depth-1,-Infinity,-alpha,1);
  const candidate=val+positional(after,rootSide)*.018;
  if(candidate>best){best=candidate;chosen=entry.m;}
  alpha=Math.max(alpha,val);
  if(nodes>=cfg.budget)break;
 }
 return chosen;
}

module.exports={bestMove,set:(k)=>{kind=k;engine=k==='xiangqi'?MGXiangqi:MGChess;},LEVELS};