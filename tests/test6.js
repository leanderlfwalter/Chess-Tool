const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'')
 .replace("w.localStorage.setItem('sfev3',JSON.stringify(EV));","EV[fens[46]]={d:15,best:'e1d2',cp:-100,lines:[{pv:['e1d2','f5e6'],cp:-100}]};EV[fens[47]]={d:15,best:'f5c2',cp:-260,lines:[{pv:['f5c2','c3c4'],cp:-260}]};EV[fens[31]]={d:15,best:'f6c3',cp:-250,lines:[{pv:['f6c3','a1b1'],cp:-250}]};EV[fens[32]]={d:15,best:'a4a5',cp:-90,lines:[{pv:['a4a5','b7b6'],cp:-90}]};w.localStorage.setItem('sfev3',JSON.stringify(EV));");
eval(base+`
setTimeout(async()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 click(d.querySelector('.tabs button[data-t=bericht]'));
 console.log([...$('rErrs').querySelectorAll('button')].map(b=>b.textContent).join('\\n'));
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},600);`);
