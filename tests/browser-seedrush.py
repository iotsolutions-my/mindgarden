import asyncio
from playwright.async_api import async_playwright
BOT="""(args)=>{const [kind,id,immune]=args;const G=MG_SEED;G.startLevel(kind,id);G.go();let S=G.S,L=G.L;let iters=0,maxPack=0,spotted=0;
 function nextDir(){const p=S.p,W=L.W;let sx=p.x,sy=p.y;if(p.moving){const D=MazeGen.DIRS[p.dir];sx=(p.x+D[0]+W)%W;sy=p.y+D[1];}let start=sy*W+sx;if(L.tele.has(start)&&!(p.justTele&&!p.moving))start=L.tele.get(start);if((S.seeds.has(start)||S.flowers.has(start))&&p.moving)return null;const prev=new Map([[start,-1]]);const q=[start];let qi=0;
  while(qi<q.length){const u=q[qi++];if(u!==start&&(S.seeds.has(u)||S.flowers.has(u))){let k=u,d=-1;while(prev.get(k)!==start&&prev.get(k)!==-1){k=prev.get(k);}return firstDir.get(k);}
   const x=u%W,y=(u/W)|0;for(let d=0;d<4;d++){const s=MazeGen.step(L,x,y,d,{});if(!s)continue;let v=s[1]*W+s[0];if(L.tele.has(v))v=L.tele.get(v);if(!prev.has(v)){prev.set(v,u);if(u===start)firstDir.set(v,d);q.push(v);}}}
  return null;}
 const firstDir=new Map();
 while(iters++<20000&&!S.over){if(immune)S.p.safeUntil=1e15;
  {firstDir.clear();const d=nextDir();const p=S.p;if(d!=null&&(d!==(p.dir+2)%4||!p.moving||p.justTele))G.want(d);}
  G.update(3,16);const pack=S.robots.filter(r=>r.mode==='chase'&&!r.eyes).length;maxPack=Math.max(maxPack,pack);}
 return {won:!document.getElementById('win').hidden,left:S.seeds.size+S.flowers.size,secs:Math.round(S.clock/1000),maxPack,limit:L.params.maxPack,robots:L.params.robots,lives:S.lives,stars:S.result?S.result.stars:0};}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True);pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8770/seedrush.html");await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300)
    await pg.screenshot(path="shots/sr-home.png",full_page=True)
    await pg.click("#playBtn");await pg.wait_for_timeout(400);await pg.screenshot(path="shots/sr-intro.png")
    await pg.click("#introGo");await pg.wait_for_timeout(2600);await pg.screenshot(path="shots/sr-l1.png")
    # swipe on the maze
    box=await pg.locator("#cv").bounding_box();await pg.mouse.move(box['x']+200,box['y']+300);await pg.mouse.down();await pg.mouse.move(box['x']+120,box['y']+300,steps=5);await pg.mouse.up()
    print("drag on maze -> ladybird has a goal:",await pg.evaluate("MG_SEED.S.p.goal")>=0)
    res=[];bad=[]
    for n in range(1,101):
      r=await pg.evaluate(BOT,["level",n,True]);res.append(r)
      if not r['won']:bad.append((n,r))
      if r['maxPack']>r['limit']:bad.append((n,'pack too big',r))
      await pg.evaluate("document.getElementById('win').hidden=true")
    print("levels cleared by immune bot:",sum(1 for r in res if r['won']),"/ 100")
    print("largest chasing pack seen:",max(r['maxPack'] for r in res),"| pack limit respected everywhere:",all(r['maxPack']<=r['limit'] for r in res))
    print("avg seconds to clear: L1-10",round(sum(r['secs'] for r in res[:10])/10),"L41-50",round(sum(r['secs'] for r in res[40:50])/10),"L91-100",round(sum(r['secs'] for r in res[90:])/10))
    for x in bad[:6]:print("PROBLEM",x)
    d=await pg.evaluate(BOT,["daily",20261201,True]);print("daily cleared:",d['won'])
    # a NON-immune bot that ignores robots: how often does it get caught?
    caught=[];
    for n in [1,5,15,30,50,80]:
      r=await pg.evaluate(BOT,["level",n,False]);caught.append((n,3-max(0,r['lives']) if r['won'] else 'lost all',r['won']))
      await pg.evaluate("for(const id of ['win','lose'])document.getElementById(id).hidden=true")
    print("careless bot (never dodges) — lives lost per level:",caught)
    print("errors:",errs);await b.close()
asyncio.run(main())
