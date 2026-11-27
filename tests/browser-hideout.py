import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2);pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8770/seedrush.html");await pg.wait_for_timeout(300)
    r=await pg.evaluate("""(()=>{const G=MG_SEED;G.startLevel('level',40);G.go();const S=G.S,L=G.L,W=L.W;S.p.safeUntil=1e15;
      let t=0,g1=0;while(!S.shed&&g1++<600){G.update(10,16);t+=160;}if(!S.shed)return {noShed:true,clock:S.clock,over:S.over,state:S.state};
      const first=S.shed&&{x:S.shed.i%W,y:(S.shed.i/W)|0},appearedAt=Math.round(S.clock/1000);
      // make robots chase: put the player near one, then walk into the shed
      const r0=S.robots.find(r=>r.mode==='patrol');S.p.x=r0.x;S.p.y=r0.y;S.p.t=0;S.p.moving=false;G.update(20,16);
      const chasingBefore=S.robots.filter(r=>r.mode==='chase').length;
      // stand next to the shed and step in
      let entered=false;for(let d=0;d<4;d++){const D=MazeGen.DIRS[d];const nx=first.x-D[0],ny=first.y-D[1];if(G.step(nx,ny,d)&&G.step(nx,ny,d)[0]===first.x){S.p.x=nx;S.p.y=ny;S.p.t=0;S.p.moving=false;S.p.dir=d;G.want(d);entered=true;break;}}
      G.update(30,16);const hidden=S.clock<S.hidden,chasingWhileHidden=S.robots.filter(r=>r.mode==='chase').length;
      const robotsInShed=S.robots.some(r=>r.x===first.x&&r.y===first.y);
            const t0=S.clock;let g2=0;while(S.shed&&S.clock-t0<12000&&g2++<400){G.update(5,16);}const hideLasted=Math.round((S.clock-t0)/1000);
      const goneNow=!S.shed;let t1=S.clock,g3=0;while(!S.shed&&S.clock-t1<200000&&g3++<1000){G.update(20,16);}
      const second=S.shed&&{x:S.shed.i%W,y:(S.shed.i/W)|0};
      return {appearedAt,first,chasingBefore,entered,hidden,chasingWhileHidden,robotsInShed,hideLasted,goneNow,reappearAfter:Math.round((S.clock-t1)/1000),second,moved:second&&(second.x!==first.x||second.y!==first.y)};})()""")
    print(r)
    await pg.evaluate("MG_SEED.startLevel('level',40)");await pg.wait_for_timeout(300);await pg.screenshot(path="shots/sr-intro40.png")
    await pg.evaluate("MG_SEED.go()");await pg.evaluate("(()=>{const G=MG_SEED,S=G.S;S.p.safeUntil=1e15;G.update(1500,16);})()");await pg.wait_for_timeout(200);await pg.screenshot(path="shots/sr-l40.png")
    await pg.evaluate("(()=>{MG_SEED.startLevel('level',37);MG_SEED.go();const S=MG_SEED.S;S.p.safeUntil=1e15;MG_SEED.update(800,16);S.scaredUntil=S.clock+5000;})()");await pg.wait_for_timeout(250);await pg.screenshot(path="shots/sr-l37.png")
    print("errors",errs);await b.close()
asyncio.run(main())
