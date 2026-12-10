/* Timelines: Modern, Fantasy (magic, fake realms, races) and Sci-fi. Swaps places, names, money, words, shop and adds magic and tech. */
const ERA_BASE={C:{...C},MORE:{...MORE},FLAGS:{...FLAGS},SKIN_RANGE:{...SKIN_RANGE}};
const nm=s=>s.split(",");
const ERAS={
Modern:{sym:"$",words:[]},
Fantasy:{sym:"◈",
 realms:{
 "Eldoria":["Silverhaven,Brightmere,Oakwick,Starfall,Linden Cross,Whitebridge","Aldric,Berin,Cedric,Dorian,Edmund,Fenwick,Gareth,Hadrian,Isembard,Jorin,Kendrick,Leofric","Adela,Brienne,Celia,Delphine,Elowen,Fiora,Gwendolyn,Hesper,Isolde,Junia,Kestrel,Lyra","Brightwater,Oakheart,Fairwind,Thornfield,Ashdown,Rivenmoor,Goldleaf,Stormwell"],
 "Valdrem Kingdom":["Crownspire,Highkeep,Ironvale,Stagmoor,Rookhall,Dunmarrow","Roland,Tristan,Osric,Percival,Warrick,Edric,Alaric,Bertram,Cuthbert,Ulric","Matilda,Rowena,Seraphine,Winifred,Ysolde,Eleanor,Philippa,Adelaide,Beatrix,Cordelia","Valdrem,Blackwood,Redmane,Hartwell,Kingsley,Stoneheart,Ravenscar,Dunmore"],
 "Karaz Holds":["Deepforge,Gravelstone,Anvilgate,Ironroot,Goldbeard Hall,Cinderdeep","Thorin,Balgrim,Durgan,Gimrak,Brokk,Dwalin,Hrothgar,Thrain,Korgan,Orik","Hilda,Brynja,Dagny,Freya,Gudrun,Helga,Ingrid,Sigrun,Thora,Vigdis","Stonefist,Ironbrow,Axebreaker,Deepdelver,Copperbeard,Hammerfall,Forgeborn,Granitehand"],
 "Sylvarin Woods":["Moonglade,Leafwhisper,Starbough,Dewfall,Silvershade,Amberleaf","Aerendil,Caelum,Elorin,Faelar,Ithilen,Lorien,Nuvian,Thalos,Vaelis,Zephyrin","Aelwen,Caelia,Elara,Faenor,Ithiel,Liriel,Nimue,Sylvara,Thessaly,Vaelra","Moonwhisper,Starweaver,Dawnleaf,Nightbloom,Silverbranch,Windrunner,Sunstrider,Evenstar"],
 "Marrow Isles":["Saltmarsh,Port Kraken,Driftwood,Gullrock,Tidewatch,Cutlass Bay","Barnaby,Captain Jack,Finnian,Mordecai,Silas,Tobias,Rafferty,Dashiell,Cormac,Ned","Marisol,Ondine,Pearl,Sirena,Coralie,Tamsin,Nerissa,Bess,Calypso,Meriel","Saltbeard,Wavecrest,Blacktide,Seawolf,Driftwood,Barnacle,Stormcaller,Redsail"],
 "Ashen Empire":["Cinderfall,Emberhold,Obsidian Gate,Magma Reach,Sootmarket,Pyrewatch","Kaelan,Zarek,Vorgath,Malik,Dravos,Tyrus,Azrael,Brand,Kharon,Draven","Ashara,Kirei,Morwen,Nyx,Ravenna,Sable,Valeska,Zora,Ember,Thessaly","Emberforge,Cindermaw,Ashborne,Flamecaller,Blackfire,Ironscale,Sunderfall,Dragonbane"],
 "Frostmark":["Rimehold,Snowmantle,Icevein,Winterwatch,Hoarfrost,Glacier's End","Bjorn,Eirik,Gunnar,Leif,Ragnar,Sven,Ulfric,Harald,Orm,Torvald","Astrid,Brenna,Freydis,Gerda,Ingeborg,Ragna,Sigrid,Solveig,Thyra,Yrsa","Frostbeard,Wolfsbane,Icebreaker,Snowmane,Ravenfrost,Stormborn,Winterbourne,Northwind"]},
 flags:{"Eldoria":"🏰","Valdrem Kingdom":"👑","Karaz Holds":"⛰️","Sylvarin Woods":"🌲","Marrow Isles":"🏝️","Ashen Empire":"🌋","Frostmark":"❄️"},
 skin:{"Eldoria":[0,4],"Valdrem Kingdom":[0,4],"Karaz Holds":[1,5],"Sylvarin Woods":[0,3],"Marrow Isles":[2,6],"Ashen Empire":[3,6],"Frostmark":[0,2]},
 words:[[/\bpolice officers?\b/gi,"city guard"],[/\bpolice\b/gi,"city guard"],[/\bhospital\b/gi,"healing house"],[/\bdoctors?\b/gi,"healer"],[/\bsmartphones?\b/gi,"scrying orb"],[/\bphones?\b/gi,"scrying orb"],[/\blaptops?\b/gi,"spell tome"],[/\bcomputing\b/gi,"Runecraft"],[/\bcoders?\b/gi,"runesmith"],[/\bonline\b/gi,"by raven-post"],[/\bemails?\b/gi,"raven letter"],
  [/\buniversity\b/gi,"great academy"],[/\bbank\b/gi,"treasury"],[/\bfirefighters?\b/gi,"flame warden"],[/\bfire service\b/gi,"flame wardens"],[/\bcinema\b/gi,"theatre hall"],[/\bcoffee shop\b/gi,"tavern"],[/\bbarista\b/gi,"tavern brewer"],[/\bwaiter\b/gi,"tavern server"],[/\bconcerts?\b/gi,"bardic gathering"],
  [/\bplane\b/gi,"griffin"],[/\bjet\b/gi,"wyvern"],[/\bhelicopter\b/gi,"hippogriff"],[/\byacht\b/gi,"galleon"],[/\bmotorbike\b/gi,"warhorse"],[/\bbicycle\b/gi,"pony"],[/\bsports car\b/gi,"swift carriage"],[/\bsedan\b/gi,"carriage"],[/\bcars?\b/gi,"carriage"],[/\bhatchback\b/gi,"cart"],[/\bdriving licence\b/gi,"riding charter"],[/\bdriving test\b/gi,"riding trial"],[/\bdriving\b/gi,"riding"],[/\blicence\b/gi,"charter"],[/\bgym\b/gi,"training yard"],[/\bgame console\b/gi,"rune board"],[/\bgaming\b/gi,"dice-play"],[/\bSUV\b/g,"war wagon"],[/\bbus\b/gi,"wagon"],[/\bstreaming\b/gi,"bardic"],[/\bpilot\b/gi,"griffin rider"],[/\bastronaut\b/gi,"sky-sailor"],[/\bengineer\b/gi,"artificer"],[/\bscientist\b/gi,"alchemist"],[/\bcryptos?\b/gi,"enchanted coin"],[/\bindex fund\b/gi,"merchant guild"],[/\bTech stocks\b/g,"Artificer shares"],[/\bcontent creator\b/gi,"bard"],[/\bmodel\b/gi,"court muse"],[/\bsupermarket\b/gi,"market"],[/\binternet\b/gi,"ether"]]},
"Sci-fi":{sym:"₵",
 realms:{
 "Earth Federation":["Neo Lagos,Meridian City,Aurora Spire,Sky Harbor,Atlas Prime,Verdant Ring","Kai,Axel,Orion,Jax,Zane,Nico,Dante,Ryo,Leo,Cade","Nova,Lyra,Mira,Zara,Ines,Suki,Vega,Elia,Remy,Tali","Okafor,Tanaka,Voss,Reyes,Lindqvist,Haddad,Petrov,Moreau"],
 "Mars Free State":["Olympus Hab,Red Harbor,Valles Dome,Ares Landing,Phobos Gate,Dustline","Rex,Arlo,Cyrus,Flint,Mars,Ryker,Soren,Tycho,Vance,Zeb","Ada,Cora,Dune,Ember,Juno,Pax,Rhea,Seren,Tess,Wren","Redfield,Ironside,Dusthawk,Redstone,Domewell,Ashgrove,Valles,Quartz"],
 "Luna Orbital":["Tranquility Station,Crater Prime,Earthrise,Selene Ring,Nectar Dock,Mare Port","Silas,Theo,Atlas,Luca,Ezra,Milo,Pike,Odin,Ravi,Kestrel","Luna,Selene,Iris,Hana,Cleo,Mae,Opal,Pia,Sol,Yara","Moonrow,Lowgrav,Argent,Starling,Dockside,Silverline,Regolith,Halo"],
 "Europa Deep":["Under-Ice Alpha,Glacier Bell,Brinegate,Aqua Spire,Cryo Dock,Blue Abyss","Finn,Marlo,Nereus,Pelagos,Tarn,Dray,Corvin,Brine,Kellan,Sol","Anemone,Coral,Maren,Nerine,Pearl,Thalia,Ondine,Vesper,Kelpie,Lagoon","Deepwell,Icebound,Tidewell,Frostline,Brineborn,Abyss,Coldwater,Lowtide"],
 "Titan Reach":["Methane Harbor,Orange Haze,Kraken Port,Saturn View,Hydrocarbon Bay,Ringside","Boreas,Cassian,Dax,Hale,Ivor,Kade,Lars,Nox,Orrin,Talon","Calla,Dara,Isis,Juniper,Nyra,Opaline,Quill,Rue,Sable,Tamsin","Hazewood,Orangeburg,Ringrunner,Methane,Duskfall,Titanborn,Greywind,Ringsend"],
 "Belt Republic":["Ceres Yard,Vesta Dock,Rockhold,Pallas Market,Ore Haven,Drift Town","Ajax,Brock,Colt,Drift,Gage,Kobo,Nash,Piston,Rook,Tarn","Astra,Bolt,Dina,Flux,Gale,Kira,Mica,Nell,Pip,Rive","Rockbottom,Driftwood,Oreborn,Grit,Slag,Tether,Boulder,Quarry"]},
 flags:{"Earth Federation":"🌍","Mars Free State":"🔴","Luna Orbital":"🌙","Europa Deep":"🧊","Titan Reach":"🪐","Belt Republic":"☄️"},
 skin:{},
 words:[[/\bphones?\b/gi,"comm-link"],[/\bsmartphones?\b/gi,"comm-link"],[/\bcars?\b/gi,"hovercar"],[/\bsports car\b/gi,"sleek hovercar"],[/\bpolice officers?\b/gi,"patrol officer"],[/\bpolice\b/gi,"patrol"],[/\bhospital\b/gi,"med-bay"],[/\bdoctors?\b/gi,"med-tech"],[/\bemails?\b/gi,"holo-mail"],[/\bmotorbike\b/gi,"hoverbike"],[/\bbicycle\b/gi,"hoverboard"],[/\bplane\b/gi,"shuttle"],[/\bjet\b/gi,"orbital jet"],[/\bhelicopter\b/gi,"gyrocraft"],[/\byacht\b/gi,"star-yacht"],[/\bdrone\b/gi,"mini-drone"],[/\bcinema\b/gi,"holo-theatre"],[/\bgame console\b/gi,"VR rig"],[/\bpiano\b/gi,"synth-piano"],[/\bcrypto\b/gi,"credit-chain"],[/\bairplane\b/gi,"shuttle"],[/\bbus\b/gi,"maglev"],[/\bdriving test\b/gi,"piloting test"],[/\bdriving licence\b/gi,"piloting licence"],[/\bdriving\b/gi,"piloting"]]}};
