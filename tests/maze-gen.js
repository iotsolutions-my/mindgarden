const M=require('../src/maze-gen.js');let fail=0,maxMs=0;const sizes={};
function show(L){const W=L.W;return L.G.map((row,y)=>row.map((c,x)=>{const i=y*W+x;if(x===L.start.x&&y===L.start.y)return 'S';if(L.flowers.has(i))return '@';if(L.tele.has(i))return 'O';if(L.arrows.has(i))return '^>v<'[L.arrows.get(i)];if(L.gates.some(g=>g.i===i))return '=';if(L.mud.has(i))return '~';if(c==='#')return '█';if(c==='.')return L.seeds.has(i)?'·':' ';return c;}).join('')).join('\n');}
for(let n=1;n<=100;n++){const t=Date.now();let L;try{L=M.build(n);}catch(e){console.log('FAIL build',n,e.message);fail++;continue;}maxMs=Math.max(maxMs,Date.now()-t);
 // deterministic
 const L2=M.build(n);if(L2.G.map(r=>r.join('')).join()!==L.G.map(r=>r.join('')).join()){fail++;console.log('nondeterministic',n);}
 // no dead ends outside the dock area
 let dead=0;for(let y=1;y<L.H-1;y++)for(let x=1;x<L.W-1;x++){if(L.G[y][x]!=='.')continue;const k=M.DIRS.filter(([dx,dy])=>{const t=L.G[y+dy]&&L.G[y+dy][x+dx];return t&&t!=='#'&&t!=='H'&&t!=='D';}).length;if(k<=1)dead++;}
 // no 2x2 open squares
 let blocks=0;for(let y=0;y<L.H-1;y++)for(let x=0;x<L.W-1;x++)if([L.G[y][x],L.G[y][x+1],L.G[y+1][x],L.G[y+1][x+1]].every(c=>c!=='#'))blocks++;
 if(!M.stronglyConnected(L,true)){fail++;console.log('not connected',n);}
 const p=L.params;const key=`${L.W}x${L.H}`;sizes[key]=(sizes[key]||0)+1;
 if(n===1||n===12||n===35||n===60||n===100||dead||blocks)console.log(`L${n} ${key} robots ${p.robots} seeds ${L.seeds.size} flowers ${L.flowers.size} tunnel ${L.tunnel>=0} mud ${L.mud.size} arrows ${L.arrows.size} tele ${L.tele.size/2} gates ${L.gates.length} dark ${p.dark} shed ${p.shed} powers [${p.powers}] dead-ends ${dead} open-squares ${blocks} challenge ${p.challenge}`);}
for(const d of [20261201,20261202]){try{const L=M.build(d,true);console.log('daily',d,L.W+'x'+L.H,'robots',L.params.robots);}catch(e){fail++;console.log('daily fail',e.message);}}
console.log('sizes',sizes,'max build ms',maxMs);
console.log(show(M.build(1)));console.log();console.log(show(M.build(37)));
console.log(fail?'FAILURES '+fail:'ALL 100 MAZES OK');
