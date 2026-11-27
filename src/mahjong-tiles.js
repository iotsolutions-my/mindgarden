/* MindGarden Mahjong tile faces, drawn as SVG (no fonts or images needed for the patterns). viewBox 0 0 60 80 */
'use strict';
var MJTiles=(function(){
const NUM='一二三四五六七八九';
const BLUE='#1d4f91',GREEN='#1b7148',RED='#c0352b';
const DOTS=[[[30,40,17]],[[30,22,11],[30,58,11]],[[15,17,9],[30,40,9],[45,63,9]],[[18,24,10],[42,24,10],[18,56,10],[42,56,10]],
 [[17,20,9],[43,20,9],[30,40,9],[17,60,9],[43,60,9]],[[18,17,9],[42,17,9],[18,40,9],[42,40,9],[18,63,9],[42,63,9]],
 [[13,12,6.5],[30,21,6.5],[47,30,6.5],[19,50,7.5],[41,50,7.5],[19,68,7.5],[41,68,7.5]],
 [[18,13,7.5],[42,13,7.5],[18,31,7.5],[42,31,7.5],[18,49,7.5],[42,49,7.5],[18,67,7.5],[42,67,7.5]],
 [[13,18,7.5],[30,18,7.5],[47,18,7.5],[13,40,7.5],[30,40,7.5],[47,40,7.5],[13,62,7.5],[30,62,7.5],[47,62,7.5]]];
const DOTCOL=[[RED],[GREEN,BLUE],[BLUE,RED,GREEN],[BLUE,GREEN,GREEN,BLUE],[BLUE,GREEN,RED,GREEN,BLUE],[GREEN,GREEN,RED,RED,RED,RED],
 [GREEN,GREEN,GREEN,RED,RED,RED,RED],[BLUE,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE],[BLUE,BLUE,BLUE,RED,RED,RED,GREEN,GREEN,GREEN]];
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c}" stroke-width="${r*0.42}"/><circle cx="${x}" cy="${y}" r="${r*0.38}" fill="${c}"/>`;
const stick=(x,y,c,h)=>{h=h||20;return `<rect x="${x-3.6}" y="${y-h/2}" width="7.2" height="${h}" rx="3.4" fill="${c}"/><rect x="${x-4.4}" y="${y-1.4}" width="8.8" height="2.8" rx="1.4" fill="${c}" opacity=".9"/><line x1="${x}" y1="${y-h/2+3}" x2="${x}" y2="${y+h/2-3}" stroke="#fff" stroke-width="1.2" opacity=".55"/>`;};
const BAM=[null,[[30,22],[30,58]],[[30,22],[18,58],[42,58]],[[18,22],[42,22],[18,58],[42,58]],[[16,22],[44,22],[30,40,RED],[16,58],[44,58]],
 [[14,22],[30,22],[46,22],[14,58],[30,58],[46,58]],[[30,15,RED],[14,40],[30,40],[46,40],[14,64],[30,64],[46,64]],
 [[12,22],[24,22],[36,22],[48,22],[12,58],[24,58],[36,58],[48,58]],
 [[14,16,RED],[30,16,BLUE],[46,16,GREEN],[14,40,RED],[30,40,BLUE],[46,40,GREEN],[14,64,RED],[30,64,BLUE],[46,64,GREEN]]];
function bamboo(n){if(n===1){return `<path d="M30 12c9 6 12 16 6 24 8 2 12 10 9 20-6-5-11-6-15-4 1 6-1 11-6 15-1-7-4-11-9-13 6-5 8-11 7-18-6 1-10-2-12-7 7 0 12-3 15-8-3-3-3-6 0-9z" fill="${GREEN}"/><circle cx="33" cy="20" r="2.4" fill="${RED}"/><path d="M24 64l-5 6M30 64v8M36 63l5 6" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>`;}
 return BAM[n-1].map(([x,y,c])=>stick(x,y,c||GREEN,n>=7?19:22)).join('');}
const txt=(s,y,size,c,w)=>`<text x="30" y="${y}" font-size="${size}" fill="${c}" font-weight="${w||800}" text-anchor="middle" dominant-baseline="central" font-family="'Songti SC','STKaiti','KaiTi','Noto Serif CJK SC','Noto Serif CJK TC','PMingLiU',serif">${s}</text>`;
const FLOWERS=['梅','蘭','菊','竹'],FLC=['#c2185b','#7b3fa0','#c77c02',GREEN],SEASONS=['春','夏','秋','冬'],SEC=[GREEN,RED,'#c77c02',BLUE];
const cache=new Map();
function svg(f){if(cache.has(f))return cache.get(f);let body='';
 if(f<9)body=txt(NUM[f],22,27,'#1f2a44')+txt('萬',57,30,RED);
 else if(f<18)body=DOTS[f-9].map(([x,y,r],i)=>dot(x,y,r,DOTCOL[f-9][i])).join('');
 else if(f<27)body=bamboo(f-17);
 else if(f<31)body=txt('東南西北'[f-27],40,40,'#1f2a44');
 else if(f===31)body=txt('中',40,42,RED);
 else if(f===32)body=txt('發',40,40,GREEN);
 else if(f===33)body=`<rect x="12" y="14" width="36" height="52" rx="4" fill="none" stroke="${BLUE}" stroke-width="4"/><rect x="18" y="20" width="24" height="40" rx="2" fill="none" stroke="${BLUE}" stroke-width="1.6"/>`;
 else if(f<38)body=txt(FLOWERS[f-34],44,34,FLC[f-34])+`<text x="8" y="14" font-size="11" fill="${FLC[f-34]}" font-weight="700">${f-33}</text>`+`<circle cx="44" cy="14" r="4" fill="${FLC[f-34]}" opacity=".85"/><circle cx="50" cy="19" r="2.6" fill="${FLC[f-34]}" opacity=".6"/>`;
 else body=txt(SEASONS[f-38],44,34,SEC[f-38])+`<text x="8" y="14" font-size="11" fill="${SEC[f-38]}" font-weight="700">${f-37}</text>`;
 const s=`<svg viewBox="0 0 60 80" aria-hidden="true" focusable="false">${body}</svg>`;cache.set(f,s);return s;}
/* Spoken names for screen readers / hint text */
const NAMES={
 en:{char:'Characters',dot:'Dots',bam:'Bamboo',wind:['East wind','South wind','West wind','North wind'],dragon:['Red dragon','Green dragon','White dragon'],flower:['Plum','Orchid','Chrysanthemum','Bamboo flower'],season:['Spring','Summer','Autumn','Winter']},
 ms:{char:'Aksara',dot:'Bulat',bam:'Buluh',wind:['Angin Timur','Angin Selatan','Angin Barat','Angin Utara'],dragon:['Naga Merah','Naga Hijau','Naga Putih'],flower:['Plum','Orkid','Kekwa','Bunga Buluh'],season:['Musim Bunga','Musim Panas','Musim Luruh','Musim Sejuk']},
 zh:{char:'万',dot:'筒',bam:'条',wind:['东风','南风','西风','北风'],dragon:['红中','发财','白板'],flower:['梅','兰','菊','竹'],season:['春','夏','秋','冬']},
 zt:{char:'萬',dot:'筒',bam:'條',wind:['東風','南風','西風','北風'],dragon:['紅中','發財','白板'],flower:['梅','蘭','菊','竹'],season:['春','夏','秋','冬']}};
function name(f,lang){const N=NAMES[lang]||NAMES.en,cn=lang==='zh'||lang==='zt';
 if(f<27){const n=f%9+1,s=f<9?N.char:f<18?N.dot:N.bam;return cn?NUM[n-1]+s:n+' '+s;}
 if(f<31)return N.wind[f-27];if(f<34)return N.dragon[f-31];if(f<38)return N.flower[f-34];return N.season[f-38];}
return {svg,name};
})();
if(typeof module!=='undefined')module.exports=MJTiles;
