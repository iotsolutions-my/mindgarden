const CE=require('../src/chess-engine.js'),XE=require('../src/xiangqi-engine.js'),S=require('../src/search.js');let fail=0;const ok=(c,msg)=>{console.log(c?'PASS':'FAIL',msg);if(!c)fail++;};
function setup(E,p,pieces,side){p.b.fill(0);p.cnt.fill(0);if('sc' in p)p.sc=0;else{p.mg=p.eg=p.phase=0;p.castle=0;p.ep=-1;}p.hl=p.hh=0;for(const [sq,pc] of pieces)p.add(sq,pc);
 p.side=side;if(side===-1){p.hl^=0;}p.half=0;p.st=[];p.histL=[p.hl];p.histH=[p.hh];p.checks=[p.inCheck()];}
const X=XE.idx;
// --- Xiangqi mate in 1: chariot to the back rank
{const p=new XE.Position();setup(XE,p,[[X(0,3),-1],[X(1,8),5],[X(9,0),5],[X(9,5),1]],1);
 for(const lv of ['novice','intermediate','advanced']){const r=S.create(XE).think(p,lv);ok(r.move===XE.mk(X(9,0),X(0,0)),`xiangqi ${lv} finds mate-in-1 (${XE.mFrom(r.move)}->${XE.mTo(r.move)})`);}
 p.play(XE.mk(X(9,0),X(0,0)));const st=p.status();ok(st.over&&st.winner===1&&st.reason==='checkmate','xiangqi checkmate detected');}
// --- Perpetual check loses
{const p=new XE.Position();setup(XE,p,[[X(0,4),-1],[X(0,5),-2],[X(3,5),4],[X(5,4),5],[X(9,5),1]],-1);
 const seq=[[X(0,4),X(0,3)],[X(5,4),X(5,3)],[X(0,3),X(0,4)],[X(5,3),X(5,4)],[X(0,4),X(0,3)],[X(5,4),X(5,3)],[X(0,3),X(0,4)],[X(5,3),X(5,4)]];
 let good=true;for(const [f,t] of seq){if(!p.play(XE.mk(f,t))){good=false;break;}}
 const st=p.status();ok(good&&st.over&&st.reason==='perpetual'&&st.winner===-1,'xiangqi perpetual check → checker (Red) loses '+JSON.stringify(st));}
// --- Plain repetition → draw (no checks)
{const p=new XE.Position();const seq=[[X(9,1),X(7,2)],[X(0,1),X(2,2)],[X(7,2),X(9,1)],[X(2,2),X(0,1)]];for(let k=0;k<2;k++)for(const [f,t] of seq)p.play(XE.mk(f,t));
 const st=p.status();ok(st.over&&st.reason==='repetition'&&st.winner===0,'xiangqi threefold repetition → draw');}
// --- Chess
function fen(p,f){const [pl,t,c]=f.split(' ');const map={p:-1,n:-2,b:-3,r:-4,q:-5,k:-6,P:1,N:2,B:3,R:4,Q:5,K:6};const pcs=[];pl.split('/').forEach((row,r)=>{let col=0;for(const ch of row){if(/\d/.test(ch))col+=+ch;else{pcs.push([r*16+col,map[ch]]);col++}}});setup(CE,p,pcs,t==='w'?1:-1);}
{const p=new CE.Position();fen(p,'3r2k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - -');
 const r=S.create(CE).think(p,'advanced');ok(p.san(r.move)==='Qe8+','chess advanced finds mate-in-2 start Qe8+ (got '+p.san(r.move)+', score '+r.score+')');}
{const p=new CE.Position();fen(p,'6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - -');
 for(const lv of ['novice','intermediate']){const r=S.create(CE).think(p,lv);ok(p.san(r.move)==='Re8#',`chess ${lv} finds Re8#`);}}
{const p=new CE.Position();fen(p,'7k/5Q2/6K1/8/8/8/8/8 b - -');const st=p.status();ok(st.over&&st.reason==='stalemate'&&st.winner===0,'chess stalemate → draw');}
{const p=new CE.Position();fen(p,'8/8/4k3/8/8/3NK3/8/8 w - -');ok(p.status().reason==='material','chess K+N vs K → insufficient material');}
// KQ vs K: does the engine actually finish the game (no stalling)?
for(const kind of ['chess','xiangqi']){const E=kind==='chess'?CE:XE;const p=new E.Position();
 if(kind==='chess')fen(p,'8/8/3k4/8/8/8/8/4K2Q w - -');else setup(XE,p,[[X(0,4),-1],[X(9,0),5],[X(9,8),5],[X(9,3),1],[X(6,0),7]],1);
 const s=S.create(E);let ply=0,st;for(;ply<120;ply++){st=p.status();if(st.over)break;const lv=p.side===1?'intermediate':'advanced';p.play(s.think(p,lv,{time:300}).move);}
 ok(st.over&&st.winner===1,`${kind}: winning side converts to checkmate in ${ply} plies (${JSON.stringify(st)})`);}
console.log(fail?'FAILURES '+fail:'ALL RULE/AI TESTS PASS');process.exit(fail?1:0);
