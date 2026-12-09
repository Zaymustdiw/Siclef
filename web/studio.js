/* Studio: detailed creative careers. Make real releases with your own name, genre and vibe, and watch them chart and earn. */
const VIBES=["Melancholic","Rage","Dreamy","Romantic","Chaotic","Dark & gothic","Uplifting","Nostalgic","Experimental","Edgy"];
const VIBE_WORD={Melancholic:["mournful","heartache"],Rage:["furious","pure fury"],Dreamy:["hazy","daydreams"],Romantic:["tender","longing"],Chaotic:["unhinged","chaos"],"Dark & gothic":["shadowy","darkness"],Uplifting:["radiant","hope"],Nostalgic:["wistful","old summers"],Experimental:["strange","risk-taking"],Edgy:["razor-sharp","attitude"]};
// genre: [reach, loyalty, vibes that suit it, [country with a home advantage, multiplier]]
const MUSIC_GENRES={Pop:[1,.3,["Uplifting","Romantic","Nostalgic"]],"Hip hop":[.95,.5,["Rage","Edgy","Chaotic","Uplifting"]],"K-pop":[.9,.8,["Uplifting","Romantic","Dreamy"],["South Korea",1.8]],"R&B":[.8,.5,["Romantic","Dreamy","Melancholic"]],EDM:[.8,.4,["Uplifting","Chaotic","Experimental"]],
"Indie rock":[.55,.6,["Dreamy","Nostalgic","Melancholic"]],"Pop punk":[.6,.7,["Rage","Nostalgic","Uplifting"]],Emo:[.45,.9,["Melancholic","Romantic","Nostalgic"]],Screamo:[.3,.95,["Rage","Chaotic","Dark & gothic"]],"Visual kei":[.3,.95,["Dark & gothic","Romantic","Edgy","Experimental"],["Japan",1.9]],
Metal:[.5,.85,["Rage","Dark & gothic","Chaotic"]],Punk:[.5,.85,["Rage","Chaotic","Edgy"]],"Goth rock":[.3,.9,["Dark & gothic","Romantic","Melancholic"]],Hyperpop:[.35,.8,["Chaotic","Experimental","Edgy"]],"Lo-fi":[.45,.6,["Dreamy","Melancholic","Nostalgic"]],Shoegaze:[.3,.8,["Dreamy","Melancholic","Experimental"]],
Synthwave:[.35,.75,["Nostalgic","Dreamy","Dark & gothic"]],Country:[.6,.7,["Nostalgic","Romantic","Melancholic"],["United States",1.4]],Folk:[.4,.7,["Nostalgic","Melancholic","Dreamy"]],Jazz:[.35,.8,["Dreamy","Romantic","Experimental"]],Classical:[.3,.7,["Dreamy","Melancholic","Romantic"]],Drill:[.5,.6,["Rage","Dark & gothic","Edgy"]]};
const BOOK_GENRES={Fantasy:[.9,.8,["Dreamy","Dark & gothic","Uplifting"]],Romance:[1,.7,["Romantic","Nostalgic","Uplifting"]],Horror:[.6,.8,["Dark & gothic","Chaotic","Edgy"]],"Sci-fi":[.7,.8,["Experimental","Dreamy","Chaotic"]],Thriller:[.95,.6,["Edgy","Chaotic","Dark & gothic"]],Mystery:[.85,.6,["Dark & gothic","Nostalgic","Edgy"]],Poetry:[.25,.9,["Melancholic","Romantic","Dreamy"]],Memoir:[.5,.5,["Nostalgic","Melancholic","Uplifting"]],"Self-help":[.8,.3,["Uplifting","Edgy"]],"Light novel":[.55,.9,["Uplifting","Dreamy","Chaotic"],["Japan",1.8]],Historical:[.5,.6,["Nostalgic","Dark & gothic","Romantic"]],Comedy:[.7,.5,["Chaotic","Uplifting","Edgy"]]};
const FILM_GENRES={Drama:[.7,.6,[]],Comedy:[.9,.5,[]],Horror:[.7,.8,[]],Action:[1,.4,[]],Romance:[.8,.6,[]],"Sci-fi":[.8,.7,[]],Thriller:[.85,.6,[]],Fantasy:[.8,.8,[]],Musical:[.5,.8,[]],Anime:[.6,.9,[],["Japan",1.8]]};
const VIDEO_GENRES={Gaming:[1,.7,[]],Vlog:[.8,.6,[]],Comedy:[.95,.5,[]],"Music covers":[.6,.7,[]],Cooking:[.7,.7,[]],Tech:[.7,.7,[]],Education:[.6,.8,[]],"Horror stories":[.5,.9,[]],ASMR:[.4,.9,[]],Fitness:[.6,.7,[]],Travel:[.7,.6,[]],Anime:[.5,.95,[]]};
const VIDEO_VIBES=["Funny","Wholesome","Chaotic","Cinematic","Educational","Edgy","Cozy","Hyped"];
const STUDIO={
Musician:{noun:"music",alias:"Stage name",skill:"Music",fans:"fans",unit:"songs",per:2.5,critic:"Critics",listeners:"listeners",
  formats:[["Single",1,1,0,.35],["EP",4,1,300,.7],["Album",10,2,800,1.4]],genres:MUSIC_GENRES,vibes:VIBES,
  studios:[["Bedroom setup",0,0],["Local studio",1500,6],["Pro studio",12000,12],["Legendary producer",90000,20]],
  promos:[["No promo",0,1],["Social media push",800,1.25],["Radio campaign",9000,1.7],["Billboards and ads",60000,2.4]],
  deal:"record label",dealNames:["Black Lantern Records","Paper Moon Music","Static Bloom","Hollow Crown Records","Neon Orchard","Velvet Static"],verb:"release"},
Author:{noun:"books",alias:"Pen name",skill:"Writing",fans:"readers",unit:"chapters",per:4,critic:"Reviewers",listeners:"readers",
  formats:[["Short story",3,1,0,.3],["Novella",6,1,100,.6],["Novel",12,2,400,1],["Epic volume",20,2,900,1.5]],genres:BOOK_GENRES,vibes:VIBES,
  studios:[["Self-edited",0,0],["Freelance editor",1200,7],["Top editor",9000,14],["Famous ghost editor",60000,20]],
  promos:[["No promo",0,1],["Social media push",600,1.25],["Book tour",7000,1.6],["Big ad campaign",45000,2.3]],
  deal:"publisher",dealNames:["Ashgrove Books","Lantern & Quill","Northlight Press","Folio House","Inkwell Press"],verb:"publish"},
Actor:{noun:"screen",alias:"Screen name",skill:"Acting",fans:"fans",unit:null,per:0,critic:"Critics",listeners:"viewers",auto:true,
  formats:[["Commercial",0,1,0,.15],["Stage play",0,1,0,.3],["Indie film",0,1,0,.5],["TV series",0,2,0,1],["Anime voice-over",0,1,0,.45],["Blockbuster",0,2,0,2.4]],genres:FILM_GENRES,vibes:["Supporting role","Lead role"],
  studios:[["No coaching",0,0],["Acting coach",1500,6],["Method training",9000,12],["Master class",40000,18]],
  promos:[["No press",0,1],["Interviews",500,1.2],["Press tour",7000,1.6],["Awards campaign",50000,2.2]],
  deal:"talent agency",dealNames:["Starling Talent","Meridian Agency","Gold Door Management","Pale Rose Talent"],verb:"audition"},
"Content creator":{noun:"videos",alias:"Channel name",skill:"Computing",fans:"subscribers",unit:"videos filmed",per:1.8,critic:"Viewers",listeners:"viewers",
  formats:[["Short",1,1,0,.3],["Video",1,1,0,.6],["Series episode",2,1,200,1],["Documentary",4,2,800,1.6]],genres:VIDEO_GENRES,vibes:VIDEO_VIBES,
  studios:[["Phone camera",0,0],["Camera kit",1500,6],["Home studio",8000,12],["Pro crew",40000,20]],
  promos:[["No promo",0,1],["Thumbnail testing",300,1.2],["Ad boost",4000,1.6],["Collab push",25000,2.2]],
  deal:"network",dealNames:["Pixel Hive","Loop Network","Prism Media","Wavelength Studios"],verb:"upload"}};
