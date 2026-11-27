import asyncio,sys
from playwright.async_api import async_playwright
BOT="""(args)=>{const [n,speed]=args;const M=MG_TOWER;if(speed)M.prog().speed=speed;M.startTower(n,false);let iters=0,waits=0;const CAREFUL=args[2];
 function plan(S){const p=S.p,L=M.L,left=S.gems.filter(g=>!g.got);const goal=(x,y)=>left.length?left.some(g=>g.x===x&&g.y===y):(x===L.exit.x&&y===L.exit.y);
  const key=(x,y)=>y*L.w+x,prev=new Map([[key(p.x,p.y),null]]),q=[[p.x,p.y]];let qi=0;
  while(qi<q.length){const [x,y]=q[qi++];if(goal(x,y)){const acts=[];let k=key(x,y);while(prev.get(k)){const e=prev.get(k);acts.unshift(e.act);k=e.from;}return acts;}
   const ns=M.neighbours(x,y).map(([nx,ny])=>({nx,ny,act:{t:'walk',to:[nx,ny]}}));
   for(const side of [-1,1]){const r=M.digLanding(x,y,side);if(r)ns.push({nx:r[0],ny:r[1],act:{t:'dig',side}});}
   for(const e of ns){const k=key(e.nx,e.ny);if(!prev.has(k)){prev.set(k,{from:key(x,y),act:e.act});q.push([e.nx,e.ny]);}}}
  return null;}
 while(iters++<40000){const S=M.S;if(!S||S.over)break;const p=S.p;
  if(CAREFUL&&p.t>=1&&S.path.length){const nx=S.path[0][0],ny=S.path[0][1];const lp=(a,b,t)=>a+(b-a)*t;
    const danger=[...S.guards.filter(g=>!g.trapped),...S.rocks].some(a=>{const ax=lp(a.fx,a.x,a.t),ay=lp(a.fy,a.y,a.t);return Math.abs(ay-ny)<0.5&&Math.abs(ax-nx)<=2.2&&Math.abs(ax-nx)<Math.abs(ax-p.x)+0.01;});
    if(danger){waits++;S.hearts=3;M.tick(6,16);continue;}}
  if(p.t>=1&&!S.path.length){const acts=plan(S);if(!acts){M.tick(30,16);continue;}const a=acts[0];
   if(a.t==='walk'){const path=M.bfs(p.x,p.y,(x,y)=>x===a.to[0]&&y===a.to[1],true);S.path=path?path.slice(0,1):[];}else{M.dig(a.side);S.path=[[p.x+a.side,p.y]];}}
  S.hearts=3;M.tick(4,16);}
 const S=M.S;return {won:!document.getElementById('win').hidden,hits:S.lost};}"""
async def run(pg,url,speed,careful=True):
  await pg.goto(url);await pg.wait_for_timeout(300);tot=[];
  for n in range(36):
    r=await pg.evaluate(BOT,[n,speed,careful]);tot.append(r['hits'] if r['won'] else 99);await pg.evaluate("document.getElementById('win').hidden=true")
  return tot
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":844})
    for name,url,sp in [("previous version","http://localhost:8770/tower-prev.html",None),("new · Normal","http://localhost:8770/tower.html","normal"),("new · Gentle","http://localhost:8770/tower.html","gentle")]:
      t=await run(pg,url,sp);bands=[(0,6),(6,12),(12,24),(24,36)]
      print(f"{name:17s}","  ".join(f"towers {a+1}-{b}: {sum(t[a:b])/(b-a):.1f} hits" for a,b in bands),"| towers with 0 hits:",sum(1 for x in t if x==0),"| not finished:",sum(1 for x in t if x==99))
    await b.close()
asyncio.run(main())
