const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'')
 .replace("w.localStorage.setItem('sfev3',JSON.stringify(EV));",`
 const extra=['[Event "Live Chess"]\\n[Site "Chess.com"]\\n[Date "2026.12.10"]\\n[White "LeanderWalter"]\\n[Black "Opp1"]\\n[Result "1-0"]\\n[WhiteElo "650"]\\n[BlackElo "640"]\\n[TimeControl "180+2"]\\n\\n1. e4 {[%clk 0:03:00]} e5 {[%clk 0:03:00]} 2. Bc4 {[%clk 0:02:58]} Nc6 {[%clk 0:02:57]} 3. Qh5 {[%clk 0:02:50]} Nf6 {[%clk 0:02:40]} 4. Qxf7# {[%clk 0:02:45]} 1-0',
 '[Event "Live Chess"]\\n[Site "Chess.com"]\\n[Date "2026.12.11"]\\n[White "Opp2"]\\n[Black "LeanderWalter"]\\n[Result "0-1"]\\n[WhiteElo "700"]\\n[BlackElo "655"]\\n[TimeControl "180+2"]\\n\\n1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6 12. Qa4 c5 13. Qa3 Rc8 14. Bb5 a6 15. dxc5 bxc5 16. O-O Ra7 17. Be2 Nd7 18. Nd4 Qf8 19. Nxe6 fxe6 20. e4 d4 0-1'];
 w.__extra=extra;
 for(const pg of extra){const c2=new Chess();c2.load_pgn(pg);const hh=c2.history({verbose:true});const rr=new Chess();const ff=[rr.fen()];for(const m of hh){rr.move(m.san);ff.push(rr.fen())}
  ff.forEach((f,i)=>{const g=new Chess(f);const ms=g.moves({verbose:true});if(!ms.length)return;const n=ms.length,mk=k=>{const j=((k%n)+n)%n;return{pv:[ms[j].from+ms[j].to],cp:(i%7===3?-250:30)}};EV[f]={d:12,best:ms[n-1].from+ms[n-1].to,cp:(i%7===3?-250:30),lines:[mk(n-1),mk(n-2),mk(n-3)]}})}
 w.localStorage.setItem('sfev3',JSON.stringify(EV));`);
eval(base+`
setTimeout(async()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));const wait=ms=>new Promise(r=>setTimeout(r,ms));
 click($('openPaste'));$('pgnIn').value=w.__extra.join('\\n\\n');click($('doLoad'));await wait(300);
 console.log('after import title:',d.title,'| syncSt:',$('syncSt').textContent);
 click(d.querySelector('.top-nav button[data-v=partien]'));console.log('SEEDED:',[...$('gList').querySelectorAll('.gi')].length,[...$('gList').querySelectorAll('.gi')].slice(0,3).map(g=>g.textContent.slice(0,70)).join(' || '));console.log('library:',[...$('gList').querySelectorAll('.gi b')].map(b=>b.textContent).join(' | '));
 click(d.querySelector('.top-nav button[data-v=profil]'));await wait(100);click(d.querySelector('.top-nav button[data-v=profil]'));
 console.log('meta:',$('tpMeta').textContent,'| an:',$('anSt').textContent);
 console.log('kpis:',$('kpis').textContent);
 console.log('strong:',$('strong').textContent.slice(0,200));console.log('weak:',$('weak').textContent.slice(0,200));
 console.log('phases:',$('phBars').textContent);console.log('open:',$('openTbl').textContent.slice(0,200));
 console.log('motifs:',[...$('tpList').querySelectorAll('summary')].map(x=>x.textContent).join(' | '));
 console.log('charts:',$('chRating').innerHTML.length,$('chAcc').innerHTML.length,'| chartsWrap hidden',$('chartsWrap').hidden);
 $('pPer').value='all';$('pPer').dispatchEvent(new w.Event('change'));console.log('all meta:',$('tpMeta').textContent);
 console.log('sync in jsdom:',(click($('syncBtn')),await wait(50),$('syncSt').textContent));
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},700);`);
