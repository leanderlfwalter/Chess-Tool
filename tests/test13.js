const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const {Store,G,PZ,SRS,updateSaved,dedupeGames}=__dbg();return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
setTimeout(async()=>{try{
 console.log('1 landing heute:',!$('t-heute').hidden,'| analyse hidden:',$('v-analyse').hidden);
 // die Demo-Partie als "vor 1 Stunde gespielt" markieren
 await E("(async()=>{const r=Store.games.find(x=>x.id===G.id);await updateSaved(r.id,{end:Date.now()-3600e3,sum:G.sum})})()");await wait(50);
 E('renderHeute()');
 const rows=[...d.querySelectorAll('#hInbox .hrowg')];console.log('2 inbox rows:',rows.length,'| first:',rows[0]&&rows[0].textContent.replace(/\\s+/g,' ').slice(0,90),'| badge:',$('navBadge').textContent,!$('navBadge').hidden);
 console.log('  stats played/rev/debt:',$('hPlayed').textContent,$('hRev').textContent,$('hDebt').textContent);
 click(rows[0].querySelector('.btn'));await wait(50);
 console.log('3 review started:',E('PZ&&PZ.kind'),'| title:',$('pzTitle').textContent,'| analyse shown:',!$('v-analyse').hidden,'| state:',E('PZ.state'),'| msg:',$('pzMsg').textContent.slice(0,110));
 // Moment 1 richtig lösen
 const it=E('PZ.items[0]');E("puzzleAttempt('"+it.best.slice(0,2)+"','"+it.best.slice(2,4)+"')");await wait(20);
 console.log('4 solved:',E('PZ.state'),'| msg:',$('pzMsg').textContent.slice(0,260));
 // Rest: Lösung zeigen
 for(let k=0;k<5&&!E('PZ.done');k++){if(E('PZ.state')!=='right')click($('pzSol'));click($('pzNext'));await wait(20)}
 console.log('5 done:',$('pzTitle').textContent,'| msg:',$('pzMsg').textContent,'| more:',!$('pzMore').hidden,'| open:',!$('pzOpen').hidden,'| end:',$('pzEnd').textContent);
 await wait(50);console.log('  reviewed saved:',!!E("Store.games.find(x=>x.id===G.id).reviewed"));
 click($('pzEnd'));await wait(20);
 console.log('6 back on heute:',!$('t-heute').hidden,'| inbox:',$('hInbox').textContent.replace(/\\s+/g,' ').slice(0,60),'| rev:',$('hRev').textContent);
 // Tilt: zwei aktuelle Niederlagen
 await E("(async()=>{const L=Store.games.filter(r=>r.id!==G.id&&resOf(r)===0).slice(0,2);await updateSaved(L[0].id,{end:Date.now()-20*60e3,reviewed:null});await updateSaved(L[1].id,{end:Date.now()-50*60e3,reviewed:null})})()");E('renderHeute()');
 console.log('7 tilt nudge:',!$('hNudge').hidden,'|',$('hNudge').textContent.replace(/\\s+/g,' ').slice(0,80));
 // Tagestraining
 console.log('8 daily card:',$('hDaily').textContent.replace(/\\s+/g,' ').slice(0,160));
 click([...$('hDaily').querySelectorAll('button')].find(b=>/Training/.test(b.textContent)));await wait(50);
 console.log('  started:',E('PZ.kind'),E('PZ.items.length'),'| title:',$('pzTitle').textContent,'| srcs:',E("PZ.items.map(x=>x.src||'own').join(',')"));
 for(let k=0;k<20&&!E('PZ.done');k++){const st=E('PZ.state');if(st==='scan1'||st==='scan2'){click($('pzNone'));await wait(10);continue}if(st==='ask'||st==='wrong')click($('pzSol'));await wait(5);click($('pzNext'));await wait(40)}
 console.log('9 daily done:',$('pzTitle').textContent,'|',$('pzMsg').textContent);
 click($('pzEnd'));await wait(20);
 console.log('10 streak:',$('hStreak').textContent,'| week on:',d.querySelectorAll('#hWeek i.on').length,'| daily:',$('hDaily').querySelector('.hok')&&$('hDaily').querySelector('.hok').textContent);
 // Doppelte Partie wird aufgeräumt
 const n0=E('Store.games.length');await E("(async()=>{const r=Store.games.find(x=>x.id!==G.id&&/UTCTime/.test(x.pgn));await Store.save(Object.assign({},r,{id:'dup123',src:'chess.com',reviewed:12345}));await dedupeGames()})()");
 console.log('11 dedupe:',n0,'->',E('Store.games.length'),'| dup gone:',!E("Store.games.some(x=>x.id==='dup123')"));
 // Skip-Haken
 E('renderHeute()');const r2=[...d.querySelectorAll('#hInbox .hrowg')];const before=r2.length;if(r2[0])click(r2[0].querySelector('.hskip'));await wait(50);console.log('12 skip:',before,'->',d.querySelectorAll('#hInbox .hrowg').length);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
