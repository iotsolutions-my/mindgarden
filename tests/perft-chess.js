const E=require('../src/chess-engine.js');
function perft(p,d){if(!d)return 1;const ms=[];p.gen(ms,false);let n=0;for(const m of ms){if(p.make(m)){n+=d===1?1:perft(p,d-1);p.unmake();}}return n}
function fen(p,f){const [pl,t,c,ep,h]=f.split(' ');p.b.fill(0);p.cnt.fill(0);p.mg=p.eg=p.phase=0;p.hl=p.hh=0;
 const map={p:-1,n:-2,b:-3,r:-4,q:-5,k:-6,P:1,N:2,B:3,R:4,Q:5,K:6};pl.split('/').forEach((row,r)=>{let col=0;for(const ch of row){if(/\d/.test(ch))col+=+ch;else{p.add(r*16+col,map[ch]);col++}}});
 p.side=t==='w'?1:-1;p.castle=(c.includes('K')?1:0)|(c.includes('Q')?2:0)|(c.includes('k')?4:0)|(c.includes('q')?8:0);p.ep=ep==='-'?-1:(8-+ep[1])*16+'abcdefgh'.indexOf(ep[0]);p.half=0;p.st=[];p.histL=[p.hl];p.histH=[p.hh];}
const cases=[['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -',[20,400,8902,197281,4865609]],
['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -',[48,2039,97862,4085603]],
['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - -',[14,191,2812,43238,674624]],
['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq -',[6,264,9467,422333]],
['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ -',[44,1486,62379,2103487]],
['r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - -',[46,2079,89890,3894594]]];
let fail=0;for(const [f,exp] of cases){const p=new E.Position();fen(p,f);const h0=[p.hl,p.hh,p.mg,p.eg];for(let d=1;d<=exp.length;d++){const t=Date.now(),n=perft(p,d);const ok=n===exp[d-1];if(!ok)fail++;if(!ok||d===exp.length)console.log(ok?'PASS':'FAIL',f.split(' ')[0].slice(0,20),'d'+d,n,exp[d-1],(Date.now()-t)+'ms');}
 if(h0.join()!==[p.hl,p.hh,p.mg,p.eg].join()){console.log('FAIL state not restored');fail++}}
// hash consistency: incremental vs fresh
console.log(fail?'PERFT FAILURES '+fail:'ALL CHESS PERFT PASS');process.exit(fail?1:0);
