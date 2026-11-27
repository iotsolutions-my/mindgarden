import asyncio,sys,json
from playwright.async_api import async_playwright
BASE="http://localhost:8770/"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for kind in ["xiangqi","chess"]:
      ctx=await b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=2)
      pg=await ctx.new_page();errs=[]
      pg.on("pageerror",lambda e:errs.append("PAGEERR "+str(e)));pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
      await pg.goto(BASE+kind+".html");await pg.wait_for_timeout(600)
      await pg.screenshot(path=f"/home/claude/mgchess/shots/{kind}-start.png",full_page=True)
      # play 6 moves by tapping: pick a legal move each time from the page's engine, click from and to cells
      for i in range(6):
        await pg.wait_for_function("!document.getElementById('status').classList.contains('busy') && document.getElementById('hintBtn').disabled===false",timeout=15000)
        mv=await pg.evaluate("""()=>{const g=MG_GAME,L=g.pos.legal();const m=L[Math.floor(Math.random()*L.length)];return [m&127,(m>>7)&127]}""")
        # find button index whose aria corresponds: use cellIndex mapping by clicking via evaluate on cells order
        for sq in mv:
          idx=await pg.evaluate("""(sq)=>{const E=GameEngine;const cells=[...document.querySelectorAll('#board .cell')];const player=+document.getElementById('side').value;
            const [r,c]=E.rc(sq);const R=player===1?r:E.rows-1-r,C=player===1?c:E.cols-1-c;return R*E.cols+C}""",sq)
          await pg.locator("#board .cell").nth(idx).click()
          await pg.wait_for_timeout(150)
      await pg.wait_for_function("!document.getElementById('status').classList.contains('busy')",timeout=15000)
      await pg.wait_for_timeout(400)
      print(kind,"moves played:",await pg.evaluate("MG_GAME.moves.length"),"status:",await pg.inner_text("#status"))
      await pg.screenshot(path=f"/home/claude/mgchess/shots/{kind}-mid.png",full_page=False)
      # tap a piece of the player's to show targets + message
      await pg.click("#hintBtn");await pg.wait_for_timeout(1800)
      print(kind,"hint:",await pg.inner_text("#message"))
      await pg.screenshot(path=f"/home/claude/mgchess/shots/{kind}-hint.png")
      # reload keeps game
      n=await pg.evaluate("MG_GAME.moves.length");await pg.reload();await pg.wait_for_timeout(700)
      print(kind,"restored moves:",await pg.evaluate("MG_GAME.moves.length"),"==",n,"|",await pg.inner_text("#message"))
      for lg in ["ms","zh","zt"]:
        await pg.select_option("#lang",lg);await pg.wait_for_timeout(200)
        await pg.screenshot(path=f"/home/claude/mgchess/shots/{kind}-{lg}.png")
        print(kind,lg,await pg.inner_text("#title"),"|",await pg.inner_text("#status"),"|",await pg.inner_text("#history"))
      await pg.select_option("#lang","en")
      # new game confirm
      await pg.click("#newBtn");await pg.wait_for_timeout(200);vis=await pg.is_visible("#confirm");await pg.click("#confirmYes");await pg.wait_for_timeout(300)
      print(kind,"confirm shown:",vis,"moves after new:",await pg.evaluate("MG_GAME.moves.length"))
      # play as black
      await pg.select_option("#side","-1");await pg.wait_for_timeout(3000)
      print(kind,"as black, computer opened:",await pg.evaluate("MG_GAME.moves.length"),await pg.inner_text("#status"))
      await pg.screenshot(path=f"/home/claude/mgchess/shots/{kind}-black.png")
      print(kind,"errors:",errs)
      await ctx.close()
    await b.close()
asyncio.run(main())
