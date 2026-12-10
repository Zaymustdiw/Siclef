/* Better faces: shaded skin, lashes, noses, ten hair styles, outfits, hats, earrings, freckles and fantasy races. */
SKIN.push("#8fc46a","#6fa3d8","#b9a3e0","#e0675a","#e3b85c","#9ea7b5");
const SKIN_NAMES=["Porcelain","Fair","Light","Tan","Brown","Deep","Ebony","Orc green","Frost blue","Lavender","Tiefling red","Gold","Stone grey"];
const HAIR_STYLES=["Crop","Side part","Messy","Curly","Long","Wavy","Bob","Bun","Ponytail","Afro","Braids","Mohawk"];
const OUTFITS=["Tee","Hoodie","Collar shirt","Jacket","Dress","Tank","Robe","Armour"];
const HATS=["None","Beanie","Cap","Headband","Crown","Witch hat","Flower"];
const SHAPES=["Oval","Round","Square","Heart"];
const BROWS=["Soft","Thick","Arched","Straight"];
const RACES=["Human","Elf","Dwarf","Orc","Halfling","Tiefling","Dragonborn"];
const hexRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const shade=(h,f)=>{const c=hexRGB(h).map(v=>Math.max(0,Math.min(255,Math.round(f<0?v*(1+f):v+(255-v)*f))));return "#"+c.map(v=>v.toString(16).padStart(2,"0")).join("")};
let faceUid=0;
function face(seed,g,age,skin,mood=60,look=null){
  let s=(seed>>>0)||1;const rnd=n=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s%n};
  const L=look||{},id="f"+(++faceUid),race=L.race||"Human";
  const sk=SKIN[skin]||SKIN[2];
  let hair=HAIR[skin>=4?[0,1,6][rnd(3)]:rnd(HAIR.length)];
  const back=BACK[rnd(BACK.length)],shirt=SHIRT[rnd(SHIRT.length)];
  let style=rnd(12),eyes=rnd(3),glasses=rnd(6)===0,beard=rnd(4),brow=rnd(4),shape=rnd(4),outfit=rnd(5),iris="#3a2418",freckles=rnd(7)===0,ear=rnd(8)===0,hat=0,beardKind=rnd(4);
  if(L.hair)hair=L.hair;
  if(L.style>=0&&L.style!=null)style=L.style;
  if(L.eye){eyes=eyes===2?1:eyes;iris=L.eye}
  if(L.glasses>=0&&L.glasses!=null)glasses=!!L.glasses;
  if(L.shape>=0&&L.shape!=null)shape=L.shape;if(L.brow>=0&&L.brow!=null)brow=L.brow;if(L.freckles>=0&&L.freckles!=null)freckles=!!L.freckles;
  if(L.ear>=0&&L.ear!=null)ear=!!L.ear;if(L.hat>0)hat=L.hat;if(L.outfit>=0&&L.outfit!=null)outfit=L.outfit;
  const wantBeard=L.beard>=0&&L.beard!=null?!!L.beard:(g==="m"&&beard===0);
  const baby=age<4,old=age>=62;
  if(old&&!L.hair)hair=["#c9c9cf","#e4e4e8","#a9a9b2"][rnd(3)];else if(age>=48&&rnd(2)&&!L.hair)hair=shade("#8c8587",0);
  // hair length: keep the old "len" option
  const longPick=L.len>=0&&L.len!=null?L.len===1:null;
  if(longPick===true&&![4,5,6,8,10].includes(style))style=[4,5][rnd(2)];
  if(longPick===false&&[4,5,10].includes(style))style=[0,1,2][rnd(3)];
  if(L.style==null||L.style<0){if(g==="f"&&![3,4,5,6,7,8,10].includes(style))style=[4,5,6,7,8][rnd(5)];if(g==="m"&&[4,5,6,8].includes(style))style=[0,1,2,3][rnd(4)]}
  const dark=shade(hair,-.3),lite=shade(hair,.28),skd=shade(sk,-.16),skl=shade(sk,.12),lip=g==="f"||L.makeup?"#c4455a":shade(sk,-.28);
  const cx=32,fy=29;
  const head={0:"M17 27C17 9 47 9 47 27v3c0 12-7 19-15 19S17 42 17 30z",1:"M16 28C16 9 48 9 48 28c0 13-7 21-16 21S16 41 16 28z",2:"M17 25C17 9 47 9 47 25v7c0 11-6 17-15 17S17 43 17 32z",3:"M17 26C17 9 47 9 47 26c0 9-4 14-8 18-3 3-5 5-7 5s-4-2-7-5c-4-4-8-9-8-18z"}[shape];
  let o=`<defs><radialGradient id="${id}b" cx=".3" cy=".25"><stop offset="0" stop-color="${shade(back,.35)}"/><stop offset="1" stop-color="${back}"/></radialGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${skl}"/><stop offset=".6" stop-color="${sk}"/><stop offset="1" stop-color="${skd}"/></linearGradient><linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lite}"/><stop offset=".5" stop-color="${hair}"/><stop offset="1" stop-color="${dark}"/></linearGradient><clipPath id="${id}c"><circle cx="32" cy="32" r="32"/></clipPath></defs>`;
  o+=`<g clip-path="url(#${id}c)"><circle cx="32" cy="32" r="32" fill="url(#${id}b)"/>`;
  const H=`fill="url(#${id}h)"`;
  // ----- hair behind the head
  if(!baby){
    if(style===4)o+=`<path ${H} d="M12 60V28C12 2 52 2 52 28v32z"/>`;
    if(style===5)o+=`<path ${H} d="M11 58c5-6 1-14 2-22C13 4 51 4 51 36c1 8-3 16 2 22z"/>`;
    if(style===6)o+=`<path ${H} d="M13 44V27C13 5 51 5 51 27v17c-6 4-32 4-38 0z"/>`;
    if(style===8)o+=`<path ${H} d="M44 14c10 2 12 14 8 26-1 4-3 8-5 10 2-8 0-16-6-22z"/>`;
    if(style===9)o+=`<circle cx="32" cy="22" r="22" ${H}/>`;
    if(style===10)o+=`<path ${H} d="M14 52c-4-10-2-20 0-26M50 52c4-10 2-20 0-26M17 56c-2-6-2-12-1-18M47 56c2-6 2-12 1-18" stroke="${dark}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    if(style===7)o+=`<circle cx="32" cy="7" r="7.5" ${H}/>`;
  }
  // ----- shoulders and outfit
  const sh=shirt,shd=shade(shirt,-.22);
  o+=`<path d="M6 66c1-14 11-19 26-19s25 5 26 19z" fill="${sh}"/><path d="M6 66c1-14 11-19 26-19-8 4-14 10-15 19z" fill="${shd}" opacity=".35"/>`;
  o+=`<path d="M27 40h10v10c0 3-10 3-10 0z" fill="url(#${id}s)"/><path d="M27 44q5 4 10 0v-4H27z" fill="${skd}" opacity=".35"/>`;
  if(outfit===0||outfit===5)o+=`<path d="M25 47q7 6 14 0" fill="none" stroke="${shd}" stroke-width="1.6"/>`;
  if(outfit===1)o+=`<path d="M20 47q12 12 24 0v-3q-12 8-24 0z" fill="${shd}"/><path d="M28 52v8M36 52v8" stroke="#fff" stroke-width="1" opacity=".7"/>`;
  if(outfit===2)o+=`<path d="M25 46l7 8 7-8-3-3-4 4-4-4z" fill="#fff"/><path d="M32 54v10" stroke="${shd}" stroke-width="1.2"/>`;
  if(outfit===3)o+=`<path d="M25 46l-3 20M39 46l3 20M25 46l7 7 7-7" stroke="${shd}" stroke-width="1.6" fill="none"/><path d="M26 47l6 6 6-6v-4H26z" fill="#f2f2f6"/>`;
  if(outfit===4)o+=`<path d="M22 48c3 4 17 4 20 0l2 4c-6 6-18 6-24 0z" fill="${skl}"/><path d="M22 47l-2 19M42 47l2 19" stroke="${shd}" stroke-width="2" fill="none"/>`;
  if(outfit===6)o+=`<path d="M22 47l10 14 10-14" stroke="${shade(shirt,.4)}" stroke-width="3" fill="none"/><circle cx="32" cy="55" r="2" fill="#ffd45c"/>`;
  if(outfit===7)o+=`<path d="M10 62c0-8 4-13 12-15l-1 12zM54 62c0-8-4-13-12-15l1 12z" fill="#b8c0d0"/><path d="M26 47h12v6H26z" fill="#d6dbe6"/>`;
  // ----- ears
  const pointed=race==="Elf"||race==="Tiefling";
  o+=pointed?`<path d="M17 28L8 20l9 4zM47 28l9-8-9 4z" fill="url(#${id}s)"/>`:`<ellipse cx="16.5" cy="30" rx="3" ry="4" fill="url(#${id}s)"/><ellipse cx="47.5" cy="30" rx="3" ry="4" fill="url(#${id}s)"/><path d="M16 29q1.200 2 0 4M48 29q-1.200 2 0 4" stroke="${skd}" fill="none" stroke-width=".8"/>`;
  if(ear&&!baby)o+=`<circle cx="16.5" cy="35" r="1.400" fill="#ffd45c"/><circle cx="47.5" cy="35" r="1.400" fill="#ffd45c"/>`;
  // ----- head
  const bscale=baby?" transform=\"translate(-5.5 -6) scale(1.17)\"":"";
  o+=`<path d="${head}" fill="url(#${id}s)"${bscale}/>`;
  o+=`<path d="M19 36c3 9 8 13 13 13s10-4 13-13c-2 6-6 10-13 10S21 42 19 36z" fill="${skd}" opacity=".18"${bscale}/>`;
  // dwarf & orc & dragonborn touches
  if(race==="Orc")o+=`<path d="M27 42l-1.500-6 3 3zM37 42l1.500-6-3 3z" fill="#f6f3e6"/>`;
  if(race==="Dragonborn")o+=`<g fill="${shade(sk,-.25)}" opacity=".5"><circle cx="22" cy="20" r="1.500"/><circle cx="42" cy="20" r="1.500"/><circle cx="26" cy="16" r="1.300"/><circle cx="38" cy="16" r="1.300"/><circle cx="32" cy="14" r="1.300"/><circle cx="20" cy="26" r="1.100"/><circle cx="44" cy="26" r="1.100"/></g>`;
  // ----- face details
  const y=baby?33:29;
  if(L.makeup&&!baby)o+=`<path d="M20 ${y-2}q5-5 10 0M34 ${y-2}q5-5 10 0" stroke="${L.makeup}" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>`;
  if(freckles&&!baby)o+=`<g fill="${shade(sk,-.35)}" opacity=".6"><circle cx="23" cy="34" r=".6"/><circle cx="26" cy="35" r=".6"/><circle cx="24" cy="36.500" r=".6"/><circle cx="41" cy="34" r=".6"/><circle cx="38" cy="35" r=".6"/><circle cx="40" cy="36.500" r=".6"/></g>`;
  if(g==="f"&&!baby||L.makeup)o+=`<circle cx="22" cy="35" r="3" fill="#ff7a8a" opacity=".28"/><circle cx="42" cy="35" r="3" fill="#ff7a8a" opacity=".28"/>`;
  // eyes
  const iy=y;
  if(eyes===2&&!L.eye){o+=`<path d="M21 ${iy}q4-4 8 0M35 ${iy}q4-4 8 0" fill="none" stroke="#1d1a2b" stroke-width="1.800" stroke-linecap="round"/>`}
  else{
    const rx=baby?3.600:eyes===1?2.900:2.500,ry=baby?3.800:eyes===1?2.500:2.800,ir=baby?2.300:1.700;
    for(const ex of [25,39]){
      o+=`<ellipse cx="${ex}" cy="${iy}" rx="${rx+.5}" ry="${ry+.4}" fill="#fff"/><circle cx="${ex}" cy="${iy+.2}" r="${ir}" fill="${iris}"/><circle cx="${ex}" cy="${iy+.2}" r="${ir*.5}" fill="#10101a"/><circle cx="${ex-.6}" cy="${iy-.6}" r=".6" fill="#fff"/>`;
      o+=`<path d="M${ex-rx-.6} ${iy-.2}q${rx+.6} ${-ry*1.700} ${rx*2+1.200} 0" fill="none" stroke="#1d1a2b" stroke-width="1.100" stroke-linecap="round"/>`;
      if(g==="f"&&!baby)o+=`<path d="M${ex+(ex<30?-rx-.6:rx+.6)} ${iy-.5}l${ex<30?-1.500:1.500} -1.200" stroke="#1d1a2b" stroke-width=".8" stroke-linecap="round"/>`;
    }
  }
  // brows
  const bc=baby?skd:shade(hair,-.15),by=iy-5.5;
  const BR=[`M21.500 ${by}q3.500-2 7 0M35.500 ${by}q3.500-2 7 0`,`M21 ${by+.5}q3.500-2.500 8 -.5M35 ${by}q4-2 8 .5`,`M21 ${by+1}q4-4 8-1M35 ${by}q4-3 8 1`,`M21.500 ${by}h7M35.500 ${by}h7`][brow];
  o+=`<path d="${BR}" fill="none" stroke="${bc}" stroke-width="${brow===1?2.200:1.500}" stroke-linecap="round"/>`;
  // nose
  o+=`<path d="M31 ${y+2}q-1.500 5 .5 6.500q1.500.6 3 0" fill="none" stroke="${skd}" stroke-width="1.200" stroke-linecap="round" opacity=".7"/><path d="M29.500 ${y+8.200}q2.500 1.600 5 0" fill="none" stroke="${skd}" stroke-width=".9" opacity=".5"/>`;
  // mouth
  const my=y+12;
  o+=mood>=70?`<path d="M26 ${my}q6 7 12 0z" fill="#8c2f3d"/><path d="M27.500 ${my+.8}h9" stroke="#fff" stroke-width="1.200" opacity=".85"/>`
    :mood>=40?`<path d="M27 ${my+1}q5 3.500 10 0" fill="none" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`
    :mood>=20?`<path d="M27 ${my+1.500}h10" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`
    :`<path d="M27 ${my+3}q5-4.500 10 0" fill="none" stroke="${lip}" stroke-width="2" stroke-linecap="round"/>`;
  if(old)o+=`<path d="M23 19q9-3 18 0M20 33l3 2M44 33l-3 2M26 ${my-3}q-2 2-1 5M38 ${my-3}q2 2 1 5" fill="none" stroke="#00000033" stroke-width=".9"/>`;
  // beard
  if(wantBeard&&age>=18&&!baby){
    const k=race==="Dwarf"?1:beardKind;
    o+=[`<path d="M19 33c1 17 25 17 26 0-3 5-5 6-8 5-3-2-7-2-10 0-3 1-5 0-8-5z" fill="${shade(hair,-.1)}" opacity=".9"/>`,
      `<path d="M18 31c0 22 28 22 28 0-3 7-7 8-11 7-2-1-4-1-6 0-4 1-8 0-11-7z" fill="${shade(hair,-.1)}"/><path d="M27 ${my-1}q5 3 10 0" stroke="${lip}" stroke-width="1.800" fill="none"/>`,
      `<path d="M27 40c2 8 8 8 10 0-2 2-8 2-10 0z" fill="${shade(hair,-.1)}"/><path d="M25 ${my-2}q7-3 14 0q-7 2-14 0z" fill="${shade(hair,-.1)}"/>`,
      `<path d="M24 ${my-2}q8-3 16 0q-8 3-16 0z" fill="${shade(hair,-.1)}"/>`][k]}
  if(race==="Dwarf"&&!wantBeard&&g!=="f"&&age>=16)o+=`<path d="M19 33c1 17 25 17 26 0-3 5-5 6-8 5-3-2-7-2-10 0-3 1-5 0-8-5z" fill="${shade(hair,-.1)}" opacity=".9"/>`;
  if(L.scar&&!baby)o+=`<path d="M38 ${y-7}l5 11" stroke="#9b4a4a" stroke-width="1.200" stroke-linecap="round" opacity=".8"/><path d="M39.500 ${y-3}l-2 1M41 ${y}l-2 1" stroke="#fff" stroke-width=".6" opacity=".7"/>`;
  // ----- hair in front
  const bald=g==="m"&&age>52&&style===0&&!L.hair;
  if(!baby&&!bald){
    const F={
     0:`M17 26C16 8 48 8 47 26C44 18 40 15 32 15s-12 3-15 11z`,
     1:`M16 28C13 5 51 3 48 28C46 17 30 22 21 14C19 20 18 24 16 28z`,
     2:`M16 27C12 12 18 6 22 11C22 3 30 6 32 2C34 6 42 3 42 11C46 6 52 12 48 27C45 17 38 14 32 14S19 17 16 27z`,
     3:`M16 28C10 16 15 8 22 10C24 3 40 3 42 10C49 8 54 16 48 28C46 20 40 15 32 15S18 20 16 28z`,
     4:`M16 32C13 4 51 4 48 32C46 20 40 14 32 14S18 20 16 32z`,
     5:`M15 36C10 6 54 6 49 36C47 22 40 15 32 15S17 22 15 36z`,
     6:`M15 40C11 5 53 5 49 40C47 22 41 15 32 15S17 22 15 40z`,
     7:`M17 27C15 9 49 9 47 27C43 18 38 16 32 16S21 18 17 27z`,
     8:`M16 28C14 7 50 7 48 28C45 19 38 15 32 15S19 19 16 28z`,
     9:`M17 27C14 6 50 6 47 27C44 18 38 14 32 14S20 18 17 27z`,
     10:`M16 28C14 8 50 8 48 28C46 19 38 15 32 15S18 19 16 28z`,
     11:`M16 28C14 7 50 7 48 28C46 18 38 15 32 15S18 18 16 28z`}[style===11?10:style];
    if(style===11)o+=`<path d="M15 30c-3 8-2 18 1 24M49 30c3 8 2 18-1 24" stroke="${dark}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M15 36l2 2M16 44l2 2M49 36l-2 2M48 44l-2 2" stroke="${lite}" stroke-width="1"/>`;
    if(style===12)o+="";
    o+=`<path ${H} d="${F}"/>`;
    o+=`<path d="M24 14q8-4 16 0" stroke="${lite}" stroke-width="1.400" fill="none" opacity=".55" stroke-linecap="round"/>`;
    if(style===1||style===6)o+=`<path d="M17 24q4-10 22-9" stroke="${dark}" stroke-width=".8" fill="none" opacity=".4"/>`;
    if(style===9)o+=`<circle cx="32" cy="8" r="2" fill="${lite}" opacity=".35"/>`;
    if(style===8)o+=`<path d="M45 14c1 2 1 4 0 6" stroke="${shirt}" stroke-width="2.200" stroke-linecap="round"/>`;
    if(style===7)o+=`<path d="M25 6q7-4 14 0" stroke="${lite}" stroke-width="1" fill="none" opacity=".6"/>`;
  }else if(baby){
    o+=`<path d="M29 13c-1-6 8-6 6-1-1-2-4-2-4 2" fill="${hair}"/>`;
  }
  // horns / tiefling
  if(race==="Tiefling")o+=`<path d="M20 15c-6-3-7-9-5-13 2 4 6 5 9 8zM44 15c6-3 7-9 5-13-2 4-6 5-9 8z" fill="#3a2230"/>`;
  if(race==="Dragonborn")o+=`<path d="M22 13l-5-9 8 6zM42 13l5-9-8 6z" fill="${shade(sk,-.3)}"/>`;
  // glasses
  if(glasses&&age>8)o+=`<g fill="#ffffff22" stroke="#2b2b38" stroke-width="1.300"><circle cx="25" cy="${y}" r="5.200"/><circle cx="39" cy="${y}" r="5.200"/><path d="M30 ${y}h4M20 ${y-1}l-3-1M44 ${y-1}l3-1" fill="none"/></g>`;
  // headwear
  if(hat===1)o+=`<path d="M15 22C15 6 49 6 49 22c-6-2-12-3-17-3s-11 1-17 3z" fill="${shade(shirt,.1)}"/><rect x="14" y="20" width="36" height="5" rx="2.500" fill="${shade(shirt,-.25)}"/><circle cx="32" cy="6" r="3" fill="${shade(shirt,.35)}"/>`;
  if(hat===2)o+=`<path d="M16 23C16 7 48 7 48 23z" fill="${shade(shirt,.05)}"/><path d="M14 23h38c0 3-6 4-10 4s-5-1-6-2z" fill="${shade(shirt,-.3)}"/>`;
  if(hat===3)o+=`<path d="M15 22C16 12 48 12 49 22" fill="none" stroke="${shade(shirt,.1)}" stroke-width="4" stroke-linecap="round"/>`;
  if(hat===4)o+=`<path d="M18 14l-2-10 8 5 4-7 4 7 8-5-2 10z" fill="#ffc400" stroke="#b78400" stroke-width=".8"/><circle cx="32" cy="9" r="1.500" fill="#e5484d"/>`;
  if(hat===5)o+=`<path d="M12 18c8 2 32 2 40 0-3-3-10-4-12-8L34 0c-3 8-4 10-8 12-6 1-11 3-14 6z" fill="#3b2a6e"/><path d="M20 14c8 2 16 2 24 0v3c-8 2-16 2-24 0z" fill="#ffc400"/>`;
  if(hat===6)o+=`<g><circle cx="22" cy="14" r="3" fill="#ff7bb5"/><circle cx="27" cy="11" r="3" fill="#ffd45c"/><circle cx="22" cy="14" r="1" fill="#ffd45c"/><circle cx="27" cy="11" r="1" fill="#ff7bb5"/><path d="M24 15l2-3" stroke="#3a9a4a" stroke-width="1"/></g>`;
  o+=`</g>`;
  return `<svg class="face" viewBox="0 0 64 64" aria-hidden="true">${o}</svg>`;
}
