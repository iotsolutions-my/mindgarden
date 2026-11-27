#!/usr/bin/env python3
"""Builds chess.html, xiangqi.html and mahjong.html from src/ (single-file, offline pages).
Usage: python3 build.py [version]"""
import sys, pathlib, hashlib
ROOT = pathlib.Path(__file__).parent
SRC = ROOT / 'src'
OUT = ROOT / 'dist'
VERSION = sys.argv[1] if len(sys.argv) > 1 else '3.13.0'
read = lambda n: (SRC / n).read_text(encoding='utf-8')

DESC = {
 'chess': ('MindGarden — Western Chess', 'Play Western Chess free against a friendly computer opponent. Three levels, hints and undo. English, Bahasa Melayu and Chinese. No ads.'),
 'xiangqi': ('MindGarden — Chinese Chess', 'Play Chinese Chess (Xiangqi) free against a friendly computer opponent. Three levels, hints and undo. English, Bahasa Melayu and Chinese. No ads.'),
}
LANG_OPTS = '<option value="en">English</option><option value="ms">Bahasa Melayu</option><option value="zh">简体中文</option><option value="zt">繁體中文</option>'
PROMO = '<button type="button" class="btn" data-promo="5"></button><button type="button" class="btn" data-promo="4"></button><button type="button" class="btn" data-promo="3"></button><button type="button" class="btn" data-promo="2"></button>'

