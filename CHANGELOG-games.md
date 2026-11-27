# Chess & Chinese Chess — v3.13.0

## Game pages 3.20.4
- Link previews: absolute og:image URL, og:url, canonical link and image alt text on Chess, Xiangqi, Mahjong Garden, Tower and Seed Rush. No gameplay changes.

## Seed Rush 3.20.3
- Swipe anywhere on the game screen to turn, including the space below the maze, so your thumb no longer hides the ladybird. Turns fire while your finger is still moving, and several swipes can be chained in one drag.
- Corner assist: a swipe made a moment too late, just after passing a corner, still turns at that corner. A swipe made early is remembered for the next corner.
- Tap to go: the ladybird keeps running after it reaches the tapped spot instead of stopping in front of robots. "Hold to follow" is replaced by swiping.
- On touch screens the robots move 12% slower.
- Catching is slightly more forgiving: a robot must be a little closer to catch you.
- Intro tip and "How to play" updated in all four languages.

## Seed Rush 3.20.2
- Tap to go: tap any spot on the maze and the ladybird walks there by itself along the shortest path, then stops. A pulsing red ring marks the destination.
- Hold to follow: keep a finger on the maze and the ladybird follows it as you move.
- Tapping a hedge picks the nearest path the ladybird can reach. The route is re-planned at every step, so it copes with gates that open and close.
- The arrow keys and arrow buttons still work and cancel a tap destination.
- Intro tip and "How to play" updated in all four languages.

## Seed Rush 3.20.1
- The seed counter now shows a label: "🌱 Seeds left: N" in all four languages.

## New
- New computer opponent for both games: iterative-deepening alpha-beta search with quiescence search,
  transposition table, check extensions and proper evaluation (piece-square tables, king safety, endgame play).
- Runs in a background Web Worker, so the page never freezes while the computer thinks (falls back to the main thread if Workers are unavailable).
- Three levels: Relaxed (makes mistakes, varies its play), Steady, Strong (up to ~2.4 s per move).
- Finishes won games instead of shuffling: avoids repetition when ahead, drives towards checkmate.
- Chinese Chess board redrawn: pieces on line crossings, river (楚河 漢界), palace diagonals, position marks.
- Tap a piece to see its name and how it moves; illustrated piece guide in "How to play".
- Hints highlight the suggested move on the board. Undo works even while the computer is thinking.
- Captured pieces shown above and below the board; check is highlighted on the King/General.
- Move history in standard notation (SAN for chess; 炮二平五 style in Chinese, WXF letters in English/BM).
- Chinese pieces use simplified characters (帅 马 车) in 简体中文 and traditional (帥 傌 俥) otherwise.

## Fixed
- Chinese Chess froze on "Computer thinking…" whenever a checkmate appeared in the search (missing `checked()`).
- Chinese Chess never showed "Check!".
- Game-over messages were English-only; Traditional Chinese "New game" confirmation was blank.
- Language was not shared with the home page (now reads/writes `mindgarden-settings`).
- Repetition and move-limit rules: chess threefold repetition and 50-move rule end the game;
  Chinese Chess threefold repetition is a draw, perpetual check loses, 60 moves without capture is a draw.
- Native `confirm()` dialogs replaced with in-page confirmation.

## Compatibility
- Saved games from the previous version (`mindgarden_chess_v1` / `mindgarden_xiangqi_v1`) are migrated automatically.
- Each page is now dedicated to one game and links to the other.

# Mahjong Garden — v3.13.0

## New
- Real mahjong tiles drawn as crisp SVG: Characters (萬) 1–9, Dots 1–9, Bamboo 1–9, four Winds, three Dragons, Flowers and Seasons.
- Four board sizes you choose yourself: Small 40 · Medium 56 · Large 68 · Expert 84 tiles (new players start on Small).
- Free tiles are bright, blocked tiles are greyed; a small number shows how many tiles are stacked in a spot.
- Smart hint: always suggests a pair that still lets you clear the whole board.
- Early dead-end warning: as soon as the board can no longer be cleared, it tells you exactly how many Undos get you back on track.
- Rearrange always produces a layout that can be cleared. Undo, Restart and New board; matched tiles fade out; wrong taps shake gently.
- "My garden" records boards cleared per size and clears without help (counts from the previous version are kept).
- Cleaner screen: the board starts near the top; long explanations moved into "How to play".

## Fixed
- Hints could lead straight into a dead end; "stuck" was only detected when no matches were left at all.
- Traditional Chinese explanation text did not match the other languages.
- Language is now shared with the home page in both directions.


# Mahjong Garden — v3.14.0

## New
- 100 levels in 10 flower chapters (Jasmine Path → Lily Lake). Each level is always the same board and always solvable.
- One board that fills the screen: every level is scaled to the biggest size that fits (extra-large tiles on early levels).
- Vita-style stacking: 3D tile stacks with half-offset upper layers, on 27 shapes (heart, butterfly, pagoda, turtle, lotus, castle and more).
- Gentle difficulty curve: level 1 has 18 tiles on one layer; by level 100 about 100 tiles on up to 5 layers, with trickier pairings.
- Stars: 3 stars without Hint/Undo/Shuffle/Restart, 2 stars with up to 3 helps, 1 star otherwise.
- Daily puzzle (same for everyone that day) with a day streak 🔥.
- My garden grows with every star — seven garden stages from Seedling to Master gardener.
- Big "Continue" button resumes exactly where you left off. Petal celebration when a board is cleared.
- Dead-end warning with a one-tap "Undo n" button; "No more matches" offers Shuffle or Undo.
- Players of earlier versions start further ahead (levels unlocked from their earlier clears).