let CURRENT_ERA="Modern",WORDS=[];
const eraNow=()=>CURRENT_ERA;
function setEra(name,keep){
  if(!ERAS[name])name="Modern";
  CURRENT_ERA=name;const E=ERAS[name];
  for(const k of Object.keys(C))delete C[k];for(const k of Object.keys(MORE))delete MORE[k];for(const k of Object.keys(FLAGS))delete FLAGS[k];for(const k of Object.keys(SKIN_RANGE))delete SKIN_RANGE[k];
  if(name==="Modern"){Object.assign(C,ERA_BASE.C);Object.assign(MORE,ERA_BASE.MORE);Object.assign(FLAGS,ERA_BASE.FLAGS);Object.assign(SKIN_RANGE,ERA_BASE.SKIN_RANGE)}
  else{
    for(const r in E.realms){const [cities,m,f,l]=E.realms[r];C[r]=[cities,m,f,l];MORE[r]=[m,f,l];FLAGS[r]=E.flags[r]||"";if(E.skin[r])SKIN_RANGE[r]=E.skin[r]}
  }
  CURRENCY=E.sym;WORDS=E.words||[];
  const acts=ACT_TABS.indexOf("Magic"),tec=ACT_TABS.indexOf("Tech");
  if(acts>=0)ACT_TABS.splice(acts,1);if(tec>=0)ACT_TABS.splice(ACT_TABS.indexOf("Tech"),1);
  if(name==="Fantasy")ACT_TABS.splice(1,0,"Magic");if(name==="Sci-fi")ACT_TABS.splice(1,0,"Tech");
  if(typeof fill==="function"&&$("country")){
    const keepC=keep&&keep.country,keepCity=keep&&keep.city,old=$("country").value;
    fill($("country"),Object.keys(C).sort());
    $("country").value=C[keepC]?keepC:Object.keys(C)[0];cities();
    if(keepCity&&list($("country").value,0).includes(keepCity))$("city").value=keepCity;
  }
  const rs=$("raceSet");if(rs)rs.hidden=name!=="Fantasy";
  document.body.dataset.era=name;
  reskinAll();
}
/* ---------- vocabulary pass ---------- */
const DONE_=new WeakMap();
function reskinNode(n){
  const t=n.nodeValue;if(!t||t.length<2||DONE_.get(n)===t)return;
  let r=t;
  if(CURRENCY!=="$")r=r.replace(/\$(?=\d)/g,CURRENCY);
  for(const [re,w] of WORDS)r=r.replace(re,m=>m[0]===m[0].toUpperCase()&&m[0]!==m[0].toLowerCase()?w[0].toUpperCase()+w.slice(1):w);
  if(r!==t)n.nodeValue=r;
  DONE_.set(n,r);
}
function reskinAll(root=document.body){
  if(CURRENT_ERA==="Modern")return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentNode&&/^(SCRIPT|STYLE|OPTION)$/.test(n.parentNode.tagName))continue;reskinNode(n)}
}
new MutationObserver(ms=>{
  if(CURRENT_ERA==="Modern")return;
  for(const m of ms){
    if(m.type==="characterData")reskinNode(m.target);
    for(const n of m.addedNodes){if(n.nodeType===3)reskinNode(n);else if(n.nodeType===1)reskinAll(n)}
  }
}).observe(document.body,{childList:true,subtree:true,characterData:true});