def page(kind):
    title, desc = DESC[kind]
    engine = read(f'{kind}-engine.js')
    for chunk in (engine, read('search.js'), read('i18n.js'), read('ui.js')):
        assert '</script' not in chunk.lower()
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#164c3c"><meta name="mindgarden-build" content="{VERSION}">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:type" content="website"><meta property="og:site_name" content="MindGarden"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="./social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="./social-preview.png">
<link rel="icon" href="./favicon.ico" sizes="any"><link rel="manifest" href="./manifest.webmanifest">
<style>
{read('style.css')}</style></head>
<body class="kind-{kind}"><div class="wrap">
<header class="hero"><div class="hero-top"><a id="backLink" class="back" href="./index.html">← MindGarden</a><a id="otherLink" class="back" href="./{'chess' if kind=='xiangqi' else 'xiangqi'}.html"></a></div><h1 id="title"></h1><p id="subtitle"></p></header>
<section class="settings">
<label class="ctrl"><span id="langLabel">Language</span><select id="lang">{LANG_OPTS}</select></label>
<label class="ctrl"><span id="sideLabel"></span><select id="side"></select></label>
<label class="ctrl wide"><span id="levelLabel"></span><select id="level"></select><small id="levelDesc"></small></label>
</section>
<section class="card">
<div class="statusbar"><div><div id="status" class="status" aria-live="polite"></div><div id="substatus" class="substatus"></div></div><span id="turn" class="turn"></span></div>
<div class="caps" id="capComp"></div>
<div id="board" class="board" role="grid"></div>
<div class="caps" id="capYou"></div>
<p id="message" class="message" aria-live="polite"></p>
<div id="confirm" class="panel" hidden><p id="confirmText"></p><div class="row"><button type="button" id="confirmYes" class="btn primary"></button><button type="button" id="confirmNo" class="btn"></button></div></div>
<div id="promo" class="panel" hidden><p id="promoText"></p><div class="row promo-row">{PROMO if kind=='chess' else ''}</div><button type="button" id="promoCancel" class="btn"></button></div>
<div class="actions"><button type="button" id="undoBtn" class="btn"></button><button type="button" id="hintBtn" class="btn"></button><button type="button" id="newBtn" class="btn"></button></div>
<details><summary id="howTitle"></summary><p id="rules" class="note"></p><h3 id="guideTitle"></h3><div id="guide" class="guide"></div></details>
<details><summary id="movesTitle"></summary><p id="history" class="history"></p></details>
</section>
<p id="notice" class="notice"></p>
</div>
<noscript><p style="text-align:center">Please enable JavaScript to play.</p></noscript>
<script id="engine-src">
{engine}</script>
<script id="search-src">
{read('search.js')}</script>
<script>
{read('i18n.js')}</script>
<script>
{read('ui.js')}</script>
</body></html>
'''

def mahjong():
    title='MindGarden — Mahjong Garden'; desc='Relaxing Mahjong solitaire with real tiles: 100 levels, a daily puzzle, stars and a garden that grows. English, Bahasa Melayu and Chinese. No ads.'
    parts=[read(n) for n in ('mahjong-core.js','mahjong-tiles.js','mahjong-ui.js')]
    for c in parts: assert '</script' not in c.lower()
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#164c3c"><meta name="mindgarden-build" content="{VERSION}">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:type" content="website"><meta property="og:site_name" content="MindGarden"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="./social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="./social-preview.png">
<link rel="icon" href="./favicon.ico" sizes="any"><link rel="manifest" href="./manifest.webmanifest">
<style>
{read('mahjong.css')}</style></head>
<body>
<div id="home" class="wrap">
<header class="hero"><a class="back" href="./index.html">← MindGarden</a><h1 id="title"></h1><p id="subtitle"></p></header>
<label class="ctrl"><span id="langLabel">Language</span><select id="lang">{LANG_OPTS}</select></label>
<button type="button" id="contBtn" class="big"></button>
<p id="allDone" class="alldone" hidden></p>
<section class="card daily"><div class="row"><h2 id="dailyTitle"></h2><span id="streak" class="streak"></span></div><button type="button" id="dailyBtn"></button></section>
<section class="card"><h2 id="gardenTitle"></h2><div id="gardenStars"></div><div class="bar"><i id="gardenBar"></i></div><div id="gardenFlowers" class="flowers"></div></section>
<section class="card prog"><h2 id="progTitle"></h2><div class="bar"><i id="progBar"></i></div><div id="progChapter"></div><div id="progDots" class="dots"></div><div id="progNext" class="nextup"></div></section>
<details class="card"><summary id="howTitle"></summary><p id="howText" class="note"></p></details>
<p id="notice" class="notice"></p>
</div>
<div id="game" hidden>
<div class="topbar"><button type="button" id="backBtn"></button><span id="lvlTitle" class="t"></span><span id="pairsLeft" class="p"></span></div>
<div id="msg" class="msgbar" aria-live="polite"></div>
<div id="stage"><div id="board"></div>
<div id="stuck" class="overlay" hidden><div class="dialog"><h2 id="stuckTitle"></h2><p id="stuckText"></p><button type="button" id="stuckShuf" class="go"></button><button type="button" id="stuckUndo"></button></div></div>
</div>
<div class="toolbar"><button type="button" id="hintBtn"></button><button type="button" id="undoBtn"></button><button type="button" id="shufBtn"></button><button type="button" id="restBtn"></button></div>
<div id="win" class="overlay" hidden><div id="petals"></div><div class="dialog"><div id="winStars" class="stars"></div><h2 id="winTitle"></h2><p id="winNote"></p><button type="button" id="winNext" class="go"></button><button type="button" id="winHome"></button></div></div>
</div>
<noscript><p style="text-align:center">Please enable JavaScript to play.</p></noscript>
<script id="core-src">
{parts[0]}</script>
<script>
{parts[1]}</script>
<script>
{parts[2]}</script>
</body></html>
'''

