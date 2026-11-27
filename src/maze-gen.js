/* MindGarden Seed Rush — maze levels. Deterministic (integer RNG), validated reachable. */
'use strict';
var MazeGen=(function(){
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]]; // up right down left
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
/* Level settings: one difficulty curve for everyone. */
function params(n,daily){const big=!daily&&n%10===0;
 return {n,big,W:n<=20?15:19,H:n<=20?19:(big?27:23),robots:Math.min(8,2+Math.floor(n/12)+(big?1:0)),
  chase:0.80+0.15*Math.min(1,(n-1)/99),patrol:0.62,scared:Math.max(2.5,7-n*0.045),alert:5+Math.floor(n/25),maxPack:n<30?2:3,
  loops:0.04+Math.min(0.10,n*0.0012),tunnel:n>=4,mud:n>=10,oneway:n>=16,tele:n>=20?(n>=50?2:1):0,gates:n>=30?(n>=60?4:2):0,dark:n>=40&&n%5===0,
  shed:n>=12,powers:['boots','freeze','shield','magnet'].filter((p,i)=>n>=[6,13,25,35][i]),symmetric:n<=60||n%3!==0,
  challenge:['robots','fruit','time'][n%3],eatGoal:1+Math.floor(n/30)};}
function build(n,daily){const p=params(daily?30+(n%61):n,daily);const r=rng(daily?n*2654435761:n*7919+101);
 const W=p.W,H=p.H,wc=(W-1)/2,hc=(H-1)/2;
 for(let attempt=0;attempt<40;attempt++){const g=carve(p,r,W,H,wc,hc);if(g)return Object.assign(g,{params:p,W,H,n,daily:!!daily});}
 throw new Error('maze generation failed '+n);}