/* ---------- timeline picker on the creation page ---------- */
$("first").closest("label").insertAdjacentHTML("beforebegin",`<fieldset><legend>Timeline</legend><div class="chips">${[["Modern","Modern day"],["Fantasy","Fantasy"],["Sci-fi","Sci-fi 2200"]].map(([v,l],i)=>`<label><input type="radio" name="era" value="${v}"${i?"":" checked"} aria-label="${l}"><span>${l}</span></label>`).join("")}</div></fieldset><p class="hint" id="eraHint">Real countries and today's world.</p>`);
const ERA_HINT={Modern:"Real countries and today's world.",Fantasy:"Realms, races, magic, dragons and quests. Pick a race on the next page.","Sci-fi":"Colonies across the solar system, credits and implants."};
document.querySelectorAll("[name=era]").forEach(r=>r.addEventListener("change",()=>{
  setEra(r.value);$("eraHint").textContent=ERA_HINT[r.value];
  const g=radio("gender"),i=({Male:0,Female:1})[g]??pick([0,1]),c=$("country").value;
  $("first").value=pick(names(c,i));$("last").value=pick(names(c,2));
  if(typeof refresh==="function")refresh();save();
}));
const RESTORE0=restoreExtras;
restoreExtras=function(d){
  const e=d&&d.x&&d.x.rd&&d.x.rd.era;
  if(e&&ERAS[e]){setRadio("era",e);setEra(e,{country:d.country,city:d.city});$("eraHint").textContent=ERA_HINT[e]}
  RESTORE0(d);
};
const RESET0=resetExtras;
resetExtras=function(){RESET0();setRadio("era","Modern");if(CURRENT_ERA!=="Modern"){setEra("Modern");}};
const RANDOM0=randomize;
randomize=function(){
  const keep=CURRENT_ERA;RANDOM0();
  if(keep!=="Modern"){setRadio("era",keep);setEra(keep);const g=radio("gender"),i=({Male:0,Female:1})[g]??pick([0,1]);$("country").value=pick(Object.keys(C));cities();const c=$("country").value;$("first").value=pick(names(c,i));$("last").value=pick(names(c,2));$("city").value=pick(list(c,0));refresh();save()}
};

