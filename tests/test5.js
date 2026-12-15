const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
setTimeout(async()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 const pd=s=>{const el=d.querySelector('.sq[data-s='+s+']');el.dispatchEvent(new w.MouseEvent('pointerdown',{bubbles:true,button:0}));el.dispatchEvent(new w.MouseEvent('pointerup',{bubbles:true}))};
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 await wait(200);
 click($('next'));console.log('ply1 tag:',$('mtag').textContent);
 click($('errNext'));console.log('err:',$('mno').textContent,'|',$('mtag').textContent,'|',$('was').textContent.slice(0,200));
 click(d.querySelector('.tabs button[data-t=bericht]'));console.log('opening:',$('rOpen').textContent);
 console.log('errs:',[...$('rErrs').querySelectorAll('button')].map(b=>b.textContent).join(' || '));
 click(d.querySelector('.top-nav button[data-v=profil]'));
 console.log('meta:',$('tpMeta').textContent);console.log('tags:',[...$('tpList').querySelectorAll('summary')].map(x=>x.textContent).join(' | '));
 console.log('plan:',$('planTxt').textContent,'| due',$('srsDue').textContent,'all',$('srsAll').textContent);
 // eigene Fehler üben mit Denk-Routine
 click($('allBtn'));console.log('pz:',$('pzTitle').textContent,'|',$('pzSrc').textContent,'|',$('pzMsg').textContent.slice(0,130));
 click($('pzNone'));console.log('scan1 fb:',$('pzMsg').textContent.slice(0,200));
 click($('pzDone'));console.log('scan2 fb:',$('pzMsg').textContent.slice(0,220),'| mv hidden',$('mv').hidden);
 // falscher Zug
 const P=fens[31];const C=w.Chess;const g=new C(P);const ms=g.moves({verbose:true});const good=EV[P].lines.map(l=>l.pv[0]);const bad=ms.find(m=>!good.includes(m.from+m.to));
 pd(bad.from);pd(bad.to);console.log('wrong:',$('pzMsg').textContent.slice(-80));
 click($('pzHint'));console.log('hint sq:',d.querySelectorAll('.sq.hint').length);
 const b=EV[P].best;pd(b.slice(0,2));pd(b.slice(2,4));console.log('right:',$('pzMsg').textContent.slice(0,160),'| mv hidden',$('mv').hidden);
 const srs=JSON.parse(w.localStorage.getItem('srs')||'{}');console.log('srs entries:',Object.keys(srs).length,Object.values(srs)[0]&&Object.values(srs)[0].iv);
 click($('pzNext'));console.log('done:',$('pzTitle').textContent,$('pzMsg').textContent);
 click($('pzEnd'));console.log('pz hidden:',$('pz').hidden,'| player:',$('plBot').textContent.slice(0,30));
 // Lichess-Aufgabe (gestubbt)
 w.__lichess={game:{pgn:'e4 e5 Nf3 Nc6 Bc4 Nd4'},puzzle:{id:'abc',rating:900,themes:['fork'],initialPly:5,solution:['f3e5','d8g5','e5f7']}};
 w.localStorage.setItem('routine','false');
 click(d.querySelector('.top-nav button[data-v=profil]'));
 const lb=[...$('tpList').querySelectorAll('button')].find(x=>/Lichess/.test(x.textContent));console.log('lichess btn:',!!lb);
 click(lb);await wait(100);console.log('L:',$('pzSrc').textContent,'|',$('pzMsg').textContent.slice(0,80));
 pd('f3');pd('e5');await wait(600);console.log('after 1st:',$('pzMsg').textContent.slice(0,60),'| ply',$('mno').textContent);
 pd('e5');pd('f7');await wait(100);console.log('after 2nd:',$('pzMsg').textContent.slice(0,80));
 click($('pzEnd'));
 // Tablebase im Endspiel
 click($('last'));click($('prev'));console.log('tb:',$('tb').hidden,$('tb').textContent);await wait(50);click($('next'));click($('prev'));console.log('tb2:',$('tb').textContent);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},600);`);
