import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");pg=await b.new_page(viewport={"width":390,"height":780},device_scale_factor=2);errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8770/mahjong.html");await pg.evaluate("localStorage.clear();localStorage.setItem('mindgarden-mahjong-v3',JSON.stringify({schema:3,unlocked:14,stars:{1:3,2:3,3:2,4:3,5:1,6:2,7:3,8:3,9:2,10:3,11:3,12:2,13:1},daily:{streak:3,last:0,best:3}}))");await pg.reload();await pg.wait_for_timeout(400)
    await pg.screenshot(path="shots/mj4-home.png",full_page=True)
    found=False
    for attempt in range(25):
      await pg.evaluate("MG_MAHJONG.startGame('level',40,false)");await pg.wait_for_timeout(200)
      for k in range(30):
        # careless move, preferring pairs that are NOT on the known winning path
        pr=await pg.evaluate("(()=>{const G=MG_MAHJONG.G,m=G.B.matches();if(!m.length)return null;const on=new Set(G.sol?G.sol.map(p=>p.slice().sort().join()):[]);const off=m.filter(p=>!on.has(p.slice().sort().join()));const L=off.length?off:m;return L[Math.floor(Math.random()*L.length)]})()")
        if not pr:break
        for c in pr: await pg.evaluate(f"MG_MAHJONG.tap({c})")
        await pg.wait_for_timeout(300)
        dead=await pg.evaluate("(()=>{const G=MG_MAHJONG.G,B=new MJ.Board(G.P,G.F);for(let i=0;i<B.N;i++)if(!G.B.alive[i])B.remove(i);return MJ.solvable(B,300000)})()")
        if dead is False:
          await pg.wait_for_timeout(3000);found=True;break
      if found:break
    vis=await pg.evaluate("document.getElementById('msg').classList.contains('alert')");print("position is a dead end; notice shown:",vis,"|",await pg.inner_text("#msg"))
    fit=await pg.evaluate("(()=>{const b=document.getElementById('board').getBoundingClientRect(),s=document.getElementById('stage').getBoundingClientRect();return b.top>=s.top-1&&b.bottom<=s.bottom+1&&b.left>=s.left-1&&b.right<=s.right+1})()");print("board fits inside its area:",fit)
    await pg.screenshot(path="shots/mj4-warn.png")
    if vis:
      import re
      n=int(re.search(r"(\d+)×",await pg.inner_text("#msg")).group(1))
      for k in range(n): await pg.click("#undoBtn");await pg.wait_for_timeout(150)
      await pg.wait_for_timeout(1500);await pg.wait_for_timeout(2500)
      ok=await pg.evaluate("(()=>{const G=MG_MAHJONG.G,B=new MJ.Board(G.P,G.F);for(let i=0;i<B.N;i++)if(!G.B.alive[i])B.remove(i);return MJ.solvable(B,300000)})()")
      print("after",n,"x Undo: clearable again =",ok,"| notice gone =",not await pg.evaluate("document.getElementById('msg').classList.contains('alert')"))
      await pg.click("#hintBtn");await pg.wait_for_timeout(2500);print("hint now:",await pg.inner_text("#msg"))
    print("errors",errs);await b.close()
asyncio.run(main())
