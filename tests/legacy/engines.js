
/* MindGarden Chess engine v3.11.1 - original, local-only, no network */
'use strict';
const MGChess=(()=>{
const on=i=>i>=0&&i<128&&!(i&0x88), S=p=>!p||p==='.'?0:p===p.toUpperCase()?1:-1;
const D={n:[-33,-31,-18,-14,14,18,31,33],b:[-17,-15,15,17],r:[-16,-1,1,16],k:[-17,-16,-15,-1,1,15,16,17]};D.q=[...D.b,...D.r];
const sq=i=>'abcdefgh'[i&7]+(8-(i>>4)),uci=m=>sq(m.f)+sq(m.to)+(m.prom||'');
function init(){const b=Array(128).fill('.');'rnbqkbnr'.split('').forEach((p,c)=>{b[c]=p;b[c+112]=p.toUpperCase();b[c+16]='p';b[c+96]='P'});return {b,t:1,c:15,ep:-1,half:0,full:1};}
function king(s,who){return s.b.indexOf(who===1?'K':'k')}
function attacked(s,target,by){for(let f=0;f<128;f++){if(!on(f)||S(s.b[f])!==by)continue;const p=s.b[f].toLowerCase();if(p==='p'){if(target===f-16*by-1||target===f-16*by+1)return true;continue}for(const d of D[p]){for(let t=f+d;on(t);t+=d){if(t===target)return true;if(s.b[t]!=='.'||p==='n'||p==='k')break;}}}return false;}
function checked(s,who=s.t){const k=king(s,who);return k<0||attacked(s,k,-who)}
function put(s,m){const b=s.b.slice(),p=b[m.f],capt=b[m.to];b[m.f]='.';b[m.to]=m.prom?(s.t===1?m.prom.toUpperCase():m.prom):p;let c=s.c;if(m.flag==='ep')b[m.to+16*s.t]='.';if(m.flag==='castle'){const rf=m.to>m.f?m.f+3:m.f-4,rt=m.to>m.f?m.f+1:m.f-1;b[rt]=b[rf];b[rf]='.';}if(p==='K')c&=~3;if(p==='k')c&=~12;const bit={119:1,112:2,7:4,0:8};if(p.toLowerCase()==='r')c&=~(bit[m.f]||0);if(capt.toLowerCase()==='r')c&=~(bit[m.to]||0);return {b,t:-s.t,c,ep:p.toLowerCase()==='p'&&Math.abs(m.to-m.f)===32?(m.to+m.f)/2:-1,half:p.toLowerCase()==='p'||capt!=='.'||m.flag==='ep'?0:s.half+1,full:s.full+(s.t===-1?1:0)};}
function pseudo(s){let out=[];for(let f=0;f<128;f++){if(!on(f)||S(s.b[f])!==s.t)continue;let p=s.b[f].toLowerCase();function add(t,flag=''){if(s.b[t].toLowerCase()==='k')return;if(p==='p'&&(t>>4===0||t>>4===7))for(let prom of ['q','r','b','n'])out.push({f,to:t,prom,flag});else out.push({f,to:t,prom:'',flag});}
if(p==='p'){let t=f-16*s.t;if(on(t)&&s.b[t]==='.'){add(t);let u=t-16*s.t;if((f>>4)===(s.t===1?6:1)&&s.b[u]==='.')add(u)}for(let d of [-1,1]){let u=t+d;if(!on(u))continue;if(S(s.b[u])===-s.t)add(u);else if(u===s.ep&&s.b[u]==='.'&&s.b[u+16*s.t]===(s.t===1?'p':'P'))add(u,'ep');}}
else{for(let d of D[p])for(let t=f+d;on(t);t+=d){if(S(s.b[t])===s.t)break;add(t);if(s.b[t]!=='.'||p==='n'||p==='k')break;}let home=s.t===1?116:4,rook=s.t===1?'R':'r',bits=s.t===1?[1,2]:[4,8];if(p==='k'&&f===home&&!checked(s)){if((s.c&bits[0])&&s.b[f+3]===rook&&s.b[f+1]==='.'&&s.b[f+2]==='.'&&!attacked(s,f+1,-s.t)&&!attacked(s,f+2,-s.t))add(f+2,'castle');if((s.c&bits[1])&&s.b[f-4]===rook&&s.b[f-1]==='.'&&s.b[f-2]==='.'&&s.b[f-3]==='.'&&!attacked(s,f-1,-s.t)&&!attacked(s,f-2,-s.t))add(f-2,'castle');}}
}return out;}
const legal=s=>pseudo(s).filter(m=>!checked(put(s,m),s.t));
const value={p:100,n:320,b:340,r:500,q:900,k:20000};
function score(s){let v=0;for(let i=0;i<128;i++)if(on(i)&&s.b[i]!=='.'){const p=s.b[i].toLowerCase();v+=S(s.b[i])*(value[p]+(p==='p'?Math.abs(3.5-(i&7))*-2:0));}return v}
function label(s,m){return (s.t===1?s.full+'. ':s.full+'... ')+uci(m)}
function result(s){const m=legal(s);if(!m.length)return checked(s)?(s.t===1?'Black wins by checkmate':'White wins by checkmate'):'Draw by stalemate';let pieces=[];for(let i=0;i<128;i++)if(on(i)&&s.b[i]!=='.'&&!['k','K'].includes(s.b[i]))pieces.push([s.b[i].toLowerCase(),((i>>4)+(i&7))%2]);if(pieces.length===0||pieces.length===1&&['b','n'].includes(pieces[0][0])||pieces.length&&pieces.every(x=>x[0]==='b')&&new Set(pieces.map(x=>x[1])).size===1)return 'Draw: insufficient material';if(s.half>=150)return 'Draw: 75-move rule';return '';}
const key=s=>s.b.join('')+'|'+s.t+'|'+s.c+'|'+s.ep;
return {init,legal,put,checked,score,result,label,uci,key,value,at:(s,row,col)=>s.b[row*16+col],idx:(r,c)=>r*16+c,glyph:{K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘',P:'♙',k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟︎'}};
})();
/* MindGarden Xiangqi rules v3.11.0 - original, self-contained */
'use strict';
const MGXiangqi=(()=>{
const W=9,H=10,IN=(r,c)=>r>=0&&r<10&&c>=0&&c<9,S=p=>!p||p==='.'?0:p===p.toUpperCase()?1:-1;
const ID=(r,c)=>r*9+c, RC=i=>[Math.floor(i/9),i%9];
const V={k:20000,a:120,e:120,h:340,r:650,c:340,p:85};
function init(){let b=Array(90).fill('.');const back='rheakaehr';for(let c=0;c<9;c++){b[c]=back[c];b[81+c]=back[c].toUpperCase()};for(let c of [1,7]){b[ID(2,c)]='c';b[ID(7,c)]='C'}for(let c of [0,2,4,6,8]){b[ID(3,c)]='p';b[ID(6,c)]='P'}return {b,t:1,full:1,half:0};}
function pseudo(s,side=s.t){let moves=[];const b=s.b;function add(f,r,c){if(!IN(r,c))return;let t=ID(r,c);if(S(b[t])!==side&&b[t].toLowerCase()!=='k')moves.push({f,to:t})}
for(let f=0;f<90;f++){if(S(b[f])!==side)continue;let [r,c]=RC(f),p=b[f].toLowerCase();const palace=(rr,cc)=>cc>=3&&cc<=5&&(side===1?rr>=7&&rr<=9:rr>=0&&rr<=2);
if(p==='k'||p==='a'){const dirs=p==='k'?[[1,0],[-1,0],[0,1],[0,-1]]:[[1,1],[1,-1],[-1,1],[-1,-1]];for(let [dr,dc] of dirs)if(palace(r+dr,c+dc))add(f,r+dr,c+dc);}
else if(p==='e'){for(let [dr,dc] of [[2,2],[2,-2],[-2,2],[-2,-2]]){let rr=r+dr,cc=c+dc;if(!IN(rr,cc)||side===1&&rr<5||side===-1&&rr>4)continue;if(b[ID(r+dr/2,c+dc/2)]==='.')add(f,rr,cc)}}
else if(p==='h'){for(let [dr,dc,lr,lc] of [[-2,-1,-1,0],[-2,1,-1,0],[2,-1,1,0],[2,1,1,0],[-1,-2,0,-1],[1,-2,0,-1],[-1,2,0,1],[1,2,0,1]]){if(IN(r+lr,c+lc)&&b[ID(r+lr,c+lc)]==='.')add(f,r+dr,c+dc)}}
else if(p==='r'||p==='c'){for(let [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){let screen=false;for(let rr=r+dr,cc=c+dc;IN(rr,cc);rr+=dr,cc+=dc){let at=ID(rr,cc);if(p==='r'){if(S(b[at])===side)break;add(f,rr,cc);if(b[at]!=='.')break;}else if(!screen){if(b[at]==='.')add(f,rr,cc);else screen=true;}else if(b[at]!=='.'){if(S(b[at])===-side&&b[at].toLowerCase()!=='k')moves.push({f,to:at});break;}}}}
else if(p==='p'){add(f,r-side,c);if(side===1?r<=4:r>=5){add(f,r,c-1);add(f,r,c+1)}}
}return moves;}
function attacked(s,who){const k=s.b.indexOf(who===1?'K':'k');if(k<0)return true;const [kr,kc]=RC(k);const enemy=s.b.indexOf(who===1?'k':'K');if(enemy>=0&&enemy%9===kc){let [er]=RC(enemy),clear=true;for(let r=Math.min(er,kr)+1;r<Math.max(er,kr);r++)if(s.b[ID(r,kc)]!=='.'){clear=false;break;}if(clear)return true;}
// Check only real captures against the general's square. The old empty-square
// probe was invalid for cannons: they move through empty squares but capture
// ONLY over exactly one intervening piece. A capturable dummy also prevents
// the no-general-capture rule in pseudo() from suppressing check detection.
const probe={...s,b:s.b.slice()};
probe.b[k]=who===1?'P':'p';
return pseudo(probe,-who).some(m=>m.to===k);
}
function put(s,m){let b=s.b.slice(),p=b[m.f],capture=b[m.to];b[m.to]=p;b[m.f]='.';return {b,t:-s.t,full:s.full+(s.t===-1?1:0),half:capture==='.'?s.half+1:0};}
function legal(s){return pseudo(s).filter(m=>!attacked(put(s,m),s.t));}
function score(s){let v=0;for(let i=0;i<90;i++){let p=s.b[i];if(p==='.')continue;let [r,c]=RC(i),forward=S(p)===1?9-r:r;v+=S(p)*(V[p.toLowerCase()]+(p.toLowerCase()==='p'?forward*12:0));}return v;}
function result(s){let m=legal(s);if(m.length===0)return (s.t===1?'Black':'Red')+' wins';return '';}
function label(s,m){const [r,c]=RC(m.f),[rr,cc]=RC(m.to);return (s.t===1?'Red ':'Black ')+`(${c+1},${10-r})→(${cc+1},${10-rr})`}
const glyph={K:'帥',A:'仕',E:'相',H:'傌',R:'俥',C:'炮',P:'兵',k:'將',a:'士',e:'象',h:'馬',r:'車',c:'砲',p:'卒'};
const key=s=>s.b.join('')+'|'+s.t;
return {init,legal,put,attacked,score,result,label,key,glyph,at:(s,r,c)=>s.b[ID(r,c)],idx:ID,value:V};
})();

module.exports={MGChess,MGXiangqi};