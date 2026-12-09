/* Life: the Activities screen, jail, awards, a BitLife-style jobs list and a bigger shop. */
SHOP.push(
["Tiny cabin","Homes","leaf","green",25000,600,-.03,.08,5,18],["Townhouse","Homes","home","orange",240000,4200,-.05,.10,11,18],["Penthouse","Homes","home","purple",1800000,30000,-.06,.12,20,18],["Private island","Homes","castle","teal",40000000,900000,-.04,.08,34,18],
["Scooter","Vehicles","bike","teal",1800,150,-.14,-.06,6,16],["Pickup truck","Vehicles","truck","orange",38000,2000,-.14,-.07,10,18],["Caravan","Vehicles","truck","green",45000,1500,-.12,-.05,9,18],["Classic car","Vehicles","car","gold",90000,3000,-.02,.10,16,18],["Helicopter","Vehicles","plane","purple",4500000,250000,-.09,-.02,25,18],
["Headphones","Things","note","slate",300,0,-.3,-.15,4,8],["Drone","Things","camera","teal",900,0,-.3,-.12,5,12],["Piano","Things","note","brown",9000,100,-.06,0,7,8],["Sneaker collection","Things","bag","red",3000,0,-.08,.2,6,12],["Gaming PC","Things","game","blue",2500,0,-.3,-.15,8,10],
["Wine collection","Things","gift","purple",20000,300,-.01,.12,7,21],["Trading cards","Things","gift","orange",1500,0,-.12,.3,5,8],["Telescope","Things","camera","indigo",1200,0,-.1,0,5,8],["Home gym","Things","gym","green",2500,0,-.2,-.08,6,14],["Aquarium","Things","fish","teal",1800,200,-.2,-.05,6,8],["Sculpture","Things","brush","gold",60000,300,-.1,.2,9,18],["Jewellery set","Things","ring","pink",30000,0,-.04,.09,7,18]);
FUNDS.push(["Bonds","bank","slate",.0,.06,"Slow and fairly safe"],["Tech stocks","chart","blue",-.3,.5,"Big swings"],["Real estate trust","home","orange",-.1,.16,"Steady with some bumps"]);

/* ---------- life state ---------- */
const lifeX=()=>{life.jail??=0;life.awards??={};life.stats_??={};life.gambled??=0;life.moves??=0;life.heir??=0};
const AW=[ // id, title, text, test
["rich1","Millionaire","Be worth $1,000,000",()=>netWorth()>=1e6],["rich2","Billionaire","Be worth $1,000,000,000",()=>netWorth()>=1e9],["old","Centenarian","Live to 100",()=>life.age>=100],
["grad","Graduate","Finish a degree",()=>life.degrees.length>0],["doc","Scholar","Earn 3 degrees",()=>life.degrees.length>=3],["famous","Famous","Reach 80 fame",()=>(life.special?.fame||0)>=80],
["owner","Boss","Own a business",()=>life.biz.length>0],["house","Landlord","Own 3 homes",()=>life.assets.filter(x=>priceOf(x.name)[1]==="Homes").length>=3],["garage","Car guy","Own 3 vehicles",()=>life.assets.filter(x=>priceOf(x.name)[1]==="Vehicles").length>=3],
["lucky","Lucky day","Win the lottery",()=>!!life.stats_.lottery],["con","Convict","Go to prison",()=>!!life.stats_.jailed],["abroad","Citizen of the world","Move to another country",()=>life.moves>0],
["gambler","High roller","Win $100,000 at the casino",()=>!!life.stats_.bigwin],["fam","Family person","Have a child",()=>life.people.some(p=>p.role==="child")],["wed","Married","Get married",()=>life.people.some(p=>p.role==="spouse")],
["zen","Zen","Meditate 5 times in one life",()=>(life.stats_.zen||0)>=5],["help","Do-gooder","Donate to charity 3 times",()=>(life.stats_.gave||0)>=3],["artist","Released","Release your own work",()=>Object.values(life.studio||{}).some(s=>s.works.length>0)]];
function awardCheck(){
  lifeX();let all={};try{all=JSON.parse(localStorage.getItem("siclef.awards")||"{}")}catch(e){}
  const fresh=[];for(const [id,t,,test] of AW){let ok=false;try{ok=!!test()}catch(e){}if(ok&&!life.awards[id]){life.awards[id]=life.age;if(!all[id])fresh.push(t);all[id]=1}}
  try{localStorage.setItem("siclef.awards",JSON.stringify(all))}catch(e){}
  return fresh;
}