# Mahjong Garden — v3.15.0

## Harder
- Bigger boards from level 1 (32 tiles, 2 layers) up to about 118 tiles on up to 5 layers by level 100.
- More identical tiles (as in real mahjong), so picking the wrong pair can block you later.
- For every level the trickiest of 14 solvable candidate boards is chosen. Careless play now gets stuck
  about 24% of the time in levels 1–5, 61% in 6–15, 75% in 16–30, 90% in 31–60 and 97% in 61–100 (previously 0–51%).
- 2 stars now allow at most 2 helps (was 3).

## Changed
- Home screen shows progress instead of a grid of 100 level buttons: levels cleared, the current chapter and the next level.
- Hints are instant and always correct: the game keeps a known winning path and updates it after every move.
- The dead-end check runs in the background, so the screen never freezes, and it now catches dead ends the quick check missed.

# Mahjong Garden — v3.15.1
- Removed the extra on-screen "Undo" button from the dead-end notice (the toolbar Undo is enough).
- The dead-end notice now appears in the normal message line instead of a separate banner, so the board no longer jumps.
- Fixed: the board could be cut off at the top and bottom when a notice appeared; it now re-fits whenever its space changes.

# Tower Escape — v3.16.0 (rebuilt)

## New
- Full-screen game with big, readable tiles (about 45–50 px on a phone, was ~15 px) and a camera that follows the gardener.
- Tap to walk: tap any spot and the gardener walks there (finds the route, avoids thorns). Arrow and dig buttons still work, as does the keyboard.
- Smooth animation for walking, climbing and falling; new artwork (gardener, robots, seeds, thorns, garden gate, animated moving floors).
- Smarter robots that climb ladders to chase you, but start slow and short-sighted on early towers and get tougher gradually.
- Hearts now matter: a hit sends you back to a safe spot nearby (not the start); losing all 3 hearts restarts the tower.
- Hint draws a golden dotted route to the nearest reachable seed (or the gate).
- Map button shows the whole tower; tap again to return.
- Stars per tower (3 = no hearts lost), a win screen, a progress card, replay of cleared towers, and an illustrated "How to play" guide.
- Progress from the previous version carries over.

## Fixed
- Crash on older iPhones/Android browsers (canvas roundRect was not supported there).
- Traditional Chinese text that was in Simplified Chinese; language now shared with the home page.
- Browser confirm() pop-up replaced with an in-page dialog. Game pauses automatically when you switch apps.

# Tower Escape — v3.16.1
## Easier to read and predict
- Zoom button with three levels (All / Mid / Near) replaces Map; Mid is the default and the choice is remembered.
  On a computer the whole tower usually fits on screen.
- Robots are predictable: each patrols its own floor. A robot only chases when you are on its floor and close by,
  and it shows a red "!" and red eyes when it has spotted you; it gives up when you climb away.
- Red/grey arrows at the screen edge point to robots and boulders just out of view.
- Boulder tracks are drawn as a dotted line on the floor.
- Robots and boulders wait until your first move ("Robots start moving when you do").
- New "Robot speed" setting: Gentle (default, slower robots and boulders) or Normal.
## Fixed
- Pausing did not pause dug holes, trapped robots or crumbling floors (they used the real clock). All game timers now stop when paused.
- A robot that had spotted you but could not reach you stood still and could block a ladder; it now turns away.
- Top button row no longer overflows on narrow phones.

# Tower Escape — v3.17.0
- Controls: move with the arrow buttons; tap left or right of the gardener to dig. Bricks you can dig are outlined with ⛏.
  Separate dig buttons removed (keyboard Z/X still digs).
- One robot speed (Normal) for everyone; the speed setting was removed.
- Robots can now follow you one floor down, with guardrails: only when you are on the floor directly below
  the robot's home floor and close by, never upwards, never deeper than one floor, and not into a floor that
  already has 2 robots. When they lose interest they walk back home.
- Every floor starts with at most 2 robots.

# Tower Escape — v3.17.1
- You can now dig while standing on a ladder (as in the classic game) — handy for trapping a robot that is closing in.

# Seed Rush — v3.18.0 (new game)
An original garden maze-chase game (not affiliated with any arcade brand).
- 100 levels plus a daily maze. Every level is generated from its number (same maze every time), validated:
  no dead ends, every seed reachable, timed gates and teleport pads are always optional shortcuts.
- One difficulty curve: mazes grow from 15×19 to 19×23/19×27; robots from 2 to 8; robots get a little faster.
- New mechanics introduced over time: tunnels (4), speed boots (6), mud (10), garden-shed hideout (12), freeze (13),
  one-way paths (16), teleport pads (20), shield (25), timed gates (30), magnet (35), night levels (40+).
- Robots patrol their own zones. When you come near, the robot that spots you calls its nearest friends:
  2 robots (3 from level 30) chase together — one follows you, one heads you off, one flanks.
- Garden shed hideout: appears ~20 s into a level, hide for 8 s (robots lose track and cannot enter),
  then it vanishes and reappears elsewhere about 2 minutes later.
- Sunflowers make robots flee (chain bonus 200/400/800/1600), bonus fruit, power-ups.
- 3 stars per level (clear · no lives lost · rotating challenge: catch robots / bonus fruit / time),
  best scores, daily streak, six ladybug colours unlocked by stars. Swipe or arrow buttons; keyboard supported.
