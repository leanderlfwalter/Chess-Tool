// Coach: Auswertung, Baustellen, Plan, Fokus-Training, Vorteil verwerten (Engine-Attrappe), XP/Motive, Klartext, Chat (API-Attrappe)
const fs=require('fs');const {Chess}=require('/home/claude/chess/chess-0.10.3.js');
let base=fs.readFileSync('/tmp/jt/test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
// synthetische Partien mit fertigen Zusammenfassungen
const now=Date.now(),SYN=[];const tags=['hanging','ignored','fork','missedTactic','moved','positional'];
const cvFen='r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';
for(let s=0;s<15;s++)for(let k=0;k<6;k++){const i=s*6+k,res=[1,1,0,0,0,0][k],t=now-(s*1.3+0.1)*864e5+k*10*60e3,side=i%2?'b':'w';
 const tg={};tg[tags[i%6]]=1+(i%3===0?1:0);if(i%4===0)tg.hanging=(tg.hanging||0)+1;
 const co={tot:0.5,lw:{},lp:{'Eröffnung':0.05,'Mittelspiel':0.3,'Endspiel':0.15},fast:{n:8,fe:i%2,E:2,dw:i%2?0.12:0,tm:30},tt:{dw:i%5===0?0.1:0},avgT:5.2,dec:res===0?{i:12,dw:0.4,tag:tags[i%6],ph:'Mittelspiel',san:'Qd2',mv:'12. Qd2',fast:i%2===1,tt:false,spent:2}:null,cv:i%7===0?{fen:cvFen,best:'h5f7',ev:600,after:50,played:'Bd3',mv:'4. Bd3',ph:'Eröffnung',fr:'f6',to:'f6'}:null,ot:0,ev10:-60};
 for(const x in tg)co.lw[x]=0.12*tg[x];
 const sum={v:6,side,res,myElo:650+(i%9),oppElo:660,ts:t,tcl:'blitz',acc:{w:70,b:70},pe:{},cls:{mist:1,blun:1,inacc:2,good:20},tags:{w:side==='w'?tg:{},b:side==='b'?tg:{}},items:[{id:'it'+i,fen:new Chess().fen(),good:['e2e4'],best:'e2e4',played:'a3',mv:'1. a3',tag:tags[i%6],cls:'mist',game:'Du – Gegner'}],ph:{'Eröffnung':{n:8,loss:200},'Mittelspiel':{n:14,loss:900},'Endspiel':{n:6,loss:500}},moves:28,pun:{opp:2,hit:1},conv:{had:i%3===0,won:i%3===0&&res===1},def:{had:false,saved:false},missedMates:0,time:{has:true,errs:4,tt:1},opening:{eco:'C50',name:'Italian Game',fam:'Italian Game',leave:null},co};
 const W=side==='w'?'LeanderWalter':'Opp',B=side==='w'?'Opp':'LeanderWalter';
 SYN.push({id:'syn'+i,me:'LeanderWalter',pgn:`[White "${W}"]\n[Black "${B}"]\n[Result "${res?(side==='w'?'1-0':'0-1'):(side==='w'?'0-1':'1-0')}"]\n[WhiteElo "650"]\n[BlackElo "660"]\n[TimeControl "180+2"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 *`,end:t,savedAt:t,timeClass:'blitz',sum})}
global.__SYN=SYN;
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const {Store,G,PZ,SRS,updateSaved,dedupeGames,egMove,EGL,REPQ,EVS,cvMove,askCoach}=__dbg();return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));const T=s=>s.replace(/\\s+/g,' ').trim();
setTimeout(async()=>{try{
 // echte Zusammenfassung der Demo-Partie enthält Coach-Daten
 const co=E('JSON.stringify(summaryOf(G,null).co)');console.log('0 demo co:',co&&co.slice(0,400));
 w.__syn=global.__SYN;await E("(async()=>{for(const r of window.__syn)await Store.save(r)})()");await wait(30);
 click(d.querySelector('.top-nav nav button[data-v=coach]'));await wait(50);
 console.log('1 coach shown:',!$('t-coach').hidden,'| hash:',w.location.hash,'| nav:',T(d.querySelector('.top-nav nav').textContent));
 console.log('2 head:',T($('cHead').textContent).slice(0,400));
 console.log('3 plan:',T($('cPlan').textContent).slice(0,500));
 console.log('4 bau:',d.querySelectorAll('#cBau .cb').length,'|',T($('cBau').textContent).slice(0,900));
 console.log('5 where:',T($('cWhere').textContent).slice(0,500));
 console.log('6 mot:',T($('cMot').textContent).slice(0,300));
 console.log('7 hon:',T($('cHon').textContent).slice(0,600));
 console.log('8 chat:',T($('cCh'+'at')?'':d.querySelector('.cchat').textContent).slice(0,300));
 // Fokus-Training über Baustelle 1
 const b1=d.querySelector('#cBau .cb .cbf .btn');console.log('9 focus btn:',b1&&b1.textContent);click(b1);await wait(40);
 console.log('  started:',E('PZ.kind'),E('PZ.items.length'),E('PZ.tag'),'| state:',E('PZ.state'),'| forceRoutine:',E('!!PZ.forceRoutine'));
 const xp0=E("JSON.parse(localStorage.getItem('xp')||'{}').t||0");
 for(let k=0;k<30&&!E('PZ.done');k++){const st=E('PZ.state');if(st==='scan1'||st==='scan2'){click($('pzNone'));await wait(5);continue}
  if(st==='ask'||st==='wrong'){const it=E('PZ.items[PZ.k]');if(it.src!=='lichess'&&k%2===0){E("puzzleAttempt('"+it.best.slice(0,2)+"','"+it.best.slice(2,4)+"')");await wait(5)}else click($('pzSol'))}await wait(5);click($('pzNext'));await wait(30)}
 console.log('10 focus done:',$('pzTitle').textContent,'|',T($('pzMsg').textContent).slice(0,160),'| end:',$('pzEnd').textContent,'| xp:',xp0,'->',E("JSON.parse(localStorage.getItem('xp')||'{}').t"),'| mot:',E("localStorage.getItem('mot')"));
 click($('pzEnd'));await wait(30);console.log('11 back coach:',!$('t-coach').hidden,'| plan:',T($('cPlan').textContent).slice(0,260),'| level:',T(d.querySelector('.clv').textContent));
 // Blunder-Check (Denk-Routine erzwungen)
 E('startBlunderCheck()');await wait(30);console.log('12 blunder check:',E('PZ.kind'),E('PZ.state'),E('PZ.items.length'));click($('pzEnd'));await wait(20);
 // Vorteil verwerten mit Engine-Attrappe
 const cvb=[...d.querySelectorAll('#cBau .cbf button')].find(b=>/Vorteil verwerten/.test(b.textContent));console.log('13 conv btn:',!!cvb);
 E('startCV()');await wait(30);console.log('  conv:',E('PZ.kind'),E('PZ.state'),'| thr:',E('PZ.thr'),'| me:',E('PZ.me'),'| title:',$('pzTitle').textContent,'| msg:',T($('pzMsg').textContent).slice(0,200),'| items:',E('PZ.items.length'));
 const g=new Chess(cvFen);g.move({from:'h5',to:'f7'});const f1=g.fen();
 E("(()=>{const e=__dbg().EVS;e['"+f1+"']={d:15,best:'e8e7',cp:900,lines:[{pv:['e8e7'],cp:900}]};})()");
 // Ein schlechter Zug: Dame zurück nach h4 -> Bewertung fällt
 const g2=new Chess(cvFen);g2.move({from:'h5',to:'h4'});const f2=g2.fen();E("(()=>{const e=__dbg().EVS;e['"+f2+"']={d:15,best:'f6e4',cp:30,lines:[{pv:['f6e4'],cp:30}]};e['"+cvFen+"']={d:15,best:'h5f7',cp:600,lines:[{pv:['h5f7'],cp:600}]}})()");
 await E("cvMove('h5','h4')");await wait(50);console.log('14 oops:',E('PZ.state'),'|',T($('pzMsg').textContent).slice(0,220),'| undo:',!$('egUndo').hidden);
 click($('egUndo'));await wait(20);console.log('15 undo:',E('PZ.state'),E('PZ.line.length'));
 await E("cvMove('h5','f7')");await wait(50);console.log('16 checkmate? ',E('PZ.state'),'|',T($('pzMsg').textContent).slice(0,200),'| xp:',E("JSON.parse(localStorage.getItem('xp')||'{}').t"),'| cvd:',E("localStorage.getItem('cvd')"));
 click($('pzEnd'));await wait(20);console.log('17 back coach:',!$('t-coach').hidden);
 // Chat mit API-Attrappe
 let body=null;const of=w.fetch;w.fetch=async(u,o)=>{u=String(u);if(u.includes('api.anthropic.com')){body=JSON.parse(o.body);return{ok:true,status:200,json:async()=>({content:[{type:'text',text:'Klartext: **Du spielst zu schnell.** Mach heute den Blunder-Check.'}]})}}return of(u,o)};
 E("localStorage.setItem('apiKey',JSON.stringify('sk-ant-api03-abcdefghijklmnopqrstuvwxyz'))");
 const chip=d.querySelector('#ccChips .ccq');console.log('18 chips:',d.querySelectorAll('#ccChips .ccq').length,chip&&chip.textContent);click(chip);await wait(60);
 console.log('19 chat log:',T($('ccLog').textContent).slice(0,300),'| html bold:',/<b>/.test($('ccLog').innerHTML));
 console.log('   req model:',body&&body.model,'| msgs:',body&&body.messages.length,'| has DATEN:',body&&/DATEN/.test(body.messages[0].content),'| ctx len:',body&&body.messages[0].content.length);
 console.log('   ctx sample:',body&&body.messages[0].content.split('DATEN')[1].slice(0,900));
 $('ccIn').value='Und was noch?';$('ccForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await wait(60);console.log('20 second turn msgs:',body.messages.length,body.messages.map(m=>m.role).join(','),'| log items:',d.querySelectorAll('#ccLog .ccm').length);
 click($('ccClear'));await wait(10);console.log('21 cleared:',d.querySelectorAll('#ccLog .ccm').length);
 // Heute-Tagestraining folgt dem Coach-Fokus
 E("view('heute')");await wait(20);console.log('22 daily theory:',T($('hDaily').textContent).slice(0,200));
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
