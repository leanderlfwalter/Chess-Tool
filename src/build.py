import json, sys
sys.path.insert(0,'src')
from notes import N
notes=[{'x':N[i]['x'],'ar':N[i].get('ar',[])} for i in range(91)]
js=lambda o: json.dumps(o,ensure_ascii=False).replace('<','\\u003c')
html=open('src/page.html').read().replace('/*PGN*/',js(open('src/game.pgn').read())).replace('/*NOTES*/',js(notes)).replace('/*V2CSS*/',open('src/v2.css').read())
open('site/index.html','w').write(html); print('ok',len(html))