function carve(p,r,W,H,wc,hc){
 const G=Array.from({length:H},()=>Array(W).fill('#'));
 const sym=p.symmetric,maxX=sym?wc:W-2;
 // perfect maze on cells (odd coordinates); left half when symmetric
 const seen=new Set(),stack=[[1,1]];seen.add('1,1');G[1][1]='.';
 while(stack.length){const [x,y]=stack[stack.length-1];const opts=[];
  for(const [dx,dy] of DIRS){const nx=x+dx*2,ny=y+dy*2;if(nx<1||ny<1||nx>maxX||ny>H-2||seen.has(nx+','+ny))continue;opts.push([nx,ny,dx,dy]);}
  if(!opts.length){stack.pop();continue;}const [nx,ny,dx,dy]=opts[Math.floor(r()*opts.length)];G[y+dy][x+dx]='.';G[ny][nx]='.';seen.add(nx+','+ny);stack.push([nx,ny]);}
 const mirror=()=>{if(!sym)return;for(let y=0;y<H;y++)for(let x=wc+1;x<W;x++)G[y][x]=G[y][W-1-x];};mirror();
 const isCellLink=(x,y)=>(x%2)!==(y%2); // a wall between two cells
 const set=(x,y,v)=>{G[y][x]=v;if(sym)G[y][W-1-x]=v;};
 // robot dock in the centre, with a ring road around it
 for(let y=hc-2;y<=hc+2;y++)for(let x=wc-4;x<=wc+4;x++){const ring=y===hc-2||y===hc+2||x===wc-4||x===wc+4;G[y][x]=ring?'.':'#';}
 for(let x=wc-2;x<=wc+2;x++)G[hc][x]='H';G[hc-1][wc]='D';
 // remove dead ends (braid) and add extra loops — symmetric
 const open=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&G[y][x]!=='#';
 const core=(x,y)=>y>=hc-2&&y<=hc+2&&x>=wc-4&&x<=wc+4;
 for(let pass=0;pass<4;pass++)for(let y=1;y<H-1;y+=2)for(let x=1;x<W-1;x+=2){if(G[y][x]!=='.'||core(x,y))continue;
  const n=DIRS.filter(([dx,dy])=>open(x+dx,y+dy)).length;if(n>1)continue;
  const cand=DIRS.filter(([dx,dy])=>{const wx=x+dx,wy=y+dy,bx=x+dx*2,by=y+dy*2;return wx>0&&wy>0&&wx<W-1&&wy<H-1&&G[wy][wx]==='#'&&open(bx,by)&&!core(wx,wy)&&!(G[by]&&(G[by][bx]==='H'||G[by][bx]==='D'));});
  if(cand.length){const [dx,dy]=cand[Math.floor(r()*cand.length)];set(x+dx,y+dy,'.');}}
 for(let y=1;y<H-1;y++)for(let x=1;x<=(sym?wc:W-2);x++){if(G[y][x]!=='#'||!isCellLink(x,y)||core(x,y))continue;
  const h=x%2===0;const a=h?[x-1,y]:[x,y-1],b=h?[x+1,y]:[x,y+1];if(open(...a)&&open(...b)&&r()<p.loops&&!core(...a)&&!core(...b))set(x,y,'.');}
 // join any separated parts
 for(let guard=0;guard<50;guard++){const comp=components(G,W,H);if(comp.count<=1)break;
  let joined=false;for(let y=1;y<H-1&&!joined;y++)for(let x=1;x<W-1&&!joined;x++){if(G[y][x]!=='#'||!isCellLink(x,y)||core(x,y))continue;const h=x%2===0;const a=h?[x-1,y]:[x,y-1],b=h?[x+1,y]:[x,y+1];
   const ca=comp.id[a[1]*W+a[0]],cb=comp.id[b[1]*W+b[0]];if(ca>=0&&cb>=0&&ca!==cb){set(x,y,'.');joined=true;}}
  if(!joined)return null;}
 // tunnel (wraps left/right)
 let tunnel=-1;if(p.tunnel&&r()<0.75){const rows=[];for(let y=3;y<H-3;y+=2)if(Math.abs(y-hc)>2&&G[y][1]==='.')rows.push(y);if(rows.length){tunnel=rows[Math.floor(r()*rows.length)];G[tunnel][0]='T';G[tunnel][W-1]='T';}}
 const start={x:wc,y:hc+4};if(G[start.y][start.x]!=='.')return null;
 const idx=(x,y)=>y*W+x;
 const L={G,W,H,wc,hc,tunnel,start,door:{x:wc,y:hc-1},dock:{x:wc,y:hc},mud:new Set(),arrows:new Map(),gates:[],tele:new Map()};
 const pathTiles=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(G[y][x]==='.'&&!core(x,y)&&!(x===start.x&&y===start.y))pathTiles.push([x,y]);
 const deg=(x,y)=>DIRS.filter(([dx,dy])=>open(x+dx,y+dy)&&G[y+dy][x+dx]!=='H'&&G[y+dy][x+dx]!=='D').length;
 const corridor=([x,y])=>deg(x,y)===2&&((open(x-1,y)&&open(x+1,y))||(open(x,y-1)&&open(x,y+1)));
 const farFromStart=([x,y])=>Math.abs(x-start.x)+Math.abs(y-start.y)>4;
 const pick=(list)=>list.splice(Math.floor(r()*list.length),1)[0];
 // mud patches
 if(p.mud){let c=pathTiles.filter(t=>corridor(t)&&farFromStart(t));for(let k=0;k<3+Math.floor(p.n/25)&&c.length;k++){const [x,y]=pick(c);L.mud.add(idx(x,y));if(sym)L.mud.add(idx(W-1-x,y));}}
 // one-way paths (kept only if every place can still be reached and left)
 if(p.oneway){let c=pathTiles.filter(t=>corridor(t)&&farFromStart(t)&&!L.mud.has(idx(...t)));let made=0;
  for(let k=0;k<20&&made<2+Math.floor(p.n/30)&&c.length;k++){const [x,y]=pick(c);const horiz=open(x-1,y)&&open(x+1,y);const d=horiz?(r()<0.5?1:3):(r()<0.5?0:2);
   L.arrows.set(idx(x,y),d);if(!stronglyConnected(L))L.arrows.delete(idx(x,y));else made++;}}
 // teleport pads
 let teleTries=0;for(let k=0;k<p.tele;k++){const padNear=t=>[...L.tele.keys()].some(k=>Math.abs(k%W-t[0])+Math.abs(((k/W)|0)-t[1])<3);const c=pathTiles.filter(t=>corridor(t)&&farFromStart(t)&&!L.mud.has(idx(...t))&&!L.arrows.has(idx(...t))&&!padNear(t));if(c.length<2)break;
  const a=pick(c);const far=c.filter(t=>Math.abs(t[0]-a[0])+Math.abs(t[1]-a[1])>(W+H)/2&&Math.abs(t[0]-a[0])+Math.abs(t[1]-a[1])>=3);if(!far.length)break;const b=far[Math.floor(r()*far.length)];L.tele.set(idx(...a),idx(...b));L.tele.set(idx(...b),idx(...a));if(!stronglyConnected(L,false,true)){L.tele.delete(idx(...a));L.tele.delete(idx(...b));k--;if(++teleTries>12)break;}}
 // timed gates on link tiles that are never needed (the maze stays connected with all gates closed)
 if(p.gates){let c=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(G[y][x]==='.'&&isCellLink(x,y)&&!core(x,y)&&farFromStart([x,y])&&!L.arrows.has(idx(x,y))&&!L.mud.has(idx(x,y))&&!L.tele.has(idx(x,y)))c.push([x,y]);
  for(let k=0;k<30&&L.gates.length<p.gates&&c.length;k++){const [x,y]=pick(c);L.gates.push({i:idx(x,y),x,y,phase:L.gates.length*1.7});if(!stronglyConnected(L,true,true))L.gates.pop();}}
 // power flowers near the four corners, seeds everywhere else
 const flowers=new Set();for(const [cx,cy] of [[1,3],[W-2,3],[1,H-4],[W-2,H-4]]){let best=null,bd=1e9;for(const [x,y] of pathTiles){const d=Math.abs(x-cx)+Math.abs(y-cy);if(d<bd&&!L.tele.has(idx(x,y))){bd=d;best=[x,y];}}if(best)flowers.add(idx(...best));}
 L.flowers=flowers;L.seeds=new Set();for(const [x,y] of pathTiles){const i=idx(x,y);if(!flowers.has(i)&&!L.tele.has(i))L.seeds.add(i);}
 for(let y=hc-2;y<=hc+2;y++)for(let x=wc-4;x<=wc+4;x++)if(G[y][x]==='.'&&!flowers.has(idx(x,y)))L.seeds.add(idx(x,y));
 if(!stronglyConnected(L,true)||!stronglyConnected(L,true,true))return null;
 // robot zones: spread centres across the maze (farthest-point sampling)
 const centres=[pathTiles[Math.floor(r()*pathTiles.length)]];while(centres.length<p.robots){let best=null,bd=-1;for(const t of pathTiles){const d=Math.min(...centres.map(c=>Math.abs(c[0]-t[0])+Math.abs(c[1]-t[1])));if(d>bd){bd=d;best=t;}}centres.push(best);}
 L.zoneOf=new Int8Array(W*H).fill(-1);for(const [x,y] of pathTiles){let bi=0,bd=1e9;centres.forEach((c,i)=>{const d=Math.abs(c[0]-x)+Math.abs(c[1]-y);if(d<bd){bd=d;bi=i;}});L.zoneOf[idx(x,y)]=bi;}
 L.zones=centres.map((c,i)=>({cx:c[0],cy:c[1],tiles:pathTiles.filter(([x,y])=>L.zoneOf[idx(x,y)]===i).map(([x,y])=>idx(x,y))}));
 return L;}
