// Lernen: Repertoire-Linien + Drill, Endspiel-Kurs (mit Tablebase-Attrappe), Wochenkarte
const fs=require('fs');const {Chess}=require('/home/claude/chess/chess-0.10.3.js');
let base=fs.readFileSync('/tmp/jt/test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
// synthetische Eröffnungs-Partien + Engine-Werte
const W=['e4','e5','Nf3','Nc6','Bc4','Bc5','h3','Nf6','d3','d6','O-O','O-O'],B=['d4','d5','c4','e6','Nc3','Nf6','Bg5','Be7','e3','O-O','Nf3','h6'];
const OEV={};const addEv=(sans,side,badIdx,fixU,pvAfterFix)=>{const c=new Chess();for(let k=0;k<sans.length;k++){const f=c.fen();const mv=c.move(sans[k]);const u=mv.from+mv.to;
 const mine=(k%2===0)===(side==='w');
 if(mine){if(k===badIdx){OEV[f]={d:15,best:fixU,cp:side==='w'?40:-40,lines:[{pv:[fixU],cp:side==='w'?40:-40},{pv:['d2d3'],cp:side==='w'?30:-30}]};const a=c.fen();OEV[a]={d:15,best:'g8f6',cp:side==='w'?-50:50,lines:[{pv:['g8f6'],cp:side==='w'?-50:50}]};
   const cc=new Chess(f);cc.move({from:fixU.slice(0,2),to:fixU.slice(2,4)});OEV[cc.fen()]={d:15,best:pvAfterFix[0],cp:40,lines:[{pv:pvAfterFix,cp:40}]}}
  else OEV[f]={d:15,best:u,cp:20,lines:[{pv:[u],cp:20}]}}}};
addEv(W,'w',6,'c2c3',['g8f6','d2d4']);addEv(B,'b',-1);
const pg=(sans,white,black,res,day,k)=>{let s=`[Event "Live Chess"]\n[White "${white}"]\n[Black "${black}"]\n[Result "${res}"]\n[UTCDate "${day}"]\n[UTCTime "1${k%10}:0${k%6}:00"]\n[WhiteElo "${650+k}"]\n[BlackElo "${660+k}"]\n[TimeControl "180+2"]\n\n`;sans.forEach((m,i)=>{s+=(i%2===0?(i/2+1)+'. ':'')+m+' '});return s+res};
const dayAgo=k=>{const d=new Date(Date.now()-k*864e5);return d.toISOString().slice(0,10).replace(/-/g,'.')};
const SYN=[];for(let k=0;k<8;k++)SYN.push({id:'synw'+k,me:'LeanderWalter',pgn:pg(W,'LeanderWalter','Opp'+k,k%3?'1-0':'0-1',dayAgo(k),k),end:Date.now()-k*864e5-k*3600e3,savedAt:Date.now()});
for(let k=0;k<6;k++)SYN.push({id:'synb'+k,me:'LeanderWalter',pgn:pg(B,'Opp'+k,'LeanderWalter',k%2?'1/2-1/2':'0-1',dayAgo(k+1),k+20),end:Date.now()-(k+1)*864e5,savedAt:Date.now()});
base=base.replace('const errors=[];','Object.assign(EV,'+JSON.stringify(OEV)+');const errors=[];');
global.__SYN=SYN;
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const {Store,G,PZ,SRS,updateSaved,dedupeGames,egMove,EGL,REPQ,EVS}=__dbg();return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const T=s=>s.replace(/\\s+/g,' ').trim();
setTimeout(async()=>{try{
 w.__syn=global.__SYN;await E("(async()=>{for(const r of window.__syn)await Store.save(r)})()");await wait(30);
 // ---- Repertoire ----
 click(d.querySelector(".top-nav nav button[data-v=lernen]"));await wait(400);
 console.log('1 lernen shown:',!$('t-lernen').hidden,'| hash:',w.location.hash,'| nav:',T(d.querySelector('.top-nav nav').textContent));
 const cards=[...d.querySelectorAll('#lRep .lcard')];console.log('2 cards:',cards.length,'| meta:',$('lRepMeta').textContent);
 cards.forEach((c,i)=>console.log('   card',i,':',T(c.textContent).slice(0,330)));
 const L=E('repLines().map(x=>({id:x.id,side:x.side,n:x.n,fix:x.fix,pend:x.pend,len:x.plies.length,sans:x.plies.map(p=>p.san).join(" ")}))');console.log('3 lines:',JSON.stringify(L));
 const wc=cards.find(c=>/meist h3/.test(c.textContent));console.log('4 fix card found:',!!wc,'| fx span:',wc&&wc.querySelector('.fx')&&wc.querySelector('.fx').textContent);
 click(wc.querySelector('.lfoot button'));await wait(30);
 console.log('5 drill:',E('PZ.kind'),E('PZ.state'),'| title:',$('pzTitle').textContent,'| src:',$('pzSrc').textContent,'| msg:',T($('pzMsg').textContent),'| solBtn:',$('pzSol').textContent);
 const it=E('PZ.items[0]');console.log('   sol:',it.sol.join(' '),'| fix step:',it.fix&&it.fix.step);
 for(let s=0;s<it.sol.length;s+=2){
  if(it.fix&&s===it.fix.step){console.log('6 at fix:',T($('pzMsg').textContent));E("puzzleAttempt('h2','h3')");await wait(10);console.log('   wrong:',E('PZ.state'),'|',T($('pzMsg').textContent));click($('pzSol'));await wait(520);console.log('   after Zug zeigen:',E('PZ.state'),'step',E('PZ.step'));continue}
  const u=it.sol[s];E("puzzleAttempt('"+u.slice(0,2)+"','"+u.slice(2,4)+"')");await wait(520)}
 console.log('7 end:',E('PZ.state'),'| msg:',T($('pzMsg').textContent),'| next hidden:',$('pzNext').hidden,'| end btn:',$('pzEnd').textContent);
 console.log('   srs:',JSON.stringify(E("SRS.map['"+it.id+"']")));
 click($('pzEnd'));await wait(20);console.log('8 back to lernen:',!$('t-lernen').hidden,'| status:',T(wc.isConnected?wc.querySelector('.lst').textContent:d.querySelector('#lRep .lcard .lst').textContent));
 // Schwarz-Linie korrekt fehlerfrei
 const bc=[...d.querySelectorAll('#lRep .lcard')].find(c=>/Schwarz/.test(c.querySelector('.lmeta').textContent));click(bc.querySelector('.lfoot button'));await wait(30);
 const ib=E('PZ.items[0]');console.log('9 black drill fen side:',ib.fen.split(' ')[1],'| fr/to:',ib.fr,ib.to,'| flip:',E('flip'),'| msg:',T($('pzMsg').textContent));
 for(let s=0;s<ib.sol.length;s+=2){const u=ib.sol[s];E("puzzleAttempt('"+u.slice(0,2)+"','"+u.slice(2,4)+"')");await wait(520)}
 console.log('10 black end:',E('PZ.state'),'|',T($('pzMsg').textContent));click($('pzEnd'));await wait(20);
 console.log('   card status:',T([...d.querySelectorAll('#lRep .lcard')].find(c=>/Schwarz/.test(c.querySelector('.lmeta').textContent)).querySelector('.lfoot').textContent));
 // ---- Tagestraining enthält Linie ----
 E("view('heute')");await wait(20);console.log('11 daily:',T($('hDaily').textContent).slice(0,140));
 // ---- Wochenkarte ----
 console.log('12 weekly:',T($('hWeekly').textContent).slice(0,330),'| chart:',!!d.querySelector('#hWeekly svg'));
 // ---- Endspiele ----
 E("view('lernen')");await wait(10);console.log('13 eg list:',T($('lEg').textContent).slice(0,200),'| locked:',d.querySelectorAll('#lEg .egrow.lock').length,'| meta:',$('lEgMeta').textContent);
 // Tablebase-Attrappe: Seite am Zug gewinnt, ausser Stellungen in BAD
 const {Chess}=require('/home/claude/chess/chess-0.10.3.js');const BAD=new Set();let calls=0;
 const tb=(fen,user)=>{const c=new Chess(fen);const stmUser=fen.split(' ')[1]===user;const ms=c.moves({verbose:true});
  const mv=ms.map(m=>{const g=new Chess(fen);g.move(m);const f=g.fen();return{uci:m.from+m.to+(m.promotion||''),san:m.san,category:BAD.has(f.split(' ').slice(0,4).join(' '))?'draw':(stmUser?'loss':'win'),dtm:3}});
  mv.sort((a,b)=>(a.category==='draw')-(b.category==='draw'));
  const key=fen.split(' ').slice(0,4).join(' ');return{category:BAD.has(key)?'draw':(stmUser?'win':'loss'),dtm:stmUser?7:-6,moves:mv}};
 let USER='w';const of=w.fetch;w.fetch=async(u,o)=>{u=String(u);if(u.includes('tablebase')){calls++;const f=decodeURIComponent(u.split('fen=')[1]);return{ok:true,status:200,json:async()=>tb(f,USER)}}return of(u,o)};
 click(d.querySelector('#lEg .egrow .btn'));await wait(60);
 console.log('14 eg started:',E('PZ.kind'),E('PZ.state'),'| title:',$('pzTitle').textContent,'| src:',$('pzSrc').textContent,'| score:',$('pzScore').textContent,'| msg:',T($('pzMsg').textContent).slice(0,200),'| hint btn:',!$('pzHint').hidden,'| mv hidden:',$('mv').hidden);
 click($('pzHint'));await wait(10);console.log('15 hint squares:',d.querySelectorAll('.sq.hint').length,'| hints:',E('PZ.hints'),'| msg has Tipp:',/Tipp/.test($('pzMsg').textContent));
 // schlechter Zug: Ergebnis-Stellung als Remis markieren
 { const c=new Chess(E('PZ.line[0].ff'));c.move({from:'h1',to:'h5'});BAD.add(c.fen().split(' ').slice(0,4).join(' ')) }
 E("egMove('h1','h5')");await wait(60);console.log('16 oops:',E('PZ.state'),'| msg:',T($('pzMsg').textContent).slice(0,200),'| undo:',!$('egUndo').hidden,$('egUndo').textContent);
 click($('egUndo'));await wait(60);console.log('17 after undo:',E('PZ.state'),'| plies:',E('PZ.line.length'),'| moves:',E('PZ.moves'),'| errs:',E('PZ.errs'));
 E("egMove('a1','a4')");await wait(520);console.log('18 normal move + reply:',E('PZ.state'),'| plies:',E('PZ.line.length'),'| last:',E('PZ.line[PZ.line.length-1].san'),'| score:',$('pzScore').textContent);
 click($('egUndo'));await wait(60);console.log('19 voluntary undo:',E('PZ.line.length'),E('PZ.state'));
 // Test-Lektionen: Matt in 1, Patt-Falle, Umwandlung, Remis halten
 E("EGL.push({id:'tm1',n:'T Matt',sub:'t',fen:'6k1/8/6K1/8/8/8/8/R7 w - - 0 1',goal:'mate',lim:3,t:'tt',how:'hh'},{id:'tpatt',n:'T Patt',sub:'t',fen:'7k/8/6K1/8/8/8/8/5Q2 w - - 0 1',goal:'mate',lim:3,t:'tt',how:'hh'},{id:'tq',n:'T Dame',sub:'t',fen:'8/4P3/8/8/8/k7/8/4K3 w - - 0 1',goal:'queen',lim:3,t:'tt',how:'hh'},{id:'tdraw',n:'T Remis',sub:'t',fen:'8/4k3/8/8/4K3/4P3/8/8 b - - 0 1',goal:'draw',lim:2,t:'tt',how:'hh'})");
 const N=E('EGL.length');
 E('startEG('+(N-4)+')');await wait(40);E("egMove('a1','a8')");await wait(40);
 console.log('20 mate:',E('PZ.state'),'| msg:',T($('pzMsg').textContent),'| re:',$('egRe').textContent,!$('egRe').hidden,'| next:',!$('egNext').hidden,'| saved:',JSON.stringify(E("JSON.parse(localStorage.getItem('eg')||'{}').tm1")));
 E('startEG('+(N-3)+')');await wait(40);E("egMove('f1','f7')");await wait(40);console.log('21 stalemate:',E('PZ.state'),'|',T($('pzMsg').textContent).slice(0,160));
 E('startEG('+(N-2)+')');await wait(40);E("egMove('e7','e8')");await wait(60);console.log('22 promote:',E('PZ.state'),'|',T($('pzMsg').textContent).slice(0,120));
 USER='b';E('startEG('+(N-1)+')');await wait(40);console.log('23 draw lesson flip:',E('flip'),'| state:',E('PZ.state'),'| score:',$('pzScore').textContent);
 E("egMove('e7','e6')");await wait(520);console.log('   after 1:',E('PZ.state'),E('PZ.moves'),E('PZ.line.length'));
 const lastSan=E('PZ.line[PZ.line.length-1].san'),ff=E('PZ.line[PZ.line.length-1].ff');const g=new Chess(ff);const m2=g.moves({verbose:true}).find(m=>m.piece==='k');E("egMove('"+m2.from+"','"+m2.to+"')");await wait(80);
 console.log('24 draw held:',E('PZ.state'),'|',T($('pzMsg').textContent).slice(0,120));
 click($('pzEnd'));await wait(20);console.log('25 back lernen:',!$('t-lernen').hidden,'| streak:',E("JSON.parse(localStorage.getItem('days')||'[]').length"),'| tb calls:',calls);
 // gesperrt -> entsperrt nach Erfolg
 console.log('26 eg list after:',T($('lEg').textContent).slice(0,160));
 // Analyse-Partie wieder normal
 console.log('27 PZ null:',E('PZ===null'),'| analyse moves:',d.querySelectorAll('#moves button').length);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