def tower():
    title='MindGarden — Tower Escape'; desc='Climb 36 towers, collect seeds and outsmart robots. Tap to walk, big friendly controls. English, Bahasa Melayu and Chinese. No ads.'
    js=read('tower.js'); assert '</script' not in js.lower()
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#164c3c"><meta name="google" content="notranslate"><meta name="mindgarden-build" content="{VERSION}">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:type" content="website"><meta property="og:site_name" content="MindGarden"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="./social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="./social-preview.png">
<link rel="icon" href="./favicon.ico" sizes="any"><link rel="manifest" href="./manifest.webmanifest">
<style>
{read('tower.css')}</style></head>
<body>
<div id="home" class="wrap">
<header class="hero"><a class="back" href="./index.html">← MindGarden</a><h1 id="title"></h1><p id="subtitle"></p></header>
<label class="ctrl"><span id="langLabel">Language</span><select id="lang">{LANG_OPTS}</select></label>
<button type="button" id="playBtn" class="big"></button>
<p id="allDone" class="alldone" hidden></p>
<section class="card"><h2 id="progTitle"></h2><div class="bar"><i id="progBar"></i></div><div id="progStars"></div>
<div id="replayBox" class="replay"><label><span id="replayLabel"></span><select id="replay"></select></label></div></section>
<details class="card" open><summary id="howTitle"></summary><p id="howText" class="note"></p><div id="legend" class="legend"></div></details>
<p id="notice" class="notice"></p>
</div>
<div id="game" hidden>
<div class="topbar"><button type="button" id="backBtn"></button><span id="towerTitle" class="t"></span><span id="hearts" class="hearts" aria-label="hearts"></span></div>
<div class="infobar"><span id="seedCount" class="chip"></span><button type="button" id="hintBtn"></button><button type="button" id="mapBtn"></button><button type="button" id="retryBtn"></button><button type="button" id="pauseBtn" aria-label="Pause"></button></div>
<div id="stage"><canvas id="cv" role="img" aria-label="Tower Escape game board"></canvas></div>
<div id="msg" class="msgbar" aria-live="polite"></div>
<div class="pad" aria-label="Controls">
<span></span><button type="button" id="bUp" aria-label="Up">↑</button><span></span>
<button type="button" id="bLeft" aria-label="Left">←</button><button type="button" id="bDown" aria-label="Down">↓</button><button type="button" id="bRight" aria-label="Right">→</button>
</div>
</div>
<div id="win" class="overlay" hidden><div class="dialog"><div id="winStars" class="stars"></div><h2 id="winTitle"></h2><p id="winNote"></p><button type="button" id="winNext" class="go"></button><button type="button" id="winHome"></button></div></div>
<div id="lose" class="overlay" hidden><div class="dialog"><h2 id="loseTitle"></h2><p id="loseText"></p><button type="button" id="loseRetry" class="go"></button><button type="button" id="loseHome"></button></div></div>
<div id="confirm" class="overlay" hidden><div class="dialog"><p id="confirmText"></p><button type="button" id="confirmYes" class="go"></button><button type="button" id="confirmNo"></button></div></div>
<noscript><p style="text-align:center">Please enable JavaScript to play.</p></noscript>
<script>
{js}</script>
</body></html>
'''

def maze():
    title='MindGarden — Seed Rush'; desc='A garden maze chase: 100 levels, clever robots that team up, power-ups, a hideout shed and a daily challenge. English, Bahasa Melayu and Chinese. No ads.'
    gen=read('maze-gen.js'); js=read('maze.js')
    for c in (gen,js): assert '</script' not in c.lower()
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#164c3c"><meta name="google" content="notranslate"><meta name="mindgarden-build" content="{VERSION}">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:type" content="website"><meta property="og:site_name" content="MindGarden"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:image" content="./social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}"><meta name="twitter:image" content="./social-preview.png">
<link rel="icon" href="./favicon.ico" sizes="any"><link rel="manifest" href="./manifest.webmanifest">
<style>
{read('maze.css')}</style></head>
<body>
<div id="home" class="wrap">
<header class="hero"><a class="back" href="./index.html">← MindGarden</a><h1 id="title"></h1><p id="subtitle"></p></header>
<label class="ctrl"><span id="langLabel">Language</span><select id="lang">{LANG_OPTS}</select></label>
<button type="button" id="playBtn" class="big"></button>
<section class="card daily"><div class="row"><h2 id="dailyTitle"></h2><span id="streak" class="streak"></span></div><button type="button" id="dailyBtn"></button></section>
<section class="card"><h2 id="progTitle"></h2><div class="bar"><i id="progBar"></i></div><div id="progStars"></div>
<div id="replayBox" class="replay"><label><span id="replayLabel"></span><select id="replay"></select></label></div></section>
<section class="card"><h2 id="skinTitle"></h2><div id="skins" class="skins"></div></section>
<details class="card"><summary id="howTitle"></summary><p id="howText" class="note"></p><div id="legend" class="legend"></div></details>
<p id="notice" class="notice"></p>
</div>
<div id="game" hidden>
<div class="topbar"><button type="button" id="backBtn"></button><span id="lvlTitle" class="t"></span><span id="scoreBox" class="score"></span></div>
<div class="infobar"><span id="lives"></span><span id="seedsLeft"></span><span id="effects" class="grow"></span><button type="button" id="pauseBtn" aria-label="Pause"></button></div>
<div id="stage"><canvas id="cv" role="img" aria-label="Seed Rush maze"></canvas></div>
<div id="msg" class="msgbar" aria-live="polite"></div>
<div class="pad"><button type="button" id="bUp" aria-label="Up">↑</button><button type="button" id="bLeft" aria-label="Left">←</button><button type="button" id="bDown" aria-label="Down">↓</button><button type="button" id="bRight" aria-label="Right">→</button></div>
</div>
<div id="intro" class="overlay" hidden><div class="dialog"><h2 id="introTitle"></h2><div id="introBody"></div><button type="button" id="introGo" class="go"></button></div></div>
<div id="win" class="overlay" hidden><div class="dialog"><div id="winStars" class="stars"></div><h2 id="winTitle"></h2><p id="winScore"></p><ol id="winGoals" class="goals"></ol><p id="winExtra"></p><button type="button" id="winNext" class="go"></button><button type="button" id="winHome"></button></div></div>
<div id="lose" class="overlay" hidden><div class="dialog"><h2 id="loseTitle"></h2><p id="loseText"></p><button type="button" id="loseRetry" class="go"></button><button type="button" id="loseHome"></button></div></div>
<noscript><p style="text-align:center">Please enable JavaScript to play.</p></noscript>
<script>
{gen}</script>
<script>
{js}</script>
</body></html>
'''

