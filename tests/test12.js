const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
setTimeout(()=>{try{
 const pre='r3k2N/ppp1q3/2np1n2/2bBp3/4P3/3P2P1/PPP2PP1/R2QK2R b KQq - 0 14';
 const t=w.pvGain(pre,['f6d5','d1h5','e8d7','e4d5','a8f8','h5g4','d7d8','d5c6','c5f2'],'b',7);
 console.log('BAD:',t.gain,w.numbered(pre,t.sans.slice(0,t.n))+': '+w.balTxt(t));
 const W=w.whyMove(pre,{pv:['e7g7','h8f7'],cp:360});console.log('BEST Qg7:',W.lines.join(' | '),' FIND:',w.howFind(W,pre));
 const f2='r3k2N/ppp3q1/2np1n2/2bBp3/4P3/3P2P1/PPP2PP1/R2QK2R w KQq - 1 15';const gg=w.grid(f2.split(' ')[0]);console.log('AT',w.attackers(gg,'h8','b'),w.attackers(gg,'h8','w'),w.pieceAt(gg,'h8'),w.pieceAt(gg,'g7'),JSON.stringify(gg[0]));console.log('EP',w.enPrise(pre,'w'),w.enPrise(f2,'w'),w.mvFacts(pre,'e7g7').threats);const A=new Set(['Qg7','Qh5','exd5','Nxd5']);console.log('CHECK:',w.badMoves('Idee: Qg7 greift h8 an; Weiß muss mit Nf7 retten. 15. Qh5+ und exd5.',A));
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},700);`);
