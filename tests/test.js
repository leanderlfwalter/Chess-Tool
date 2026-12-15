const {JSDOM}=require('jsdom');const fs=require('fs');
const {Chess}=require('/home/claude/chess/chess-0.10.3.js');
let html=fs.readFileSync('/home/claude/chess/index.html','utf8');
const chessSrc=fs.readFileSync('/home/claude/chess/chess-0.10.3.js','utf8');
html=html.replace('<script src="chess-0.10.3.js"></script>','<script>'+chessSrc+'</script>').replace(/<link[^>]*fonts[^>]*>/g,'');
// Fake-Engine-Daten für alle Stellungen der Partie
const pgn=fs.readFileSync('/home/claude/chess/game.pgn','utf8');const c=new Chess();c.load_pgn(pgn);const hist=c.history({verbose:true});
const r=new Chess();const fens=[r.fen()];for(const m of hist){r.move(m.san);fens.push(r.fen())}
const EV={};fens.forEach((f,i)=>{const g=new Chess(f);const ms=g.moves({verbose:true});if(!ms.length)return;
 const cp=(i>=13?-220:20)+(i>=32?260:0)+(i>=56?-900:0); // Weiß-Sicht, schwankend
 const n=ms.length,mk=(k)=>{const j=((k%n)+n)%n;return{pv:[ms[j].from+ms[j].to],cp}};
 const L=[mk(ms.length-1),mk(ms.length-2),mk(ms.length-3)];L[1].cp=cp-30;L[2].cp=cp-60;if(i%2){L[1].cp=cp+30;L[2].cp=cp+60}EV[f]={d:15,best:L[0].pv[0],cp,lines:L}});
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.test/',pretendToBeVisual:true,beforeParse(w){
 w.localStorage.setItem('sfev3',JSON.stringify(EV));
 w.ResizeObserver=class{observe(){}};
 w.__lichess=null;w.fetch=async(u,o)=>{u=String(u);if(u==='openings.json')return{ok:true,json:async()=>JSON.parse(fs.readFileSync('/home/claude/chess/openings.json','utf8'))};if(u.includes('lichess.org/api/puzzle'))return{ok:true,json:async()=>w.__lichess};if(u.includes('tablebase'))return{ok:true,json:async()=>({category:'win',dtm:5,moves:[{san:'Kd2',uci:'e1d2'}]})};if(w.__fetch)return w.__fetch(u,o);return{ok:false,status:404,json:async()=>({})}};
 w.addEventListener('error',e=>errors.push('ERR '+e.message));
 w.console.error=(...a)=>errors.push('CE '+a.join(' '));
}});
const w=dom.window,d=w.document,$=id=>d.getElementById(id);
setTimeout(()=>{
 try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 console.log('eprog:',$('eprog').textContent,'| errNext disabled:',$('errNext').disabled);
 click($('errNext'));console.log('after errNext mno:',$('mno').textContent,'tag:',$('mtag').textContent,'| was:',$('was').textContent.slice(0,80));
 click($('errNext'));console.log('after errNext2 mno:',$('mno').textContent);
 click(d.querySelector('.tabs button[data-t=bericht]'));
 console.log('report players:',$('rPlayers').textContent.replace(/\s+/g,' ').slice(0,200));
 console.log('errs count:',$('rErrs').querySelectorAll('button').length,'| train:',$('trainBtn').textContent,$('trainInfo').textContent);
 click($('trainBtn'));
 console.log('train title:',$('trTitle').textContent,'| msg:',$('trMsg').textContent.slice(0,120),'| mv hidden:',$('mv').hidden);
 // falscher Versuch: irgendeine legale Figur, die nicht Top-3 ist
 const T=w.document.querySelectorAll('.sq');
 // Hinweis + Lösung
 click($('trHint'));console.log('hint squares:',d.querySelectorAll('.sq.hint').length);
 click($('trSol'));console.log('solved msg:',$('trMsg').textContent.slice(0,80),'| mv hidden:',$('mv').hidden);
 click($('trNext'));console.log('next:',$('trTitle').textContent);
 // richtiger Versuch über Brettklicks: bester Zug der aktuellen Stellung
 const cur=$('trMsg').textContent;
 // Zugriff auf beste Züge via EV der Brett-FEN ist intern; stattdessen Pfeil? Nutze top-Liste nach Lösung nicht. Wir klicken Felder des ersten legalen Zugs:
 const sqs=[...d.querySelectorAll('.sq')];
 console.log('board squares:',sqs.length);
 click($('trEnd'));console.log('train hidden after end:',$('train').hidden);
 // Szenario: Figur anklicken und ziehen (Startstellung)
 click($('first'));click(d.querySelector('.tabs button[data-t=zug]'));
 click(d.querySelector('.sq[data-s=g1]'));console.log('targets:',d.querySelectorAll('.sq.tm,.sq.tc').length);
 click(d.querySelector('.sq[data-s=f3]'));console.log('var visible:',!$('var').hidden,'| line:',$('varLine').textContent,'| mno:',$('mno').textContent);
 click($('varEng'));console.log('after engine reply:',$('varLine').textContent);
 click($('varBack'));console.log('after back:',$('varLine').textContent);
 click($('varExit'));console.log('var hidden after exit:',$('var').hidden);
 // Kandidat aufklappen
 const det=d.querySelector('#top details');console.log('candidates:',d.querySelectorAll('#top details').length);
 click(d.querySelector('.tabs button[data-t=zuege]'));console.log('moves buttons:',d.querySelectorAll('#moves button').length);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\n'):'none');process.exit(0)},500);