SITE = 'https://iotsolutions-my.github.io/mindgarden/'
def social(html, name):
    """Link previews (WhatsApp, LinkedIn, Facebook) need absolute image URLs and og:url."""
    assert html.count('content="./social-preview.png"') == 2, name
    html = html.replace('content="./social-preview.png"', f'content="{SITE}social-preview.png"')
    html = html.replace('<meta property="og:type" content="website">',
        f'<meta property="og:type" content="website"><meta property="og:url" content="{SITE}{name}"><link rel="canonical" href="{SITE}{name}">', 1)
    html = html.replace('<meta property="og:image:width"', '<meta property="og:image:alt" content="MindGarden free brain games"><meta property="og:image:width"', 1)
    return html

OUT.mkdir(exist_ok=True)
for kind in ('chess', 'xiangqi'):
    html = social(page(kind), f'{kind}.html')
    (OUT / f'{kind}.html').write_text(html, encoding='utf-8')
    print(f'{kind}.html  {len(html.encode()):,} bytes  sha256 {hashlib.sha256(html.encode()).hexdigest()[:16]}')
html = social(mahjong(), 'mahjong.html'); (OUT / 'mahjong.html').write_text(html, encoding='utf-8')
print(f'mahjong.html  {len(html.encode()):,} bytes')
html = social(tower(), 'tower.html'); (OUT / 'tower.html').write_text(html, encoding='utf-8')
print(f'tower.html  {len(html.encode()):,} bytes')
html = social(maze(), 'seedrush.html'); (OUT / 'seedrush.html').write_text(html, encoding='utf-8')
print(f'seedrush.html  {len(html.encode()):,} bytes  sha256 {hashlib.sha256(html.encode()).hexdigest()[:16]}')
