const {boot}=require('./h.js');
(async()=>{const A=await boot({});const {E,txt,errors}=A;
console.log('games',E('Store.games.length'),'ready',E('Store.ready'));
console.log(E("Store.games.map(r=>[r.id,r.src,sideOf(r),fullMoves(r),(buildGame(r.pgn)||{}).N/2,new Date(recTime(r)).toISOString(),!!r.sum].join(' ')).join('\\n')"));
console.log('inbox',txt('hInbox').slice(0,300));
console.log('ERR',errors);process.exit(0)})();
