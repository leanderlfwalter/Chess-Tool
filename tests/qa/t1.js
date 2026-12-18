// Inbox content, review flow, clean game, missing evals, pz buttons
const {boot}=require('./h.js');const {pgn,evMist}=require('./gen.js');
const NOW=Date.parse('2027-01-10T12:00:00Z');const H=3600e3;
const G={};
G.g1=pgn({t:NOW-1*H,seed:11,plies:50,result:'0-1'});          // mine, 2 blunders + 1 inacc? analysed
G.g2=pgn({t:NOW-50*H,seed:12,plies:40});                       // mine, unanalysed
G.g3=pgn({white:'Alice',black:'Bob',t:NOW-1*H,seed:13,plies:40}); // not mine
G.g4=pgn({t:NOW-80*H,seed:14,plies:40});                       // older than 3 days
G.g5=pgn({t:NOW-2*H,seed:15,plies:40});                        // reviewed
G.g6=pgn({t:NOW-0.5*H,seed:16,plies:3,result:'1-0'});          // aborted 2-move game
G.g7=pgn({t:NOW-3*H,seed:17,plies:40});                        // clean, analysed
G.g8=pgn({t:NOW-4*H,seed:18,plies:40});                        // sum present but evals missing (backup restore)
G.g9=pgn({t:NOW-5*H,seed:19,plies:40});                        // 2nd analysed game for pzMore
const ev=Object.assign({},evMist(G.g1.pgn,[21,35]),evMist(G.g7.pgn,[]),evMist(G.g9.pgn,[25]));
const EVg1=evMist(G.g1.pgn,[21,35]);
(async()=>{const A=await boot({now:NOW,ev});const {E,EA,$,d,click,wait,txt,errors}=A;
 const add=async(k,extra)=>EA(`(async()=>{const p=${JSON.stringify(G[k].pgn)};const g=buildGame(p);const rec=Object.assign({id:g.id,white:g.h.White,black:g.h.Black,result:g.h.Result,me:'LeanderWalter',pgn:p,savedAt:Date.now(),src:'chesscom',end:Date.parse(g.h.UTCDate.replace(/\\./g,'-')+'T'+g.h.UTCTime+'Z'),sum:null},${JSON.stringify(extra||{})});if(rec.withSum)rec.sum=summaryOf(g,rec);delete rec.withSum;await Store.save(rec);window['id_${k}']=g.id;return g.id})()`);
 await add('g1',{withSum:1});await add('g2');await add('g3',{withSum:1});await add('g4',{withSum:1});await add('g5',{reviewed:NOW-H});await add('g6');await add('g7',{withSum:1});await add('g9',{withSum:1});
 // g8: copy g7-style sum from g1 (sum v5 exists, local evals missing)
 await add('g8');await EA(`(async()=>{const r=Store.games.find(x=>x.id===window.id_g8),s=Store.games.find(x=>x.id===window.id_g1).sum;await updateSaved(r.id,{sum:Object.assign({},s)})})()`);
 E('view("heute")');await wait(50);
 const rows=[...d.querySelectorAll('#hInbox .hrowg')];
 console.log('INBOX rows',rows.length,'badge',txt('navBadge'));rows.forEach(r=>console.log('  ',r.textContent.replace(/\s+/g,' ')));
 console.log('fullMoves g6 (3 plies):',E(`fullMoves(Store.games.find(x=>x.id===window.id_g6))`),'inInbox:',E(`inbox().some(x=>x.id===window.id_g6)`));
 console.log('g3 not-mine inInbox:',E(`inbox().some(x=>x.id===window.id_g3)`),'g4 old:',E(`inbox().some(x=>x.id===window.id_g4)`),'g5 reviewed:',E(`inbox().some(x=>x.id===window.id_g5)`));
 console.log('stats',txt('hPlayed'),txt('hRev'),txt('hDebt'),'cls',$('hDebtBox').className);
 // reviewItems for g1
 console.log('reviewItems g1:',JSON.stringify(E(`reviewItems(Store.games.find(x=>x.id===window.id_g1)).items.map(x=>[x.gi,x.cls,x.played,x.loss])`)));
 // clean game g7
 const btn7=E(`(()=>{const L=inbox();return L.findIndex(x=>x.id===window.id_g7)})()`);
 const row7=[...d.querySelectorAll('#hInbox .hrowg')][btn7];console.log('g7 row:',row7&&row7.textContent.replace(/\s+/g,' '));
 click(row7.querySelector('.btn'));await wait(60);
 console.log('CLEAN: PZ',E('PZ&&PZ.kind'),'| reviewed',!!E(`Store.games.find(x=>x.id===window.id_g7).reviewed`),'| toast',txt('toast'),'| heute shown',!$('t-heute').hidden);
 // g8: sum ready, evals missing
 const i8=E(`inbox().findIndex(x=>x.id===window.id_g8)`);const row8=[...d.querySelectorAll('#hInbox .hrowg')][i8];console.log('g8 row:',row8&&row8.textContent.replace(/\s+/g,' '));
 click(row8.querySelector('.btn'));await wait(60);
 console.log('MISSING-EV: PZ',E('PZ&&PZ.kind'),'| reviewed',!!E(`Store.games.find(x=>x.id===window.id_g8).reviewed`),'| toast',txt('toast'));
 // g1 review: end mid-way -> not reviewed
 E(`startReview(Store.games.find(x=>x.id===window.id_g1))`);await wait(30);
 console.log('REVIEW g1 started',E('PZ.kind'),E('PZ.items.length'),'state',E('PZ.state'),'title',txt('pzTitle'),'| end btn',txt('pzEnd'),'more hidden',$('pzMore').hidden,'open hidden',$('pzOpen').hidden);
 click($('pzEnd'));await wait(30);console.log('  pzEnd mid: PZ',E('PZ'),'reviewed',!!E(`Store.games.find(x=>x.id===window.id_g1).reviewed`),'heute shown',!$('t-heute').hidden,'pz hidden',$('pz').hidden);
 // full review: wrong attempt, hint, sol, next ...
 E(`startReview(Store.games.find(x=>x.id===window.id_g1))`);await wait(30);
 const it=E('PZ.items[0]');const played=it.played;
 // wrong move: try the played move (from game) -> find uci via chess
 E(`(()=>{const c=new Chess(PZ.items[0].fen);const m=c.moves({verbose:true}).find(m=>!PZ.items[0].good.includes(m.from+m.to));puzzleAttempt(m.from,m.to)})()`);await wait(10);
 console.log('  wrong:',E('PZ.state'),txt('pzMsg').slice(0,120));
 E(`puzzleAttempt('${it.best.slice(0,2)}','${it.best.slice(2,4)}')`);await wait(10);
 console.log('  right after wrong: state',E('PZ.state'),'score',E('PZ.score'),'|',txt('pzMsg').slice(0,300));
 click($('pzNext'));await wait(20);console.log('  item2 state',E('PZ.state'),'title',txt('pzTitle'));
 click($('pzSol'));await wait(10);console.log('  sol:',txt('pzMsg').slice(0,200));
 click($('pzNext'));await wait(40);
 console.log('  DONE title',txt('pzTitle'),'|',txt('pzMsg'),'| more',!$('pzMore').hidden,txt('pzMore'),'| open',!$('pzOpen').hidden,'| end',txt('pzEnd'));
 console.log('  reviewed saved',!!E(`Store.games.find(x=>x.id===window.id_g1).reviewed`),JSON.stringify(E(`Store.games.find(x=>x.id===window.id_g1).rv`)));
 // pzOpen
 click($('pzOpen'));await wait(40);console.log('  pzOpen: PZ',E('PZ'),'analyse shown',!$('v-analyse').hidden,'pz hidden',$('pz').hidden,'mno',txt('mno'),'G',E('G.id')===E('window.id_g1'));
 console.log('ERRORS',errors.length?errors:'none');
 // write state for next script
 process.exit(0)})();
