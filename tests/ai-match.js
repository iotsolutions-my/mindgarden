// Matches: new AI vs old AI (from the previous chess.html), and new levels vs random.
require('./legacy/shim.js');
const OLD=require('./legacy/engines.js'),oldAI=require('./legacy/ai.js'),S=require('../src/search.js');
const kind=process.argv[2]||'xiangqi',games=+(process.argv[3]||6),newLv=process.argv[4]||'advanced',oppLv=process.argv[5]||'advanced';
const E=require('../src/'+kind+'-engine.js'),OE=kind==='chess'?OLD.MGChess:OLD.MGXiangqi;oldAI.set(kind);
const srch=S.create(E);let seedv=12345;const rand=()=>{seedv=(seedv*1103515245+12345)&0x7fffffff;return seedv/0x7fffffff};
function toOld(s,m){return OE.legal(s).find(x=>x.f===E.mFrom(m)&&x.to===E.mTo(m)&&(kind==='xiangqi'||(x.prom||'')===(['','','n','b','r','q'][E.mPromo(m)]||'')));}
function play(newSide,g){const p=new E.Position();let s=OE.init();let ply=0,maxMs=0,tot=0,cnt=0;
 // two random opening moves for variety
 for(;ply<200;ply++){const st=p.status();if(st.over)return {st,ply,maxMs,avg:tot/Math.max(cnt,1)};
  let m;if(ply<2){const L=p.legal();m=L[Math.floor(rand()*L.length)];}
  else if(p.side===newSide){const t=Date.now();m=srch.think(p,newLv,{random:rand}).move;const dt=Date.now()-t;maxMs=Math.max(maxMs,dt);tot+=dt;cnt++;}
  else if(oppLv==='random'){const L=p.legal();m=L[Math.floor(rand()*L.length)];}
  else{const om=oldAI.bestMove(s,oppLv);m=p.legal().find(x=>E.mFrom(x)===om.f&&E.mTo(x)===om.to&&(kind==='xiangqi'||E.mPromo(x)===(['','','n','b','r','q'].indexOf(om.prom||'')<0?0:['','','n','b','r','q'].indexOf(om.prom))));}
  s=OE.put(s,toOld(s,m));p.play(m);}
 return {st:{over:true,winner:0,reason:'ply-cap-200'},ply,maxMs,avg:tot/Math.max(cnt,1)};}
let w=0,l=0,d=0;
for(let g=0;g<games;g++){const side=g%2?-1:1;const r=play(side,g);const res=r.st.winner===side?'WIN':r.st.winner===-side?'LOSS':'DRAW';if(res==='WIN')w++;else if(res==='LOSS')l++;else d++;
 console.log(kind,'new',newLv,side===1?'(first)':'(second)','vs',oppLv,'→',res,r.st.reason,'plies',r.ply,'avg ms',Math.round(r.avg),'max ms',r.maxMs);}
console.log(`SUMMARY ${kind} new-${newLv} vs ${oppLv}: W${w} L${l} D${d}`);
