// Übungsablauf mit richtigem Zug testen
const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
setTimeout(()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 console.log('errNext disabled:',$('errNext').disabled);
 click($('errNext'));console.log('err1:',$('mno').textContent,'|',$('mtag').textContent,'|',$('was').textContent.slice(0,90));
 click($('errNext'));console.log('err2:',$('mno').textContent,'|',$('mtag').textContent);
 click($('errPrev'));console.log('back:',$('mno').textContent);
 click(d.querySelector('.tabs button[data-t=bericht]'));
 console.log('players:',$('rPlayers').textContent.replace(/\\s+/g,' ').slice(0,230));
 console.log('errs:',[...$('rErrs').querySelectorAll('button')].map(b=>b.textContent).join(' || '));
 console.log('train:',$('trainBtn').textContent,$('trainInfo').textContent);
 click($('trainBtn'));
 console.log('T:',$('trTitle').textContent,'|',$('trMsg').textContent.slice(0,140),'| mv hidden',$('mv').hidden,'| arrows',$('arrows').querySelectorAll('line').length);
 // falscher Versuch: wähle eine legale Figur/Zug, der nicht in den Top 3 ist
 const fen=[...d.querySelectorAll('.sq')].length;
 // Zug aus Stellung vor 16...Rb8 suchen
 const C=w.Chess;const P=fens[31];const g=new C(P);const ms=g.moves({verbose:true});
 const top=EV[P].lines.map(l=>l.pv[0]);const bad=ms.find(m=>!top.includes(m.from+m.to));
 click(d.querySelector('.sq[data-s='+bad.from+']'));click(d.querySelector('.sq[data-s='+bad.to+']'));
 console.log('wrong:',$('trMsg').textContent.slice(-90));
 click($('trHint'));console.log('hint sq:',d.querySelectorAll('.sq.hint').length);
 const good=EV[P].best;click(d.querySelector('.sq[data-s='+good.slice(0,2)+']'));click(d.querySelector('.sq[data-s='+good.slice(2,4)+']'));
 console.log('right:',$('trMsg').textContent.slice(0,150),'| var hidden',$('vbar').hidden,'| mv hidden',$('mv').hidden,'| score',$('trScore').textContent);
 click($('trNext'));console.log('after next:',$('trTitle').textContent,'|',$('trMsg').textContent.slice(0,100));
 click($('trEnd'));
 // Einzel-Übung aus dem Was-Kasten
 click($('errNext'));const b2=[...$('was').querySelectorAll('button')].find(b=>/selbst/.test(b.textContent));click(b2);console.log('single:',$('trTitle').textContent);
 click($('trSol'));console.log('solved:',$('trMsg').textContent.slice(0,90),'| arrows',$('arrows').querySelectorAll('line').length);
 click($('trNext'));console.log('done:',$('trTitle').textContent,$('trMsg').textContent);
 click($('trEnd'));console.log('train hidden:',$('train').hidden);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},500);`);