/* ---------- consequences ---------- */
const hitJail=(years,why)=>{
  life.jail=years;life.stats_.jailed=1;life.record.crimes++;
  if(life.job){life.job=null}
  life.stress=clamp(life.stress+20);bump(0,-18);
  popArt=tile("siren","red","art big");
  done(`I was caught ${why} and sentenced to ${years} year${years>1?"s":""} in prison.`);
};
function lifeYear(lines,delta){
  lifeX();
  if(life.jail>0){
    life.jail--;delta[0]-=4;life.stress=clamp(life.stress+6);
    lines.push(life.jail>0?`I spent another year in prison. ${life.jail} to go.`:"I was released from prison and I am free again.");
    life.pop=clamp(life.pop-2);
  }
  const fresh=awardCheck();for(const t of fresh)lines.push(`New ribbon: ${t}.`);
}
// nothing but prison life while locked up
const _hire=hire;hire=function(...a){if(life.jail)return done("Nobody hires someone who is still in prison.");return _hire(...a)};

/* ---------- activities ---------- */
let actTab="Body",lastRisk=null;
const ACT_TABS=["Body","Fun","Money","Crime","Life","Ribbons"];
const rowAct=(g,t,title,sub,btn)=>el("div",{className:"item"},el("div",{className:"named"},artNode(tile(g,t)),el("div",{},el("b",{textContent:title}),small(sub))),btn);
const price=c=>familyPays(c)?"family pays":usd(c);
const act=(g,t,label,sub,cost,min,run,extraOff)=>{
  const a=life.age;
  return rowAct(g,t,label,`${sub}${cost?` · ${price(cost)}`:""}${a<min?` · from age ${min}`:""}`,
    once("Do it","act:"+label,()=>{popArt=tile(g,t,"art big");pay(cost);run()},a<min||!canPay(cost)||life.jail>0||!!extraOff));
};
const luckPlay=(bet,p,mult)=>{ // casino-style bet
  life.gambled++;
  if(chance(p)){const w=Math.round(bet*mult);life.money+=w-bet*0;if(w>=100000)life.stats_.bigwin=1;return w}
  return 0;
};
function casino(label,g,t,bets,p,mult,flavour){
  return rowAct(g,t,label,flavour,el("span",{className:"actions"},...bets.map(b=>once("Bet "+usd(b),"act:"+label+b,()=>{
    pay(b);const w=luckPlay(b,p,mult);
    if(w){bump(0,6);done(`I bet ${usd(b)} on ${label.toLowerCase()} and won ${usd(w)}!`)}
    else{bump(0,-4);life.stress=clamp(life.stress+4);done(`I bet ${usd(b)} on ${label.toLowerCase()} and lost it all.`)}
  },life.age<18||life.money<b||life.jail>0,1))));
}
// crime: [label, glyph, min age, success chance, reward lo, reward hi, jail years if caught, fine, flavour]
const CRIMES=[["Shoplift","bag",12,.7,20,300,0,200,"Grab something and walk out"],["Pickpocket tourists","people",14,.6,60,900,0,400,"Fast hands"],["Steal a car","car",16,.45,2000,9000,2,3000,"Risky, but it pays"],["Burgle a house","home",17,.5,1500,20000,3,5000,"Someone might be home"],["Hack bank accounts","code",18,.35,5000,90000,4,20000,"Needs real Computing skill"],["Run an online scam","phone",18,.5,2000,50000,3,10000,"Fool people with a message"],["Rob a bank","bank",18,.22,60000,600000,10,50000,"The big one"],["Street fight","gym",14,.6,0,0,0,300,"Settle it with fists"]];
function crimeRow([label,g,t,p,lo,hi,yrs,fine,flavour]){
  const skill=label.startsWith("Hack")?life.skills.Computing/200:0,mine=Math.min(.9,p+skill+(life.luck-50)/500+life.stats[2]/600-life.record.crimes*.02);
  return rowAct(g,"red",label,`${flavour} · ${Math.round(mine*100)}% to get away with it`,once("Do it","crime:"+label,()=>{
    popArt=tile(g,"red","art big");
    if(label==="Street fight"){
      if(chance(.55+life.stats[1]/300)){bump(0,4);apply({p:3});done("I won a street fight and people noticed.")}
      else{bump(1,-14);bump(0,-6);done("I lost a street fight and ended up hurt.")}return;
    }
    if(chance(mine)){const m=Math.round(rnd(lo,hi));life.money+=m;bump(0,3);life.stress=clamp(life.stress+10);done(`I got away with it: ${label.toLowerCase()}. It brought in ${usd(m)}.`)}
    else if(yrs&&life.age>=18){hitJail(yrs+(Math.random()*2|0),`trying to ${label.toLowerCase()}`)}
    else{const f=Math.min(life.money,fine);life.money-=f;life.record.crimes++;apply({p:-8,h:-8});warn(1);done(`I was caught trying to ${label.toLowerCase()}. I paid ${usd(f)} and my parents were told.`)}
  },life.age<t||life.jail>0));
}
function moveAbroad(){
  const names=Object.keys(C).filter(c=>c!==life.country),cost=4000;
  const pickC=el("select",{id:"mvc"},...names.map(n=>new Option((FLAGS[n]||"")+" "+n,n)));
  return rowAct("plane","blue","Move abroad",`Start fresh in a new country · ${usd(cost)}${life.age<18?" · adults only":""}`,el("span",{className:"actions"},pickC,once("Go","act:move",()=>{
    const to=pickC.value;pay(cost);life.country=to;life.moves++;
    life.people.forEach(p=>{if(["friend","classmate","coworker","boss","teacher"].includes(p.role)){p.rel=Math.max(10,p.rel-35)}});
    bump(0,6);life.stress=clamp(life.stress+12);done(`I moved to ${to}. I miss my friends already, but everything is new.`)},life.age<18||life.money<cost||life.jail>0)));
}
function prisonView(){
  const out=[box(el("b",{textContent:`In prison · ${life.jail} year${life.jail>1?"s":""} left`}),small("You cannot work or travel. You can still look after yourself."))];
  out.push(heading("Inside"),box(
    rowAct("gym","red","Work out in the yard","Stay strong",once("Do it","pj:gym",()=>{bump(1,5);life.stress=clamp(life.stress-6);done("I worked out in the prison yard.")})),
    rowAct("book","indigo","Study in the library","Smarts and a better record",once("Do it","pj:study",()=>{bump(2,3);life.skills.Languages=clamp((life.skills.Languages||0)+2);done("I studied in the prison library.")})),
    rowAct("people","slate","Keep your head down","Avoid trouble",once("Do it","pj:calm",()=>{life.stress=clamp(life.stress-12);done("I kept my head down and stayed out of trouble.")})),
    rowAct("warn","red","Try to escape","Very risky",free("Try it",()=>{
      if(chance(.07)){life.jail=0;life.record.crimes++;life.pop=clamp(life.pop-15);done("I escaped! Now I am on the run.")}
      else{life.jail+=3;bump(1,-12);bump(0,-10);done("My escape attempt failed. I got 3 more years.")}}))));
  return out;
}
function actsView(){
  lifeX();
  if(life.jail>0)return prisonView();
  const a=life.age,out=[];
  if(actTab==="Body")out.push(
    act("brain","indigo","Meditate","Calm your mind",0,6,()=>{life.stats_.zen=(life.stats_.zen||0)+1;life.stress=clamp(life.stress-18);bump(0,4);done("I meditated and felt calm.")}),
    act("gym","red","Go to the gym","Health and looks",life.age<18?0:450,12,()=>{bump(1,5);bump(3,2);life.stress=clamp(life.stress-5);done("I had a great workout.")}),
    act("cross","red","See a doctor","A check-up",200,0,()=>{bump(1,life.stats[1]<70?10:4);done("The doctor checked me over and I feel healthier.")}),
    act("tooth","blue","Visit the dentist","Looks and health",150,6,()=>{bump(3,3);bump(1,2);done("My teeth are in good shape.")}),
    act("heart","pink","See a therapist","Talk about it",180,10,()=>{bump(0,8);life.stress=clamp(life.stress-25);done("Therapy helped me understand myself.")}),
    act("leaf","green","Eat clean","A healthy diet for a year",600,10,()=>{bump(1,5);bump(3,2);done("I ate clean all year and feel lighter.")}),
    act("cut","pink","Get a new look","Hair and style",120,10,()=>{bump(3,4);bump(0,3);apply({p:3});done("My new look turned some heads.")}),
    act("pill","purple","Plastic surgery","Big change, small risk",9000,18,()=>{if(chance(.1)){bump(3,-12);bump(1,-8);done("The surgery went wrong and I look worse than before.")}else{bump(3,14);bump(0,6);done("The surgery went well and I love how I look.")}}));
  if(actTab==="Fun"){
    out.push(
      act("gift","orange","Go to a party","Meet people",100,13,()=>{const q=person("friend",Math.max(14,a+between(-3,4)),{rel:between(45,60)});bump(0,6);apply({p:4});life.stress=clamp(life.stress-6);if(chance(.12)){bump(1,-6);done(`I partied too hard. I met ${q.first} though.`)}else done(`I went to a party and met ${q.first}.`)}),
      act("note","pink","Go to a concert","Live music",120,10,()=>{bump(0,8);life.stress=clamp(life.stress-10);done("The concert was unforgettable.")}),
      act("video","red","Watch a film","Cinema night",25,5,()=>{bump(0,4);done("I watched a great film.")}),
      act("home","teal","Spa day","Unwind",300,16,()=>{life.stress=clamp(life.stress-30);bump(3,2);bump(0,5);done("A spa day melted my stress away.")}),
      act("plane","blue","Weekend trip","Somewhere nearby",700,10,()=>{bump(0,9);life.stress=clamp(life.stress-12);done("I took a lovely weekend trip.")}),
      act("plane","indigo","Holiday overseas","A proper holiday",4500,12,()=>{bump(0,14);life.stress=clamp(life.stress-25);bump(2,2);done("A holiday overseas was just what I needed.")}),
      act("boat","teal","Luxury cruise","Pure indulgence",16000,18,()=>{bump(0,20);life.stress=clamp(life.stress-35);apply({p:3});done("I spent a week on a luxury cruise.")}),
      act("game","purple","Game night","With friends",0,6,()=>{bump(0,5);life.pop=clamp(life.pop+1);done("We had a great game night.")}));
    out.push(heading("Gambling"),box(
      rowAct("coin","gold","Lottery ticket","Costs $10. Jackpot odds are tiny",once("Buy","act:lottery",()=>{
        pay(10);const r=Math.random();
        if(r<.00005*(1+(life.luck-50)/200)*100){const w=rnd(2e6,30e6)|0;life.money+=w;life.stats_.lottery=1;done(`I won the lottery! ${usd(w)}!`)}
        else if(r<.04){const w=rnd(200,5000)|0;life.money+=w;done(`My lottery ticket won ${usd(w)}.`)}else done("My lottery ticket did not win.")},a<18||life.money<10||life.jail>0)),
      casino("Blackjack","game","slate",[100,1000,10000],.47,2,"Almost even odds"),
      casino("Roulette","coin","red",[100,1000,10000],.19,5,"Pick a number. Big pay-out"),
      casino("Horse race","paw","brown",[100,1000],.3,3.2,"Back a favourite"),
      small("The house always wins in the long run.")));
  }
  if(actTab==="Money"){
    const cap=Math.max(20000,(life.job?life.job.pay*4:0)+netWorth()*.5);
    out.push(box(el("b",{textContent:`Debt ${usd(life.debt)}`}),small(`The bank would lend you up to ${usd(Math.max(0,cap-life.debt))} more. Loans grow 5% a year.`),row(
      ...[1000,10000,100000].map(n=>free("Borrow "+usd(n),()=>{life.money+=n;life.debt+=n;done(`I borrowed ${usd(n)} from the bank.`)},a<18||life.debt+n>cap)),
      free("Repay all",()=>{const n=Math.min(life.money,life.debt);life.money-=n;life.debt-=n;done(`I repaid ${usd(n)} of my debt.`)},!life.debt||!life.money))));
    out.push(
      act("heart","pink","Donate to charity","Give $500",500,14,()=>{life.stats_.gave=(life.stats_.gave||0)+1;bump(0,8);apply({p:4});done("I donated $500 to charity and felt good about it.")}),
      act("people","teal","Volunteer","Give your time",0,10,()=>{bump(0,6);bump(2,1);apply({p:5});done("I volunteered at a local shelter.")}),
      act("bank","slate","Do your taxes yourself","Avoid fines",0,18,()=>{life.stress=clamp(life.stress+6);bump(2,1);done("I did my taxes carefully and everything was in order.")}),
      rowAct("gift","orange","Look in the attic",life.heir?"You already looked":"You might find a family heirloom",once("Search","act:heir",()=>{
        life.heir=1;const v=rnd(50,60000)|0,r=Math.random();
        if(r<.15)done("I searched the attic and found nothing but dust.");
        else{popArt=tile("watch","gold","art big");life.money+=Math.round(v*.5);bump(0,5);done(`I found an old heirloom in the attic and sold it for ${usd(v*.5)}.`)}},!!life.heir||a<14)));
  }
  if(actTab==="Crime"){
    out.push(box(small(life.record.crimes?`You have ${life.record.crimes} offence${life.record.crimes>1?"s":""} on your record. Employers and public life notice.`:"Crime can pay, but prison takes years from your life.")));
    out.push(...CRIMES.map(crimeRow));
  }
  if(actTab==="Life"){
    out.push(moveAbroad());
    out.push(
      act("book","purple","Learn a language","Languages +6",300,8,()=>{apply({sk:{Languages:6},s:2});done("I worked on my languages all year.")}),
      act("note","brown","Take up a hobby","Music, art or sport",250,6,()=>{const k=any(["Music","Art","Sport"]);life.skills[k]=clamp((life.skills[k]||0)+7);bump(0,4);done(`I took up a hobby and got better at ${k.toLowerCase()}.`)}),
      act("leaf","green","Go camping","Fresh air",150,6,()=>{life.stress=clamp(life.stress-15);bump(0,6);bump(1,2);done("I went camping and slept under the stars.")}),
      act("brain","gold","Visit a fortune teller","Is it fate?",60,14,()=>{if(chance(.5)){bump(0,6);done("The fortune teller said great things lie ahead.")}else{bump(0,-3);done("The fortune teller warned me about a bad year.")}}));
  }
  if(actTab==="Ribbons"){
    lifeX();awardCheck();let all={};try{all=JSON.parse(localStorage.getItem("siclef.awards")||"{}")}catch(e){}
    out.push(box(el("b",{textContent:`${Object.keys(all).length} of ${AW.length} ribbons earned`}),small("Ribbons are kept across every life you play.")));
    out.push(...AW.map(([id,t,txt])=>rowAct(all[id]?"star":"shield",all[id]?"gold":"slate",t,txt,el("small",{textContent:all[id]?"Earned":"Locked"}))));
  }
  return out;
}
function drawActs(){
  lifeX();const top=$("sbody").scrollTop,left=timeLeft(),total=budget();
  $("sTitle").textContent="Activities";$("sSub").textContent=life.jail?"Serving a sentence":(life.record.crimes?`${life.record.crimes} offences on record`:"Things to do this year");
  const stress=meter("Stress",life.stress);if(life.stress>=65)stress.classList.add("bad");
  $("vitals").replaceChildren(el("div",{},el("b",{textContent:left?"Time left this year":"No time left. Age up."}),el("div",{className:"dots"},...Array.from({length:total},(_,i)=>el("i",{className:i<left?"on":""})))),stress);
  $("stabs").replaceChildren(...ACT_TABS.map(n=>{const b=plain(n,()=>{actTab=n;drawSheet();$("sbody").scrollTop=0});b.setAttribute("aria-current",n===actTab);return b}));
  $("sbody").replaceChildren(...actsView());$("sbody").scrollTop=top;
}
const _ds=drawSheet;drawSheet=function(){screenName==="acts"?drawActs():_ds()};
DOCK.push("acts");
$("acts").onclick=()=>{if(life.dead){ended();return}if(screenName==="acts"&&!$("sheet").hidden){closeWork();return}actTab="Body";showScreen("acts")};

