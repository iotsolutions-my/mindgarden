/* MindGarden game AI — iterative-deepening alpha-beta with quiescence search,
   transposition table, killer/history ordering, check extension, null-move and
   late-move reductions. Works with either GameEngine (chess or xiangqi). */
'use strict';
var MGSearch=(function(){
const MATE=30000,INF=32000;
const LEVELS={
 novice:{depth:1,time:400,noise:150,qdepth:2},
 intermediate:{depth:4,time:1000,noise:25,qdepth:6},
 advanced:{depth:14,time:2400,noise:0,qdepth:8}};
const TT_BITS=18,TT_SIZE=1<<TT_BITS,TMASK=TT_SIZE-1;
function create(E){
 const ttLock=new Int32Array(TT_SIZE),ttMove=new Int32Array(TT_SIZE),ttScore=new Int32Array(TT_SIZE),ttDepth=new Int8Array(TT_SIZE),ttFlag=new Int8Array(TT_SIZE);
 const killers=new Int32Array(256),hist=new Int32Array(E.MAXSQ*128);
 let pos,nodes,deadline,stopped,rootSide,contempt,cfg,rng=Math.random;
 const now=()=>(typeof performance!=='undefined'?performance.now():Date.now());
 function drawScore(){let v=pos.side===rootSide?-contempt:contempt;return v+pos.repAdjust();}
 function order(moves,ttm,ply){const sc=new Int32Array(moves.length);
  for(let i=0;i<moves.length;i++){const m=moves[i];
   if(m===ttm)sc[i]=2000000;
   else if(pos.isTactical(m))sc[i]=1000000+pos.victim(m)*16-pos.attacker(m)/8+pos.promoVal(m);
   else if(m===killers[ply*2])sc[i]=900000;else if(m===killers[ply*2+1])sc[i]=890000;
   else sc[i]=hist[E.mFrom(m)*128+E.mTo(m)];}
  return sc;}
 function pick(moves,sc,i){let bi=i;for(let j=i+1;j<moves.length;j++)if(sc[j]>sc[bi])bi=j;if(bi!==i){const t=moves[i];moves[i]=moves[bi];moves[bi]=t;const u=sc[i];sc[i]=sc[bi];sc[bi]=u;}return moves[i];}
 function timeUp(){if((nodes&1023)===0&&now()>deadline)stopped=true;return stopped;}
 function qs(alpha,beta,ply,qd){nodes++;if(timeUp())return 0;
  const inChk=pos.inCheck();let best=-INF;
  if(!inChk){const stand=pos.evaluate();if(stand>=beta)return stand;if(stand>alpha)alpha=stand;best=stand;if(qd<=0)return stand;}
  else if(qd<=-2)return pos.evaluate();
  const moves=[];pos.gen(moves,!inChk);const sc=order(moves,0,Math.min(ply,127));let legal=0;
  for(let i=0;i<moves.length;i++){const m=pick(moves,sc,i);
   if(!inChk&&best+pos.victim(m)+pos.promoVal(m)+200<alpha)continue; // delta pruning
   if(!pos.make(m))continue;legal++;const v=-qs(-beta,-alpha,ply+1,qd-1);pos.unmake();if(stopped)return 0;
   if(v>best){best=v;if(v>alpha){alpha=v;if(v>=beta)return v;}}}
  if(inChk&&!legal)return pos.noMovesScore(ply,true);
  return best;}
 function ab(depth,alpha,beta,ply,allowNull){
  if(ply>0){if(pos.isRep())return drawScore();if(pos.drawLimit())return drawScore();
   // mate distance pruning
   const ma=-MATE+ply,mb=MATE-ply-1;if(alpha<ma)alpha=ma;if(beta>mb)beta=mb;if(alpha>=beta)return alpha;}
  const inChk=pos.inCheck();if(inChk&&ply<40)depth++;
  if(depth<=0)return qs(alpha,beta,ply,cfg.qdepth);
  nodes++;if(timeUp())return 0;
  const ti=pos.hl&TMASK;let ttm=0;
  if(ttLock[ti]===pos.hh){ttm=ttMove[ti];if(ply>0&&ttDepth[ti]>=depth){let v=ttScore[ti];if(v>MATE-500)v-=ply;else if(v<-MATE+500)v+=ply;const fl=ttFlag[ti];
   if(fl===0||(fl===1&&v>=beta)||(fl===2&&v<=alpha))return v;}}
  const pv=beta-alpha>1;
  if(!pv&&!inChk&&allowNull&&depth>=3&&pos.hasPieces(pos.side)&&pos.evaluate()>=beta){
   pos.makeNull();const v=-ab(depth-3,-beta,-beta+1,ply+1,false);pos.unmakeNull();if(stopped)return 0;if(v>=beta&&v<MATE-500)return v;}
  const moves=[];pos.gen(moves,false);const sc=order(moves,ttm,Math.min(ply,127));
  let best=-INF,bestM=0,legal=0;const a0=alpha;
  for(let i=0;i<moves.length;i++){const m=pick(moves,sc,i);const tact=pos.isTactical(m);
   if(!pos.make(m))continue;legal++;let v;
   if(legal===1)v=-ab(depth-1,-beta,-alpha,ply+1,true);
   else{let r=0;if(depth>=3&&legal>4&&!tact&&!inChk&&!pos.inCheck())r=legal>10?2:1;
    v=-ab(depth-1-r,-alpha-1,-alpha,ply+1,true);
    if(!stopped&&v>alpha&&(r||v<beta))v=-ab(depth-1,-beta,-alpha,ply+1,true);}
   pos.unmake();if(stopped)return 0;
   if(v>best){best=v;bestM=m;if(v>alpha){alpha=v;if(v>=beta){if(!tact){const k=Math.min(ply,127)*2;if(killers[k]!==m){killers[k+1]=killers[k];killers[k]=m;}hist[E.mFrom(m)*128+E.mTo(m)]+=depth*depth;}break;}}}}
  if(!legal)return pos.noMovesScore(ply,inChk);
  let store=best;if(store>MATE-500)store+=ply;else if(store<-MATE+500)store-=ply;
  ttLock[ti]=pos.hh;ttMove[ti]=bestM;ttScore[ti]=store;ttDepth[ti]=depth;ttFlag[ti]=best>=beta?1:best<=a0?2:0;
  return best;}
 /* Search the position; returns {move, score, depth, nodes}. */
 function think(position,level,opts){pos=position;opts=opts||{};cfg=Object.assign({},LEVELS[level]||LEVELS.intermediate,opts);
  if(opts.random)rng=opts.random;
  nodes=0;stopped=false;rootSide=pos.side;contempt=cfg.noise?10:25;const t0=now();deadline=t0+cfg.time;
  killers.fill(0);for(let i=0;i<hist.length;i++)hist[i]>>=2;
  const roots=pos.legal();if(!roots.length)return {move:0,score:0,depth:0,nodes:0};
  if(roots.length===1)return {move:roots[0],score:0,depth:0,nodes:0};
  let bestMove=roots[0],bestScore=-INF,done=0;
  const rootScores=new Map();
  for(let d=1;d<=cfg.depth;d++){
   const ti=pos.hl&TMASK,ttm=ttLock[ti]===pos.hh?ttMove[ti]:bestMove;
   const sc=order(roots,ttm,0);let alpha=-INF,iterBest=0,iterScore=-INF;
   for(let i=0;i<roots.length;i++){const m=pick(roots,sc,i);pos.make(m);let v;
    if(i===0)v=-ab(d-1,-INF,-alpha,1,true);else{v=-ab(d-1,-alpha-1,-alpha,1,true);if(!stopped&&v>alpha)v=-ab(d-1,-INF,-alpha,1,true);}
    pos.unmake();if(stopped)break;
    if(v>iterScore){iterScore=v;iterBest=m;}if(v>alpha)alpha=v;}
   if(stopped){if(iterBest&&iterScore>bestScore&&done>0){bestMove=iterBest;bestScore=iterScore;}break;}
   bestMove=iterBest;bestScore=iterScore;done=d;
   ttLock[ti]=pos.hh;ttMove[ti]=bestMove;
   if(Math.abs(bestScore)>MATE-500)break;
   if(now()-t0>cfg.time*0.55)break;}
  // Easier levels: pick among good moves with some randomness so games vary and stay beatable.
  if(cfg.noise>0&&Math.abs(bestScore)<MATE-500&&done>0){const d=Math.max(1,Math.min(done,cfg.depth));const floor=bestScore-cfg.noise*2;
   stopped=false;deadline=now()+Math.max(250,cfg.time*0.6);let choice=bestMove,choiceVal=bestScore+rng()*cfg.noise;
   for(const m of roots){if(m===bestMove)continue;pos.make(m);const v=-ab(d-1,-INF,-floor,1,true);pos.unmake();if(stopped)break;
    if(v>floor&&v>-MATE+500){const nv=v+rng()*cfg.noise;if(nv>choiceVal){choiceVal=nv;choice=m;}}}
   stopped=false;bestMove=choice;}
  return {move:bestMove,score:bestScore,depth:done,nodes,ms:Math.round(now()-t0)};}
 return {think,LEVELS};}
return {create,LEVELS,MATE};
})();
if(typeof module!=='undefined')module.exports=MGSearch;
