// Sync über GitHub-Gist mit API-Attrappe: Gerät A legt an, Gerät B holt und führt zusammen
const fs=require('fs');let base=fs.readFileSync('/tmp/jt/test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const {Store,G,SRS,updateSaved,gsSync,GS}=__dbg();return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
const T=s=>s.replace(/\\s+/g,' ').trim();
setTimeout(async()=>{try{
 const GIST={};let calls=[];const of=w.fetch;w.fetch=async(u,o)=>{u=String(u);if(u.startsWith('https://api.github.com')){const m=(o&&o.method)||'GET',auth=o&&o.headers&&o.headers.Authorization;calls.push(m+' '+u.replace('https://api.github.com',''));
  if(auth!=='Bearer ghp_abcdefghijklmnopqrstuvwxyz0123')return{ok:false,status:401,json:async()=>({})};
  if(u.includes('/gists?'))return{ok:true,status:200,json:async()=>Object.values(GIST).map(g=>({id:g.id,files:{[g.f]:{}}}))};
  if(m==='POST'){const b=JSON.parse(o.body),f=Object.keys(b.files)[0];GIST.g1={id:'g1',f,content:b.files[f].content,public:b.public};return{ok:true,status:201,json:async()=>({id:'g1'})}}
  const id=u.split('/gists/')[1];if(!GIST[id])return{ok:false,status:404,json:async()=>({})};
  if(m==='PATCH'){const b=JSON.parse(o.body);GIST[id].content=b.files[GIST[id].f].content;return{ok:true,status:200,json:async()=>({})}}
  return{ok:true,status:200,json:async()=>({id,files:{[GIST[id].f]:{content:GIST[id].content,truncated:false}}})}}return of(u,o)};
 E("view('profil')");await wait(20);console.log('1 setup:',T($('gsBox').textContent).slice(0,300),'| link:',$('gsBox').querySelector('a').href);
 // falscher Schlüssel
 let i=$('gsBox').querySelector('input');i.value='abc';$('gsBox').querySelector('form').dispatchEvent(new w.Event('submit',{cancelable:true}));await wait(20);console.log('2 bad format:',T($('gsBox').textContent).slice(-70));
 i=$('gsBox').querySelector('input');i.value='ghp_wrongwrongwrongwrongwrong1';$('gsBox').querySelector('form').dispatchEvent(new w.Event('submit',{cancelable:true}));await wait(60);console.log('3 rejected:',T($('gsBox').textContent).slice(0,120));
 E("localStorage.removeItem('ghTok')");E('renderGs()');
 // Gerät A: Fortschritt + Review
 E("(()=>{localStorage.setItem('days',JSON.stringify(['2026-12-15','2026-12-16']));localStorage.setItem('xp',JSON.stringify({t:400,d:{'2026-12-16':400}}));localStorage.setItem('eg',JSON.stringify({ladder:{done:1,last:1,stars:3,best:5}}))})()");
 await E("(async()=>{const g=Store.games.find(x=>x.id!==G.id&&/UTCTime/.test(x.pgn));await updateSaved(g.id,{reviewed:111,rv:{n:3,score:2}});window.__gid=g.id})()");
 i=$('gsBox').querySelector('input');i.value='ghp_abcdefghijklmnopqrstuvwxyz0123';$('gsBox').querySelector('form').dispatchEvent(new w.Event('submit',{cancelable:true}));await wait(100);
 console.log('4 connected A:',T($('gsBox').textContent).slice(0,80),'| gist public:',GIST.g1&&GIST.g1.public,'| calls:',calls.join(' ; '));
 const remote=JSON.parse(GIST.g1.content);console.log('   remote keys:',Object.keys(remote.ls).join(','),'| reviews:',Object.keys(remote.g).length,'| token in gist:',/ghp_/.test(GIST.g1.content));
 // Gerät B simulieren: anderer lokaler Stand, gleiche Partien, eigener neuer Tag
 await E("(async()=>{localStorage.setItem('days',JSON.stringify(['2026-12-18']));localStorage.setItem('xp',JSON.stringify({t:60,d:{'2026-12-18':60}}));localStorage.removeItem('eg');localStorage.removeItem('ghGist');localStorage.setItem('ghAt','0');await updateSaved(window.__gid,{reviewed:null,rv:null})})()");
 calls=[];await E('gsSync()');await wait(80);
 console.log('5 B after sync: days',E("localStorage.getItem('days')"),'| xp',E("localStorage.getItem('xp')"),'| eg',E("localStorage.getItem('eg')"),'| review',E("Store.games.find(x=>x.id===window.__gid).reviewed"),'| found existing gist:',calls.join(' ; '));
 const r2=JSON.parse(GIST.g1.content);console.log('   gist now has B day:',JSON.parse(r2.ls.days).includes('2026-12-18'));
 // automatischer Sync nach Änderung
 calls=[];E("localStorage.setItem('x','1')");await E("(async()=>{const ls2=JSON.parse(localStorage.getItem('days'));})()");
 E("(()=>{const s=JSON.parse(localStorage.getItem('mot')||'{}');})()");await E("(async()=>{await updateSaved(window.__gid,{reviewed:222})})()");await wait(4300);console.log('6 auto sync after review:',calls.filter(c=>c.startsWith('PATCH')).length>0);
 // Review für Partie, die hier noch fehlt -> bleibt offen und geht nicht verloren
 const r3=JSON.parse(GIST.g1.content);r3.g.fake123={k:'2026.01.01|10:00:00',reviewed:5,rv:{n:1,score:1}};r3.at=999;GIST.g1.content=JSON.stringify(r3);
 await E('gsSync()');await wait(60);console.log('7 pending kept:',!!JSON.parse(E("localStorage.getItem('ghPend')")).fake123,'| still in gist:',!!JSON.parse(GIST.g1.content).g.fake123);
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
