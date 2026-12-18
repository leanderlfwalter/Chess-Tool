// Sync von Partien, Auswertungen und Engine-Werten über das Gist (API-Attrappe)
const fs=require('fs');let base=fs.readFileSync('/tmp/jt/test.js','utf8').replace(/setTimeout\(\(\)=>\{[\s\S]*$/,'');
eval(base+`
const wait=ms=>new Promise(r=>setTimeout(r,ms));const E=x=>{const sc=d.createElement("script");sc.textContent="window.__r=(()=>{const {Store,G,SRS,updateSaved,gsSync,GS,EVS}=__dbg();return("+x+")})()";d.body.append(sc);sc.remove();return w.__r};w.scrollTo=()=>{};
setTimeout(async()=>{try{
 const GIST={};const of=w.fetch;w.fetch=async(u,o)=>{u=String(u);if(u.startsWith('https://api.github.com')){const m=(o&&o.method)||'GET';
  if(u.includes('/gists?'))return{ok:true,status:200,json:async()=>Object.values(GIST).map(g=>({id:g.id,files:g.files}))};
  if(m==='POST'){const b=JSON.parse(o.body);GIST.g1={id:'g1',files:{}};for(const f in b.files)GIST.g1.files[f]={content:b.files[f].content};return{ok:true,status:201,json:async()=>({id:'g1'})}}
  if(m==='PATCH'){const b=JSON.parse(o.body);for(const f in b.files)GIST.g1.files[f]={content:b.files[f].content};return{ok:true,status:200,json:async()=>({})}}
  return{ok:true,status:200,json:async()=>({id:'g1',files:JSON.parse(JSON.stringify(GIST.g1.files))})}}return of(u,o)};
 // Gerät A: Demo-Partie frisch gespielt, analysiert, nicht reviewt
 await E("(async()=>{const r=Store.games.find(x=>x.id===G.id);await updateSaved(r.id,{end:Date.now()-3600e3,sum:G.sum,reviewed:null})})()");
 E("localStorage.setItem('ghTok',JSON.stringify('ghp_abcdefghijklmnopqrstuvwxyz0123'))");await E('gsSync()');await wait(150);
 const gf=GIST.g1&&GIST.g1.files['schach-training-partien.json'];const RG=gf?JSON.parse(gf.content):null;const gid=E('G.id');
 console.log('1 uploaded games:',RG&&Object.keys(RG.games).length,'| demo has sum:',!!(RG&&RG.games[gid]&&RG.games[gid].sum),'| demo has ev:',!!(RG&&RG.games[gid]&&RG.games[gid].ev),'| size KB:',gf&&Math.round(gf.content.length/1024));
 // Gerät B: Partie und Engine-Werte fehlen
 const nEv=E("(()=>{const g=buildGame(Store.games.find(x=>x.id===G.id).pgn);let n=0;for(const p of g.P)if(__dbg().EVS[p.ff]){delete __dbg().EVS[p.ff];n++}return n})()");
 await E("(async()=>{await Store.remove(G.id)})()");await wait(30);console.log('2 B before: game present',E("Store.games.some(x=>x.id===G.id)"),'| evals removed',nEv);
 E("(GS.rsig='',GS.rgames=null)");await E('gsSync()');await wait(200);
 const back=E("(()=>{const r=Store.games.find(x=>x.id===G.id);if(!r)return null;const g=buildGame(r.pgn);return{sum:!!(r.sum&&r.sum.v===6),ev:g.P.filter(p=>__dbg().EVS[p.ff]).length,n:g.P.length}})()");
 console.log('3 B after sync:',JSON.stringify(back));
 E("view('heute')");await wait(30);const row=[...d.querySelectorAll('#hInbox .hrowg')].map(x=>x.textContent.replace(/\\s+/g,' ')).find(t=>/Review|abhaken/.test(t));console.log('4 inbox row ready:',row&&row.slice(0,80));
 const st=E("(()=>{const r=Store.games.find(x=>x.id===G.id);return startReview(r)})()");await wait(30);console.log('5 review starts directly:',st,'| PZ:',E('__dbg().PZ&&__dbg().PZ.kind'));
 }catch(e){errors.push('TEST '+e.stack)}
 console.log('ERRORS:',errors.length?errors.join('\\n'):'none');process.exit(0)},900);`);
