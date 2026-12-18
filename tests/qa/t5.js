// dedupeGames + maybeSync
process.on('unhandledRejection',e=>{console.log('  [unhandledRejection]',String(e&&e.message||e))});
const {boot}=require('./h.js');const {pgn,evMist}=require('./gen.js');
const NOW=Date.parse('2027-01-10T12:00:00Z');const H=3600e3;
(async()=>{
 const P1=pgn({t:NOW-1*H,seed:41,plies:30,result:'1-0'});
 const P1anon=P1.pgn.replace('[Black "Opp"]','[Black "Gegner"]');           // seed-style anonymised copy (different id)
 const Q1=pgn({white:'Alice',black:'Bob',t:NOW-1*H,seed:42,plies:30,result:'1-0'}); // different game, same second+result
 const U1=pgn({t:NOW-2*H,seed:43,plies:30,result:'*'}).pgn.replace(/\[UTCDate "[^"]*"\]/,'[UTCDate "????.??.??"]').replace(/\[UTCTime "[^"]*"\]/,'[UTCTime "??:??:??"]');
 const U2=pgn({white:'Carl',black:'Dora',t:NOW-3*H,seed:44,plies:30,result:'*'}).pgn.replace(/\[UTCDate "[^"]*"\]/,'[UTCDate "????.??.??"]').replace(/\[UTCTime "[^"]*"\]/,'[UTCTime "??:??:??"]');
 const N1=pgn({t:NOW-4*H,seed:45,plies:30,noUTC:true}).pgn,N2=pgn({t:NOW-4*H,seed:46,plies:30,noUTC:true}).pgn;
 const ev=evMist(P1.pgn,[11]);
 let A=await boot({now:NOW,ev});let {E,EA,$,d,click,wait,txt,errors,fetchLog}=A;
 const save=async(p,extra)=>EA(`(async()=>{const p=${JSON.stringify(p)};const g=buildGame(p);const rec=Object.assign({id:g.id,white:g.h.White,black:g.h.Black,result:g.h.Result,me:'LeanderWalter',pgn:p,savedAt:Date.now(),sum:null},${JSON.stringify(extra||{})});if(rec.withSum)rec.sum=summaryOf(g,rec);delete rec.withSum;await Store.save(rec);return g.id})()`);
 const n0=E('Store.games.length');
 const idSeed=await save(P1anon,{src:'chess.com',withSum:0,reviewed:NOW-0.5*H,lessons:{x:1},rv:{n:2,score:1}});
 const idCC=await save(P1.pgn,{src:'chesscom',end:NOW-H});
 const idQ=await save(Q1.pgn,{src:'pgn'});
 const idU1=await save(U1,{src:'pgn'}),idU2=await save(U2,{src:'pgn'});
 const idN1=await save(N1,{src:'pgn'}),idN2=await save(N2,{src:'pgn'});
 console.log('ids distinct',new Set([idSeed,idCC,idQ,idU1,idU2,idN1,idN2]).size,'| count',n0,'->',E('Store.games.length'));
 await EA('dedupeGames()');
 const has=id=>E(`Store.games.some(x=>x.id==='${id}')`);
 console.log('after dedupe count',E('Store.games.length'));
 console.log(' real dup: chesscom kept',has(idCC),'seed removed',!has(idSeed),'| merged reviewed',E(`Store.games.find(x=>x.id==='${idCC}').reviewed`)===NOW-0.5*H,'lessons',!!E(`Store.games.find(x=>x.id==='${idCC}').lessons`),'rv',JSON.stringify(E(`Store.games.find(x=>x.id==='${idCC}').rv`)));
 console.log(' different game same second+result (Alice-Bob) kept:',has(idQ));
 console.log(' "????" headers: U1 kept',has(idU1),'U2 kept',has(idU2));
 console.log(' no UTC headers: N1',has(idN1),'N2',has(idN2));
 console.log(' ERRORS',errors.length?errors:'none');A.w.close();
 // maybeSync
 let archCalls=0,monthCalls=0;
 A=await boot({now:NOW,ls:{ccUser:'tester'},hash:'#partien'});({E,EA,$,d,click,wait,txt,errors}=A);
 A.w.__fetch=async u=>{if(u.includes('/games/archives')){archCalls++;await new Promise(r=>setTimeout(r,300));return{ok:true,json:async()=>({archives:['https://api.chess.com/pub/player/tester/games/2027/01']})}}
  if(u.includes('api.chess.com/pub/player/tester/games/2027/01')){monthCalls++;return{ok:true,json:async()=>({games:[]})}}return null};
 const a0=archCalls;
 E('view("heute")');E('view("profil")');E('view("heute")');E('view("partien")');E('view("heute")');await wait(900);
 console.log('SYNC rapid view switches -> archive fetches:',archCalls-a0,'| lastSync set',!!A.w.localStorage.getItem('lastSync'));
 const a1=archCalls;E('view("profil")');E('view("heute")');await wait(50);console.log('  within 5 min again:',archCalls-a1);
 A.setNow(NOW+5.1*60e3);E('view("profil")');E('view("heute")');await wait(700);console.log('  after 5.1 min:',archCalls-a1);
 // failure path
 A.w.__fetch=async u=>{if(u.includes('/games/archives')){archCalls++;return{ok:false,status:500,json:async()=>({})}}return null};
 A.setNow(NOW+20*60e3);const a2=archCalls;E('view("profil")');E('view("heute")');await wait(50);E('view("profil")');E('view("heute")');await wait(50);E('view("profil")');E('view("heute")');await wait(50);
 console.log('  failing sync: fetches for 3 heute visits',archCalls-a2,'| syncSt',txt('syncSt'));
 console.log(' ERRORS',errors.length?errors:'none');
 process.exit(0)})();
