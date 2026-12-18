// daily training: zero own items, lichess errors, end during load, streak
process.on('unhandledRejection',e=>{console.log('  [unhandledRejection]',String(e&&e.message||e))});
const {boot}=require('./h.js');
const NOW=Date.parse('2027-01-10T12:00:00Z');
// valid lichess puzzle json
const LP={game:{pgn:'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5'},puzzle:{id:'abc',rating:900,themes:['fork'],initialPly:7,solution:['e5f7','g5g2']}};
(async()=>{
 // A: no evals at all -> no own items; lichess returns null json (error)
 let A=await boot({now:NOW,noDemoEV:true,ls:{days:['2027-01-09']}});let {E,EA,$,d,click,wait,txt,errors}=A;
 E('view("heute")');console.log('A plan own/lich',JSON.stringify(E('(()=>{const p=dailyPlan();return[p.own.length,p.lich.length,p.tag]})()')),'| card',txt('hDaily').slice(0,120),'| btn disabled',[...$('hDaily').querySelectorAll('button')].map(b=>b.textContent+':'+b.disabled).join(','));
 E('startDaily()');await wait(60);console.log('  item1 state',E('PZ.state'),'|',txt('pzMsg'));
 for(let k=0;k<6&&!E('PZ.done');k++){if(E('PZ.state')==='err'){click($('pzNext'));await wait(50)}else break}
 console.log('  after all errors: done',E('PZ.done'),'|',txt('pzTitle'),'|',txt('pzMsg'),'| days',A.w.localStorage.getItem('days'));
 click($('pzEnd'));await wait(20);console.log('  heute streak',txt('hStreak'),'daily',txt('hDaily').slice(0,40));
 console.log('  ERRORS',errors.length?errors:'none');A.w.close();
 // B: pzEnd while lichess loading, then fetch fails -> exception?
 A=await boot({now:NOW,noDemoEV:true});({E,EA,$,d,click,wait,txt,errors}=A);
 let rel;A.w.__fetch=(u)=>u.includes('lichess.org/api/puzzle')?new Promise(r=>{rel=r}):null;
 E('view("heute")');E('startDaily()');await wait(30);console.log('B loading state',E('PZ.state'),'| end btn visible',!$('pzEnd').hidden,txt('pzEnd'));
 click($('pzEnd'));await wait(10);console.log('  ended: PZ',E('PZ'));
 rel({ok:false,status:500,json:async()=>({})});await wait(50);console.log('  ERRORS after late failure:',errors.length?errors:'none');A.w.close();
 // C: pzEnd while loading, start a review, then lichess load succeeds -> corrupts review?
 A=await boot({now:NOW});({E,EA,$,d,click,wait,txt,errors}=A);
 A.w.__fetch=(u)=>u.includes('lichess.org/api/puzzle')?new Promise(r=>{rel=r}):null;
 E('view("heute")');
 // force a daily that starts with a lichess item: own empty via plan override not possible -> use startPuzzles directly with a lichess item
 E(`startPuzzles(lichessSet('fork',1),'daily',{from:'heute'})`);await wait(20);console.log('C state',E('PZ.state'));
 click($('pzEnd'));await wait(10);
 await EA(`(async()=>{const r=Store.games.find(x=>x.id===G.id);await updateSaved(r.id,{end:Date.now()-3600e3,sum:G.sum,reviewed:null})})()`);
 E(`startReview(Store.games.find(x=>x.id===G.id))`);await wait(20);const fen0=E('PZ.line[0].ff'),itf=E('PZ.items[0].fen');console.log('  review started; line==item fen',fen0===itf);
 rel({ok:true,json:async()=>LP});await wait(80);
 console.log('  after late lichess success: kind',E('PZ&&PZ.kind'),'| line[0]==review item fen',E('PZ.line[0].ff')===E('PZ.items[PZ.k].fen'),'| line[0]',E('PZ.line[0].ff'));
 console.log('  ERRORS',errors.length?errors:'none');A.w.close();
 // D: normal daily (demo evals): count, interleave, done twice same day
 A=await boot({now:NOW});({E,EA,$,d,click,wait,txt,errors}=A);A.w.__lichess=LP;
 E('view("heute")');E('startDaily()');await wait(60);console.log('D items',E("PZ.items.map(x=>x.src||'own').join(',')"));
 for(let k=0;k<30&&!E('PZ.done');k++){const st=E('PZ.state');if(st==='scan1'||st==='scan2'){click($('pzNone'));await wait(5);continue}if(st==='load'){await wait(50);continue}if(st==='ask'||st==='wrong')click($('pzSol'));await wait(5);click($('pzNext'));await wait(60)}
 console.log('  done',txt('pzTitle'),'|',txt('pzMsg'),'| days',A.w.localStorage.getItem('days'),'best',A.w.localStorage.getItem('bestStreak'));
 click($('pzEnd'));await wait(20);console.log('  heute daily card:',txt('hDaily').slice(0,140));
 console.log('  ERRORS',errors.length?errors:'none');
 process.exit(0)})();
