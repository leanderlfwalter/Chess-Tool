"""Baut docs/puzzles.json (Offline-Aufgaben) aus der Lichess-Aufgabendatenbank (CC0, https://database.lichess.org/#puzzles).
Aufruf:  zstd -dc lichess_db_puzzle.csv.zst | python3 src/make_puzzles.py
Format:  {"th":[Motive], "p":["id|FEN ohne Zugzähler|Züge|Wertung|Motiv-Nummern (erstes = Hauptmotiv)", ...]}, nach Wertung sortiert."""
import csv, json, random, sys, zlib
# Reihenfolge = Vorrang beim Hauptmotiv
TH=['smotheredMate','backRankMate','mateIn1','mateIn2','mateIn3','doubleCheck','discoveredAttack','fork','skewer','pin','trappedPiece','hangingPiece',
 'capturingDefender','deflection','attraction','intermezzo','xRayAttack','interference','clearance','promotion','advancedPawn','defensiveMove','quietMove',
 'sacrifice','kingsideAttack','exposedKing','endgame','short']
IX={t:i for i,t in enumerate(TH)}
# Gewicht = wie viele Aufgaben pro Runde ein Motiv bekommt; häufige Partie-Motive zuerst
W={'mateIn1':3,'mateIn2':4,'hangingPiece':4,'fork':5,'pin':3,'backRankMate':2,'discoveredAttack':2,'skewer':2,'trappedPiece':2,'deflection':2,'endgame':2,'defensiveMove':2}
LO,HI,STEP=400,2400,50
quota=lambda lo:150 if lo<600 else 320 if lo<1600 else 120
B={}
for r in csv.DictReader(sys.stdin):
    rt=int(r['Rating'])
    if not LO<=rt<HI or int(r['Popularity'])<90 or int(r['NbPlays'])<1000 or int(r['RatingDeviation'])>85: continue
    mv=r['Moves'].split()
    if any(len(m)==5 and m[4]!='q' for m in mv) or len(mv)>8: continue   # das Brett wandelt immer in eine Dame um
    t=[x for x in TH if x in r['Themes'].split()]
    if not t: continue
    B.setdefault((rt-LO)//STEP,{}).setdefault(t[0],[]).append((zlib.crc32(r['PuzzleId'].encode()),r['PuzzleId'],' '.join(r['FEN'].split()[:4]),' '.join(mv),rt,t))
out=[]
for b,G in sorted(B.items()):
    for g in G.values(): g.sort()   # feste, zufällige Reihenfolge
    n,q=0,quota(LO+b*STEP)
    while n<q and any(G.values()):
        for t in TH:
            for _ in range(W.get(t,1)):
                if G.get(t) and n<q: out.append(G[t].pop()); n+=1
out.sort(key=lambda x:(x[4],x[1]))
s=json.dumps({'th':TH,'p':['|'.join([i,f,m,str(rt),','.join(str(IX[x]) for x in t)]) for _,i,f,m,rt,t in out]},separators=(',',':'))
open('docs/puzzles.json','w').write(s)
from collections import Counter
print(len(out),'Aufgaben,',len(s)//1024,'KB'); print(Counter(x[4]//200*200 for x in out)); print(Counter(x[5][0] for x in out).most_common())
