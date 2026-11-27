const MJ=require('../src/mahjong-core.js');let fail=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);fail++;}};
let maxGen=0,maxHint=0,rows=[],shapes={};const rnd=MJ.rng(99);
for(let n=1;n<=100;n++){const t0=Date.now();const L=MJ.make('level',n);const gen=Date.now()-t0;maxGen=Math.max(maxGen,gen);
 ok(L.F&&L.F.every(f=>f>=0),'faces set L'+n);ok(L.P.length%2===0,'even L'+n);
 const L2=MJ.make('level',n);ok(JSON.stringify(L2.F)===JSON.stringify(L.F)&&JSON.stringify(L2.P)===JSON.stringify(L.P),'deterministic L'+n);
 const B=new MJ.Board(L.P,L.F);const open=B.matches().length;const sv=MJ.solvable(B,80000);ok(sv!==false,'solvable L'+n);
 // random play outcome (5 tries)
 let dead=0;for(let k=0;k<5;k++){const R=new MJ.Board(L.P,L.F);for(;;){const m=R.matches();if(!m.length)break;const p=m[Math.floor(rnd()*m.length)];R.remove(p[0]);R.remove(p[1]);}if(R.left)dead++;}
 // hint-only play
 const H=new MJ.Board(L.P,L.F),hist=[];let sol=L.solution,steps=0;
 // play 4 random moves first (player ignores advice), then follow hints only
 for(let k=0;k<4&&H.left;k++){const m=H.matches();if(!m.length)break;const p=m[Math.floor(rnd()*m.length)];H.remove(p[0]);H.remove(p[1]);hist.push(p);sol=MJ.advance(H,sol,p[0],p[1]).sol;}
 const recoverable=sol!==null||MJ.solvable(H,3000000)===true;
 while(H.left&&steps<200){const t1=Date.now();const h=MJ.hint(H,hist,900,sol);maxHint=Math.max(maxHint,Date.now()-t1);if(!h.pair)break;H.remove(h.pair[0]);H.remove(h.pair[1]);hist.push(h.pair);sol=MJ.advance(H,h.sol||sol,h.pair[0],h.pair[1]).sol;steps++;}
 ok(!H.left||!recoverable,'hint-only clears L'+n);if(H.left)console.log('  (L'+n+': random opening moves already made it unclearable — expected sometimes)');
 {const P2=new MJ.Board(L.P,L.F);let s2=L.solution;while(P2.left){const h=MJ.hint(P2,[],900,s2);if(!h.pair)break;P2.remove(h.pair[0]);P2.remove(h.pair[1]);s2=MJ.advance(P2,h.sol||s2,h.pair[0],h.pair[1]).sol;}ok(!P2.left,'hints from the start always clear L'+n);}
 const W=Math.max(...L.P.map(p=>p.x))/2+1,Ht=Math.max(...L.P.map(p=>p.y))/2+1,Z=Math.max(...L.P.map(p=>p.z))+1;shapes[L.shape]=(shapes[L.shape]||0)+1;
 if(n%10===1||n===100||n<=5)rows.push(`L${String(n).padStart(3)} ${String(L.P.length).padStart(3)} tiles ${Z} layers ${W}x${Ht} ${L.shape.padEnd(9)} ${L.params.style.padEnd(7)} open ${open} random-dead ${dead}/5 gen ${gen}ms`);}
// daily
for(const d of [20261201,20261202,20261225]){const D=MJ.make('daily',d);const B=new MJ.Board(D.P,D.F);ok(MJ.solvable(B,80000)!==false,'daily '+d);rows.push(`daily ${d}: ${D.P.length} tiles ${D.shape}`);}
// dead end + undo advice + reshuffle
{const L=MJ.make('level',60);let found=null;for(let g=0;g<300&&!found;g++){const B=new MJ.Board(L.P,L.F),hist=[];for(;;){const m=B.matches();if(!m.length)break;const p=m[Math.floor(rnd()*m.length)];B.remove(p[0]);B.remove(p[1]);hist.push(p);if(MJ.solvable(B)===false){found={B,hist};break;}}}
 ok(found,'found a dead end');if(found){const h=MJ.hint(found.B,found.hist);ok(h.deadEnd&&h.undo>=1,'undo advice '+JSON.stringify(h));
  for(let k=0;k<h.undo;k++){const [a,b]=found.hist.pop();found.B.restore(a);found.B.restore(b);}ok(MJ.solvable(found.B)===true,'clearable after advised undo');
  for(let k=0;k<3;k++){const [a,b]=found.hist.length?found.hist[found.hist.length-1]:[0,0];}
  const NF=MJ.reshuffle(found.B,123).F;const NB=new MJ.Board(L.P,NF);for(let i=0;i<NB.N;i++)if(!found.B.alive[i])NB.remove(i);ok(NF&&MJ.solvable(NB)===true,'reshuffle clearable');}}
console.log(rows.join('\n'));console.log('shapes used:',JSON.stringify(shapes));console.log('max generation',maxGen,'ms, max hint',maxHint,'ms');
console.log(fail?'FAILURES '+fail:'ALL MAHJONG CORE TESTS PASS (100 levels)');process.exit(fail?1:0);
