/* Character creation extras. Every slider here starts at "Random" (far left). Slide it to choose. */
const HAIRC=[["Black","#1d1a1a"],["Dark brown","#3a2418"],["Brown","#5d3a1f"],["Light brown","#8a5a2b"],["Blonde","#c99a4a"],["Red","#a8442a"],["Grey","#b9b9c2"],["Blue","#3b6df0"],["Pink","#ff6fb1"],["Green","#25b37a"],["Purple","#8b45e0"]];
const EYEC=[["Brown","#3a2418"],["Hazel","#8a5a2b"],["Green","#1f9d55"],["Blue","#2b6fe8"],["Grey","#5a677d"],["Amber","#c98a1a"]];
const HOBBIES=["Football","Cricket","Drawing","Gaming","Reading","Cooking","Music","Dancing","Hiking","Photography","Writing","Chess","Swimming","Gardening","Coding","Movies"];
const DREAMS=[["Doctor","Science"],["Engineer","Maths"],["Actor","Acting"],["Musician","Music"],["Athlete","Sports"],["Chef","Cooking"],["Writer","Writing"],["Programmer","Computing"],["Artist","Art"],["Entrepreneur","Business"],["Politician","Leadership"],["Teacher","Language"],["Astronaut","Science"],["Pilot","Maths"]];
const BLOOD=["O+","A+","B+","AB+","O-","A-","B-","AB-"];
const BORN=[["Hospital","in a hospital in"],["Home","at home in"],["Taxi","in a taxi in"],["Airplane","on an airplane above"],["Ambulance","in an ambulance in"]];
const TOWN=["Village","Town","Big city"];
const TRAIT_FX={clever:{s:3},cheerful:{h:5},kind:{h:2},ambitious:{s:2},lazy:{s:-3},funny:{h:3},calm:{h:2}};
const ftin=cm=>{const i=Math.round(cm/2.54);return `${Math.floor(i/12)}′${i%12}″`};
const SL={ // max, label for a slider value
  height:{max:62,fmt:v=>`${143+v} cm · ${ftin(143+v)}`},
  weight:{max:100,fmt:v=>`${39+v} kg`},
  sibs:{max:7,fmt:v=>v-1},
  luck:{max:101,fmt:v=>v-1},athletic:{max:101,fmt:v=>v-1},creative:{max:101,fmt:v=>v-1},charisma:{max:101,fmt:v=>v-1}};
let seedX=(Math.random()*2**31|0)+1;