/* ---------- what a timeline does to a life ---------- */
const RACE_FX={Human:{h:3,span:70},Elf:{l:7,s:3,magic:14,span:105},Dwarf:{hp:8,span:90,sports:8},Orc:{hp:10,l:-4,sports:14,span:62},Halfling:{h:6,luck:10,span:78},Tiefling:{l:4,magic:20,span:82},Dragonborn:{hp:6,magic:10,sports:8,span:95}};
const cp0=creationPost;
creationPost=function(L){
  cp0(L);
  L.era??=CURRENT_ERA;L.span=70;L.skills.Magic??=0;
  if(L.era==="Fantasy"){
    const f=RACE_FX[L.race||"Human"]||RACE_FX.Human;L.span=f.span;
    L.stats=L.stats.map((v,i)=>clamp(v+[f.h||0,f.hp||0,f.s||0,f.l||0][i]));
    L.skills.Magic=clamp(L.skills.Magic+(f.magic||0)+Math.round(rnd(0,12)));L.skills.Sports=clamp(L.skills.Sports+(f.sports||0));L.luck=clamp((L.luck??50)+(f.luck||0));
    L.log[0].lines[0]=L.log[0].lines[0].replace("I was born","As "+(/^[AEIOU]/.test(L.race)?"an ":"a ")+L.race.toLowerCase()+", I was born");
  }
  if(L.era==="Sci-fi")L.skills.Computing=clamp(L.skills.Computing+8);
};
const up0=upgrade;
upgrade=function(){up0();life.era??="Modern";life.span??=70;life.skills.Magic??=0;life.skills.Tech??=0;life.guild??=0;if(life.era!==CURRENT_ERA)setEra(life.era,{country:life.country})};
SKILLS.push("Magic");

