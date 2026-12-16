const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
setTimeout(()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 const pd=el=>{el.dispatchEvent(new w.MouseEvent('pointerdown',{bubbles:true,button:0}));el.dispatchEvent(new w.MouseEvent('pointerup',{bubbles:true}))};
 // zu Zug 5 gehen, dann eigenen Zug
 for(let k=0;k<4;k++)click($('next'));
 console.log('at:',$('mno').textContent,'| backGame hidden:',$('backGame').hidden);
 const C=w.Chess;const P=fens[4];const g=new C(P);const ms=g.moves({verbose:true});const m=ms.find(x=>x.from+x.to!=='e2e4'&&x.san!=='Nf6');
 pd(d.querySelector('.sq[data-s='+m.from+']'));console.log('targets shown:',d.querySelectorAll('.sq.tm,.sq.tc').length);
 pd(d.querySelector('.sq[data-s='+m.to+']'));
 console.log('scenario:',$('mno').textContent,'| backGame:',$('backGame').hidden,$('backGame').textContent);
 click($('prev'));console.log('after ◀:',$('mno').textContent,'| var hidden:',$('vbar').hidden,'| backGame hidden:',$('backGame').hidden);
 click($('next'));console.log('after ▶ (Partie):',$('mno').textContent);
 // erneut Szenario und Zur Partie
 click($('prev'));pd(d.querySelector('.sq[data-s='+m.from+']'));pd(d.querySelector('.sq[data-s='+m.to+']'));
 click($('backGame'));console.log('after Zur Partie:',$('mno').textContent,'| var hidden:',$('vbar').hidden);
 // Klick auf eigene Figur zweimal = abwählen
 const own=d.querySelector('.sq .pc')?.parentNode;
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},500);`);