const FILM_TITLES={a:["The Last","Silent","Midnight","Broken","Golden","Paper","Hollow","Burning","Distant","Salt","Velvet","Neon"],b:["Winter","Promise","Garden","Letters","Harbor","Orchard","Signal","Summer","Kingdom","Echo","Train","Stranger"]};
const filmTitle=()=>`${any(FILM_TITLES.a)} ${any(FILM_TITLES.b)}`;
const RATE=q=>q>=85?"Masterpiece":q>=70?"Acclaimed":q>=55?"Solid":q>=40?"Mixed":"Flop";
const REVIEW={
 Masterpiece:[w=>`${w.title} turns ${VIBE_WORD[w.vibe]?.[1]||"feeling"} into something beautiful.`,w=>`An instant classic of the ${w.genre.toLowerCase()} world.`,w=>`Nobody else could have made this.`],
 Acclaimed:[w=>`A ${VIBE_WORD[w.vibe]?.[0]||"confident"} ${w.genre.toLowerCase()} piece that sticks with you.`,w=>`Bold, ${VIBE_WORD[w.vibe]?.[0]||"sharp"} and full of heart.`,w=>`The best work yet from a rising name.`],
 Solid:[w=>`A decent ${w.genre.toLowerCase()} effort with a few real highlights.`,w=>`Not groundbreaking, but fans will be happy.`],
 Mixed:[w=>`Some ideas land, many do not.`,w=>`The ${w.genre.toLowerCase()} here feels unfinished.`],
 Flop:[w=>`A rough, forgettable ${w.genre.toLowerCase()} release.`,w=>`Nearly nobody noticed, and those who did were unkind.`]};
