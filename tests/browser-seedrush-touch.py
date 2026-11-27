import asyncio
from playwright.async_api import async_playwright
async def swipe(pg,x0,y0,x1,y1):
  # real touch-style pointer events (pointerType touch)
  await pg.evaluate("""([x0,y0,x1,y1])=>{const el=document.elementFromPoint(x0,y0);const ev=(t,x,y,tg)=>tg.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:7,pointerType:'touch',clientX:x,clientY:y,isPrimary:true}));
   ev('pointerdown',x0,y0,el);for(let k=1;k<=6;k++)ev('pointermove',x0+(x1-x0)*k/6,y0+(y1-y0)*k/6,el);ev('pointerup',x1,y1,el);}""",[x0,y0,x1,y1])
async def tap(pg,x,y):await swipe(pg,x,y,x,y)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True,is_mobile=True);pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8770/seedrush.html");await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300)
    await pg.click("#playBtn");await pg.wait_for_timeout(400);print('hint:',await pg.text_content('#introBody .hint'))
    await pg.click("#introGo");await pg.wait_for_timeout(1800);await pg.evaluate("MG_SEED.S.freezeUntil=1e12;MG_SEED.S.readyUntil=0")
    W,H=await pg.evaluate("[MG_SEED.L.W,MG_SEED.L.H]")
    async def txy(tx,ty):
      return await pg.evaluate(f"(()=>{{const c=document.getElementById('cv').getBoundingClientRect(),L=MG_SEED.L,TS=Math.floor(Math.min(c.width/L.W,c.height/L.H));return [c.left+Math.floor((c.width-TS*L.W)/2)+({tx}+.5)*TS,c.top+Math.floor((c.height-TS*L.H)/2)+({ty}+.5)*TS]}})()")
    # 1. tap: goes there, then keeps running
    x,y=await txy(1,1);await tap(pg,x,y);g=await pg.evaluate("MG_SEED.S.p.goal");print('tap set goal:',g==W+1)
    for _ in range(200):
      await pg.evaluate("MG_SEED.update(5,16)")
      if await pg.evaluate("MG_SEED.S.p.goal")==-1:break
    print('reached goal at',await pg.evaluate("[MG_SEED.S.p.x,MG_SEED.S.p.y]"),'keeps a direction (want>=0):',await pg.evaluate("MG_SEED.S.p.want")>=0)
    # 2. swipe below the maze (between maze and the arrow pad) changes direction
    pad=await pg.locator('.pad').bounding_box();cvb=await pg.locator('#cv').bounding_box()
    sy=pad['y']-12 if pad['y']-12>cvb['y']+cvb['height'] else pad['y']+pad['height']+8
    el=await pg.evaluate(f"document.elementFromPoint(40,{sy}).id||document.elementFromPoint(40,{sy}).className")
    await swipe(pg,60,sy,60+80,sy);print('swipe right below the maze (on',repr(el),') -> want',await pg.evaluate("MG_SEED.S.p.want"),'(1=right)')
    await swipe(pg,200,sy,200,sy-80);print('swipe up -> want',await pg.evaluate("MG_SEED.S.p.want"),'(0=up)')
    # 3. late turn grace: just past a junction, a turn still happens at that junction
    r=await pg.evaluate("""()=>{const G=MG_SEED,S=G.S,L=G.L,p=S.p;for(let y=1;y<L.H-1;y++)for(let x=1;x<L.W-1;x++){if(!G.step(x,y,1)||!G.step(x,y,0))continue;
       const s=G.step(x,y,1);if(G.step(s[0],s[1],0)||L.tele.has(s[1]*L.W+s[0]))continue;p.x=x;p.y=y;p.dir=1;p.t=0.25;p.moving=true;p.goal=-1;p.want=1;G.want(0);return {at:[x,y],dir:p.dir,t:p.t,x:p.x,y:p.y};}return null}""")
    print('late turn (expect dir 0 at the junction):',r)
    r2=await pg.evaluate("""()=>{const G=MG_SEED,S=G.S,L=G.L,p=S.p;for(let y=1;y<L.H-1;y++)for(let x=1;x<L.W-1;x++){if(!G.step(x,y,1)||!G.step(x,y,0))continue;const s=G.step(x,y,1);if(!G.step(s[0],s[1],0))continue;p.x=x;p.y=y;p.dir=1;p.t=0.25;p.moving=true;p.goal=-1;p.want=1;G.want(0);return {dir:p.dir,want:p.want,t:p.t};}return null}""")
    print('early swipe for the next corner stays queued (dir 1, want 0):',r2)
    print('touch slows robots:',await pg.evaluate("MG_SEED.touch"))
    print('errors',errs);await b.close()
asyncio.run(main())
