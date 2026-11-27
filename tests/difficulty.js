// Measures how often random (careless) play gets stuck, per level band. Higher = harder.
const MJ=require('../src/mahjong-core.js');const rnd=MJ.rng(4242);
const bands=[[1,5],[6,15],[16,30],[31,60],[61,100]];
for(const [a,b] of bands){let dead=0,runs=0,tiles=0,open=0,lv=0,layers=0,blocked=0;
 for(let n=a;n<=b;n+=(b-a>20?3:1)){const L=MJ.make('level',n);lv++;tiles+=L.P.length;layers+=Math.max(...L.P.map(p=>p.z))+1;const B0=new MJ.Board(L.P,L.F);open+=B0.matches().length;blocked+=1-B0.frees().length/B0.N;
  for(let k=0;k<20;k++){const B=new MJ.Board(L.P,L.F);for(;;){const m=B.matches();if(!m.length)break;const p=m[Math.floor(rnd()*m.length)];B.remove(p[0]);B.remove(p[1]);}runs++;if(B.left)dead++;}}
 console.log(`levels ${String(a).padStart(3)}-${String(b).padEnd(3)} avg tiles ${Math.round(tiles/lv)}, layers ${(layers/lv).toFixed(1)}, opening matches ${(open/lv).toFixed(1)}, blocked at start ${Math.round(100*blocked/lv)}%, careless play gets stuck ${Math.round(100*dead/runs)}%`);}
