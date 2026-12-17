const base=require('fs').readFileSync('test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'')
 .replace("w.localStorage.setItem('sfev3',JSON.stringify(EV));","w.localStorage.setItem('sfev3',JSON.stringify(EV));w.localStorage.setItem('apiKey','\"sk-ant-test00000000000000000000000\"');w.__calls=0;w.__fetch=async(u,o)=>{w.__calls++;w.__prompt=JSON.parse(o.body).messages[0].content;return{ok:true,json:async()=>({content:[{type:'text',text:'Hier: {\"fazit\":\"Du übersiehst ungedeckte Bauern.\",\"lektionen\":[{\"titel\":\"Hängende Bauern\",\"zuege\":[\"16... Rb8\",\"20... Qg6\"],\"problem\":\"c3 hing zweimal.\",\"trainiere\":\"Vor jedem Zug: Was ist ungedeckt?\"}],\"lernen\":[\"Taktik: Doppelangriffe\",\"Endspiel: Bauern umwandeln\"]}'}]})}};");
eval(base+`
setTimeout(async()=>{try{
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 click(d.querySelector('.tabs button[data-t=bericht]'));
 await new Promise(r=>setTimeout(r,300));
 console.log('calls:',w.__calls,'| prompt has errors:',/16… Rb8/.test(w.__prompt),'| missed:',/Verpasste Chance/.test(w.__prompt));
 console.log('lessons:',$('lesOut').textContent.slice(0,200));
 const chip=[...$('lesOut').querySelectorAll('.mvs button')];console.log('chips:',chip.map(b=>b.textContent+(b.disabled?'(x)':'')).join(', '));
 click(chip[0]);console.log('jumped to:',$('mno').textContent,'| tab zug visible:',!$('t-zug').hidden);
 // Partien-Tab
 click(d.querySelector('.top-nav button[data-v=partien]'));console.log('gInfo:',$('gInfo').textContent,'| list:',$('gList').textContent.slice(0,120),'| saveCur hidden',$('saveCur').hidden);
 click($('saveCur'));await new Promise(r=>setTimeout(r,50));console.log('after save:',$('gList').textContent.slice(0,140));
 // neue Partie einfügen
 click($('newGame2'));$('pgnIn').value='[White "Anna"]\\n[Black "LeanderWalter"]\\n[Result "1-0"]\\n\\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';click($('doLoad'));
 await new Promise(r=>setTimeout(r,50));
 console.log('loaded:',d.title,'| games:',[...$('gList').querySelectorAll('.gi b')].map(b=>b.textContent).join(' | '));
 // alte Partie öffnen
 const open=[...$('gList').querySelectorAll('button')].find(b=>b.textContent==='Öffnen');click(open);await new Promise(r=>setTimeout(r,50));
 console.log('reopened:',d.title,'| lessons kept:',$('lesOut').textContent.slice(0,40));
 click(d.querySelector('.top-nav button[data-v=partien]'));
 const del=[...$('gList').querySelectorAll('button.del')][1];click(del);console.log('ask:',[...$('gList').querySelectorAll('button.del')][1].textContent);click([...$('gList').querySelectorAll('button.del')][1]);await new Promise(r=>setTimeout(r,50));
 console.log('after delete:',[...$('gList').querySelectorAll('.gi b')].map(b=>b.textContent).join(' | '));
 console.log('stored:',JSON.parse(w.localStorage.getItem('games')).length);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},500);`);
