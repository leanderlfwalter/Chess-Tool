const {Chess,evFor}=require('./h.js');
// deterministic legal game of `plies` half-moves, avoiding mate/stalemate
function moves(seed,plies){const c=new Chess();let s=seed;const out=[];for(let k=0;k<plies;k++){const ms=c.moves();if(!ms.length)break;
 let pick=null;for(let t=0;t<ms.length;t++){s=(s*1103515245+12345)&0x7fffffff;const m=ms[s%ms.length];c.move(m);const bad=c.game_over();c.undo();if(!bad){pick=m;break}}
 if(!pick)break;c.move(pick);out.push(pick)}return out}
function fmtDate(t){const d=new Date(t);const p=n=>String(n).padStart(2,'0');return{date:d.getUTCFullYear()+'.'+p(d.getUTCMonth()+1)+'.'+p(d.getUTCDate()),time:p(d.getUTCHours())+':'+p(d.getUTCMinutes())+':'+p(d.getUTCSeconds())}}
// chess.com-like pgn
function pgn({white='LeanderWalter',black='Opp',result='1-0',t,seed=1,plies=40,noUTC=false,date}){const mv=moves(seed,plies);const D=fmtDate(t);
 let h=`[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "${date||D.date}"]\n[Round "-"]\n[White "${white}"]\n[Black "${black}"]\n[Result "${result}"]\n[Timezone "UTC"]\n[ECO "A00"]\n[ECOUrl "https://www.chess.com/openings/Some-Opening-2.Nf3-Nc6-3.Bb5"]\n`;
 if(!noUTC)h+=`[UTCDate "${date||D.date}"]\n[UTCTime "${D.time}"]\n`;
 h+=`[WhiteElo "700"]\n[BlackElo "690"]\n[TimeControl "180+2"]\n[Termination "x"]\n[StartTime "${D.time}"]\n[EndDate "${date||D.date}"]\n[EndTime "${D.time}"]\n\n`;
 let body='';mv.forEach((m,i)=>{if(i%2===0)body+=(i/2+1)+'. ';body+=m+' '});return{pgn:h+body+result,moves:mv}}
// evals: blunders at given plies (white-persp step); sign by mover
function evMist(p,plies){return evFor(p,i=>{let cp=0;for(const q of plies){if(i>=q)cp+=(q%2?-400:400)}return cp}).EV}
module.exports={pgn,evMist,moves,fmtDate};