/* ---------- renovate homes ---------- */
const _av=assetsView;assetsView=function(){
  const out=_av();
  if(atab!=="Mine")return out;
  life.assets.forEach((x,i)=>{
    const p=priceOf(x.name);if(!p||p[1]!=="Homes")return;
    const cost=Math.round(p[4]*.06);
    out.push(box(el("b",{textContent:`Renovate ${p[0]}`}),small(`${usd(cost)} · adds about 10% to its value`),row(
      once("Renovate","reno:"+i,()=>{pay(cost);x.value=Math.round(x.value*1.1);x.cond=100;popArt=tile(p[2],p[3],"art big");apply({h:4});done(`I renovated my ${p[0].toLowerCase()}. It is worth more now.`)},life.money<cost||x.cond>95))));
  });
  return out;
};

/* ---------- jobs, BitLife style ---------- */
let jobFilter="All",jobPick=null;
const jobArt=k=>ART_OF[k]||["case","indigo"];
function jobList(){
  const a=life.age,list=[];
  if(a>=10)for(const [n,min,lo,hi] of GIGS)list.push({kind:"Gig",title:n,field:"Odd job",pay:`${usd(lo)} to ${usd(hi)}`,sort:(lo+hi)/2,miss:a<min?"From age "+min:"",key:"gig:"+n,art:jobArt(n),gig:[lo,hi]});
  if(a>=12&&a<65)for(const [n,money,min,s] of PART)list.push({kind:"Part-time",title:n,field:"Part-time",pay:usd(money)+" a year",sort:money,miss:lacking({age:min,s}),key:"job:"+n,art:jobArt(n),money});
  if(a>=18&&a<65)for(const t of TRACKS){
    const x=life.xp[t[0]]||0,rank=x>=8?Math.min(2,t[2].length-1):x>=4?1:0,[title,money]=t[2][rank];
    const miss=life.uni?"Finish your studies first":life.record.crimes&&CLEAN.includes(t[0])?"Your record rules this out":lacking(t[1]);
    list.push({kind:"Career",title,field:t[0],pay:usd(money)+" a year",sort:money,miss,key:"track:"+t[0],art:jobArt(t[0]),track:t,rank,ladder:t[2],req:t[1]});
  }
  return list;
}
function jobDetail(j){
  const a=life.art??0,[g,t]=j.art,cur=life.job;
  const out=[el("button",{className:"pill",type:"button",textContent:"Back",onclick:()=>{jobPick=null;drawSheet()}})];
  const lines=[small(`${j.kind} · ${j.field}`),small(`Pay ${j.pay}`)];
  if(j.ladder)lines.push(small("Ladder: "+j.ladder.map(r=>r[0]+" ("+usd(r[1])+")").join(" → ")));
  if(j.miss)lines.push(small("Locked: "+j.miss));
  const same=cur&&(cur.title===j.title||cur.field===j.field&&j.kind==="Career");
  const btn=once(same?"You have this job":j.kind==="Gig"?"Do it":"Apply",j.key,()=>{
    if(j.kind==="Gig"){const [lo,hi]=j.gig;if(chance(.18)){bump(0,-7);return done(`${j.title}: it went wrong and I earned nothing.`)}const m=Math.round(rnd(lo,hi));life.money+=m;return done(`${j.title}: I earned ${usd(m)}.`)}
    if(j.kind==="Part-time"){if(chance(.75-penalty()))hire(null,0,j.title,j.money,true);else done(`I applied to be ${j.title.toLowerCase()} but was not hired.`);return}
    const [q,...as]=INTERVIEW[Math.random()*INTERVIEW.length|0];
    interview={q,t:j.track,rank:j.rank,opts:[[as[0],.85],[as[1],.4],[as[2],.25]].sort(()=>Math.random()-.5)};jobPick=null;drawSheet();$("sbody").scrollTop=0;
  },!!j.miss||same||life.jail>0);
  out.push(box(el("div",{className:"named"},artNode(tile(g,t,"art big")),el("div",{},el("b",{textContent:j.title}),small(j.field))),...lines,btn));
  return out;
}
const _jt=jobsTab;
function jobsTab2(){
  if(interview||life.jail)return life.jail?[box(small("You are in prison. Nobody will hire you until you are out."))]:_jt();
  if(jobPick){const j=jobList().find(x=>x.key===jobPick);if(j)return jobDetail(j);jobPick=null}
  const base=_jt(),out=[];
  if(life.job)out.push(base[0],base[1]);
  const list=jobList();
  out.push(heading("Find a job"));
  out.push(el("div",{className:"chips"},...["All","Career","Part-time","Gig"].map(f=>{const b=plain(f==="Gig"?"Gigs":f==="Career"?"Careers":f,()=>{jobFilter=f;drawSheet()},false,jobFilter===f?"primary":"");return b})));
  const shown=list.filter(j=>jobFilter==="All"||j.kind===jobFilter).sort((x,y)=>!!x.miss-!!y.miss||y.sort-x.sort);
  if(!shown.length)out.push(box(small(life.age<10?"Odd jobs open at age 10.":life.age>=65?"You are past retirement age. Gigs and your own businesses are still open.":"Nothing here yet.")));
  out.push(...shown.map(j=>{
    const [g,t]=j.art,row_=el("button",{type:"button",className:"jobrow"+(j.miss?" locked":""),onclick:()=>{jobPick=j.key;drawSheet();$("sbody").scrollTop=0}},
      artNode(tile(g,j.miss?"slate":t)),el("span",{className:"jr"},el("b",{textContent:j.title}),el("small",{textContent:j.miss?j.miss:`${j.field} · ${j.pay}`})),el("span",{className:"chev",textContent:"›"}));
    return row_;
  }));
  return out;
}
TABS.Jobs=jobsTab2;
const _ob=window.onBack;
window.onBack=()=>{if(jobPick&&!$("sheet").hidden){jobPick=null;drawSheet();return true}return _ob?_ob():false};
const _st=studioYear;
