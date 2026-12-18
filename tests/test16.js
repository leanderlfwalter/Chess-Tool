// Handy: Profil-Abschnitt, Export/Import des Fortschritts, Einrichtung ohne Chess.com-Namen, Sync-Knopf
const fs=require('fs');let base=fs.readFileSync('/tmp/jt/test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const {Store,G,PZ,SRS,updateSaved,exportProgress,importProgress}=__dbg();return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));const T=s=>s.replace(/\\s+/g,' ').trim();
setTimeout(async()=>{try{
 console.log('0 pwa head in claude build:',/rel="manifest"/.test(d.head.innerHTML),'| viewport:',d.querySelector('meta[name=viewport]').content);
 click(d.querySelector('.top-nav nav button[data-v=profil]'));await wait(30);
 console.log('1 phone card:',!$('phoneWrap').hidden,'|',T($('phoneWrap').textContent).slice(0,420),'| qr:',!!d.querySelector('#phQr svg path'),'| steps:',d.querySelectorAll('#phSteps li').length);
 // Fortschritt anlegen
 E("(()=>{localStorage.setItem('days',JSON.stringify(['2026-12-16','2026-12-17']));localStorage.setItem('xp',JSON.stringify({t:240,d:{'2026-12-17':240}}));localStorage.setItem('eg',JSON.stringify({ladder:{done:1,last:1,stars:2,best:6}}));localStorage.setItem('srs',JSON.stringify({a1:{id:'a1',iv:3,n:1,last:100,due:9e12}}));SRS.map=JSON.parse(localStorage.getItem('srs'))})()");
 await E("(async()=>{const g=Store.games.find(x=>x.id!==G.id&&/UTCTime/.test(x.pgn));await updateSaved(g.id,{reviewed:12345,rv:{n:2,score:1}});window.__gid=g.id})()");
 let blob=null;w.URL.createObjectURL=b=>{blob=b;return 'blob:x'};w.URL.revokeObjectURL=()=>{};
 await E('exportProgress()');await wait(20);const txt=blob?await new Promise(res=>{const r=new w.FileReader();r.onload=()=>res(r.result);r.readAsText(blob)}):'';const o=txt?JSON.parse(txt):null;
 console.log('2 export:',!!o,'| keys:',o&&Object.keys(o.ls).join(','),'| reviews:',o&&Object.keys(o.g).length,'| apiKey excluded:',o&&!('apiKey' in o.ls),'| msg:',$('xpSt').textContent);
 // anderes Gerät simulieren: Fortschritt anders/teilweise leer
 await E("(async()=>{localStorage.setItem('days',JSON.stringify(['2026-12-18']));localStorage.setItem('xp',JSON.stringify({t:50,d:{'2026-12-18':50}}));localStorage.removeItem('eg');localStorage.setItem('srs',JSON.stringify({b2:{id:'b2',iv:0,n:1,last:50,due:1}}));SRS.map=JSON.parse(localStorage.getItem('srs'));await updateSaved(window.__gid,{reviewed:null,rv:null})})()");
 const file=new w.File([txt],'f.json',{type:'application/json'});w.__f=file;await E('importProgress(window.__f)');await wait(50);
 console.log('3 import msg:',$('xpSt').textContent);
 console.log('  days:',E("localStorage.getItem('days')"),'| xp:',E("localStorage.getItem('xp')"),'| eg:',E("localStorage.getItem('eg')"),'| srs keys:',E("Object.keys(SRS.map).join(',')"),'| review back:',E("Store.games.find(x=>x.id===window.__gid).reviewed"));
 // kaputte Datei
 w.__f2=new w.File(['{"x":1}'],'x.json');await E('importProgress(window.__f2)');console.log('4 wrong file:',$('xpSt').textContent);
 // Heute ohne Chess.com-Namen
 E("localStorage.removeItem('ccUser')");E("(async()=>{for(const g of Store.games.slice())await Store.remove(g.id)})()");await wait(80);E("view('heute')");await wait(20);
 const f=d.querySelector('#hInbox form.hsetup');console.log('5 setup form:',!!f,'| sync btn hidden:',$('hSyncNow').hidden,'|',f&&T(f.textContent));
 f.querySelector('input').value='LeanderWalter';f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await wait(80);
 console.log('6 after connect: ccUser',E("localStorage.getItem('ccUser')"),'| sync btn shown:',!$('hSyncNow').hidden,'| hSync:',$('hSync').textContent,'| syncSt:',$('syncSt').textContent);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
