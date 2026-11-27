import asyncio
from playwright.async_api import async_playwright
BOT="""(n)=>{const M=MG_TOWER;M.startTower(n,false);M.S.inv=1e12;let digs=0,iters=0;
 // plan with walking AND digging (dig beside, step onto the hole, drop through)
 function plan(S){const p=S.p,L=M.L,left=S.gems.filter(g=>!g.got);const goal=(x,y)=>left.length?left.some(g=>g.x===x&&g.y===y):(x===L.exit.x&&y===L.exit.y);
  const key=(x,y)=>y*L.w+x,prev=new Map([[key(p.x,p.y),null]]),q=[[p.x,p.y]];let qi=0;
  const solid=(x,y)=>{const t=x<0||y<0||x>=L.w||y>=L.h?'#':M.S&&S?gridAt(x,y):'#';return t==='#'||t==='C'||t==='>'||t==='<';};
  function gridAt(x,y){return x<0||y<0||x>=L.w||y>=L.h?'#':M.L.grid&&S.__g?S.__g[y][x]:null}
  while(qi<q.length){const [x,y]=q[qi++];if(goal(x,y)){const acts=[];let k=key(x,y);while(prev.get(k)){const e=prev.get(k);acts.unshift(e.act);k=e.from;}return acts;}
   const ns=M.neighbours(x,y).map(([nx,ny])=>({nx,ny,act:{t:'walk',to:[nx,ny]}}));
   for(const side of [-1,1]){const r=M.digLanding(x,y,side);if(r)ns.push({nx:r[0],ny:r[1],act:{t:'dig',side}});}
   for(const e of ns){const k=key(e.nx,e.ny);if(!prev.has(k)){prev.set(k,{from:key(x,y),act:e.act});q.push([e.nx,e.ny]);}}}
  return null;}
 while(iters++<6000){const S=M.S;if(!S||S.over)break;const p=S.p;
  if(p.t>=1&&!S.path.length){const acts=plan(S);if(!acts){M.tick(30,16);continue;}const a=acts[0];
   if(a.t==='walk'){const path=M.bfs(p.x,p.y,(x,y)=>x===a.to[0]&&y===a.to[1],true);S.path=path||[];}
   else{M.dig(a.side);S.path=[[p.x+a.side,p.y]];digs++;}}
  M.tick(10,16);}
 const S=M.S;return {won:!document.getElementById('win').hidden,iters,digs,seedsLeft:S.gems.filter(g=>!g.got).length};}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path="/usr/bin/google-chrome");errs=[]
    ctx=await b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,device_scale_factor=2);pg=await ctx.new_page()
    pg.on("pageerror",lambda e:errs.append(str(e)))
    await pg.goto("http://localhost:8770/tower.html");await pg.evaluate("localStorage.clear();localStorage.setItem('mindgarden_tower_escape_v1',JSON.stringify({v:2,level:4,unlocked:6}))");await pg.reload();await pg.wait_for_timeout(400)
    print("migrated from old save, next tower:",await pg.inner_text("#playBtn"))
    await pg.screenshot(path="shots/tw-home.png",full_page=True)
    await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300)
    await pg.click("#playBtn");await pg.wait_for_timeout(700);await pg.screenshot(path="shots/tw-t1.png")
    # real tap-to-walk: tap a seed on screen
    tgt=await pg.evaluate("(()=>{const S=MG_TOWER.S,v=S.view,r=document.getElementById('cv').getBoundingClientRect();const p=S.p;const g=S.gems.filter(g=>!g.got).sort((a,b)=>Math.abs(a.x-p.x)+Math.abs(a.y-p.y)-Math.abs(b.x-p.x)-Math.abs(b.y-p.y))[0];return [r.left+v.ox+(g.x+0.5)*v.s,r.top+v.oy+(g.y+0.5)*v.s,g.x,g.y]})()")
    print("tap at seed",tgt[2:],"; on screen:",0<=tgt[0]<=390 and 0<=tgt[1]<=844)
    await pg.mouse.click(tgt[0],tgt[1]);await pg.wait_for_timeout(5000)
    print("after tap-walk:",await pg.inner_text("#seedCount"),"|",await pg.inner_text("#msg"),"| hearts",await pg.inner_text("#hearts"))
    await pg.screenshot(path="shots/tw-walk.png")
    await pg.click("#hintBtn");await pg.wait_for_timeout(300);await pg.screenshot(path="shots/tw-hint.png");print("hint:",await pg.inner_text("#msg"))
    await pg.click("#mapBtn");await pg.wait_for_timeout(300);await pg.screenshot(path="shots/tw-map.png");await pg.click("#mapBtn")
    # does a robot actually catch an idle player? (tower 10, wait 25s of game time)
    caught=await pg.evaluate("(()=>{MG_TOWER.startTower(9,false);MG_TOWER.tick(1600,16);return 3-MG_TOWER.S.hearts})()")
    print("idle player on tower 10: hearts lost in ~25s =",caught)
    # bot completes every tower (invulnerable, fast-forward)
    res=[]
    for n in range(36):
      r=await pg.evaluate(BOT,n);res.append(r)
      if not r['won']:print("tower",n+1,"NOT completed",r)
      await pg.evaluate("document.getElementById('win').hidden=true")
    print("towers completed by bot:",sum(1 for r in res if r['won']),"/ 36 ; towers needing digging:",sum(1 for r in res if r['digs']))
    print("stars saved:",len(await pg.evaluate("MG_TOWER.prog().stars")))
    for lg in ["ms","zh","zt"]:
      await pg.evaluate("document.getElementById('backBtn').click()");await pg.select_option("#lang",lg);await pg.wait_for_timeout(100);print(lg,await pg.inner_text("#title"),"|",await pg.inner_text("#playBtn"))
    print("errors:",errs);await b.close()
asyncio.run(main())