/* ---------- fantasy: shop, careers, magic ---------- */
for(const x of [
["Wooden hut","Homes","home","brown",6000,200,-.03,.06,5,18,"Fantasy"],["Stone cottage","Homes","home","slate",40000,900,-.04,.08,9,18,"Fantasy"],["Wizard tower","Homes","castle","purple",1200000,25000,-.05,.10,22,18,"Fantasy"],["Floating castle","Homes","castle","gold",25000000,500000,-.04,.10,34,18,"Fantasy"],
["Pony","Vehicles","paw","brown",900,150,-.1,-.03,6,6,"Fantasy"],["Warhorse","Vehicles","paw","slate",9000,600,-.1,-.02,10,16,"Fantasy"],["Flying carpet","Vehicles","plane","pink",160000,2000,-.04,.04,18,18,"Fantasy"],["Griffin","Vehicles","plane","gold",900000,30000,-.06,.05,24,18,"Fantasy"],["Dragon","Vehicles","flame","red",12000000,300000,-.03,.08,32,21,"Fantasy"],
["Spell tome","Things","book","indigo",1500,0,-.02,.08,6,8,"Fantasy"],["Enchanted staff","Things","wrench","purple",18000,0,-.02,.12,9,14,"Fantasy"],["Crystal ball","Things","star","teal",6000,0,-.02,.08,7,12,"Fantasy"],["Elven bow","Things","medal","green",7000,0,-.03,.07,7,12,"Fantasy"],["Dragon egg","Things","flame","orange",400000,2000,-.05,.40,12,18,"Fantasy"],["Healing potion set","Things","pill","pink",800,0,-.2,-.05,4,8,"Fantasy"],["Cloak of shadows","Things","bag","slate",9000,0,-.02,.07,7,14,"Fantasy"],
["Hoverbike","Vehicles","bike","teal",12000,500,-.14,-.05,12,16,"Sci-fi"],["Jetpack","Things","rocket","orange",30000,800,-.12,-.03,12,16,"Sci-fi"],["Starship","Vehicles","rocket","indigo",9000000,200000,-.08,-.01,28,21,"Sci-fi"],["Orbital apartment","Homes","home","blue",900000,18000,-.05,.10,20,18,"Sci-fi"],["Mars dome house","Homes","home","red",350000,6000,-.05,.10,15,18,"Sci-fi"],["Android butler","Things","people","slate",80000,2000,-.15,-.05,13,18,"Sci-fi"],["Holo-room","Things","video","purple",15000,300,-.2,-.08,9,10,"Sci-fi"],["Neural implant","Things","brain","teal",25000,0,-.15,-.05,8,16,"Sci-fi"]])SHOP.push(x);
SPECIAL.push(
{name:"Adventurer",group:"Realm",era:"Fantasy",age:14,meter:"Renown",req:{skill:["Sports",25]},ranks:[["Novice adventurer",1500,0],["Silver-rank adventurer",20000,20],["Gold-rank adventurer",160000,50],["Legendary hero",2000000,82]],
 acts:[["Clear a goblin cave",8,"I cleared a goblin cave and kept the loot.",{m:800,hp:-4},[.25,"The goblins ambushed me.",-4,{hp:-12,h:-6}]],["Slay a monster",14,"I slew a monster and the town cheered.",{h:10,m:3000},[.3,"The monster won this time.",-6,{hp:-18}],15],["Explore a ruin",10,"I found treasure in an ancient ruin.",{m:2500,s:2},[.2,"The ruin was trapped.",-3,{hp:-10}],10],["Rest at the tavern",2,"I rested at the tavern and swapped tales.",{h:6,hp:4,m:-30}]]},
{name:"Archmage",group:"Realm",era:"Fantasy",age:12,meter:"Renown",req:{skill:["Magic",30]},ranks:[["Apprentice",1200,0],["Court mage",30000,18],["Archmage",350000,48],["Sage of the Realm",3500000,80]],
 acts:[["Research a spell",7,"I discovered a new spell.",{sk:{Magic:6},s:2}],["Heal the wounded",10,"I healed villagers and earned their gratitude.",{h:8},null,10],["Defend the realm",16,"My magic turned back an invasion.",{h:12,hp:-5},[.3,"The enemy mages overpowered me.",-6,{hp:-14}],35],["Teach apprentices",6,"My apprentices grew in power.",{sk:{Leadership:4}},null,10]]},
{name:"Royal knight",group:"Realm",era:"Fantasy",age:16,meter:"Renown",req:{skill:["Sports",35]},ranks:[["Squire",2500,0],["Knight",40000,20],["Knight-Commander",260000,50],["Champion of the Crown",2500000,80]],
 acts:[["Joust at the tournament",9,"I won a joust before the crowd.",{h:9,p:5},[.35,"I was unhorsed in the first round.",-3,{hp:-9,h:-5}]],["Guard the palace",5,"I guarded the palace through a long night.",{st:5}],["Lead a charge",15,"I led a charge that won the day.",{h:12,hp:-6},[.3,"The charge failed with heavy losses.",-8,{hp:-14,h:-10}],30]]},
{name:"Starship pilot",group:"Frontier",era:"Sci-fi",age:18,meter:"Renown",req:{skill:["Computing",35]},ranks:[["Cadet pilot",5000,0],["Shuttle pilot",60000,18],["Captain",400000,50],["Fleet admiral",3000000,82]],
 acts:[["Fly a cargo run",7,"I delivered cargo across the belt.",{m:2000},[.2,"A solar storm damaged my ship.",-2,{m:-3000,st:10}]],["Explore a nebula",12,"I mapped a beautiful nebula.",{h:9,s:2},[.25,"My ship got lost for weeks.",-4,{st:14}],15],["Win a dogfight",14,"I won a dogfight against pirates.",{h:10},[.3,"The pirates damaged my ship.",-6,{hp:-12}],25]]},
{name:"Cyber engineer",group:"Frontier",era:"Sci-fi",age:18,meter:"Renown",req:{skill:["Computing",40]},ranks:[["Technician",8000,0],["Systems engineer",70000,18],["Chief designer",380000,48],["Tech visionary",4000000,80]],
 acts:[["Build a prototype",8,"My prototype worked on the first run.",{sk:{Computing:5}},[.25,"The prototype blew a circuit.",-3,{m:-2000}]],["Patent an invention",12,"My patent earned royalties.",{m:5000}],["Give a keynote",10,"My keynote went viral.",{h:6},null,18]]});

