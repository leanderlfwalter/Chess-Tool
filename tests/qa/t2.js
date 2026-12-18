// pzMore/pzOpen edge cases, variation/puzzle interplay, inacc-only count
const {boot}=require('./h.js');const {pgn,evMist}=require('./gen.js');const {evFor}=require('./h.js');
const NOW=Date.parse('2027-01-10T12:00:00Z');const H=3600e3;
const G={};
G.a=pgn({t:NOW-1*H,seed:21,plies:50,result:'0-1'});   // 1 blunder
G.clean=pgn({t:NOW-2*H,seed:22,plies:40});            // clean, analysed -> next in pzMore
G.inacc=pgn({t:NOW-3*H,seed:23,plies:50});            // only inaccuracies (3)
const inaccEV=evFor(G.inacc.pgn,i=>{let cp=0;for(const q of [21,31,41])if(i>=q)cp-=100;return cp}).EV;
const ev=Object.assign({},evMist(G.a.pgn,[25]),evMist(G.clean.pgn,[]),inaccEV);
(async()=>{const A=await boot({now:NOW,ev});const {E,EA,$,d,click,wait,txt,errors}=A;
 const add=async(k,extra)=>EA(`(async()=>{const p=${JSON.stringify(G[k].pgn)};const g=buildGame(p);const rec=Object.assign({id:g.id,white:g.h.White,black:g.h.Black,result:g.h.Result,me:'LeanderWalter',pgn:p,savedAt:Date.now(),src:'chesscom',end:Date.parse(g.h.UTCDate.replace(/\\./g,'-')+'T'+g.h.UTCTime+'Z'),sum:null},${JSON.stringify(extra||{})});if(rec.withSum)rec.sum=summaryOf(g,rec);delete rec.withSum;await Store.save(rec);window['id_${k}']=g.id;return g.id})()`);
 await add('a',{withSum:1});await add('clean',{withSum:1});await add('inacc',{withSum:1});
 E('view("heute")');await wait(30);
 // inacc-only: button vs items
 const ii=E(`inbox().findIndex(x=>x.id===window.id_inacc)`);console.log('INACC row:',[...d.querySelectorAll('#hInbox .hrowg')][ii].textContent.replace(/\s+/g,' '),'| sum.cls',JSON.stringify(E(`Store.games.find(x=>x.id===window.id_inacc).sum.cls`)),'| reviewItems n',E(`reviewItems(Store.games.find(x=>x.id===window.id_inacc)).items.length`));
 // review a -> done -> pzMore -> next is 'clean' (0 items)
 E(`startReview(Store.games.find(x=>x.id===window.id_a))`);await wait(20);
 for(let k=0;k<4&&!E('PZ.done');k++){click($('pzSol'));click($('pzNext'));await wait(20)}
 console.log('A done:',txt('pzTitle'),'| more',txt('pzMore'),!$('pzMore').hidden);
 click($('pzMore'));await wait(60);
 console.log('PZMORE->clean: PZ',E('PZ'),'| pz box hidden',$('pz').hidden,'| pzTitle',txt('pzTitle'),'| heute shown',!$('t-heute').hidden,'| analyse shown',!$('v-analyse').hidden,'| toast',txt('toast'));
 // click buttons on stale box
 click($('pzEnd'));click($('pzMore'));click($('pzOpen'));await wait(20);console.log('  after clicking stale buttons: pz hidden',$('pz').hidden,'heute',!$('t-heute').hidden);
 // pzOpen when record deleted meanwhile
 E('view("heute")');await wait(10);
 // fresh 'a' review again (mark unreviewed)
 await EA(`updateSaved(window.id_a,{reviewed:null})`);
 E(`startReview(Store.games.find(x=>x.id===window.id_a))`);await wait(20);for(let k=0;k<4&&!E('PZ.done');k++){click($('pzSol'));click($('pzNext'));await wait(20)}
 await EA(`Store.remove(window.id_a)`);click($('pzOpen'));await wait(30);
 console.log('PZOPEN deleted rec: PZ',E('PZ'),'| pz box hidden',$('pz').hidden,'| title',txt('pzTitle'));
 // variation open, then start review, then end
 E('view("analyse")');E(`setGame(buildGame(${JSON.stringify(G.a.pgn)}))`);await wait(20);
 click(d.querySelector('.tabs button[data-t=zug]'));E('go(4)');await wait(10);
 // make a variation move from current position
 const mv=E(`(()=>{const c=new Chess(PL()[4].ff);const m=c.moves({verbose:true})[0];return m.from+m.to})()`);
 const mv2=E(`(()=>{const c=new Chess(PL()[4].ff);const nx=PL()[5].u;const m=c.moves({verbose:true}).find(m=>m.from+m.to!==nx);return m.from+m.to})()`);E("tryMove('"+mv2.slice(0,2)+"','"+mv2.slice(2,4)+"')");await wait(10);
 console.log('VAR before:',!$('vpill').hidden,'mno',txt('mno'));
 await EA(`updateSaved(window.id_clean,{reviewed:null})`);
 E(`startReview(Store.games.find(x=>x.id===window.id_inacc))`);await wait(20);console.log('  review started',E('PZ.kind'),'vpill hidden during',$('vpill').hidden);
 click($('pzEnd'));await wait(20);E('view("analyse")');await wait(10);console.log('  after pzEnd: VAR restored',!$('vpill').hidden,'mno',txt('mno'));
 // another puzzle running (SRS), then start review, then end review
 E('view("profil")');await wait(10);click($('allBtn'));await wait(30);console.log('PUZZLE running:',E('PZ.kind'),E('PZ.state'),'flip?',E('PZ.line[0].ff.split(" ")[1]'));
 E('view("heute")');await wait(10);E(`startReview(Store.games.find(x=>x.id===window.id_inacc))`);await wait(20);console.log('  review over puzzle:',E('PZ.kind'),'back',JSON.stringify(E('PZ.back&&{cur:PZ.back.cur,VAR:!!PZ.back.VAR,flip:PZ.back.flip}')));
 click($('pzEnd'));await wait(20);E('view("analyse")');await wait(10);console.log('  after end: vpill shown',!$('vpill').hidden,'mno',txt('mno'));
 console.log('ERRORS',errors.length?errors:'none');process.exit(0)})();