const heatOf=(s,g)=>{s.scene??={};return s.scene[g]??=rnd(30,80)};
const hot=(cfg,s)=>Object.keys(cfg.genres).map(g=>[g,heatOf(s,g)]).sort((a,b)=>b[1]-a[1]);
function ensureStudio(name){
  life.studio??={};
  const s=life.studio[name]??={fans:0,units:0,works:[],alias:"",deal:null,band:null,gear:0,collab:false,last:-9,earned:0,scene:{}};
  return s;
}
const say=t=>popup('Studio',t,[],[plain('OK',()=>$('pop').close(),false,'primary')]);
const cfgOf=n=>STUDIO[n],S=n=>ensureStudio(n);

/* ---------- making a release ---------- */
const form={}; // remembered between redraws
const choice=(name,cfg)=>form[name]??={fmt:0,title:"",genre:Object.keys(cfg.genres)[0],vibe:cfg.vibes[0],studio:0,promo:0,aux:""};
function costOf(cfg,f){const [,,,base,mult]=cfg.formats[f.fmt];return Math.round(base+(cfg.studios[f.studio][1]+cfg.promos[f.promo][1])*mult)}
function homeBoost(cfg,g){const b=cfg.genres[g][3];return b&&b[0]===life.country?b[1]:1}
function runRelease(name){
  const cfg=cfgOf(name),s=S(name),f=choice(name,cfg),[fmt,need,,,fm]=cfg.formats[f.fmt],g=cfg.genres[f.genre],sp=life.special;
  const alias=s.alias||life.name,cost=costOf(cfg,f);
  if(cfg.unit&&s.units<need)return say(`You need ${need} ${cfg.unit} for a ${fmt.toLowerCase()}. You have ${s.units}.`);
  if(!canPay(cost)){return say(`That costs ${usd(cost)}.`)}
  const title=cfg.auto?filmTitle():(f.title.trim()||`Untitled ${fmt}`);
  if(cfg.skill&&cfg.auto){ // actors must win the role first
    const odds=.3+life.skills.Acting/150+life.stats[3]/300+(sp.fame||0)/220+(s.deal?.12:0)-({Blockbuster:.25,"TV series":.1,Commercial:-.2})[fmt]||0;
    if(!chance(Math.min(.9,odds))){snap=measure();pay(cost>0?Math.round(cost*.3):0);bump(0,-6);return done(`I auditioned for a ${f.genre.toLowerCase()} ${fmt.toLowerCase()} and did not get the part.`)}
  }
  snap=measure();pay(cost);
  if(cfg.unit)s.units-=need;
  const fit=g[2].includes(f.vibe)?10:g[1]>.85&&g[2].length?-6:0;
  const luck=(life.luck??50)-50;
  let q=18+life.skills[cfg.skill]*.5+fit+cfg.studios[f.studio][2]+s.gear+(s.collab?8:0)+(life.stats[2]-50)/10+luck/10+rnd(-12,12)-(life.stress>70?8:0)+(s.bandMood?(s.bandMood-50)/10:0)+(cfg.auto&&f.vibe==="Lead role"?4:0);
  if(cfg.unit)q+=Math.min(6,(s.units)*.5);
  q=clamp(Math.round(q));
  const promo=cfg.promos[f.promo][2]*(s.deal?1.4:1);
  const listeners=Math.round((s.fans*.6+120+(sp?.fame||0)*60)*g[0]*homeBoost(cfg,f.genre)*(.6+heatOf(s,f.genre)/110)*(.35+q/60)*promo*fm);
  const gain=Math.round(listeners*(q/100)**2*g[1]*.3);
  const share=s.deal?.5:1,revenue=Math.round(listeners*cfg.per*share);
  // actors are paid for the role rather than by audience
  const pay_=cfg.auto?Math.round({Commercial:2500,"Stage play":4000,"Indie film":9000,"TV series":40000,"Anime voice-over":8000,Blockbuster:150000}[fmt]*(f.vibe==="Lead role"?3:1)*(1+(sp?.fame||0)/30)*(s.deal?.9:1)):revenue;
  const rating=RATE(q),score=q*.5+Math.min(50,(sp?.fame||0)*.5)+cfg.promos[f.promo][2]*4;
  const chart=Math.round(1+199*Math.max(0,1-score/100)**1.6),charted=chart<=100&&q>=35;
  const w={title,format:fmt,genre:f.genre,vibe:f.vibe,q,rating,year:life.age,age:0,listeners,rev0:pay_,earned:pay_,chart:charted?chart:0,alias};
  s.works.push(w);s.fans+=gain;s.earned+=pay_;s.last=life.age;s.collab=false;life.money+=pay_;
  if(sp)sp.fame=clamp(sp.fame+Math.round(q>=70?9:q>=55?5:q>=40?2:-3));
  bump(0,q>=70?12:q>=40?4:-8);life.stress=clamp(life.stress+10);
  if(cfg.skill)life.skills[cfg.skill]=clamp(life.skills[cfg.skill]+(q>=70?3:1));
  f.title="";
  const quote=any(REVIEW[rating])(w);
  const award=q>=88&&chance(.5)?` It was nominated for an award.`:"";
  const verb={Musician:"released",Author:"published","Content creator":"uploaded",Actor:"starred in"}[name];
  const numbers=cfg.auto?`I earned ${usd(pay_)}.`:`${listeners.toLocaleString("en-US")} ${cfg.listeners} found it and I gained ${gain.toLocaleString("en-US")} ${cfg.fans}. I earned ${usd(pay_)}.`;
  popArt=tile(name==="Musician"?"note":name==="Author"?"pen":name==="Actor"?"mask":"video",name==="Musician"?"pink":name==="Author"?"indigo":name==="Actor"?"purple":"red","art big");
  done(`I ${verb} ${cfg.auto?`a ${f.genre.toLowerCase()} ${fmt.toLowerCase()}, "${title}"`:`my ${f.genre} ${fmt.toLowerCase()} "${title}" as ${alias}`}. ${RATE(q)==="Flop"?"Flop":rating}: ${quote} ${charted&&!cfg.auto?`It peaked at #${chart} on the charts. `:""}${numbers}${award}`);
}

/* ---------- actions that build a career ---------- */
// [label, time, cost, minimum fame, run]
const gainFame=n=>{if(life.special)life.special.fame=clamp(life.special.fame+n)};
const ACTS={
Musician:[
 ["Write songs",1,0,0,s=>{const n=2+(life.skills.Music>50?1:0)+(Math.random()*3|0);s.units+=n;life.skills.Music=clamp(life.skills.Music+3);return `I wrote ${n} new songs.`}],
 ["Practise",1,0,0,s=>{life.skills.Music=clamp(life.skills.Music+6);bump(0,-2);return "I practised until my fingers hurt."}],
 ["Play a gig",1,0,0,s=>{
   if(chance(.15+life.skills.Music/220)||true){const good=chance(.3+life.skills.Music/140),f=Math.round((12+(s.fans*.02))*(good?1.6:.5)),m=Math.round((60+s.fans*.04)*(good?1.3:.6));s.fans+=f;life.money+=m;gainFame(good?2:0);return good?`My gig went great. I gained ${f} fans and ${usd(m)}.`:`My gig was shaky. I gained ${f} fans and ${usd(m)}.`}}],
 ["Collab with an artist",1,0,15,s=>{if(chance(.6+(life.pop-50)/200)){s.collab=true;s.fans+=Math.round(40+s.fans*.05);gainFame(3);return "I got a collab going. My next release will sound better for it."}bump(0,-6);return "The artist I asked to collab with left me on read."}],
 ["Shoot a music video",1,3000,0,s=>{const w=s.works.at(-1);if(!w||w.age>0)return"I need a fresh release to shoot a video for.";const extra=Math.round(w.rev0*.25+200);life.money+=extra;s.fans+=Math.round(w.listeners*.03);w.rev0+=extra;gainFame(3);return `The video for "${w.title}" took off and made ${usd(extra)}.`}],
 ["Drop merch",1,500,0,s=>{if(s.fans<100)return"Nobody wanted merch from a band nobody knows yet.";const m=Math.round(s.fans*rnd(.5,1.5));life.money+=m;return `My merch sold ${usd(m)}.`}],
 ["Play a festival",1,0,30,s=>{const f=Math.round(100+s.fans*.15),m=Math.round(1500+s.fans*.2);s.fans+=f;life.money+=m;gainFame(4);bump(0,10);return `I played a festival and gained ${f} fans.`}],
 ["Go on tour",2,0,12,s=>{
   if(!s.works.length||s.fans<150)return"I need a release and some fans before a tour makes sense.";
   const name=(form.Musician?.aux||"").trim()||`${s.alias||life.name} World Tour`;
   const m=Math.round(s.fans*rnd(.6,1.4)*(.5+life.skills.Music/100)),f=Math.round(s.fans*.12);
   life.money+=m;s.fans+=f;gainFame(6);life.stress=clamp(life.stress+18);
   if(chance(.15)){bump(1,-14);return `The "${name}" ran me ragged and I got sick. I still made ${usd(m)}.`}
   return `The "${name}" was a success. I made ${usd(m)} and gained ${f.toLocaleString("en-US")} fans.`}],
 ["Start a band",1,0,0,s=>{
   if(s.band)return`I already have a band, ${s.band.name}.`;
   const name=(form.Musician?.aux||"").trim()||`${life.name.split(" ").pop()} and the Strangers`;
   const ids=[0,1,2].map(()=>{const p=person("friend",Math.max(14,life.age+between(-4,5)),{rel:between(55,75)});p.band=true;return p.id});
   s.band={name,ids};s.bandMood=60;return `I started a band called ${name}.`}]],
Author:[
 ["Write chapters",1,0,0,s=>{const n=3+(life.skills.Writing>50?1:0)+(Math.random()*3|0);s.units+=n;life.skills.Writing=clamp(life.skills.Writing+3);return `I wrote ${n} chapters.`}],
 ["Read widely",1,0,0,s=>{life.skills.Writing=clamp(life.skills.Writing+6);bump(2,2);return "I read a stack of great books and learned a lot."}],
 ["Book signing",1,0,10,s=>{const f=Math.round(30+s.fans*.05);s.fans+=f;gainFame(2);return `I signed books for ${f} new readers.`}],
 ["Teach a workshop",1,0,10,s=>{const m=Math.round(300+(life.special?.fame||0)*30);life.money+=m;return `My writing workshop paid ${usd(m)}.`}],
 ["Literary festival",1,0,25,s=>{const f=Math.round(80+s.fans*.1);s.fans+=f;life.money+=1200;gainFame(4);bump(0,8);return `A literary festival invited me and ${f} people joined my readers.`}]],
Actor:[
 ["Acting class",1,600,0,s=>{life.skills.Acting=clamp(life.skills.Acting+8);return "I learned a lot in acting class."}],
 ["Workout for the role",1,0,0,s=>{bump(3,3);bump(1,3);life.stress=clamp(life.stress-6);return "I got in shape for the next role."}],
 ["Do press",1,0,10,s=>{const w=s.works.at(-1);if(!w)return"I have nothing to promote yet.";s.fans+=Math.round(60+s.fans*.05);gainFame(3);return `My interviews got people talking about "${w.title}".`}],
 ["Charity gala",1,300,20,s=>{gainFame(3);bump(0,8);s.fans+=Math.round(40+s.fans*.03);return "I looked good at a charity gala and met useful people."}]],
"Content creator":[
 ["Film content",1,0,0,s=>{const n=2+(Math.random()*3|0);s.units+=n;life.skills.Computing=clamp(life.skills.Computing+3);return `I filmed ${n} videos.`}],
 ["Go live",1,0,0,s=>{const f=Math.round(15+s.fans*.03),m=Math.round(20+s.fans*.01);s.fans+=f;life.money+=m;return `My livestream brought in ${f} subscribers and ${usd(m)}.`}],
 ["Collab with a creator",1,0,10,s=>{if(chance(.55)){const f=Math.round(80+s.fans*.1);s.fans+=f;gainFame(3);return `The collab sent ${f} people to my channel.`}bump(0,-6);return "The collab fell through."}],
 ["Upgrade gear",1,1500,0,s=>{if(s.gear>=18)return"My gear is already top class.";s.gear+=6;return "I upgraded my camera and sound. Videos look better now."}],
 ["Sponsor deal",1,0,15,s=>{if(s.fans<1000)return"Brands want a bigger audience first.";const m=Math.round(s.fans*.6+500);life.money+=m;gainFame(1);return `A brand sponsored a video and paid ${usd(m)}.`}]]};

function dealAction(name,cfg,s){
  if(s.deal)return once("Leave my "+cfg.deal,"deal",()=>{s.deal=null;done(`I left ${cfg.dealNames.includes(s.dealName)?s.dealName:"my "+cfg.deal}. I keep all my earnings now but lose its promo muscle.`)},false,0);
  const need=name==="Actor"?10:25;
  return once("Sign with a "+cfg.deal,"deal",()=>{
    if(chance(.35+life.skills[cfg.skill]/200+(life.special?.fame||0)/200)){
      const adv=Math.round(2000+(life.special?.fame||0)*180);s.dealName=any(cfg.dealNames);s.deal=true;life.money+=adv;
      done(`I signed with ${s.dealName} and got a ${usd(adv)} advance. They take half of what I earn but promote me hard.`)}
    else{bump(0,-8);done(`No ${cfg.deal} wanted to sign me yet.`)}},(life.special?.fame||0)<need||life.age<16,1);
}

/* ---------- the panel ---------- */
function studioView(sp,c){
  const cfg=cfgOf(c.name);if(!cfg)return [];
  const s=S(c.name),f=choice(c.name,cfg),out=[];
  const alias=el("input",{type:"text",maxLength:22,value:s.alias||"",placeholder:life.name,oninput:e=>{s.alias=e.target.value;saveLife()}});
  const earned=s.works.reduce((a,w)=>a+w.earned,0);
  out.push(heading("Studio"),box(
    el("label",{},cfg.alias,alias),
    small(`${s.fans.toLocaleString("en-US")} ${cfg.fans}${cfg.unit?` · ${s.units} ${cfg.unit}`:""}${s.deal?` · signed to ${s.dealName}`:""}${s.band?` · band: ${s.band.name}`:""}`),
    small(`${s.works.length} ${cfg.auto?"roles":"releases"} · earned ${usd(earned)} from them`)));
  // genre heat
  out.push(box(el("b",{textContent:cfg.auto?"What studios want":"What is hot right now"}),small(hot(cfg,s).slice(0,4).map(([g,v])=>`${g} ${Math.round(v)}`).join(" · ")),small("A hot genre finds a bigger audience, but quiet scenes have the most loyal fans.")));
  // make a release
  const sel=(label,list,key,fn=x=>x)=>{
    const e=el("select",{id:"st-"+key},...list.map((x,i)=>new Option(fn(x),i)));
    e.value=f[key];e.onchange=()=>{f[key]=key==="genre"||key==="vibe"?list[+e.value]:+e.value;drawSheet()};
    if(key==="genre"||key==="vibe")e.value=list.indexOf(f[key]);
    return el("label",{},label,e);
  };
  const fmt=cfg.formats[f.fmt],cost=costOf(cfg,f),need=fmt[1];
  const g=cfg.genres[f.genre],fit=g[2].includes(f.vibe);
  const title=el("input",{type:"text",maxLength:36,value:f.title,placeholder:cfg.auto?"Title is picked for you":`Name your ${fmt[0].toLowerCase()}`,disabled:!!cfg.auto,oninput:e=>{f.title=e.target.value}});
  out.push(heading(cfg.auto?"Take a role":`New ${cfg.noun==="screen"?"role":"release"}`),box(
    sel(cfg.auto?"Project":"Format",cfg.formats,"fmt",x=>cfg.unit?`${x[0]} (${x[1]} ${cfg.unit})`:x[0]),
    cfg.auto?null:el("label",{},"Title",title),
    sel(cfg.auto?"Genre":cfg.noun==="videos"?"Niche":"Genre",Object.keys(cfg.genres),"genre"),
    sel(cfg.auto?"Role":cfg.noun==="videos"?"Style":"Vibe",cfg.vibes,"vibe"),
    sel(cfg.auto?"Coaching":cfg.noun==="videos"?"Gear":"Production",cfg.studios,"studio",x=>`${x[0]}${x[1]?` (${usd(x[1])})`:""}`),
    sel(cfg.auto?"Press":"Promotion",cfg.promos,"promo",x=>`${x[0]}${x[1]?` (${usd(x[1])})`:""}`),
    small(`${cfg.unit&&!cfg.auto?`Needs ${need} ${cfg.unit} (you have ${s.units}). `:""}Total ${usd(cost)} · ${fmt[2]} time${fit||!g[2].length?"":" · this vibe is a stretch for the genre"}${fit&&g[2].length?" · the vibe suits the genre":""}${homeBoost(cfg,f.genre)>1?` · popular in ${life.country}`:""}`),
    once(cfg.auto?"Audition":cfg.noun==="screen"?"Release":{Musician:"Release",Author:"Publish","Content creator":"Upload"}[c.name],"rel:"+f.fmt,()=>runRelease(c.name),cfg.unit&&!cfg.auto&&s.units<need,fmt[2])));
  // growing the career
  const aux=el("input",{type:"text",maxLength:30,value:f.aux,placeholder:c.name==="Musician"?"Band or tour name":"Optional name",oninput:e=>{f.aux=e.target.value}});
  const acts=ACTS[c.name].map(([label,time,cost,minFame,run])=>once(cost?`${label} (${familyPays(cost)?"family pays":usd(cost)})`:label,"st:"+label,()=>{
    pay(cost);const text=run(s);done(text)},sp.fame<minFame||!canPay(cost),time));
  out.push(heading("Grow your career"),box(c.name==="Musician"?el("label",{},"Name for a band or tour",aux):null,row(...acts,dealAction(c.name,cfg,s))));
  if(s.band){
    const folks=s.band.ids.map(id=>life.people.find(p=>p.id===id)).filter(Boolean);
    out.push(heading(`Band: ${s.band.name}`),box(...folks.map(personCard),small(folks.length?`Band mood ${Math.round(s.bandMood??60)}%`:"Everyone has left the band."),row(
      once("Band practice","bandp",()=>{s.bandMood=clamp((s.bandMood??60)+12);life.skills.Music=clamp(life.skills.Music+3);done("Band practice went really well.")}),
      once("Split the band","bandx",()=>{s.band=null;done("I broke up the band.")},false,0))));
  }
  // catalog
  out.push(heading("Your work"),...(s.works.length?[...s.works].reverse().map(w=>box(
    el("div",{className:"item"},el("div",{},el("b",{textContent:w.title}),small(`${w.format} · ${w.genre}${cfg.auto?"":" · "+w.vibe} · age ${w.year}`)),el("b",{textContent:w.rating})),
    small(`${w.chart?`Peak #${w.chart} · `:""}${cfg.auto?"":w.listeners.toLocaleString("en-US")+" "+cfg.listeners+" · "}earned ${usd(w.earned)}`))):[box(small("Nothing released yet."))]));
  return out;
}

/* ---------- every year ---------- */
function studioYear(lines,delta){
  if(!life.studio)return;
  for(const name in life.studio){
    const cfg=cfgOf(name),s=life.studio[name];if(!cfg)continue;
    let total=0;
    for(const w of s.works)if(w.age<3){w.age++;const r=Math.round(w.rev0*[.35,.15,.06][w.age-1]*(cfg.auto?.12:1));life.money+=r;w.earned+=r;total+=r}
    if(total>0)lines.push(`My ${cfg.auto?"past roles":"catalog"} paid ${usd(total)} in ${cfg.auto?"residuals":"royalties"}.`);
    if(life.special?.name===name){
      for(const g in cfg.genres)s.scene[g]=Math.max(15,Math.min(100,heatOf(s,g)+rnd(-14,14)));
      if(life.age-s.last>2&&s.fans>0){const lost=Math.round(s.fans*.08);s.fans-=lost;if(lost>50)lines.push(`I lost ${lost.toLocaleString("en-US")} ${cfg.fans} while I was quiet.`)}
      if(s.units>0&&cfg.unit&&life.age-s.last>3){s.units=Math.max(0,s.units-1)}
      if(s.band){
        const folks=s.band.ids.map(id=>life.people.find(p=>p.id===id)).filter(Boolean);
        s.bandMood=clamp((s.bandMood??60)-8+rnd(-8,8));
        if(s.bandMood<25&&folks.length&&chance(.5)){const p=folks[0];lines.push(`${p.first} quit the band after a big fight.`);life.people.splice(life.people.indexOf(p),1);s.band.ids=s.band.ids.filter(i=>i!==p.id);delta[0]-=8;s.bandMood=45}
        if(!folks.length&&s.band){lines.push(`${s.band.name} fell apart.`);s.band=null}
      }
    }
  }
}

window.onBack=()=>{
  if($("pop")?.open){$("pop").close();return true}
  if($("done")?.open)return true;
  if(typeof closeWork==="function"&&$("sheet")&&!$("sheet").hidden){closeWork();return true}
  return false;
};
