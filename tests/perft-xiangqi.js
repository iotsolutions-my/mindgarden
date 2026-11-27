const E=require('../src/xiangqi-engine.js');
function perft(p,d){if(!d)return 1;const ms=[];p.gen(ms,false);let n=0;for(const m of ms){if(p.make(m)){n+=d===1?1:perft(p,d-1);p.unmake();}}return n}
const p=new E.Position();const exp=[44,1920,79666,3290240];let fail=0;
for(let d=1;d<=4;d++){const t=Date.now(),n=perft(p,d);if(n!==exp[d-1])fail++;console.log(n===exp[d-1]?'PASS':'FAIL','xiangqi start d'+d,n,exp[d-1],(Date.now()-t)+'ms');}
// differential test against the old (perft-verified) rules engine on random games
const old=require('./legacy/engines.js').MGXiangqi;
let positions=0;
for(let g=0;g<400;g++){let s=old.init();const q=new E.Position();
 for(let ply=0;ply<160;ply++){const om=old.legal(s).map(m=>m.f+','+m.to).sort();const nm=q.legal().map(m=>E.mFrom(m)+','+E.mTo(m)).sort();positions++;
  if(om.join()!==nm.join()){fail++;console.log('DIFF',g,ply,om.length,nm.length,om.filter(x=>!nm.includes(x)),nm.filter(x=>!om.includes(x)));break;}
  const oc=old.attacked(s,s.t),nc=q.inCheck();if(oc!==nc){fail++;console.log('CHECK DIFF',g,ply);break;}
  if(!om.length)break;const pick=om[Math.floor(Math.random()*om.length)].split(',').map(Number);
  s=old.put(s,old.legal(s).find(m=>m.f===pick[0]&&m.to===pick[1]));q.play(E.mk(pick[0],pick[1]));}}
console.log('differential positions',positions,fail?'FAILURES '+fail:'ALL MATCH');process.exit(fail?1:0);
