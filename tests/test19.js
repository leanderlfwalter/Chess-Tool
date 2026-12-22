// Offline-Aufgaben: Startwertung, Auswahl, Wertung rauf/runter, Wiederholung, Geräte-Merge, Fallback ohne Paket
const fs=require('fs');let base=fs.readFileSync('/tmp/jt/test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const D=__dbg();const {PZ,puzPool,puzPick,puzState,puzNow,puzCalc,puzFails,startPuz,startPuzFails,importProgress}=D;return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));const ok=(n,c,x)=>{console.log((c?'ok  ':'FAIL')+' '+n,x==null?'':x);if(!c)errors.push(n)};
const of=w.fetch;let net=0;w.fetch=async(u,o)=>{u=String(u);if(u==='puzzles.json')return{ok:true,json:async()=>JSON.parse(fs.readFileSync('/home/claude/chess/puzzles.json','utf8'))};if(u.includes('lichess.org/api/puzzle'))net++;return of(u,o)};
const play=async good=>{for(let g=0;g<12;g++){const s=E('PZ.state');if(s==='right'||s==='solved')return s;if(s!=='ask'&&s!=='wrong'){await wait(60);continue}
 if(!good){click($('pzSol'));continue}const u=E('PZ.items[PZ.k].sol[PZ.step]');E("doMove('"+u.slice(0,2)+"','"+u.slice(2,4)+"')");await wait(470)}return E('PZ.state')};
setTimeout(async()=>{try{
 await E('puzPool()');const elo=E('puzElo()'),r0=E('puzNow()');ok('Start = Chess.com + 250',elo&&r0===Math.round((elo+250)/10)*10,elo+' -> '+r0);
 click(d.querySelector('#mNav button[data-v=aufgaben]'));await wait(30);ok('Eigener Tab',!$('t-aufgaben').hidden&&$('t-lernen').hidden&&w.location.hash==='#aufgaben'&&$('mTitle').textContent==='Aufgaben');ok('Karte im Tab',/Aufgaben-Wertung/.test($('lPuz').textContent)&&$('lPuz').querySelectorAll('.pu-chips button').length===9);
 click($('lPuz').querySelector('.pu-row .btn'));await wait(60);ok('10 Aufgaben, ohne Denk-Routine',E('PZ.items.length')===10&&E('PZ.state')==='ask');
 ok('Bewertungsbalken verrät nichts',$('evb').style.visibility==='hidden');
 ok('Motiv wird vorher nicht verraten',/^Schwierigkeit \\d+$/.test($('pzSrc').textContent),$('pzSrc').textContent);
 const rs=[];for(let k=0;k<10;k++){const st=await play(true);if(st!=='right')ok('gelöst',false,st);rs.push(E('PZ.items[PZ.k].rating'));if(k===0)ok('Wertungszeile',/Aufgaben-Wertung \\d+ \\(\\+\\d+\\)/.test($('pzMsg').textContent),$('pzMsg').textContent);click($('pzNext'));await wait(40)}
 const r1=E('puzNow()');ok('10 richtig: Wertung steigt',r1>r0,r0+' -> '+r1);ok('Aufgaben werden schwerer',rs[9]>rs[0]+100,rs.join(' '));ok('nahe am Niveau',Math.abs(rs[0]-(r0-180))<40);ok('Abschluss',/fertig/.test($('pzTitle').textContent)&&!$('pzMore').hidden,$('pzMsg').textContent);
 click($('pzMore'));await wait(60);ok('Weitere 10 ohne Doppelte',E('PZ.k')===0&&!E('PZ.done'));const lid=E('PZ.items[0].lid');await play(false);const r2=E('puzNow()');ok('Lösung gezeigt: Wertung sinkt',r2<r1,r1+' -> '+r2);ok('kommt in Wiederholung',E('puzFails()').join()===lid);
 const n0=E('puzCalc(puzState()).n');click($('pzEnd'));await wait(30);ok('Beenden führt zurück zum Tab',!$('t-aufgaben').hidden&&/wiederholen \\(1\\)/.test($('lPuz').textContent));E("startPuzFails()");await wait(60);ok('Wiederholung lädt dieselbe',E('PZ.items[0].lid')===lid);await play(true);ok('sauber: raus, Wertung unverändert',E('puzFails().length')===0&&E('puzNow()')===r2&&E('puzCalc(puzState()).n')===n0);click($('pzEnd'));
 // falscher Zug zählt sofort, danach richtig bleibt falsch
 E("startPuz('fork','heute')");await wait(60);ok('Motiv-Filter',E('PZ.items[0].themes').includes('fork'));const bad=E("(()=>{const it=PZ.items[0],c=new Chess(it.fen);const m=c.moves({verbose:true}).find(m=>{if(m.from+m.to===it.sol[0].slice(0,4))return false;const x=new Chess(it.fen);x.move(m);return!x.in_checkmate()});return m.from+m.to})()");E("doMove('"+bad.slice(0,2)+"','"+bad.slice(2,4)+"')");await wait(20);ok('falsch erkannt',E('PZ.state')==='wrong'&&E('puzFails().length')===1);const r3=E('puzNow()');await play(true);ok('zweiter Versuch ändert Wertung nicht',E('puzNow()')===r3);click($('pzEnd'));
 // Merge: anderes Gerät hat eine weitere Aufgabe gemacht und unsere falsche schon wiederholt
 const fid=E('puzFails()[0]'),t=Math.round(Date.now()/1000)+50;w.__imp={text:async()=>JSON.stringify({app:'schach-training',v:1,ls:{puz:JSON.stringify({s:[t,1500],a:{zzzzz:[t,1000,1]},fx:{[fid]:t}})},g:{}})};const nb=E('puzCalc(puzState()).n'),sb=E('puzState().s[1]');await E('importProgress(window.__imp)');ok('Merge verlustfrei',E('puzCalc(puzState()).n')===nb+1&&E('puzFails().length')===0&&E('puzState().s[1]')===sb);
 E("view('heute')");await wait(30);ok('Karte in Heute',!$('hPuz').hidden&&/heute/.test($('hPuz').textContent),$('hPuz').textContent);ok('kein Netz benutzt',net===0);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
