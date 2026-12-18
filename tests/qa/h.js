// QA harness: boots the app in jsdom with controllable clock, evals, storage, fetch.
const {JSDOM}=require('/tmp/jt/node_modules/jsdom');const fs=require('fs');
const {Chess}=require('/home/claude/chess/chess-0.10.3.js');
const chessSrc=fs.readFileSync('/home/claude/chess/chess-0.10.3.js','utf8');
const OPEN=JSON.parse(fs.readFileSync('/home/claude/chess/openings.json','utf8'));
function baseHtml(){let html=fs.readFileSync('/home/claude/chess/index.html','utf8');
 return html.replace('<script src="chess-0.10.3.js"></script>','<script>'+chessSrc+'</script>').replace(/<link[^>]*fonts[^>]*>/g,'')}
// fake evals for a PGN. cpAt(i) -> white-persp cp of position i (0=start). best != played move.
function evFor(pgn,cpAt){const c=new Chess();c.load_pgn(pgn);const hist=c.history({verbose:true});const r=new Chess();const fens=[r.fen()];const played=[];
 for(const m of hist){played.push(m.from+m.to);r.move(m.san);fens.push(r.fen())}
 const EV={};fens.forEach((f,i)=>{const g=new Chess(f);const ms=g.moves({verbose:true});if(!ms.length)return;const cp=cpAt(i);
  const pl=played[i];const cand=ms.map(m=>m.from+m.to).filter(u=>u!==pl);const L=[0,1,2].map(k=>({pv:[cand[k%cand.length]],cp:cp+(f.split(' ')[1]==='w'?-30*k:30*k)}));
  EV[f]={d:15,best:L[0].pv[0],cp,lines:L}});return{EV,fens,hist}}
// demo game evals as in /tmp/jt/test.js
function demoEV(){const pgn=fs.readFileSync('/home/claude/chess/game.pgn','utf8');const c=new Chess();c.load_pgn(pgn);const hist=c.history({verbose:true});
 const r=new Chess();const fens=[r.fen()];for(const m of hist){r.move(m.san);fens.push(r.fen())}
 const EV={};fens.forEach((f,i)=>{const g=new Chess(f);const ms=g.moves({verbose:true});if(!ms.length)return;
 const cp=(i>=13?-220:20)+(i>=32?260:0)+(i>=56?-900:0);const n=ms.length,mk=(k)=>{const j=((k%n)+n)%n;return{pv:[ms[j].from+ms[j].to],cp}};
 const L=[mk(ms.length-1),mk(ms.length-2),mk(ms.length-3)];L[1].cp=cp-30;L[2].cp=cp-60;if(i%2){L[1].cp=cp+30;L[2].cp=cp+60}EV[f]={d:15,best:L[0].pv[0],cp,lines:L}});return EV}
function boot(opt={}){return new Promise(res=>{
 const errors=[];let NOW=opt.now||Date.now();const fetchLog=[];
 const dom=new JSDOM(baseHtml(),{runScripts:'dangerously',url:'https://example.test/'+(opt.hash||''),pretendToBeVisual:true,beforeParse(w){
  const ev=Object.assign({},opt.noDemoEV?{}:demoEV(),opt.ev||{});w.localStorage.setItem('sfev3',JSON.stringify(ev));
  for(const k in (opt.ls||{}))w.localStorage.setItem(k,JSON.stringify(opt.ls[k]));
  w.ResizeObserver=class{observe(){}};w.scrollTo=()=>{};
  if(!opt.realClock){w.Date.now=()=>NOW}
  w.__setNow=t=>{NOW=t};
  w.__lichess=null;w.fetch=async(u,o)=>{u=String(u);fetchLog.push(u);if(u==='openings.json')return{ok:true,json:async()=>OPEN};
   if(w.__fetch){const x=await w.__fetch(u,o);if(x)return x}
   if(u.includes('lichess.org/api/puzzle'))return{ok:true,json:async()=>w.__lichess};if(u.includes('tablebase'))return{ok:true,json:async()=>({})};return{ok:false,status:404,json:async()=>({})}};
  w.addEventListener('error',e=>errors.push('ERR '+e.message));
  w.addEventListener('unhandledrejection',e=>errors.push('UNHANDLED '+(e.reason&&e.reason.stack||e.reason)));
  w.console.error=(...a)=>errors.push('CE '+a.map(x=>x&&x.stack||x).join(' ').slice(0,300));
 }});
 const w=dom.window,d=w.document,$=id=>d.getElementById(id);
 const E=x=>{w.__r=undefined;w.__e=undefined;const sc=d.createElement('script');sc.textContent="try{window.__r=(()=>{const {Store,G,PZ,SRS,updateSaved,dedupeGames}=__dbg();return("+x+")})()}catch(e){window.__e=e}";d.body.append(sc);sc.remove();if(w.__e)throw w.__e;return w.__r};
 const EA=async x=>{const v=E(x);return await v};
 const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const txt=id=>($(id)?$(id).textContent.replace(/\s+/g,' ').trim():null);
 setTimeout(()=>res({w,d,$,E,EA,click,wait,txt,errors,fetchLog,setNow:t=>{NOW=t},dom}),opt.bootMs||900)})}
module.exports={boot,evFor,Chess};
