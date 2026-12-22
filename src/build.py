import json, sys
sys.path.insert(0,'src')
from notes import N
notes=[{'x':N[i]['x'],'ar':N[i].get('ar',[])} for i in range(91)]
PWA='''<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#EEE9DD">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Schach">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">'''
js=lambda o: json.dumps(o,ensure_ascii=False).replace('<','\\u003c')
html=open('src/page.html').read().replace('/*PGN*/',js(open('src/game.pgn').read())).replace('/*NOTES*/',js(notes)).replace('/*V2CSS*/',open('src/v2.css').read()).replace('<!--PWA-->',PWA).replace('/*QRSVG*/',open('src/qr.svg').read()).replace('/*SEED*/[]',js([x.strip() for x in __import__('re').split(r'\n\s*\n(?=\[Event )',open('src/seed.pgn').read()) if x.strip()]))
open('docs/index.html','w').write(html); print('ok',len(html))

import hashlib,shutil,glob,os
shutil.copy('src/manifest.webmanifest','docs/manifest.webmanifest')
for f in glob.glob('src/icons/*.png'):shutil.copy(f,'docs/'+os.path.basename(f))
# Jede Datei bekommt ihren Inhalts-Hash; der Service Worker lädt bei Updates nur Geändertes
ASSETS=['chess-0.10.3.js','stockfish-19-lite-single.js','stockfish-19-lite-single.wasm','openings.json','puzzles.json','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png']
sha=lambda f:hashlib.sha256(open('docs/'+f,'rb').read()).hexdigest()[:12]
H={f:sha(f) for f in ASSETS}
sw=open('src/sw.js').read()
V=hashlib.sha256((sha('index.html')+json.dumps(H,sort_keys=True)+sw).encode()).hexdigest()[:12]
open('docs/sw.js','w').write(sw.replace('__V__',V).replace('__H__',json.dumps(H,separators=(',',':'))))
print('pwa ok',V)
