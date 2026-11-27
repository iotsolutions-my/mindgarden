import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True,is_mobile=True);pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8770/seedrush.html");await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300)
    await pg.click("#playBtn");await pg.wait_for_timeout(400);print('hint:',await pg.text_content('#introBody .hint'))
    await pg.click("#introGo");await pg.wait_for_timeout(1800)
    await pg.evaluate("MG_SEED.S.freezeUntil=1e12;MG_SEED.S.readyUntil=0")
    box=await pg.locator("#cv").bounding_box()
    # pick far reachable targets: corners of the maze
    async def tile_xy(tx,ty):
      return await pg.evaluate(f"(()=>{{const c=document.getElementById('cv').getBoundingClientRect();const OX=(c.width-Math.floor(Math.min(c.width/MG_SEED.L.W,c.height/MG_SEED.L.H))*MG_SEED.L.W)/2;const TS=Math.floor(Math.min(c.width/MG_SEED.L.W,c.height/MG_SEED.L.H));const OY=Math.floor((c.height-TS*MG_SEED.L.H)/2);return [c.left+Math.floor(OX)+({tx}+.5)*TS,c.top+OY+({ty}+.5)*TS]}})()")
    W,H=await pg.evaluate("[MG_SEED.L.W,MG_SEED.L.H]")
    for (tx,ty) in [(1,1),(W-2,H-2),(W-2,1),(1,H-2)]:
      x,y=await tile_xy(tx,ty);await pg.touchscreen.tap(x,y)
      goal=await pg.evaluate("MG_SEED.S.p.goal");gx,gy=goal%W,goal//W
      await pg.evaluate("MG_SEED.update(900,16)")
      pos=await pg.evaluate("[MG_SEED.S.p.x,MG_SEED.S.p.y,MG_SEED.S.p.goal,MG_SEED.S.p.moving]")
      print(f'tap ({tx},{ty}) goal ({gx},{gy}) -> ladybird at {pos[:2]} goal cleared={pos[2]==-1} stopped={not pos[3]}')
    # tap on a hedge (wall): goal snaps to nearest path tile
    x,y=await tile_xy(0,5);await pg.touchscreen.tap(x,y);print('tap on hedge -> goal tile walkable:',await pg.evaluate("(()=>{const g=MG_SEED.S.p.goal;return g>=0&&MG_SEED.L.G[(g/MG_SEED.L.W)|0][g%MG_SEED.L.W]!=='#'})()"))
    # hold and drag: goal follows the finger
    x0,y0=await tile_xy(1,H-2);x1,y1=await tile_xy(W-2,H-2)
    await pg.mouse.move(x0,y0);await pg.mouse.down();g1=await pg.evaluate("MG_SEED.S.p.goal");await pg.mouse.move(x1,y1,steps=8);g2=await pg.evaluate("MG_SEED.S.p.goal");await pg.mouse.up()
    print('drag goal moved:',g1!=g2,(g1%W,g1//W),'->',(g2%W,g2//W))
    # arrow button cancels tap goal
    await pg.click('#bUp');print('arrow cancels goal:',await pg.evaluate("MG_SEED.S.p.goal")==-1)
    await pg.screenshot(path='shots/sr-tap.png')
    print('errors',errs);await b.close()
asyncio.run(main())