let magicBook=null;
const MAGIC_LV=v=>v>=80?"Archmage":v>=55?"Adept":v>=30?"Apprentice":v>=10?"Novice":"Unschooled";
function magicView(){
  life.skills.Magic??=0;
  const a=life.age,m=life.skills.Magic,out=[box(el("b",{textContent:`Magic ${m} · ${MAGIC_LV(m)}`}),meter("Mastery",m),small(life.guild?`Member of the ${["","Mage Guild","Warrior Guild","Rogue Guild"][life.guild]}`:"Join a guild to earn a yearly stipend and make allies."))];
  out.push(
    act("book","indigo","Attend the Arcane Academy","Magic +10, smarts +3",400,8,()=>{apply({sk:{Magic:10},s:3});done("I studied at the Arcane Academy and my spells grew stronger.")}),
    act("star","purple","Practise spells","Magic +5",0,6,()=>{apply({sk:{Magic:5},st:4});done("I practised spells until the candles burned low.")}),
    act("pill","pink","Brew potions","Sell them for gold",60,8,()=>{
      if(chance(.12)){apply({hp:-8,h:-4});done("My cauldron exploded. I smell of sulphur.");return}
      const v=Math.round(80+m*14+rnd(0,300));life.money+=v;apply({sk:{Magic:3}});done(`I brewed a batch of potions and sold them for ${usd(v)}.`)}),
    act("paw","teal","Summon a familiar",life.people.some(p=>p.role==="pet"&&p.kind?.[0]==="Familiar")?"You already have one":"A loyal magical companion",300,10,()=>{
      if(life.people.some(p=>p.role==="pet"&&p.kind?.[0]==="Familiar"))return done("I already have a familiar.");
      if(m<20)return done("My summoning circle fizzled out. I need more skill.");
      const nameF=any(["Ember","Whisper","Shadow","Pip","Zephyr","Moth","Sprout","Ash","Echo","Sable"]);
      const q={id:++life.nextId,seed:1,role:"pet",kind:["Familiar","paw","purple"],first:nameF,last:"",g:"x",age:0,rel:75,alive:true};life.people.push(q);popArt=tile("paw","purple","art big");apply({h:12});done(`I summoned a familiar and named it ${nameF}.`)},m<20),
    act("flame","red","Duel a rival mage","Win glory, risk injury",0,14,()=>{
      if(chance(.3+m/160+(life.luck-50)/400)){apply({p:10,h:10,sk:{Magic:4}});if(life.special)life.special.fame=clamp(life.special.fame+4);done("I won a spectacular magic duel.")}
      else{apply({hp:-14,p:-4,h:-6});done("I lost the magic duel and got singed.")}}),
    act("medal","gold","Go on a quest","Gold, glory and danger",100,14,()=>{
      const power=m*.4+life.skills.Sports*.3+life.stats[1]*.2+(life.luck-50)*.2+rnd(0,35);
      const ally=life.people.filter(p=>["friend","pet"].includes(p.role)&&p.alive).length>0?8:0;
      if(power+ally>70){const g=Math.round(rnd(800,12000)+m*100);life.money+=g;apply({h:12,p:6,sk:{Magic:3,Sports:3}});if(life.special)life.special.fame=clamp(life.special.fame+6);done(`I completed a perilous quest and returned with ${usd(g)} in treasure.`)}
      else if(power+ally>40){apply({h:3,hp:-6});done("The quest was harder than I expected. I came back with a few scars and no treasure.")}
      else{apply({hp:-20,h:-8});done("The quest went badly. I barely escaped alive.")}}),
    act("people","orange","Consult the oracle","Peer into the future",100,12,()=>{
      if(chance(.5)){apply({h:6});done("The oracle foretold a year of good fortune.")}else{apply({h:-4,st:6});done("The oracle gave me a worrying vision.")}}),
    act("gift","pink","Enchant an item","Make something wondrous",300,14,()=>{
      if(m<25)return done("The enchantment failed. I need more skill.");
      const v=Math.round(500+m*40);life.money+=v;apply({sk:{Magic:3}});done(`I enchanted an item and sold it for ${usd(v)}.`)},m<25));
  out.push(heading("Guilds"),box(...[["Mage Guild","Pay dues, earn spellwork",1],["Warrior Guild","Contracts and combat",2],["Rogue Guild","Shadowy work, quick gold",3]].map(([n,t,i])=>
    rowAct(["book","medal","mask"][i-1],["indigo","red","slate"][i-1],n,life.guild===i?"You are a member":t,once(life.guild===i?"Member":"Join","guild:"+i,()=>{life.guild=i;done(`I joined the ${n}.`)},life.guild===i||a<14)))));
  return out;
}
function techView(){
  const a=life.age,m=life.skills.Tech??0;
  const out=[box(el("b",{textContent:`Tech level ${m}`}),meter("Tech",m),small("Modifications are rewarding but never risk-free."))];
  out.push(
    act("brain","teal","Neural implant","Smarts +10",9000,18,()=>{if(chance(.1)){apply({hp:-12,h:-8});done("The implant rejected. I spent a month in the med-bay.")}else{apply({s:10,sk:{Tech:8,Computing:5}});done("My neural implant boosted my thinking.")}}),
    act("gym","red","Cybernetic limb","Health +6, athletics",14000,18,()=>{apply({hp:6,sk:{Sports:6,Tech:5}});done("My cybernetic arm is stronger than any real one.")}),
    act("cross","pink","Gene therapy","Health and looks",20000,18,()=>{if(chance(.12)){apply({hp:-10});done("The gene therapy caused side effects.")}else{apply({hp:10,l:6,sk:{Tech:3}});done("Gene therapy made me healthier and younger-looking.")}}),
    act("video","purple","VR retreat","Total relaxation",600,10,()=>{life.stress=clamp(life.stress-30);apply({h:8});done("A week in a virtual paradise melted my stress.")}),
    act("rocket","indigo","Orbital holiday","See Earth from above",12000,12,()=>{apply({h:16,s:2});life.stress=clamp(life.stress-25);done("I watched Earth rise from orbit.")}),
    act("people","slate","Adopt an android companion","A synthetic friend",8000,14,()=>{const q=person("friend",20,{rel:70});q.first=any(["Unit","Echo","Vox","Nix","Bolt"])+"-"+between(1,99);apply({h:10});done(`I adopted an android companion, ${q.first}.`)}),
    act("code","green","Learn to code","Computing +8",300,8,()=>{apply({sk:{Computing:8,Tech:3},s:2});done("I learned to code new things.")}),
    act("bolt","gold","Hack a megacorp","Huge reward, huge risk",0,18,()=>{
      if(chance(.3+life.skills.Computing/250)){const g=rnd(20000,300000)|0;life.money+=g;done(`I hacked a megacorp and walked away with ${usd(g)}.`)}
      else hitJail(4,"hacking a megacorp")}));
  return out;
}
const AV0=actsView;
actsView=function(){
  lifeX();if(life.jail>0)return AV0();
  if(actTab==="Magic")return magicView();
  if(actTab==="Tech")return techView();
  return AV0();
};
const LY0=lifeYear;
lifeYear=function(lines,delta){
  LY0(lines,delta);
  if(life.era==="Fantasy"&&life.guild&&life.age>=14){const s=Math.round(300+life.skills.Magic*20);life.money+=s;if(chance(.3))lines.push(`My guild paid me a stipend of ${usd(s)}.`)}
  if(life.era==="Fantasy"&&life.skills.Magic>0&&life.age>=10&&chance(.4))life.skills.Magic=clamp(life.skills.Magic+1);
  if(life.era==="Sci-fi"&&life.skills.Tech>0&&chance(.3))life.skills.Tech=clamp(life.skills.Tech+1);
};
// news and choices that only exist in these worlds
WORLD.push(
["dragon","A dragon was seen over the mountains. The realm is on edge.",.05,{st:8,h:-2},"Fantasy"],["moonfest","The Festival of Two Moons lights up the sky.",.08,{h:8,p:2},"Fantasy"],["plague","A magical plague sweeps the land. Healers are overwhelmed.",.04,{hp:-6,st:10,flu:true},"Fantasy"],["warfant","Two realms go to war and the king raises a new tax.",.05,{st:8,mult:.9},"Fantasy"],["comet","A rare comet raises magic across the land.",.05,{h:5,sk:{Magic:3}},"Fantasy"],
["solar","A solar flare knocks out the networks for days.",.05,{st:8},"Sci-fi"],["colony","A new colony ship arrives from deep space.",.05,{h:6},"Sci-fi"],["aistrike","The city AIs go on strike for a week.",.04,{st:10,mult:.92},"Sci-fi"],["warp","A new warp drive cuts travel times in half.",.04,{h:6,sk:{Tech:3}},"Sci-fi"]);
const fant=()=>life.era==="Fantasy",scif=()=>life.era==="Sci-fi";
DILEMMAS.push(
["goblin",()=>fant()&&life.age>=10,"Goblin raid","Goblins are raiding the village market.",[["Fight them",[[2,"I drove them off and was cheered.",{p:10,h:8}],[1,"They were too many. I took a beating.",{hp:-14,h:-6}]]],["Cast a spell",[[2,"My spell scattered them.",{h:10,p:6}],[1,"The spell backfired.",{hp:-8,h:-4}]]],["Hide",[[1,"I hid until it was over.",{h:-5}]]]]],
["wizard",()=>fant()&&life.age>=8,"The wandering wizard","A strange old wizard offers to teach you a secret spell.",[["Accept",[[2,"I learned a rare spell.",{sk:{Magic:9},h:8}],[1,"It was a prank. I woke up as a frog for a day.",{h:-4}]]],["Politely refuse",[[1,"I thanked him and walked on.",{}]]]]],
["dragoneg",()=>fant()&&life.age>=14,"The warm egg","You find a large warm egg in a cave.",[["Take it home",[[1,"A baby dragon hatched. It follows me everywhere.",{h:14,p:6}],[2,"It was a stone. A very nice stone.",{h:3}]]],["Leave it",[[1,"I left it where it was.",{}]]]]],
["king",()=>fant()&&life.age>=16,"A summons from the king","The king invites you to court.",[["Attend with respect",[[2,"The king rewarded my courtesy.",{m:3000,p:8}],[1,"I embarrassed myself at court.",{h:-8,p:-5}]]],["Ignore it",[[1,"A guard arrived with a fine.",{m:-400,h:-5}]]]]],
["curse",()=>fant()&&life.age>=12,"The cursed ring","A shiny ring lies in a ditch. It hums faintly.",[["Wear it",[[1,"It granted me strange luck.",{h:10,m:1200}],[2,"It was cursed. I felt unwell for months.",{hp:-10,h:-8}]]],["Leave it",[[1,"I left it alone.",{}]]]]],
["ai",()=>scif()&&life.age>=14,"The friendly AI","Your home AI asks for more control over the house.",[["Give it control",[[2,"Everything runs smoothly and I save credits.",{m:600,h:4}],[1,"It locked me out for a day.",{st:10,h:-4}]]],["Keep manual control",[[1,"I kept things the way they were.",{}]]]]],
["warpoffer",()=>scif()&&life.age>=18,"A seat on the first ship","A colony ship offers you a place on a long voyage.",[["Go",[[1,"I explored a new world. It changed me.",{h:12,s:3}],[1,"The trip was hard and lonely.",{h:-8,st:10}]]],["Stay",[[1,"I stayed. Maybe next time.",{}]]]]],
["glitch",()=>scif()&&life.age>=12,"Glitch in the city","A malfunctioning drone is chasing people down the street.",[["Disable it",[[2,"I shut it down and was thanked.",{p:8,h:6}],[1,"It shocked me before it stopped.",{hp:-8}]]],["Run",[[1,"I ran. It lost interest.",{st:6}]]]]]);
const _fillHint=0;
// the timeline picker needs a bit of styling of its own
(function(){const st=document.createElement("style");st.textContent=".eraopt{display:inline-block}";document.head.append(st)})();
