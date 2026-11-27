/* MindGarden Chinese Chess (Xiangqi) engine — original, offline, no network.
   Board: 90 points, index row*9+col, row 0 = Black's back rank, Red at the bottom (rows 5-9).
   Pieces: +red / -black, 1 General 2 Advisor 3 Elephant 4 Horse 5 Chariot 6 Cannon 7 Soldier.
   Move int: from | to<<7 */
'use strict';
var GameEngine=(function(){
const KG=1,AD=2,EL=3,HO=4,CH=5,CA=6,SO=7;
const VAL=[0,0,120,120,270,600,285,30];
const ROW=i=>(i/9)|0,COL=i=>i%9,IN=(r,c)=>r>=0&&r<10&&c>=0&&c<9,ID=(r,c)=>r*9+c;
/* Piece-square tables from Red's view (row 0 = Black's back rank). Mirrored for Black. */
const PST={
7:[0,3,6,9,12,9,6,3,0, 18,36,56,80,120,80,56,36,18, 14,26,42,60,80,60,42,26,14, 10,20,30,34,40,34,30,20,10, 6,12,18,18,20,18,18,12,6, 2,0,8,0,8,0,8,0,2, 0,0,-2,0,4,0,-2,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
4:[4,8,16,12,4,12,16,8,4, 4,10,28,16,8,16,28,10,4, 12,14,16,20,18,20,16,14,12, 8,24,18,24,20,24,18,24,8, 6,16,14,18,16,18,14,16,6, 4,12,16,14,12,14,16,12,4, 2,6,8,6,10,6,8,6,2, 4,2,8,8,4,8,8,2,4, 0,2,4,4,-10,4,4,2,0, 0,-4,0,0,0,0,0,-4,0],
5:[6,8,7,13,14,13,7,8,6, 6,12,9,16,33,16,9,12,6, 6,8,7,14,16,14,7,8,6, 6,13,13,16,16,16,13,13,6, 8,11,11,14,15,14,11,11,8, 8,12,12,14,15,14,12,12,8, 4,9,4,12,14,12,4,9,4, -2,8,4,12,12,12,4,8,-2, 5,8,6,12,0,12,6,8,5, -6,6,4,12,0,12,4,6,-6],
6:[4,4,0,-5,-6,-5,0,4,4, 2,2,0,-4,-7,-4,0,2,2, 1,1,0,-5,-4,-5,0,1,1, 0,3,3,2,4,2,3,3,0, 0,0,0,0,4,0,0,0,0, -1,0,3,0,4,0,3,0,-1, 0,0,0,0,0,0,0,0,0, 1,0,4,3,5,3,4,0,1, 0,1,2,2,2,2,2,1,0, 0,0,1,3,3,3,1,0,0],
2:[0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,3,0,0,0,0, 0,0,0,0,0,0,0,0,0],
3:[0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,-2,0,0,0,-2,0,0, 0,0,0,0,0,0,0,0,0, -2,0,0,0,3,0,0,0,-2, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
1:[0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,-12,-12,-12,0,0,0, 0,0,0,-6,-6,-6,0,0,0, 0,0,0,2,8,2,0,0,0]};
const pst=(a,sq,red)=>PST[a][red?sq:ID(9-ROW(sq),COL(sq))];
// Precomputed move tables
const RAYS=[],HMOV=[],HATT=[],KMOV=[[],[]],AMOV=[[],[]],EMOV=[[],[]],PMOV=[[],[]];
const HD=[[-2,-1,-1,0],[-2,1,-1,0],[2,-1,1,0],[2,1,1,0],[-1,-2,0,-1],[1,-2,0,-1],[-1,2,0,1],[1,2,0,1]];
const inPalace=(si,r,c)=>c>=3&&c<=5&&(si===0?r>=7&&r<=9:r>=0&&r<=2);
for(let sq=0;sq<90;sq++){const r=ROW(sq),c=COL(sq);
 RAYS[sq]=[[-1,0],[1,0],[0,-1],[0,1]].map(([dr,dc])=>{const a=[];for(let rr=r+dr,cc=c+dc;IN(rr,cc);rr+=dr,cc+=dc)a.push(ID(rr,cc));return a;});
 HMOV[sq]=[];HATT[sq]=[];for(const [dr,dc,lr,lc] of HD){if(IN(r+dr,c+dc))HMOV[sq].push([ID(r+dr,c+dc),ID(r+lr,c+lc)]);
  const hr=r-dr,hc=c-dc;if(IN(hr,hc))HATT[sq].push([ID(hr,hc),ID(hr+lr,hc+lc)]);}
 for(let si=0;si<2;si++){
  KMOV[si][sq]=[];AMOV[si][sq]=[];EMOV[si][sq]=[];PMOV[si][sq]=[];
  if(inPalace(si,r,c)){for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]])if(inPalace(si,r+dr,c+dc))KMOV[si][sq].push(ID(r+dr,c+dc));
   for(const [dr,dc] of [[1,1],[1,-1],[-1,1],[-1,-1]])if(inPalace(si,r+dr,c+dc))AMOV[si][sq].push(ID(r+dr,c+dc));}
  for(const [dr,dc] of [[2,2],[2,-2],[-2,2],[-2,-2]]){const rr=r+dr,cc=c+dc;if(!IN(rr,cc))continue;if(si===0?rr<5:rr>4)continue;EMOV[si][sq].push([ID(rr,cc),ID(r+dr/2,c+dc/2)]);}
  const fwd=si===0?-1:1;if(IN(r+fwd,c))PMOV[si][sq].push(ID(r+fwd,c));const crossed=si===0?r<=4:r>=5;if(crossed){if(c>0)PMOV[si][sq].push(sq-1);if(c<8)PMOV[si][sq].push(sq+1);}
 }}
let seed=0x6C8E9CF5;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
const ZL=new Int32Array(15*90),ZH=new Int32Array(15*90);for(let i=0;i<ZL.length;i++){ZL[i]=rnd();ZH[i]=rnd();}
const ZSL=rnd(),ZSH=rnd();
const mk=(f,t)=>f|(t<<7),mFrom=m=>m&127,mTo=m=>(m>>7)&127;

class Position{
 constructor(){this.b=new Int8Array(90);this.reset();}
 reset(){this.b.fill(0);this.cnt=new Int8Array(15);this.sc=0;this.hl=0;this.hh=0;this.king=[0,0];
  const back=[CH,HO,EL,AD,KG,AD,EL,HO,CH];
  for(let c=0;c<9;c++){this.add(81+c,back[c]);this.add(c,-back[c]);}
  for(const c of [1,7]){this.add(ID(7,c),CA);this.add(ID(2,c),-CA);}
  for(const c of [0,2,4,6,8]){this.add(ID(6,c),SO);this.add(ID(3,c),-SO);}
  this.side=1;this.half=0;this.full=1;this.st=[];this.histL=[this.hl];this.histH=[this.hh];this.checks=[false];}
 add(sq,p){this.b[sq]=p;const a=p>0?p:-p,red=p>0;this.sc+=(red?1:-1)*(VAL[a]+pst(a,sq,red));this.cnt[p+7]++;const z=(p+7)*90+sq;this.hl^=ZL[z];this.hh^=ZH[z];if(a===KG)this.king[red?0:1]=sq;}
 remove(sq){const p=this.b[sq];this.b[sq]=0;const a=p>0?p:-p,red=p>0;this.sc-=(red?1:-1)*(VAL[a]+pst(a,sq,red));this.cnt[p+7]--;const z=(p+7)*90+sq;this.hl^=ZL[z];this.hh^=ZH[z];return p;}
 /* Is the general of `side` attacked (including the flying-general rule)? */
 inCheck(side=this.side){const b=this.b,k=this.king[side===1?0:1],e=-side;
  for(let d=0;d<4;d++){const ray=RAYS[k][d];let screen=false;
   for(let i=0;i<ray.length;i++){const p=b[ray[i]];if(!p)continue;
    if(!screen){if(p===CH*e)return true;if(p===KG*e&&d<2)return true;screen=true;}
    else{if(p===CA*e)return true;break;}}}
  for(const [h,leg] of HATT[k])if(b[h]===HO*e&&!b[leg])return true;
  // enemy soldiers: one step towards us, or sideways once across the river
  const back=k+(e===1?9:-9);if(back>=0&&back<90&&b[back]===SO*e)return true;
  const kc=COL(k);if(kc>0&&b[k-1]===SO*e)return true;if(kc<8&&b[k+1]===SO*e)return true;
  return false;}
 gen(out,capsOnly){const b=this.b,s=this.side,si=s===1?0:1;
  for(let f=0;f<90;f++){const p=b[f];if(p*s<=0)continue;const a=p>0?p:-p;
   switch(a){
    case CH:for(let d=0;d<4;d++){const ray=RAYS[f][d];for(let i=0;i<ray.length;i++){const t=ray[i],q=b[t];if(!q){if(!capsOnly)out.push(mk(f,t));continue;}if(q*s<0)out.push(mk(f,t));break;}}break;
    case CA:for(let d=0;d<4;d++){const ray=RAYS[f][d];let screen=false;for(let i=0;i<ray.length;i++){const t=ray[i],q=b[t];if(!screen){if(!q){if(!capsOnly)out.push(mk(f,t));}else screen=true;}else if(q){if(q*s<0)out.push(mk(f,t));break;}}}break;
    case HO:for(const [t,leg] of HMOV[f]){if(b[leg])continue;const q=b[t];if(q*s>0||(capsOnly&&!q))continue;out.push(mk(f,t));}break;
    case EL:for(const [t,eye] of EMOV[si][f]){if(b[eye])continue;const q=b[t];if(q*s>0||(capsOnly&&!q))continue;out.push(mk(f,t));}break;
    default:{const tbl=a===KG?KMOV[si]:a===AD?AMOV[si]:PMOV[si];for(const t of tbl[f]){const q=b[t];if(q*s>0||(capsOnly&&!q))continue;out.push(mk(f,t));}}
   }}return out;}
 make(m){const f=mFrom(m),t=mTo(m),s=this.side;const st={m,cap:0,half:this.half,hl:this.hl,hh:this.hh};this.st.push(st);
  if(this.b[t])st.cap=this.remove(t);this.add(t,this.remove(f));this.half=st.cap?0:this.half+1;if(s===-1)this.full++;
  this.side=-s;this.hl^=ZSL;this.hh^=ZSH;this.histL.push(this.hl);this.histH.push(this.hh);
  if(this.inCheck(s)){this.unmake();return false;}return true;}
 unmake(){const st=this.st.pop(),f=mFrom(st.m),t=mTo(st.m);this.side=-this.side;if(this.side===-1)this.full--;this.histL.pop();this.histH.pop();
  this.add(f,this.remove(t));if(st.cap)this.add(t,st.cap);this.half=st.half;this.hl=st.hl;this.hh=st.hh;}
 makeNull(){this.st.push({m:0,hl:this.hl,hh:this.hh,half:this.half});this.side=-this.side;this.hl^=ZSL;this.hh^=ZSH;this.half++;this.histL.push(this.hl);this.histH.push(this.hh);}
 unmakeNull(){const st=this.st.pop();this.side=-this.side;this.hl=st.hl;this.hh=st.hh;this.half=st.half;this.histL.pop();this.histH.pop();}
 hasPieces(side){const o=7;return side===1?(this.cnt[o+CH]+this.cnt[o+HO]+this.cnt[o+CA])>0:(this.cnt[o-CH]+this.cnt[o-HO]+this.cnt[o-CA])>0;}
 play(m){if(!this.make(m))return false;(this.checks||(this.checks=[false])).push(this.inCheck());return true;}
 takeback(){this.unmake();if(this.checks)this.checks.pop();}
 legal(){const out=[],ok=[];this.gen(out,false);for(const m of out){if(this.make(m)){this.unmake();ok.push(m);}}return ok;}
 repCount(){const n=this.histL.length-1,L=this.histL[n],H=this.histH[n];let c=1;for(let i=n-2;i>=0&&i>=n-this.half;i-=2)if(this.histL[i]===L&&this.histH[i]===H)c++;return c;}
 isRep(){const n=this.histL.length-1,L=this.histL[n],H=this.histH[n];for(let i=n-2;i>=0&&i>=n-this.half;i-=2)if(this.histL[i]===L&&this.histH[i]===H)return true;return false;}
 drawLimit(){return this.half>=120;}
 /* A repeated position reached by giving check is bad for the checker (perpetual check loses). */
 repAdjust(){return this.inCheck()?60:0;}
 noMovesScore(ply){return -30000+ply;} // checkmate and stalemate both lose in xiangqi
 victim(m){const q=this.b[mTo(m)];return q?(VAL[q>0?q:-q]||2000):0;}
 attacker(m){const q=this.b[mFrom(m)];return VAL[q>0?q:-q]||1000;}
 isTactical(m){return !!this.b[mTo(m)];}
 promoVal(){return 0;}
 evaluate(){const c=this.cnt,o=7;let sc=this.sc;
  const rR=c[o+CH],rH=c[o+HO],rC=c[o+CA],rP=c[o+SO],bR=c[o-CH],bH=c[o-HO],bC=c[o-CA],bP=c[o-SO];
  const rAtk=rR*2+rH+rC,bAtk=bR*2+bH+bC;
  // endgame: cannons lose power with fewer screens, horses gain room
  const big=rAtk+bAtk;if(big<=8){const k=(9-big)*4;sc+=(rH-bH)*k-(rC-bC)*k;}
  // general safety: missing advisors/elephants hurt more when the enemy still has attackers
  const rDef=(2-c[o+AD])*14+(2-c[o+EL])*9,bDef=(2-c[o-AD])*14+(2-c[o-EL])*9;
  sc-=rDef*Math.min(bAtk+bP*0.3,7)/7;sc+=bDef*Math.min(rAtk+rP*0.3,7)/7;
  // winning side: bring attackers close to the enemy general so the game gets finished
  const matR=rR*600+rH*270+rC*285+rP*30,matB=bR*600+bH*270+bC*285+bP*30,diff=matR-matB;
  if(Math.abs(diff)>=250){const win=diff>0?1:-1,ek=this.king[win===1?1:0],er=ROW(ek),ec=COL(ek);let pr=0;
   for(let i=0;i<90;i++){const p=this.b[i];if(p*win<=0)continue;const a=p>0?p:-p;if(a===CH||a===HO||a===SO||a===CA){const d=Math.abs(ROW(i)-er)+Math.abs(COL(i)-ec);pr+=(a===SO?3:4)*Math.max(0,10-d);}}
   sc+=win*pr;}
  sc=sc|0;return (this.side===1?sc:-sc)+10;}
 status(){const ms=this.legal();if(!ms.length)return {over:true,winner:-this.side,reason:this.inCheck()?'checkmate':'nomoves'};
  const att=s=>{const c=this.cnt,o=7;return s===1?c[o+CH]+c[o+HO]+c[o+CA]+c[o+SO]:c[o-CH]+c[o-HO]+c[o-CA]+c[o-SO]};
  if(!att(1)&&!att(-1))return {over:true,winner:0,reason:'material'};
  if(this.repCount()>=3){const v=this.perpetual();if(v)return {over:true,winner:-v,reason:'perpetual'};return {over:true,winner:0,reason:'repetition'};}
  if(this.half>=120)return {over:true,winner:0,reason:'sixty'};
  return {over:false,check:this.inCheck()};}
 /* If one side gave check with every move of the repeating cycle (and the other did not), that side is the perpetual checker. */
 perpetual(){const n=this.histL.length-1,L=this.histL[n],H=this.histH[n];let first=-1;for(let i=n-2;i>=0&&i>=n-this.half;i-=2)if(this.histL[i]===L&&this.histH[i]===H)first=i;if(first<0||!this.checks)return 0;
  let allA=true,allB=true;for(let i=first+1;i<=n;i++){const checkingSide=(n-i)%2===0?-this.side:this.side;const gave=this.checks[i];if(checkingSide===-this.side){if(!gave)allA=false;}else if(!gave)allB=false;}
  if(allA&&!allB)return -this.side;if(allB&&!allA)return this.side;return 0;}
 /* Traditional notation: zh/zt Chinese (炮二平五), others WXF letters (C2.5) */
 notation(m,lang){const f=mFrom(m),t=mTo(m),p=this.b[f],s=p>0?1:-1,a=p>0?p:-p,r1=ROW(f),c1=COL(f),r2=ROW(t),c2=COL(t);
  const cn=lang==='zh'||lang==='zt';const red=s===1;
  const nums=cn?(red?'一二三四五六七八九':'１２３４５６７８９'):'123456789';
  const file=c=>red?9-c:c+1;
  const names=lang==='zh'?(red?' 帅仕相马车炮兵':' 将士象马车炮卒'):cn?(red?' 帥仕相傌俥炮兵':' 將士象馬車砲卒'):' KAEHRCP';
  // same piece on same file → front / middle / rear
  const same=[];for(let r=0;r<10;r++)if(this.b[ID(r,c1)]===p)same.push(r);if(!red)same.reverse();
  let head=names[a]+nums[file(c1)-1];
  if(same.length>=2&&a!==AD&&a!==EL){const pos=same.indexOf(r1);const fr=lang==='zh'?['前','中','后']:cn?['前','中','後']:['+','=','-'];
   let lab=same.length===2?(pos===0?fr[0]:fr[2]):same.length===3?fr[pos]:(cn?'一二三四五'[pos]:String(pos+1));head=cn?lab+names[a]:names[a]+lab;}
  const fwd=red?r2<r1:r2>r1;let act,target;
  if(r1===r2){act=cn?'平':'.';target=nums[file(c2)-1];}
  else{act=cn?(fwd?(lang==='zh'?'进':'進'):(lang==='zh'?'退':'退')):(fwd?'+':'-');
   target=(a===HO||a===EL||a===AD)?nums[file(c2)-1]:nums[Math.abs(r2-r1)-1];}
  return head+act+target;}
}
return {kind:'xiangqi',rows:10,cols:9,Position,idx:ID,rc:sq=>[ROW(sq),COL(sq)],mFrom,mTo,mPromo:()=>0,mFlag:()=>0,mk,VAL,MAXSQ:90,
 sideOf:p=>p>0?1:p<0?-1:0,type:p=>p>0?p:-p};
})();
if(typeof module!=='undefined')module.exports=GameEngine;