function components(G,W,H){const id=new Int32Array(W*H).fill(-1);let count=0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(G[y][x]!=='.'||id[y*W+x]>=0)continue;const q=[[x,y]];id[y*W+x]=count;
  while(q.length){const [cx,cy]=q.pop();for(const [dx,dy] of DIRS){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;if(G[ny][nx]!=='.'||id[ny*W+nx]>=0)continue;id[ny*W+nx]=count;q.push([nx,ny]);}}count++;}
 return {id,count};}
/* Player movement rules (shared with the game). gatesClosed: treat every gate as closed. */
function step(L,x,y,d,opts){opts=opts||{};const [dx,dy]=DIRS[d];let nx=x+dx,ny=y+dy;
 if(nx<0||nx>=L.W){if(y!==L.tunnel)return null;nx=(nx+L.W)%L.W;}if(ny<0||ny>=L.H)return null;
 const t=L.G[ny][nx];if(t==='#')return null;
 if((t==='D'||t==='H')&&!opts.dock)return null;
 const ai=y*L.W+x,bi=ny*L.W+nx;
 if(L.arrows.has(ai)&&L.arrows.get(ai)!==d)return null;if(L.arrows.has(bi)&&L.arrows.get(bi)!==d)return null;
 if(opts.closed&&opts.closed(bi))return null;
 return [nx,ny];}
function stronglyConnected(L,gatesClosed,noPads){const W=L.W,H=L.H;const gateSet=new Set(L.gates.map(g=>g.i));if(noPads)for(const k of L.tele.keys())gateSet.add(k);const opts={closed:(gatesClosed||noPads)?(i=>gateSet.has(i)):null};
 const nodes=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=L.G[y][x];if((t==='.'||t==='T')&&!gateSet.has(y*W+x))nodes.push(y*W+x);}
 const fwd=new Set([L.start.y*W+L.start.x]),q=[L.start.y*W+L.start.x];
 while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;for(let d=0;d<4;d++){const s=step(L,x,y,d,opts);if(!s)continue;let j=s[1]*W+s[0];if(L.tele&&L.tele.has(j))j=L.tele.get(j);if(!fwd.has(j)){fwd.add(j);q.push(j);}}}
 if(nodes.some(i=>!fwd.has(i)&&!(L.tele&&L.tele.has(i))))return false;
 // every place can get back to the start
 for(const i of nodes){if(L.tele&&L.tele.has(i))continue;const seen=new Set([i]),qq=[i];let ok=false;
  while(qq.length&&!ok){const k=qq.pop();if(k===L.start.y*W+L.start.x){ok=true;break;}const x=k%W,y=(k/W)|0;for(let d=0;d<4;d++){const s=step(L,x,y,d,opts);if(!s)continue;let j=s[1]*W+s[0];if(L.tele.has(j))j=L.tele.get(j);if(!seen.has(j)){seen.add(j);qq.push(j);}}}
  if(!ok)return false;}
 return true;}
return {build,params,step,DIRS,rng,stronglyConnected};
})();
if(typeof module!=='undefined')module.exports=MazeGen;
