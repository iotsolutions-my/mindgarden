/* MindGarden Western Chess engine — original, offline, no network.
   Board: 0x88 (row 0 = rank 8). Pieces: +white / -black, 1 P 2 N 3 B 4 R 5 Q 6 K.
   Move int: from | to<<7 | promo<<14 | flags<<17  (flags: 1 en passant, 2 castle, 4 double push) */
'use strict';
var GameEngine=(function(){
const P=1,N=2,B=3,R=4,Q=5,K=6;
const ND=[-33,-31,-18,-14,14,18,31,33],BD=[-17,-15,15,17],RD=[-16,-1,1,16],KD=[-17,-16,-15,-1,1,15,16,17];
const VAL=[0,100,320,330,500,900,0];
const EGV=[0,120,300,320,520,920,0];
const PH=[0,0,1,1,2,4,0];
/* Piece-square tables, white's view, index row*8+col (row 0 = rank 8). */
const T={
1:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
2:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
3:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
4:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
5:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
6:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]};
const TE={1:[0,0,0,0,0,0,0,0,90,90,90,90,90,90,90,90,55,55,55,55,55,55,55,55,32,32,32,32,32,32,32,32,18,18,18,18,18,18,18,18,8,8,8,8,8,8,8,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
6:[-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50]};
const on=s=>!(s&0x88);
const tix=(sq,white)=>white?((sq>>4)*8+(sq&7)):((7-(sq>>4))*8+(sq&7));
// Zobrist (deterministic xorshift)
let seed=0x2545F491;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
const ZL=new Int32Array(13*128),ZH=new Int32Array(13*128);for(let i=0;i<ZL.length;i++){ZL[i]=rnd();ZH[i]=rnd();}
const ZSL=rnd(),ZSH=rnd(),ZCL=new Int32Array(16),ZCH=new Int32Array(16),ZEL=new Int32Array(8),ZEH=new Int32Array(8);
for(let i=0;i<16;i++){ZCL[i]=rnd();ZCH[i]=rnd()}for(let i=0;i<8;i++){ZEL[i]=rnd();ZEH[i]=rnd()}
const CMASK=new Int8Array(128).fill(15);CMASK[116]=12;CMASK[119]=14;CMASK[112]=13;CMASK[4]=3;CMASK[7]=11;CMASK[0]=7;
const mk=(f,t,pr,fl)=>f|(t<<7)|((pr||0)<<14)|((fl||0)<<17);
const mFrom=m=>m&127,mTo=m=>(m>>7)&127,mPromo=m=>(m>>14)&7,mFlag=m=>m>>17;

class Position{
 constructor(){this.b=new Int8Array(128);this.reset();}
 reset(){
  this.b.fill(0);this.cnt=new Int8Array(13);this.mg=0;this.eg=0;this.phase=0;this.hl=0;this.hh=0;this.king=[0,0];
  const back=[R,N,B,Q,K,B,N,R];
  for(let c=0;c<8;c++){this.add(112+c,back[c]);this.add(96+c,P);this.add(c,-back[c]);this.add(16+c,-P);}
  this.side=1;this.castle=15;this.ep=-1;this.half=0;this.full=1;
  this.hl^=ZCL[15];this.hh^=ZCH[15];
  this.st=[];this.histL=[this.hl];this.histH=[this.hh];
 }
 add(sq,p){this.b[sq]=p;const a=p>0?p:-p,w=p>0,s=w?1:-1,i=tix(sq,w);
  this.mg+=s*(VAL[a]+T[a][i]);this.eg+=s*(EGV[a]+(TE[a]?TE[a][i]:T[a][i]));this.phase+=PH[a];this.cnt[p+6]++;
  const z=(p+6)*128+sq;this.hl^=ZL[z];this.hh^=ZH[z];if(a===K)this.king[w?0:1]=sq;}
 remove(sq){const p=this.b[sq];this.b[sq]=0;const a=p>0?p:-p,w=p>0,s=w?1:-1,i=tix(sq,w);
  this.mg-=s*(VAL[a]+T[a][i]);this.eg-=s*(EGV[a]+(TE[a]?TE[a][i]:T[a][i]));this.phase-=PH[a];this.cnt[p+6]--;
  const z=(p+6)*128+sq;this.hl^=ZL[z];this.hh^=ZH[z];return p;}
 attacked(sq,by){const b=this.b;
  if(by===1){if(on(sq+15)&&b[sq+15]===P)return true;if(on(sq+17)&&b[sq+17]===P)return true;}
  else{if(on(sq-15)&&b[sq-15]===-P)return true;if(on(sq-17)&&b[sq-17]===-P)return true;}
  for(const d of ND){const t=sq+d;if(on(t)&&b[t]===N*by)return true;}
  for(const d of KD){const t=sq+d;if(on(t)&&b[t]===K*by)return true;}
  for(const d of BD){for(let t=sq+d;on(t);t+=d){const p=b[t];if(p){if(p===B*by||p===Q*by)return true;break;}}}
  for(const d of RD){for(let t=sq+d;on(t);t+=d){const p=b[t];if(p){if(p===R*by||p===Q*by)return true;break;}}}
  return false;}
 inCheck(side=this.side){return this.attacked(this.king[side===1?0:1],-side);}
 gen(out,capsOnly){const b=this.b,s=this.side;
  for(let f=0;f<128;f++){if(f&0x88){f+=7;continue;}const p=b[f];if(p*s<=0)continue;const a=p>0?p:-p;
   if(a===P){const dir=s===1?-16:16,t=f+dir,pr=s===1?0:7,start=s===1?6:1;
    if(on(t)&&!b[t]){if((t>>4)===pr){for(const q of [Q,R,B,N])out.push(mk(f,t,q,0));}else if(!capsOnly){out.push(mk(f,t));if((f>>4)===start&&!b[t+dir])out.push(mk(f,t+dir,0,4));}}
    for(const c of [t-1,t+1]){if(!on(c))continue;if(b[c]*s<0){if((c>>4)===pr){for(const q of [Q,R,B,N])out.push(mk(f,c,q,0));}else out.push(mk(f,c));}else if(c===this.ep)out.push(mk(f,c,0,1));}
   }else if(a===N||a===K){for(const d of (a===N?ND:KD)){const t=f+d;if(!on(t))continue;const q=b[t];if(q*s>0)continue;if(capsOnly&&!q)continue;out.push(mk(f,t));}
    if(a===K&&!capsOnly){const home=s===1?116:4;if(f===home){const ks=s===1?1:4,qs=s===1?2:8,rk=R*s;
     if((this.castle&ks)&&b[f+3]===rk&&!b[f+1]&&!b[f+2]&&!this.attacked(f,-s)&&!this.attacked(f+1,-s)&&!this.attacked(f+2,-s))out.push(mk(f,f+2,0,2));
     if((this.castle&qs)&&b[f-4]===rk&&!b[f-1]&&!b[f-2]&&!b[f-3]&&!this.attacked(f,-s)&&!this.attacked(f-1,-s)&&!this.attacked(f-2,-s))out.push(mk(f,f-2,0,2));}}
   }else{const dirs=a===B?BD:a===R?RD:KD;for(const d of dirs){for(let t=f+d;on(t);t+=d){const q=b[t];if(q*s>0)break;if(q){out.push(mk(f,t));break;}if(!capsOnly)out.push(mk(f,t));}}}
  }return out;}
 make(m){const f=mFrom(m),t=mTo(m),pr=mPromo(m),fl=mFlag(m),s=this.side,b=this.b;
  const st={m,cap:0,capSq:t,castle:this.castle,ep:this.ep,half:this.half,hl:this.hl,hh:this.hh};this.st.push(st);
  if(fl&1){st.capSq=t+(s===1?16:-16);st.cap=this.remove(st.capSq);}else if(b[t])st.cap=this.remove(t);
  const p=this.remove(f);this.add(t,pr?pr*s:p);
  if(fl&2){const rf=t>f?f+3:f-4,rt=t>f?f+1:f-1;this.add(rt,this.remove(rf));}
  if(this.ep>=0){this.hl^=ZEL[this.ep&7];this.hh^=ZEH[this.ep&7];}
  this.hl^=ZCL[this.castle];this.hh^=ZCH[this.castle];this.castle&=CMASK[f]&CMASK[t];this.hl^=ZCL[this.castle];this.hh^=ZCH[this.castle];
  this.ep=(fl&4)?(f+t)>>1:-1;if(this.ep>=0){this.hl^=ZEL[this.ep&7];this.hh^=ZEH[this.ep&7];}
  this.half=(p===P||p===-P||st.cap)?0:this.half+1;if(s===-1)this.full++;
  this.side=-s;this.hl^=ZSL;this.hh^=ZSH;this.histL.push(this.hl);this.histH.push(this.hh);
  if(this.attacked(this.king[s===1?0:1],-s)){this.unmake();return false;}return true;}
 unmake(){const st=this.st.pop(),m=st.m,f=mFrom(m),t=mTo(m),pr=mPromo(m),fl=mFlag(m);this.side=-this.side;const s=this.side;
  if(s===-1)this.full--;this.histL.pop();this.histH.pop();
  if(fl&2){const rf=t>f?f+3:f-4,rt=t>f?f+1:f-1;this.add(rf,this.remove(rt));}
  const p=this.remove(t);this.add(f,pr?P*s:p);if(st.cap)this.add(st.capSq,st.cap);
  this.castle=st.castle;this.ep=st.ep;this.half=st.half;this.hl=st.hl;this.hh=st.hh;}
 makeNull(){this.st.push({m:0,ep:this.ep,hl:this.hl,hh:this.hh,half:this.half,nul:1});if(this.ep>=0){this.hl^=ZEL[this.ep&7];this.hh^=ZEH[this.ep&7];}this.ep=-1;this.side=-this.side;this.hl^=ZSL;this.hh^=ZSH;this.half++;this.histL.push(this.hl);this.histH.push(this.hh);}
 unmakeNull(){const st=this.st.pop();this.side=-this.side;this.ep=st.ep;this.hl=st.hl;this.hh=st.hh;this.half=st.half;this.histL.pop();this.histH.pop();}
 hasPieces(side){const o=side===1?6:6;return side===1?(this.cnt[o+2]+this.cnt[o+3]+this.cnt[o+4]+this.cnt[o+5])>0:(this.cnt[o-2]+this.cnt[o-3]+this.cnt[o-4]+this.cnt[o-5])>0;}
 play(m){if(!this.make(m))return false;(this.checks||(this.checks=[false])).push(this.inCheck());return true;}
 takeback(){this.unmake();if(this.checks)this.checks.pop();}
 legal(){const out=[],ok=[];this.gen(out,false);for(const m of out){if(this.make(m)){this.unmake();ok.push(m);}}return ok;}
 /* repetitions since last irreversible move (same side to move) */
 repCount(){const n=this.histL.length-1,L=this.histL[n],H=this.histH[n];let c=1;for(let i=n-2;i>=0&&i>=n-this.half;i-=2)if(this.histL[i]===L&&this.histH[i]===H)c++;return c;}
 isRep(){const n=this.histL.length-1,L=this.histL[n],H=this.histH[n];for(let i=n-2;i>=0&&i>=n-this.half;i-=2)if(this.histL[i]===L&&this.histH[i]===H)return true;return false;}
 drawLimit(){return this.half>=100;}
 repAdjust(){return 0;}
 noMovesScore(ply,inCheck){return inCheck?-30000+ply:0;}
 victim(m){if(mFlag(m)&1)return VAL[P];const q=this.b[mTo(m)];return q?VAL[q>0?q:-q]:0;}
 attacker(m){const q=this.b[mFrom(m)];return VAL[q>0?q:-q]||1000;}
 isTactical(m){return !!this.b[mTo(m)]||(mFlag(m)&1)||mPromo(m)>0;}
 promoVal(m){return mPromo(m)?VAL[mPromo(m)]:0;}
 evaluate(){const ph=Math.min(this.phase,24);let sc=(this.mg*ph+this.eg*(24-ph))/24;const c=this.cnt;
  if(c[9]>=2)sc+=30;if(c[3]>=2)sc-=30;
  // mop-up: help the stronger side finish the game instead of shuffling
  const matW=c[7]*100+c[8]*320+c[9]*330+c[10]*500+c[11]*900,matB=c[5]*100+c[4]*320+c[3]*330+c[2]*500+c[1]*900,diff=matW-matB;
  if(ph<=10&&Math.abs(diff)>=300){const win=diff>0?0:1,lose=1-win,lk=this.king[lose],wk=this.king[win];
   const lr=lk>>4,lc=lk&7,wr=wk>>4,wc=wk&7;const cmd=Math.max(3-lr,lr-4)+Math.max(3-lc,lc-4);const kd=Math.abs(lr-wr)+Math.abs(lc-wc);
   const bonus=12*cmd+5*(14-kd);sc+=win===0?bonus:-bonus;}
  sc=sc|0;return (this.side===1?sc:-sc)+10;}
 insufficient(){const c=this.cnt;if(c[7]||c[5]||c[10]||c[2]||c[11]||c[1])return false;const minW=c[8]+c[9],minB=c[4]+c[3];return minW<=1&&minB<=1;}
 /* Game result for the UI: {over, winner(1/-1/0), reason} */
 status(){const ms=this.legal();if(!ms.length){const chk=this.inCheck();return {over:true,winner:chk?-this.side:0,reason:chk?'checkmate':'stalemate'};}
  if(this.insufficient())return {over:true,winner:0,reason:'material'};
  if(this.repCount()>=3)return {over:true,winner:0,reason:'repetition'};
  if(this.half>=100)return {over:true,winner:0,reason:'fifty'};
  return {over:false,check:this.inCheck()};}
 /* Standard algebraic notation */
 san(m,legalList){const f=mFrom(m),t=mTo(m),fl=mFlag(m),pr=mPromo(m),p=this.b[f],a=p>0?p:-p;const files='abcdefgh',sq=x=>files[x&7]+(8-(x>>4));let s='';
  if(fl&2)s=t>f?'O-O':'O-O-O';else{const cap=this.b[t]||(fl&1);
   if(a===P){if(cap)s=files[f&7]+'x';s+=sq(t);if(pr)s+='='+' PNBRQK'[pr];}
   else{s=' PNBRQK'[a];const others=(legalList||this.legal()).filter(o=>o!==m&&mTo(o)===t&&this.b[mFrom(o)]===p);
    if(others.length){const sf=others.some(o=>(mFrom(o)&7)===(f&7)),sr=others.some(o=>(mFrom(o)>>4)===(f>>4));if(!sf)s+=files[f&7];else if(!sr)s+=8-(f>>4);else s+=sq(f);}
    if(cap)s+='x';s+=sq(t);}}
  if(this.make(m)){if(this.inCheck())s+=this.legal().length?'+':'#';this.unmake();}return s;}
}
return {kind:'chess',rows:8,cols:8,Position,idx:(r,c)=>r*16+c,rc:sq=>[sq>>4,sq&7],mFrom,mTo,mPromo,mFlag,mk,VAL,MAXSQ:128,
 sideOf:p=>p>0?1:p<0?-1:0,type:p=>p>0?p:-p};
})();
if(typeof module!=='undefined')module.exports=GameEngine;
