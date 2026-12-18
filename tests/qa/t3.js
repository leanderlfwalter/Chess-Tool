// streak / day boundaries / DST / week strip / tilt / todayStats
const {boot}=require('./h.js');const {pgn,evMist}=require('./gen.js');
const H=3600e3;
async function streak(label,nowIso,days){const A=await boot({now:Date.parse(nowIso),ls:{days},bootMs:700});const {E,txt,$,d,errors}=A;
 E('view("heute")');const s=E('(()=>{const s=streakInfo();return{n:s.n,today:s.today}})()');
 const wk=[...d.querySelectorAll('#hWeek i')].map(i=>i.title+(i.className.includes('on')?'*':''));
 console.log(label.padEnd(34),'n=',s.n,'today=',s.today,'| hStreak',txt('hStreak'),'| week',wk.join(' '),errors.length?errors:'');A.w.close()}
(async()=>{
 console.log('TZ',process.env.TZ);
 await streak('yesterday+daybefore, today open','2027-01-10T12:00:00Z',['2027-01-08','2027-01-09']);   // expect 2
 await streak('missed yesterday','2027-01-10T12:00:00Z',['2027-01-07','2027-01-08']);                // expect 0
 await streak('gap then today','2027-01-10T12:00:00Z',['2027-01-07','2027-01-08','2027-01-10']);     // expect 1
 await streak('today 00:05 local','2027-01-09T23:05:00Z',['2027-01-09','2027-01-08']);              // Berlin 00:05 Jan10 -> expect 2
 await streak('DST spring 00:30 (Mar30)','2026-03-29T22:30:00Z',['2026-03-28','2026-03-29']);        // expect 2
 await streak('DST fall 23:30 (Oct25)','2026-10-25T22:30:00Z',['2026-10-24','2026-10-25']);          // expect 2
 // todayStats around local midnight
 const NOW=Date.parse('2027-01-10T12:00:00Z');
 const g=(o)=>pgn(Object.assign({plies:30},o));
 const L1=g({t:NOW-1*H,seed:31,result:'0-1'}),L2=g({t:NOW-2*H,seed:32,result:'0-1'}),W3=g({t:NOW-3*H,seed:33,result:'1-0'}),X=g({white:'A',black:'B',t:NOW-0.2*H,seed:34,result:'0-1'});
 const ev=Object.assign({},evMist(L1.pgn,[15]),evMist(L2.pgn,[]));
 const A=await boot({now:NOW,ev});const {E,EA,txt,$,errors}=A;
 const add=async(p,extra)=>EA(`(async()=>{const p=${JSON.stringify(p)};const g=buildGame(p);const rec=Object.assign({id:g.id,white:g.h.White,black:g.h.Black,result:g.h.Result,me:'LeanderWalter',pgn:p,savedAt:Date.now(),src:'chesscom',end:Date.parse(g.h.UTCDate.replace(/\\./g,'-')+'T'+g.h.UTCTime+'Z'),sum:null},${JSON.stringify(extra||{})});if(rec.withSum)rec.sum=summaryOf(g,rec);delete rec.withSum;await Store.save(rec);return g.id})()`);
 const id1=await add(L1.pgn,{withSum:1}),id2=await add(L2.pgn,{withSum:1}),id3=await add(W3.pgn),idx=await add(X.pgn);
 E('view("heute")');
 console.log('TILT 2 losses (+newer not-mine loss):',!$('hNudge').hidden,'| btn disabled',$('hNudge').querySelector('button')&&$('hNudge').querySelector('button').disabled,'| target',E('tiltCheck()&&tiltCheck().id')===id1);
 await EA(`updateSaved('${id1}',{reviewed:Date.now()})`);E('renderHeute()');console.log('TILT newest reviewed:',!$('hNudge').hidden);
 await EA(`updateSaved('${id1}',{reviewed:null})`);A.setNow(NOW+5.5*H);E('renderHeute()');console.log('TILT after 5.5h:',!$('hNudge').hidden);
 A.setNow(NOW+6.5*H);E('renderHeute()');console.log('TILT after 6.5h:',!$('hNudge').hidden);
 A.setNow(NOW);
 // tilt with a newest unanalysed aborted game loss
 const AB=pgn({t:NOW-0.1*H,seed:35,plies:2,result:'0-1'});const idab=await add(AB.pgn);E('renderHeute()');
 console.log('TILT newest = aborted 1-move loss:',!$('hNudge').hidden,'| btn disabled',$('hNudge').querySelector('button')&&$('hNudge').querySelector('button').disabled,'| aborted in inbox',E(`inbox().some(x=>x.id==='${idab}')`));
 console.log('STATS played/rev/debt',txt('hPlayed'),txt('hRev'),txt('hDebt'));
 // skip counts as reviewed today?
 await EA(`updateSaved('${id2}',{reviewed:Date.now(),rv:{skip:1}})`);E('renderHeute()');console.log('after skip: rev',txt('hRev'));
 console.log('ERRORS',errors.length?errors:'none');process.exit(0)})();
