import asyncio
from playwright.async_api import async_playwright
B="http://localhost:8770/"
async def cell(pg,sq):
  return await pg.evaluate("""(sq)=>{const E=GameEngine,pl=+document.getElementById('side').value;const [r,c]=E.rc(sq);const R=pl===1?r:E.rows-1-r,C=pl===1?c:E.cols-1-c;return R*E.cols+C}""",sq)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    ctx=await b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto(B+"chess.html");await pg.wait_for_timeout(300)
    # promotion: old v1 save format (tests migration too): 1.a4 b5 2.axb5 a6 3.bxa6 Bb7 4.a7 Nc6 -> white to play a7xb8 promo
    sq=lambda s:(8-int(s[1]))*16+'abcdefgh'.index(s[0])
    line=["a2a4","b7b5","a4b5","a7a6","b5a6","c8b7","a6a7","g8f6"]
    v1=[[sq(m[:2]),sq(m[2:]),0] for m in line]
    await pg.evaluate("v=>{localStorage.clear();localStorage.setItem('mindgarden_chess_v1',JSON.stringify({schema:1,player:1,difficulty:'novice',moves:v}))}",v1)
    await pg.reload();await pg.wait_for_timeout(500)
    print("v1 migration moves:",await pg.evaluate("MG_GAME.moves.length"),"| level:",await pg.input_value("#level"),"|",await pg.inner_text("#message"))
    await pg.locator("#board .cell").nth(await cell(pg,sq("a7"))).click();await pg.wait_for_timeout(150)
    await pg.locator("#board .cell").nth(await cell(pg,sq("b8"))).click();await pg.wait_for_timeout(200)
    print("promo panel visible:",await pg.is_visible("#promo"))
    await pg.screenshot(path="shots/chess-promo.png")
    await pg.click("[data-promo='2']");await pg.wait_for_timeout(1500)
    print("after promo, piece on b8:",await pg.evaluate(f"MG_GAME.pos.b[{sq('b8')}]"),"(2 = white knight, or captured if computer took it)", "history:",await pg.evaluate("document.getElementById('history').textContent"))
    # game over: fool's mate set-up, computer (black) to move should mate
    fm=[[sq("f2"),sq("f3"),0],[sq("e7"),sq("e5"),0],[sq("g2"),sq("g4"),0]]
    await pg.evaluate("v=>{localStorage.clear();localStorage.setItem('mindgarden_chess_v2',JSON.stringify({schema:2,player:1,level:'advanced',moves:v.map(x=>x[0]|(x[1]<<7))}))}",fm)
    await pg.reload();await pg.wait_for_timeout(3500)
    print("game over:",await pg.inner_text("#status"),"|",await pg.inner_text("#substatus"),"| new btn:",await pg.inner_text("#newBtn"))
    await pg.screenshot(path="shots/chess-over.png")
    # undo after loss returns to player's turn
    await pg.click("#undoBtn");await pg.wait_for_timeout(300);print("after undo:",await pg.inner_text("#status"),await pg.evaluate("MG_GAME.moves.length"))
    # xiangqi: language shared from home page settings
    await pg.evaluate("localStorage.clear();localStorage.setItem('mindgarden-settings',JSON.stringify({lang:'zh'}))")
    await pg.goto(B+"xiangqi.html");await pg.wait_for_timeout(500)
    print("xiangqi lang from home settings:",await pg.inner_text("#title"))
    # tap a horse to see piece help
    await pg.locator("#board .cell").nth(await cell(pg,9*9+1)).click();await pg.wait_for_timeout(200)
    print("piece help:",await pg.inner_text("#message"))
    await pg.screenshot(path="shots/xiangqi-zh-select.png")
    # how to play open
    await pg.click("#howTitle");await pg.wait_for_timeout(200);await pg.screenshot(path="shots/xiangqi-guide.png",full_page=True)
    # undo during thinking
    await pg.select_option("#level","advanced")
    await pg.locator("#board .cell").nth(await cell(pg,7*9+2)).click();await pg.wait_for_timeout(300)
    busy=await pg.inner_text("#status");await pg.click("#undoBtn");await pg.wait_for_timeout(3000)
    print("undo while thinking:",busy,"->",await pg.inner_text("#status"),"moves:",await pg.evaluate("MG_GAME.moves.length"))
    print("errors:",errs);await b.close()
asyncio.run(main())
