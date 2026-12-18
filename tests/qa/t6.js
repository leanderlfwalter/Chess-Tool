const {boot}=require('./h.js');const {pgn}=require('./gen.js');
(async()=>{const NOW=Date.parse('2027-01-10T08:30:00Z');const A=await boot({now:NOW});const {E,EA,txt,d,errors}=A;
 const p=pgn({t:Date.parse('2027-01-10T07:50:00Z'),seed:51,plies:30}).pgn;const p2=pgn({t:Date.parse('2027-01-10T08:10:00Z'),seed:52,plies:30}).pgn;
 for(const x of [p,p2])await EA(`(async()=>{const p=${JSON.stringify(x)};const g=buildGame(p);await Store.save({id:g.id,white:g.h.White,black:g.h.Black,me:'LeanderWalter',pgn:p,savedAt:1,src:'pgn',sum:null})})()`);
 E('view("heute")');console.log('TZ',process.env.TZ,'played',txt('hPlayed'),'| rows',[...d.querySelectorAll('#hInbox .hrowg .hmid span')].map(s=>s.textContent).join(' / '));
 // >8 rows
 for(let k=0;k<9;k++){const x=pgn({t:NOW-(k+1)*3600e3,seed:60+k,plies:30}).pgn;await EA(`(async()=>{const p=${JSON.stringify(x)};const g=buildGame(p);await Store.save({id:g.id,white:g.h.White,black:g.h.Black,me:'LeanderWalter',pgn:p,savedAt:1,src:'pgn',sum:null})})()`)}
 E('renderHeute()');console.log('rows',d.querySelectorAll('#hInbox .hrowg').length,'| more:',[...d.querySelectorAll('#hInbox p.mu')].map(x=>x.textContent).join(),'| badge',txt('navBadge'),'| debt warn',txt('hInbox').slice(0,60));
 console.log('ERRORS',errors.length?errors:'none');process.exit(0)})();