function R(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function zodiacOf(m,d){
  let s="Capricorn";
  for(const [mm,dd,n] of [[1,20,"Aquarius"],[2,19,"Pisces"],[3,21,"Aries"],[4,20,"Taurus"],[5,21,"Gemini"],[6,21,"Cancer"],[7,23,"Leo"],[8,23,"Virgo"],[9,23,"Libra"],[10,23,"Scorpio"],[11,22,"Sagittarius"],[12,22,"Capricorn"]])
    if(m>mm||(m===mm&&d>=dd))s=n;
  return s;
}
const zodiac=()=>zodiacOf(MONTHS.indexOf($("month").value)+1,+$("day").value||1);

/* ---------- form pieces ---------- */
function chips(name,items,sw){ // items: [value,label,colour?]
  return `<div class="chips${sw?" sw":""}">`+[["r","Random"],...items].map(([v,l,c],i)=>
    `<label><input type="radio" name="${name}" value="${v}" aria-label="${l}"${i?"":" checked"}><span${i||!sw?"":' class="t"'}${c&&sw?` style="background:${c}"`:""}>${sw&&i?"":l}</span></label>`).join("")+"</div>";
}
const slider=(id,label)=>`<label class="rs"><span class="rl">${label}<b id="${id}Out">Random</b></span><input type="range" id="${id}" min="0" max="${SL[id].max}" value="0"><small id="${id}Hint"></small></label>`;
const options=(id,items)=>{$(id).innerHTML=`<option value="r">Random</option>`+items.map(v=>`<option>${v}</option>`).join("")};
$("lookBody").innerHTML=
  `<div class="lookbox"><div id="lookFace"></div><button type="button" class="pill" id="shuffle">Shuffle look</button></div>`+
  slider("height","Height")+slider("weight","Weight")+
  `<fieldset><legend>Skin tone</legend>${chips("skin",SKIN.map((c,i)=>[i,"Skin tone "+(i+1),c]),true)}</fieldset>`+
  `<fieldset><legend>Hair style</legend>${chips("hairs",HAIR_STYLES.map((n,i)=>[i,n]))}</fieldset>`+
  `<fieldset><legend>Hair length</legend>${chips("hairl",[[0,"Short"],[1,"Long"]])}</fieldset>`+
  `<fieldset><legend>Hair colour</legend>${chips("hairc",HAIRC.map(([n,c])=>[c,n,c]),true)}</fieldset>`+
  `<fieldset><legend>Eye colour</legend>${chips("eyec",EYEC.map(([n,c])=>[c,n,c]),true)}</fieldset>`+
  `<fieldset><legend>Glasses</legend>${chips("glasses",[[1,"Yes"],[0,"No"]])}</fieldset>`+
  `<fieldset><legend>Facial hair</legend>${chips("beard",[[1,"Yes"],[0,"No"]])}</fieldset>`+
  `<fieldset><legend>Face shape</legend>${chips("shape",SHAPES.map((n,i)=>[i,n]))}</fieldset>`+
  `<fieldset><legend>Eyebrows</legend>${chips("brow",BROWS.map((n,i)=>[i,n]))}</fieldset>`+
  `<fieldset><legend>Freckles</legend>${chips("freckles",[[1,"Yes"],[0,"No"]])}</fieldset>`+
  `<fieldset><legend>Earrings</legend>${chips("ear",[[1,"Yes"],[0,"No"]])}</fieldset>`+
  `<fieldset><legend>Headwear</legend>${chips("hat",HATS.map((n,i)=>[i,n]))}</fieldset>`+
  `<fieldset><legend>Outfit</legend>${chips("outfit",OUTFITS.map((n,i)=>[i,n]))}</fieldset>`+
  `<fieldset><legend>Makeup</legend>${chips("makeup",[["#d04a7a","Rose"],["#7a4ad0","Violet"],["#2aa6a0","Teal"],["#222233","Smoky"],["none","None"]])}</fieldset>`+
  `<fieldset><legend>Scar</legend>${chips("scar",[[1,"Yes"],[0,"No"]])}</fieldset>`+
  `<fieldset id="raceSet" hidden><legend>Race</legend>${chips("race",RACES.map(n=>[n,n]))}</fieldset>`;
$("bornBody").innerHTML=`<label>Hometown type${""}</label>`.replace(/^.*$/,"")+
  `<fieldset><legend>Hometown type</legend>${chips("town",TOWN.map(t=>[t,t]))}</fieldset>`+slider("sibs","Siblings")+
  `<label>Born<select id="born"></select></label>`;
$("youBody").innerHTML=
  `<fieldset><legend>Personality (pick up to 3)</legend><div class="chips" id="traitC">${TRAITS.map(t=>`<label><input type="checkbox" name="trait" value="${t}"><span>${t}</span></label>`).join("")}</div><p class="hint">Pick none and the game chooses two.</p></fieldset>`+
  `<label>Hobby<select id="hobby"></select></label><label>Dream job<select id="dream"></select></label><label>Blood type<select id="blood"></select></label>`+
  `<fieldset><legend>Handedness</legend>${chips("hand",[["Right","Right"],["Left","Left"],["Both","Both"]])}</fieldset>`;
$("talentBody").innerHTML=`<h2 class="sub">Natural talents</h2><p class="hint">Far left means random. Slide to choose.</p>`+slider("luck","Luck")+slider("athletic","Athleticism")+slider("creative","Creativity")+slider("charisma","Charisma");
options("hobby",HOBBIES);options("dream",DREAMS.map(d=>d[0]));options("blood",BLOOD);options("born",BORN.map(b=>b[0]));

/* ---------- turning "random" into real values, the same way every time for one seed ---------- */
const GKEY=()=>({Male:"m",Female:"f"})[radio("gender")]||"x";
function resolve(){
  const rr=R(seedX),U=()=>rr(),g=GKEY(),c=$("country").value;
  const h=Math.round(({m:175,f:162,x:168})[g]+(U()+U()+U()-1.5)*16),bmi=18.5+U()*7.5;
  const [s0,s1]=SKIN_RANGE[c]||[0,6],skinR=s0+(U()*(s1-s0+1)|0);
  const hairR=U(),styleR=U()*4|0,eyeR=U(),glassR=U()<.18?1:0,beardR=g==="m"&&U()<.3?1:0;
  const tr=[...TRAITS].sort(()=>U()-.5).slice(0,2);
  const hobbyR=HOBBIES[U()*HOBBIES.length|0],dreamR=DREAMS[U()*DREAMS.length|0][0],bloodR=BLOOD[U()*BLOOD.length|0],handR=U()<.11?"Left":"Right",townR=TOWN[U()*TOWN.length|0],bornR=U()<.8?"Hospital":BORN[U()*BORN.length|0][0],sibR=[0,0,1,1,1,2,3][U()*7|0];
  const tal=[0,1,2,3].map(()=>20+(U()*60|0));
  const val=n=>{const v=radio(n);return v===undefined||v==="r"?null:v};
  const sl=id=>+$(id).value,sel=id=>$(id).value==="r"?null:$(id).value;
  const skin=val("skin")!=null?+val("skin"):skinR;
  const natural=HAIRC.slice(0,7),hairCol=val("hairc")||(skin>=4?natural[[0,1,0,1,0,1,0][hairR*7|0]][1]:natural[hairR*5|0][1]);
  const height=sl("height")?143+sl("height"):Math.max(145,Math.min(205,h));
  const weight=sl("weight")?39+sl("weight"):Math.round(bmi*(height/100)**2);
  const picked=[...document.querySelectorAll("[name=trait]:checked")].map(x=>x.value);
  const pickv=(id,i)=>sl(id)?sl(id)-1:tal[i];
  return {g,skin,height,weight,
    look:{hair:hairCol,style:val("hairs")!=null?+val("hairs"):styleR,len:val("hairl")!=null?+val("hairl"):-1,eye:val("eyec")||EYEC[eyeR*6|0][1],glasses:val("glasses")!=null?+val("glasses"):glassR,beard:val("beard")!=null?+val("beard"):beardR,shape:val("shape")!=null?+val("shape"):-1,brow:val("brow")!=null?+val("brow"):-1,freckles:val("freckles")!=null?+val("freckles"):-1,ear:val("ear")!=null?+val("ear"):-1,hat:val("hat")!=null?+val("hat"):0,outfit:val("outfit")!=null?+val("outfit"):-1,makeup:val("makeup")&&val("makeup")!=="none"?val("makeup"):null,scar:val("scar")?+val("scar"):0,race:val("race")&&eraNow()==="Fantasy"?val("race"):"Human"},
    traits:picked.length?picked:tr,hobby:sel("hobby")||hobbyR,dream:sel("dream")||dreamR,blood:sel("blood")||bloodR,hand:val("hand")||handR,town:val("town")||townR,born:sel("born")||bornR,
    sibs:sl("sibs")?sl("sibs")-1:sibR,luck:pickv("luck",0),athletic:pickv("athletic",1),creative:pickv("creative",2),charisma:pickv("charisma",3)};
}

/* ---------- live preview ---------- */
function refresh(){
  const r=resolve();
  for(const id in SL){const v=+$(id).value;$(id+"Out").textContent=v?SL[id].fmt(v):"Random"}
  $("heightHint").textContent=+$("height").value?"":`Random pick: about ${r.height} cm (${ftin(r.height)})`;
  $("weightHint").textContent=+$("weight").value?"":`Random pick: about ${r.weight} kg`;
  $("sibsHint").textContent=+$("sibs").value?"":`Random pick: ${r.sibs}`;
  for(const [id,i] of [["luck",r.luck],["athletic",r.athletic],["creative",r.creative],["charisma",r.charisma]])$(id+"Hint").textContent=+$(id).value?"":`Random pick: ${i}`;
  $("lookFace").innerHTML=face(seedX,r.g,25,r.skin,75,r.look);
  $("rFace").innerHTML=face(seedX,r.g,0,r.skin,80,r.look);
  $("zodiac").textContent=`Zodiac sign: ${zodiac()}`;
  $("rSign").textContent=zodiac();$("rHeight").textContent=`${r.height} cm, ${r.weight} kg`;$("rTraits").textContent=r.traits.join(", ");
  $("rHobby").textContent=r.hobby;
}
$("app").addEventListener("input",e=>{
  if(e.target.name==="trait"&&document.querySelectorAll("[name=trait]:checked").length>3)e.target.checked=false;
  refresh();
});
$("app").addEventListener("change",refresh);
$("shuffle").onclick=()=>{seedX=(Math.random()*2**31|0)+1;refresh();save()};

/* ---------- saving, restoring and randomising the form ---------- */
FIELDS.push("nick");
const RADIO_X=["skin","hairs","hairl","hairc","eyec","glasses","beard","hand","town","shape","brow","freckles","ear","hat","outfit","makeup","scar","race","era"],SEL_X=["hobby","dream","blood","born"];
const save0=save;
save=function(){
  save0();
  try{
    const d=JSON.parse(localStorage.getItem("siclef.draft"))||{};
    d.x={seed:seedX,sl:Object.fromEntries(Object.keys(SL).map(k=>[k,+$(k).value])),rd:Object.fromEntries(RADIO_X.map(k=>[k,radio(k)])),sel:Object.fromEntries(SEL_X.map(k=>[k,$(k).value])),traits:[...document.querySelectorAll("[name=trait]:checked")].map(x=>x.value)};
    localStorage.setItem("siclef.draft",JSON.stringify(d));
  }catch(e){}
};
function resetExtras(){
  for(const k in SL)$(k).value=0;
  RADIO_X.forEach(k=>setRadio(k,"r"));SEL_X.forEach(k=>$(k).value="r");
  document.querySelectorAll("[name=trait]").forEach(x=>x.checked=false);$("nick").value="";
}
function restoreExtras(d){
  const x=d&&d.x;if(!x)return;
  seedX=x.seed||seedX;
  for(const k in x.sl||{})if($(k))$(k).value=x.sl[k];
  for(const k in x.rd||{})if(x.rd[k]!==undefined)setRadio(k,x.rd[k]);
  for(const k in x.sel||{})if($(k))$(k).value=x.sel[k];
  document.querySelectorAll("[name=trait]").forEach(t=>t.checked=(x.traits||[]).includes(t.value));
}
const randomize0=randomize;
randomize=function(){
  randomize0();
  seedX=(Math.random()*2**31|0)+1;resetExtras();
  const i=({Male:0,Female:1})[radio("gender")]??pick([0,1]),c=$("country").value;
  $("first").value=pick(names(c,i));$("last").value=pick(names(c,2));
  refresh();save();
};

/* ---------- what the choices do ---------- */
const BIRTH_WHERE=Object.fromEntries(BORN);
let pending=null;
function creationPre(L){
  const r=pending=resolve();
  L.era=eraNow();L.race=r.look.race;L.seed=seedX;L.skin=r.skin;L.look=r.look;L.sibCount=r.sibs;L.luck=r.luck;L.nick=$("nick").value.trim();
  L.height=r.height;L.weight=r.weight;L.traits=r.traits;L.hobby=r.hobby;L.dream=r.dream;L.blood=r.blood;L.hand=r.hand;L.town=r.town;L.born=r.born;
  L.zodiac=zodiac();
}
function creationPost(L){
  const r=pending;if(!r)return;pending=null;
  const dream=DREAMS.find(d=>d[0]===r.dream);
  L.skills[dream[1]]=clamp(L.skills[dream[1]]+10);
  L.skills.Sports=clamp(L.skills.Sports+Math.round(r.athletic*.4)+(r.height>=186?8:0));
  L.skills.Art=clamp(L.skills.Art+Math.round(r.creative*.35));L.skills.Music=clamp(L.skills.Music+Math.round(r.creative*.15));
  L.pop=clamp(50+Math.round((r.charisma-50)/2.5)+(r.town==="Big city"?5:0));
  const bmi=r.weight/(r.height/100)**2;
  const fx=[0,0,0,0];
  r.traits.forEach(t=>{const e=TRAIT_FX[t]||{};fx[0]+=e.h||0;fx[2]+=e.s||0});
  if(bmi>=30)fx[1]-=6;else if(bmi<17.5)fx[1]-=4;
  if(bmi>=19&&bmi<=25)fx[3]+=3;
  if(r.town==="Village")fx[1]+=3;
  L.stats=L.stats.map((v,i)=>clamp(v+fx[i]));
  const first=L.log[0].lines;
  first[0]=first[0].replace("I was born in ",`I was born ${BIRTH_WHERE[r.born]||"in"} `);
  if(L.nick)first.push(`Everyone calls me ${L.nick}.`);
  first.push(`I was born under the sign of ${L.zodiac}.`,`I would describe myself as ${r.traits.join(" and ")}.`);
}
// lives saved before these options existed get plausible values
function fillCreation(L){
  if(L.height)return;
  const rr=R(L.seed||7),U=()=>rr(),g=L.gender||"x";
  L.height=Math.round(({m:175,f:162,x:168})[g]+(U()+U()+U()-1.5)*16);L.weight=Math.round((18.5+U()*7.5)*(L.height/100)**2);
  L.traits=[...TRAITS].sort(()=>U()-.5).slice(0,2);L.hobby=HOBBIES[U()*HOBBIES.length|0];L.dream=DREAMS[U()*DREAMS.length|0][0];L.blood=BLOOD[U()*BLOOD.length|0];
  L.hand="Right";L.town="Town";L.born="Hospital";L.nick="";L.luck??=50;
  const m=(L.log[0].lines[0]||"").match(/on (\d+) (\w+)\./);L.zodiac=m?zodiacOf(MONTHS.indexOf(m[2])+1,+m[1]):"Aries";
}
const upgrade0=upgrade;
upgrade=function(){upgrade0();fillCreation(life)};

/* ---------- height and weight as you grow ---------- */
const GROW=[[0,.29],[1,.4],[2,.5],[3,.56],[5,.65],[8,.76],[10,.82],[12,.88],[14,.94],[16,.98],[18,1]];
function frac(age){
  if(age>=18)return 1;
  for(let i=1;i<GROW.length;i++)if(age<=GROW[i][0]){const [a,x]=GROW[i-1],[b,y]=GROW[i];return x+(y-x)*(age-a)/(b-a)}
  return 1;
}
const heightNow=L=>Math.round(L.height*frac(L.age));
const weightNow=L=>Math.max(3,Math.round(L.weight*frac(L.age)**2.4));

/* ---------- profile screen (top-left button) ---------- */
function drawProfile(){
  const L=life,h=heightNow(L);
  $("sTitle").textContent="Profile";$("sSub").textContent=`${L.name}, age ${L.age}`;
  $("vitals").replaceChildren();$("stabs").replaceChildren();
  const rows=(...r)=>{const d=el("dl");r.forEach(([k,v])=>d.append(el("dt",{textContent:k}),el("dd",{textContent:v})));return d};
  $("sbody").replaceChildren(
    el("div",{className:"profile"},artNode(face(L.seed,L.gender,L.age,L.skin,L.stats[0],L.look)),el("h2",{textContent:L.name}),small(L.nick?`Everyone calls me ${L.nick}`:`${FLAGS[L.country]||""} ${L.country}`)),
    box(rows(["Height",`${h} cm · ${ftin(h)}${L.age<18?` (will be about ${L.height} cm)`:""}`],["Weight",`${weightNow(L)} kg`],["Zodiac",L.zodiac],["Blood type",L.blood],["Handedness",L.hand],["Hometown",L.town],["Hobby",L.hobby],["Dream job",L.dream])),
    box(el("b",{textContent:"Personality"}),el("div",{className:"chips pro"},...L.traits.map(t=>el("span",{textContent:t}))),meter("Luck",L.luck??50)),
    box(el("b",{textContent:"Life so far"}),rows(["Net worth",usd(netWorth())],["Degrees",L.degrees.length?L.degrees.join(", "):"None yet"],["Job",jobTitle()||"None"],["People in my life",String(L.people.filter(p=>p.role!=="ex").length)])));
}
const drawWorld0=drawWorld;
drawWorld=function(){if(screenName==="menu")return drawProfile();drawWorld0()};
$("menu").onclick=()=>{
  if(life.dead){ended();return}
  if(screenName==="menu"&&!$("sheet").hidden){closeWork();return}
  showScreen("menu");
};
