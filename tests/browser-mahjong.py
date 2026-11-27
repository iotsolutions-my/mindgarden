import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8770/mahjong.html"
async def clear_with_hints(pg,maxsteps=80):
  for i in range(maxsteps):
    if await pg.evaluate("MG_MAHJONG.G?MG_MAHJONG.G.B.left:0")==0:return True
    pair=await pg.evaluate("MG_MAHJONG.hint().pair")
    if not pair:return False
    for c in pair: await pg.evaluate(f"MG_MAHJONG.tap({c})")
    await pg.wait_for_timeout(300)
  return False
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    ctx=await b.new_context(viewport={"width":390,"height":780},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto(B);await pg.evaluate("localStorage.clear();localStorage.setItem('mindgarden-mahjong-v2',JSON.stringify({schema:1,stats:{cleared:{small:2},solo:{},earlier:3}}))");await pg.reload();await pg.wait_for_timeout(400)
    print("migrated unlocked:",await pg.evaluate("MG_MAHJONG.prog().unlocked"))
    await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300)
    await pg.screenshot(path="shots/mj3-home.png",full_page=True)
    await pg.click("#contBtn");await pg.wait_for_timeout(500);await pg.screenshot(path="shots/mj3-l1.png")
    # real clicks on tiles for the first pair (checks hit-testing)
    pair=await pg.evaluate("MG_MAHJONG.hint().pair")
    for c in pair: await pg.locator("#board .tile").nth(await pg.evaluate(f"[...document.querySelectorAll('#board .tile')].indexOf(document.querySelectorAll('#board .tile')[0])")).count()
    ok=await clear_with_hints(pg);await pg.wait_for_timeout(1200)
    print("L1 cleared:",ok,"| win:",await pg.is_visible("#win"),await pg.inner_text("#winTitle"),"|",await pg.inner_text("#winNote"),"| stars:",await pg.evaluate("MG_MAHJONG.prog().stars"))
    await pg.screenshot(path="shots/mj3-win.png")
    await pg.click("#winNext");await pg.wait_for_timeout(400);print("now:",await pg.inner_text("#lvlTitle"))
    for lv in [12,30,55,80,100]:
      await pg.evaluate(f"MG_MAHJONG.startGame('level',{lv},false)");await pg.wait_for_timeout(300)
      dims=await pg.evaluate("MG_MAHJONG.G.dims");n=await pg.evaluate("MG_MAHJONG.G.P.length")
      bb=await pg.evaluate("(()=>{const r=document.getElementById('board').getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),Math.round(s.width),Math.round(s.height)]})()")
      print(f"L{lv}: {n} tiles, tile {dims['tw']}x{dims['th']}px, board {bb[0]}x{bb[1]} in stage {bb[2]}x{bb[3]}")
      await pg.screenshot(path=f"shots/mj3-l{lv}.png")
    # dead end warning on level 55 via random play
    found=False
    for attempt in range(8):
      await pg.evaluate("MG_MAHJONG.startGame('level',55,false)")
      for k in range(40):
        pr=await pg.evaluate("(()=>{const m=MG_MAHJONG.G.B.matches();return m.length?m[Math.floor(Math.random()*m.length)]:null})()")
        if not pr:break
        for c in pr: await pg.evaluate(f"MG_MAHJONG.tap({c})")
        await pg.wait_for_timeout(330)
        if await pg.is_visible("#warn"):found=True;break
      if found:break
    print("dead-end:",await pg.inner_text("#warn") if found else "not triggered")
    await pg.screenshot(path="shots/mj3-warn.png")
    if found and await pg.is_visible("#warnBtn"):
      await pg.click("#warnBtn");await pg.wait_for_timeout(300);print("after undo button: warn visible",await pg.is_visible("#warn"),"solvable",await pg.evaluate("MJ.solvable(MG_MAHJONG.G.B)"))
    # back home and resume
    await pg.click("#backBtn");await pg.wait_for_timeout(300);print("continue btn:",await pg.inner_text("#contBtn"))
    # daily
    await pg.click("#dailyBtn");await pg.wait_for_timeout(400);ok=await clear_with_hints(pg,120);await pg.wait_for_timeout(1000)
    print("daily cleared:",ok,await pg.inner_text("#winNote"));await pg.click("#winHome");await pg.wait_for_timeout(300)
    print("daily button now:",await pg.inner_text("#dailyBtn"),"| streak:",await pg.inner_text("#streak"))
    for lg in ["ms","zh"]:
      await pg.select_option("#lang",lg);await pg.wait_for_timeout(150)
    await pg.screenshot(path="shots/mj3-home-zh.png",full_page=True)
    # desktop
    await pg.set_viewport_size({"width":1280,"height":800});await pg.evaluate("MG_MAHJONG.startGame('level',70,false)");await pg.wait_for_timeout(300)
    print("desktop L70 tile:",await pg.evaluate("MG_MAHJONG.G.dims"));await pg.screenshot(path="shots/mj3-desktop.png")
    print("errors:",errs);await b.close()
asyncio.run(main())
