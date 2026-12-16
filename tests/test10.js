const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
setTimeout(()=>{try{
 const t=(f,pv,o)=>{const r=w.whyMove(f,Object.assign({pv},o||{cp:300}));console.log(r.lines.join(' | '),'  CHIPS:',r.chips.map(c=>c[0]).join(','),'  FIND:',w.howFind(r,f))};
 t('r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1',['d5c7','e8d7','c7a8']);
 t('4k3/8/8/1n6/8/8/8/4KB2 w - - 0 1',['f1b5','e8e7']);
 t('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1',['a1a8'],{m:1});
 t('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',['f1b5','a7a6','b5a4','g8f6'],{cp:30});
 t('4k3/8/8/8/3q4/8/3R4/3K4 w - - 0 1',['d2d4'],{cp:900});
 t('4k3/8/8/3p4/8/8/3Q4/3K4 w - - 0 1',['d2d5','e8e7'],{cp:900});
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},700);`);
