let base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
// Fake-Engine auch für eine Variante ab Stellung 4: Zug m, danach 4 Halbzüge PV
base=base.replace('const errors=[];',`const errors=[];
{const g=new Chess(fens[4]);const m=g.moves({verbose:true}).find(x=>x.san!==hist[4].san&&x.piece==='n');global.VM=m;g.move(m.san);const f1=g.fen();const pv=[];const h=new Chess(f1);for(let k=0;k<4;k++){const ms=h.moves({verbose:true});const x=ms[0];pv.push(x.from+x.to+(x.promotion||''));h.move(x.san)}
 EV[f1]={d:15,best:pv[0],cp:-50,lines:[{pv,cp:-50}]};}`);
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));
setTimeout(async()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 const pd=el=>{el.dispatchEvent(new w.MouseEvent('pointerdown',{bubbles:true,button:0}));el.dispatchEvent(new w.MouseEvent('pointerup',{bubbles:true}))};
 const line=()=>[...$('vbLine').querySelectorAll('button')].map(b=>(b.classList.contains('on')?'*':'')+b.textContent).join(' ');
 for(let k=0;k<4;k++)click($('next'));const at=$('mno').textContent;console.log('at:',at,'| vbar hidden:',$('vbar').hidden,'| tip:',!$('vtip').hidden);
 pd(d.querySelector('.sq[data-s='+VM.from+']'));pd(d.querySelector('.sq[data-s='+VM.to+']'));
 console.log('1 var:',$('vbPill').textContent,'|',$('vbHead').textContent,'| line:',line(),'| back:',$('backGame').textContent,'| board var:',d.querySelector('.bw').classList.contains('var'),'| play:',$('vbPlay').textContent,$('vbPlay').disabled);
 console.log('  cmp:',$('vbCmp').textContent);
 click($('vbPlay'));await wait(100);console.log('2 autoplay pill:',$('vbPill').textContent,'| btn:',$('vbPlay').textContent);
 await wait(4*700+300);console.log('  after:',line(),'| mno:',$('mno').textContent,'| pill:',$('vbPill').textContent);
 for(let k=0;k<5;k++)click($('prev'));console.log('3 at start:',line(),'| vbar hidden:',$('vbar').hidden);
 click($('prev'));console.log('4 one more back:',$('mno').textContent,'| vbar hidden:',$('vbar').hidden);
 click($('next'));console.log('5 forward = game?',$('mno').textContent,'| saved:',$('vbPill').textContent,$('vbOther').textContent);
 // zweite Variante an derselben Stelle
 const g=new w.Chess(fens[4]);const m2=g.moves({verbose:true}).find(x=>x.san!==hist[4].san&&x.san!==VM.san&&x.piece==='p');
 pd(d.querySelector('.sq[data-s='+m2.from+']'));pd(d.querySelector('.sq[data-s='+m2.to+']'));
 console.log('6 second var:',line(),'| others:',$('vbOther').textContent,'| moves .vl:',d.querySelectorAll('#moves .vl').length);
 click($('vbOther').querySelector('button'));console.log('7 switched:',line());
 click($('backGame'));console.log('8 back:',$('mno').textContent,'(expected',at+')','| mode:',$('vbPill').textContent,'| chips:',$('vbOther').querySelectorAll('button').length);
 click(d.querySelector('#moves .vl button'));console.log('9 from list:',$('mno').textContent,'| on:',d.querySelectorAll('#moves .vl button.on').length);
 d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));console.log('10 esc:',$('mno').textContent,'| board var:',d.querySelector('.bw').classList.contains('var'));
 // vom Fehler aus: zeig mir, wie es weitergeht
 click($('errNext'));const ret=$('mno').textContent;const zb=[...$('was').querySelectorAll('button')].find(b=>/Fortsetzung zeigen/.test(b.textContent));console.log('11 err:',ret,'| button:',zb&&zb.textContent);
 click(zb);await wait(50);console.log('  started:',$('vbHead').textContent,'| line:',line(),'| back:',$('backGame').textContent);
 click($('next'));console.log('  manual step stops autoplay:',$('vbPill').textContent);
 click($('backGame'));console.log('12 back to:',$('mno').textContent,'(expected',ret+')');
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},700);`);
