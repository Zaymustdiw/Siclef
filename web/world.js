/* People and property: endless generated characters, relationships, pets and assets. */
const MORE={ // extra names per country: male, female, family
"Bangladesh":["Mahin,Nayeem,Fahim,Shakil,Imran,Rafi,Sajid,Tamim,Zubair,Ashik,Rifat,Shuvo,Nafis,Adnan,Mehedi,Sakib","Sadia,Tasnim,Jannat,Sumaiya,Raisa,Anika,Mim,Faria,Lamia,Nabila,Samiha,Rupa,Ishrat,Afia,Priota,Sharmin","Islam,Karim,Sarkar,Miah,Haque,Uddin,Alam,Talukder,Bhuiyan,Mridha,Khan,Siddique"],
"India":["Aditya,Karan,Nikhil,Rahul,Siddharth,Varun,Ishaan,Kabir,Dev,Yash,Aryan,Manish","Diya,Kavya,Neha,Pooja,Riya,Sneha,Tara,Aditi,Lakshmi,Nisha,Shreya,Tanvi","Gupta,Singh,Reddy,Nair,Mehta,Banerjee,Rao,Kapoor,Joshi,Chatterjee"],
"Pakistan":["Ahmed,Danish,Faisal,Hassan,Imran,Saad,Zain,Arslan,Taha,Waleed","Amna,Fatima,Iqra,Maham,Noor,Rabia,Sadia,Hafsa,Mehwish,Laiba","Sheikh,Raza,Siddiqui,Chaudhry,Mirza,Shah,Abbasi,Awan"],
"United States":["Liam,Jacob,Logan,Caleb,Tyler,Dylan,Wyatt,Isaiah,Mateo,Aiden,Carter,Miles","Madison,Abigail,Harper,Grace,Zoey,Nora,Layla,Riley,Aaliyah,Stella,Hazel,Skylar","Williams,Brown,Davis,Rodriguez,Wilson,Anderson,Thomas,Moore,Lee,Walker,Young,Nguyen"],
"United Kingdom":["Alfie,Charlie,Thomas,Oscar,Leo,Archie,Freddie,Callum,Rhys,Ewan","Olivia,Ella,Lily,Evie,Daisy,Rosie,Imogen,Sienna,Niamh,Megan","Davies,Thomas,Roberts,Walker,Wright,Hughes,Green,Hall,Wood,Patel"],
"Canada":["Noah,William,Jacob,Felix,Ethan,Logan,Nathan,Samuel,Mathis,Hudson","Olivia,Emma,Florence,Chloé,Abigail,Nora,Zoé,Ellie,Rosalie,Ava","Gagnon,Brown,Wilson,Côté,Bouchard,Smith,MacDonald,Gauthier,Singh,Li"],
"Brazil":["Arthur,Gabriel,Heitor,Lucas,Matheus,Bernardo,Enzo,Gustavo,Felipe,Caio","Julia,Sophia,Valentina,Manuela,Giovanna,Isabela,Mariana,Livia,Cecília,Larissa","Pereira,Lima,Ferreira,Costa,Almeida,Ribeiro,Carvalho,Gomes,Martins,Rocha"],
"Germany":["Ben,Elias,Noah,Finn,Luca,Maximilian,Moritz,Niklas,Tim,Anton","Emma,Sophia,Marie,Lea,Emilia,Ida,Frieda,Johanna,Lotte,Greta","Schneider,Fischer,Wagner,Schulz,Hoffmann,Koch,Richter,Klein,Wolf,Neumann"],
"France":["Gabriel,Léo,Raphaël,Arthur,Adam,Lucas,Théo,Maël,Noé,Sacha","Emma,Jade,Alice,Chloé,Léa,Zoé,Lina,Rose,Anaïs,Juliette","Robert,Richard,Petit,Durand,Leroy,Simon,Laurent,Lefebvre,Garnier,Faure"],
"Nigeria":["Chidi,Femi,Obinna,Segun,Musa,Yusuf,Ikenna,Damilola,Uche,Sani","Chioma,Bisi,Zainab,Ifeoma,Yetunde,Halima,Nneka,Temitope,Amara,Hadiza","Okeke,Balogun,Abubakar,Nwosu,Ogunleye,Mohammed,Obi,Adebayo,Chukwu,Lawal"],
"Egypt":["Ahmed,Mahmoud,Adham,Seif,Hamza,Yassin,Khaled,Tarek,Amr,Ziad","Habiba,Malak,Jana,Rana,Yasmin,Menna,Dina,Hana,Laila,Shahd","Ali,Said,Abdallah,Mostafa,Salem,Nasser,Gamal,Farouk,Ramadan,Saleh"],
"Japan":["Riku,Kaito,Hiroto,Souta,Yamato,Daiki,Takumi,Itsuki,Haru,Kenta","Rin,Mei,Akari,Himari,Koharu,Mio,Nanami,Riko,Honoka,Ayaka","Takahashi,Ito,Nakamura,Kobayashi,Yamamoto,Kato,Yoshida,Yamada,Sasaki,Mori"],
"South Korea":["Jihun,Hyunwoo,Junseo,Yejun,Siwoo,Minho,Taeyang,Woojin,Seungmin,Donghyun","Jimin,Soyeon,Yerin,Chaewon,Minseo,Hyejin,Nayeon,Eunji,Subin,Dahyun","Jung,Kang,Cho,Yoon,Jang,Lim,Han,Shin,Kwon,Song"],
"Mexico":["Sebastián,Leonardo,Daniel,Alejandro,Ángel,Gael,Iker,Rodrigo,Bruno,Javier","Camila,Renata,María,Fernanda,Daniela,Victoria,Natalia,Paula,Andrea,Lucía","González,Rodríguez,Pérez,Sánchez,Ramírez,Torres,Flores,Rivera,Gómez,Díaz"],
"Australia":["Oliver,Henry,Jack,Hudson,Charlie,Leo,Mason,Xavier,Flynn,Jasper","Charlotte,Amelia,Isla,Mia,Grace,Ivy,Harper,Sienna,Billie,Poppy","Smith,Brown,Nguyen,Taylor,Wilson,Anderson,Martin,Thompson,White,Ryan"]};
const TRAITS=["cheerful","shy","funny","bossy","kind","moody","clever","lazy","ambitious","gossipy","loyal","competitive","generous","sarcastic","calm","dramatic"];
const OCCUPATIONS=["teacher","nurse","driver","shopkeeper","engineer","chef","accountant","farmer","doctor","designer","electrician","police officer","writer","tailor","architect","banker"];
const ROLE={mother:"Mother",father:"Father",sibling:"Sibling",child:"Child",partner:"Partner",spouse:"Spouse",friend:"Friend",classmate:"Classmate",teacher:"Teacher",coworker:"Coworker",boss:"Boss",ex:"Ex",pet:"Pet"};
const FAMILY_ROLES=["mother","father","sibling","child"];
const between=(a,b)=>a+(Math.random()*(b-a+1)|0);
const any=a=>a[Math.random()*a.length|0];
const names=(country,i)=>[...C[country][i===2?3:i+1].split(","),...MORE[country][i].split(",")];

// makes a brand new person; names rarely repeat within one life
function person(role,age,opt={}){
  const g=opt.g||(Math.random()<.5?"m":"f");
  const country=Math.random()<.08&&!FAMILY_ROLES.includes(role)?any(Object.keys(C)):life.country;
  let first,last;
  for(let i=0;i<12;i++){
    first=any(names(country,g==="m"?0:1));last=opt.last||any(names(country,2));
    if(!life.people.some(p=>p.first===first&&p.last===last))break;
  }
  const p={id:++life.nextId,seed:(Math.random()*2**31|0)+1,g,first,last,age,role,rel:opt.rel??between(35,65),trait:any(TRAITS),skin:opt.skin??skinFor(country),
    smarts:between(15,98),looks:between(15,98),alive:true,group:opt.group||null,job:age>=22&&age<65?any(OCCUPATIONS):null};
  life.people.push(p);return p;
}
const full=p=>p.role==="pet"?p.first:p.first+" "+p.last;
const kin=p=>p.role==="sibling"?(p.g==="m"?"Brother":"Sister"):p.role==="child"?(p.g==="m"?"Son":"Daughter"):p.role==="spouse"?(p.g==="m"?"Husband":"Wife"):p.role==="partner"?(p.g==="m"?"Boyfriend":"Girlfriend"):ROLE[p.role];
const portrait=p=>p.role==="pet"?tile(p.kind[1],p.kind[2],"art big"):face(p.seed,p.g,p.age,p.skin,p.rel);

function makeFamily(){
  const lastName=life.name.split(" ").pop();
  const mum=between(19,38),dad=mum+between(-2,8);
  person("mother",mum,{g:"f",last:lastName,skin:life.skin,rel:between(60,95)});
  person("father",dad,{g:"m",last:lastName,skin:life.skin,rel:between(55,95)});
  for(let i=life.sibCount??any([0,0,1,1,1,2,3]);i>0;i--)person("sibling",between(1,10),{last:lastName,skin:life.skin,rel:between(40,85)});
}
// keeps classmates and coworkers matching where you are now
function sync(){
  const a=life.age;
  const school=a>=6&&a<11?"Primary school":a>=11&&a<16&&life.cert?"Secondary school":a>=16&&a<18&&life.cert?"Sixth form":life.uni?life.uni.name:null;
  const work=life.job?`${life.job.field||life.job.title}`:null;
  const leave=(roles,keep)=>{life.people=life.people.filter(p=>!(roles.includes(p.role)&&p.group!==keep))};
  leave(["classmate","teacher"],school);
  leave(["coworker","boss"],work);
  if(school&&!life.people.some(p=>p.group===school&&p.role==="classmate")){
    const grown=!!life.uni;
    for(let i=between(7,11);i>0;i--)person("classmate",grown?Math.max(18,a+between(-1,3)):a+between(0,1),{group:school});
    for(let i=grown?2:3;i>0;i--)person("teacher",between(26,60),{group:school});
  }
  if(work&&!life.people.some(p=>p.group===work&&(p.role==="coworker"||p.role==="boss"))){
    const young=a<18;
    for(let i=between(4,7);i>0;i--)person("coworker",young?between(16,24):between(19,62),{group:work});
    person("boss",between(30,60),{group:work,rel:Math.round(life.job.boss??50)});
  }
  const boss=life.people.find(p=>p.role==="boss");
  if(boss&&life.job)boss.rel=Math.round(life.job.boss??50);
}
function setRel(p,d){
  p.rel=clamp(p.rel+d);
  if(p.role==="boss"&&life.job)life.job.boss=p.rel;
}

/* ---------- one year passes for everyone ---------- */
// [name, glyph, colour, price, yearly upkeep, minimum age]
const PETS=[["Goldfish","fish","orange",20,20,6],["Rabbit","paw","slate",80,150,6],["Cat","paw","orange",200,300,8],["Parrot","leaf","green",600,250,12],["Dog","paw","brown",700,600,10],["Horse","paw","purple",8000,3000,16]];
function worldYear(age,lines,delta){
  life.social=0;
  life.people.forEach(p=>{p.age++;p.done={}});
  for(const p of [...life.people]){
    const drop=()=>life.people.splice(life.people.indexOf(p),1);
    const who=p.role==="pet"?`My ${p.kind[0].toLowerCase()}, ${p.first},`:`My ${kin(p).toLowerCase()}, ${p.first},`;
    const lifespan=p.role==="pet"?{Goldfish:5,Rabbit:9,Cat:15,Parrot:30,Dog:13,Horse:27}[p.kind[0]]:72;
    if(p.age>lifespan&&Math.random()<(p.age-lifespan)/(p.role==="pet"?6:60)){
      lines.push(`${who} passed away at ${p.age}.`);
      delta[0]-=Math.round(p.rel/(FAMILY_ROLES.includes(p.role)||p.role==="spouse"?4:7));
      if(["mother","father","spouse"].includes(p.role)){
        const gift=Math.round(({"Struggling":500,"Working class":4000,"Middle class":25000,"Wealthy":200000,"Filthy rich":3000000}[life.family])*(.3+p.rel/100));
        life.money+=gift;lines.push(`I inherited ${usd(gift)}.`);
      }
      drop();continue;
    }
    if(p.role==="classmate"||p.role==="teacher")continue;
    if(p.role==="coworker"&&Math.random()<.08){lines.push(`My coworker ${p.first} left the company.`);drop();continue}
    if(p.role!=="ex"&&p.role!=="coworker"&&p.role!=="boss")p.rel=clamp(p.rel-(FAMILY_ROLES.includes(p.role)?3:p.role==="pet"?6:7)+between(-2,2));
    if(p.role==="friend"&&p.rel<15){lines.push(`${p.first} and I drifted apart.`);drop();continue}
    if((p.role==="partner"||p.role==="spouse")&&p.rel<22&&Math.random()<.7){
      lines.push(`${p.first} ${p.role==="spouse"?"divorced me":"broke up with me"}.`);delta[0]-=18;
      if(p.role==="spouse"){const half=Math.round(life.money*.4);life.money-=half;if(half)lines.push(`The divorce cost me ${usd(half)}.`)}
      p.role="ex";p.rel=15;continue;
    }
    if(p.age===22&&!p.job)p.job=any(OCCUPATIONS);
    if(p.age===65)p.job=null;
    if(p.role==="child"){
      if(p.age<18){const cost=Math.min(life.money,3000);life.money-=cost;if(cost<3000){life.debt+=3000-cost}}
      if(p.age===18)lines.push(`My ${kin(p).toLowerCase()} ${p.first} became an adult.`);
    }
    if(["sibling","child","friend"].includes(p.role)&&p.age>=22&&p.age<45&&Math.random()<.025)lines.push(`${p.first} got married.`);
  }
  if(age<=8&&life.people.some(p=>p.role==="mother"&&p.age<42)&&Math.random()<.08){
    const s=person("sibling",0,{last:life.name.split(" ").pop(),skin:life.skin,rel:60});
    lines.push(`My mother had a baby. I have a new ${kin(s).toLowerCase()}, ${s.first}.`);
  }
  if(age===16){const old=life.people.filter(p=>p.role==="classmate"&&p.rel>=70).slice(0,2);old.forEach(p=>p.role="friend")}
  sync();
  assetYear(age,lines,delta);
}

/* ---------- property ---------- */
// [name, group, glyph, colour, price, yearly upkeep, value change low, high, happiness, minimum age]
const SHOP=[
["Studio flat","Homes","home","slate",60000,1200,-.04,.09,6,18],["City apartment","Homes","home","blue",150000,2800,-.05,.10,10,18],["Family house","Homes","home","green",320000,5000,-.05,.10,13,18],["Beach villa","Homes","home","teal",900000,14000,-.08,.13,18,18],["Mansion","Homes","castle","purple",3500000,60000,-.06,.11,24,18],["Castle","Homes","castle","gold",18000000,300000,-.05,.09,30,18],
["Bicycle","Vehicles","bike","green",220,20,-.15,-.05,5,6],["Motorbike","Vehicles","bike","red",3500,300,-.14,-.06,8,18],["Used hatchback","Vehicles","car","slate",5000,900,-.14,-.08,7,18],["Family sedan","Vehicles","car","blue",24000,1500,-.15,-.08,10,18],["Electric SUV","Vehicles","car","teal",55000,1600,-.16,-.08,13,18],["Sports car","Vehicles","car","red",130000,5000,-.13,-.04,18,18],["Supercar","Vehicles","car","orange",480000,18000,-.08,.06,22,18],["Yacht","Vehicles","boat","indigo",1400000,90000,-.10,-.02,22,18],["Private jet","Vehicles","plane","gold",16000000,900000,-.09,-.02,28,18],
["Smartphone","Things","phone","slate",800,0,-.35,-.2,5,10],["Game console","Things","game","purple",500,0,-.3,-.15,8,8],["Laptop","Things","laptop","blue",1500,0,-.3,-.15,5,10],["Guitar","Things","note","brown",700,0,-.08,.02,6,8],["Camera","Things","camera","slate",1800,0,-.2,-.1,5,12],["Designer bag","Things","bag","pink",4000,0,-.1,.08,7,16],["Luxury watch","Things","watch","gold",14000,100,-.05,.12,9,18],["Diamond ring","Things","ring","teal",9000,0,-.06,.07,6,18],["Rare painting","Things","brush","orange",250000,500,-.2,.28,10,18]];
// [name, glyph, colour, yearly change low, high, risk note]
const FUNDS=[["Savings account","pig","pink",.02,.04,"Safe and slow"],["Index fund","trend","green",-.14,.24,"Goes up and down"],["Gold","coin","gold",-.08,.14,"Fairly steady"],["Crypto","bolt","purple",-.72,1.3,"Wild. You can lose almost all of it"]];
const priceOf=a=>SHOP.find(x=>x[0]===a);
function assetYear(age,lines,delta){
  const homes=life.assets.filter(a=>priceOf(a.name)[1]==="Homes");
  for(const a of [...life.assets]){
    const [name,group,,,price,upkeep,lo,hi]=priceOf(a.name);
    a.value=Math.max(Math.round(price*.04),Math.round(a.value*(1+rnd(lo,hi))));
    a.cond=clamp(a.cond-between(4,12));a.years++;a.done=false;
    if(upkeep){const paid=Math.min(life.money,upkeep);life.money-=paid;if(paid<upkeep){life.debt+=upkeep-paid;a.cond=clamp(a.cond-10)}}
    if(a.rented){const rent=Math.round(a.value*.06*(a.cond/100+.3));life.money+=rent;lines.push(`My ${name.toLowerCase()} brought in ${usd(rent)} of rent.`);a.cond=clamp(a.cond-6)}
    if(a.cond<=10&&Math.random()<.5){
      if(group==="Things"){life.assets.splice(life.assets.indexOf(a),1);lines.push(`My ${name.toLowerCase()} broke for good.`)}
      else{const bill=Math.round(price*.08);life.debt+=bill;a.cond=40;lines.push(`My ${name.toLowerCase()} broke down. Repairs cost ${usd(bill)}.`);delta[0]-=7}
    }
  }
  if(homes.length)delta[0]+=2;
  for(const [name,,,lo,hi] of FUNDS){
    const v=life.funds[name];if(!v)continue;
    const next=Math.round(v*(1+rnd(lo,hi)));life.funds[name]=next;
    if(Math.abs(next-v)>Math.max(500,v*.15))lines.push(`My ${name.toLowerCase()} ${next>v?"gained":"lost"} ${usd(Math.abs(next-v))}.`);
  }
}

/* ---------- screens ---------- */
let ptab="Family",atab="Homes",viewing=null,dates=null,quiz=null;
const SOCIAL=5;
const socialLeft=()=>Math.max(0,SOCIAL-life.social);
function popFace(html){popArt=html}
// an action with a person: costs social energy, once a year each
function social(p,label,run,off,cost=1){
  p.done??={};
  return plain(label,()=>{
    snap=measure();life.social+=cost;p.done[label]=1;popFace(portrait(p));run();
  },off||p.done[label]||socialLeft()<cost);
}
const relWord=v=>v>=80?"Very close":v>=60?"Close":v>=40?"Friendly":v>=20?"Distant":"Hostile";
const canRomance=p=>life.age>=18&&p.age>=18&&Math.abs(p.age-life.age)<=10&&!FAMILY_ROLES.includes(p.role)&&!["partner","spouse","pet","teacher"].includes(p.role);
const taken=()=>life.people.find(p=>p.role==="partner"||p.role==="spouse");
function personActions(p){
  const out=[],n=p.first,adult=life.age>=18;
  const act=(label,run,off,cost)=>out.push(social(p,label,run,off,cost));
  const nice=(text,d,fx)=>{setRel(p,d);apply(fx);done(text)};
  const pay_=(label,cost,run,off)=>act(`${label} (${familyPays(cost)?"family pays":usd(cost)})`,()=>{pay(cost);run()},off||!canPay(cost));
  if(p.role==="pet"){
    act("Play",()=>nice(`I played with ${n}.`,14,{h:7,st:-9}));
    act("Train",()=>Math.random()<.6?nice(`${n} learned something new.`,10,{h:5}):nice(`${n} ignored me completely.`,-4,{h:-3}));
    pay_("Vet visit",150,()=>{p.age=Math.max(0,p.age-1);nice(`${n} got a clean bill of health.`,6,{})});
    act("Rehome",()=>{life.people.splice(life.people.indexOf(p),1);viewing=null;apply({h:-10});done(`I found ${n} a new home.`)},false,0);
    return out;
  }
  act("Spend time",()=>Math.random()<.85?nice(`I spent time with ${n}.`,between(8,15),{h:5,st:-6}):nice(`Spending time with ${n} ended in awkward silence.`,-5,{h:-4}));
  act("Chat",()=>Math.random()<.4+p.rel/160?nice(`${n} and I had a great talk.`,8,{h:3}):nice(`${n} did not want to talk to me.`,-6,{h:-5}),life.age<3);
  act("Compliment",()=>Math.random()<.8?nice(`${n} loved the compliment.`,7,{}):nice(`${n} thought I was being fake.`,-8,{h:-3}),life.age<3);
  if(life.age<6)act("Share a toy",()=>nice(`I shared a toy with ${n}.`,11,{h:3}));
  else pay_("Give a gift",life.age<18?30:150,()=>nice(`I gave ${n} a gift.`,13,{h:3}));
  act("Insult",()=>{
    setRel(p,-between(18,32));
    if(Math.random()<.35){if(life.age<18){warn(1);done(`I insulted ${n} and got a school warning.`)}else done((apply({h:-8,hp:-6}),`${n} did not take it well. It turned into an ugly row.`))}
    else done(`I insulted ${n}. ${p.trait==="calm"?"They just walked away.":"They are furious."}`);
  },life.age<3);
  if(["mother","father"].includes(p.role)){
    act("Ask for money",()=>{
      if(Math.random()<p.rel/140){const m=Math.round({"Struggling":20,"Working class":80,"Middle class":250,"Wealthy":2000,"Filthy rich":25000}[life.family]*rnd(.5,1.5));setRel(p,-6);apply({m});done(`${n} gave me ${usd(m)}.`)}
      else nice(`${n} said no.`,-7,{h:-4});
    },life.age<6);
  }
  if(p.role==="teacher")act("Ask for help",()=>Math.random()<.35+p.rel/150?nice(`${n} tutored me after class.`,6,{g:10,s:2}):nice(`${n} was too busy to help.`,-3,{}));
  if(p.role==="boss"){
    act("Suck up",()=>Math.random()<.6?nice(`${n} lapped up the flattery.`,13,{}):nice(`${n} saw right through me.`,-13,{h:-6,p:-5}),!life.job);
    act("Pitch an idea",()=>Math.random()<.25+life.stats[2]/200?nice(`${n} loved my idea.`,12,{perf:14,h:8}):nice(`${n} shot my idea down.`,-5,{h:-7}),!life.job);
  }
  if(p.role==="coworker")act("Team up",()=>Math.random()<p.rel/100+.2?nice(`${n} and I crushed a project together.`,9,{perf:10}):nice(`${n} left me to do all the work.`,-9,{st:10,h:-5}),!life.job);
  if(["classmate","coworker"].includes(p.role))act("Befriend",()=>{
    if(Math.random()<p.rel/110+life.pop/400){p.role="friend";p.group=null;nice(`${n} and I are now friends.`,12,{h:9,p:4})}else nice(`${n} was not interested in being friends.`,-6,{h:-6});
  },p.rel<35);
  if(canRomance(p))act("Ask out",()=>{
    if(taken()){setRel(taken(),-30);done(`${taken().first} found out I asked ${n} out.`)}
    else if(Math.random()<(p.rel+life.stats[3])/260){p.role="partner";p.group=null;nice(`${n} said yes. We are dating!`,20,{h:16})}
    else nice(`${n} turned me down.`,-14,{h:-12});
  });
  if(p.role==="partner"||p.role==="spouse"){
    pay_("Date night",200,()=>nice(`${n} and I had a lovely date night.`,15,{h:10,st:-10}));
    if(p.role==="partner")pay_("Propose",5000,()=>{
      if(Math.random()<(p.rel-35)/60){p.role="spouse";p.last=life.name.split(" ").pop();nice(`${n} said yes! We had a beautiful wedding.`,15,{h:25})}
      else nice(`${n} said they are not ready to marry me.`,-15,{h:-20});
    },p.rel<50||!adult);
    act("Have a baby",()=>{
      if(Math.random()<.65){const c=person("child",0,{last:life.name.split(" ").pop(),skin:Math.random()<.5?life.skin:p.skin,rel:80});nice(`We had a baby ${c.g==="m"?"boy":"girl"} and named ${c.g==="m"?"him":"her"} ${c.first}.`,10,{h:18,st:15})}
      else done("We hoped for a baby, but not this year.");
    },!adult||life.age>50||p.rel<50);
    act("Break up",()=>{
      if(p.role==="spouse"){const half=Math.round(life.money*.4);life.money-=half}
      const word=p.role==="spouse"?"divorced":"broke up with";p.role="ex";p.rel=15;apply({h:-14,st:8});done(`I ${word} ${n}.`);
    },false,0);
  }
  if(p.role==="child"){
    if(p.age<18)act("Help with homework",()=>nice(`I helped ${n} with homework.`,11,{h:4}),p.age<5);
    pay_("Send money",1000,()=>nice(`I sent ${n} some money.`,12,{h:4}));
  }
  if(p.role==="friend")act("End friendship",()=>{life.people.splice(life.people.indexOf(p),1);viewing=null;apply({h:-5});done(`I cut ${n} out of my life.`)},false,0);
  return out;
}
function personCard(p){
  const b=el("button",{type:"button",className:"person",onclick:()=>{viewing=p.id;drawSheet();$("sbody").scrollTop=0}});
  b.append(artNode(portrait(p)),el("span",{className:"info"},el("b",{textContent:full(p)}),small(`${p.role==="pet"?p.kind[0]:kin(p)} · ${p.age} · ${relWord(p.rel)}`),
    (()=>{const bar=el("i",{className:"rel"}),f=el("i");f.style.width=p.rel+"%";f.style.background=p.rel>=60?"#1f9d55":p.rel>=30?"#e5a000":"#e5484d";bar.append(f);return bar})()));
  return b;
}
const PEOPLE_TABS={Family:["mother","father","sibling","child"],Love:["partner","spouse","ex"],Friends:["friend","pet"],School:["classmate","teacher"],Work:["boss","coworker"]};
function peopleView(){
  const p=viewing&&life.people.find(x=>x.id===viewing);
  if(p)return [plain("‹ All people",()=>{viewing=null;drawSheet()},false,"back"),
    el("div",{className:"profile"},artNode(portrait(p)),el("h2",{textContent:full(p)}),
      small(p.role==="pet"?`${p.kind[0]} · ${p.age} years old`:`${kin(p)} · ${p.age} · ${p.trait}${p.job?" · "+p.job:""}`)),
    box(meter("Relationship",p.rel),p.role!=="pet"&&meter("Their smarts",p.smarts),p.role!=="pet"&&meter("Their looks",p.looks)),
    box(row(...personActions(p)))];
  dates&&(dates=dates.filter(x=>x));
  const out=[],a=life.age,list=life.people.filter(x=>PEOPLE_TABS[ptab].includes(x.role)).sort((x,y)=>x.role.localeCompare(y.role)||y.rel-x.rel);
  if(ptab==="Love"){
    if(a<18)out.push(box(small("Dating opens when you are 18.")));
    else if(dates){
      out.push(heading("Who catches your eye?"),...dates.map(d=>box(el("div",{className:"person flat"},artNode(face(d.seed,d.g,d.age,d.skin,75)),el("span",{className:"info"},el("b",{textContent:`${d.first} ${d.last}, ${d.age}`}),small(`${d.trait} ${d.job||"student"} · looks ${d.looks}% · smarts ${d.smarts}%`))),
        plain("Ask out",()=>{
          snap=measure();life.social+=1;popFace(face(d.seed,d.g,d.age,d.skin,75));dates=null;
          if(Math.random()<.25+(life.stats[3]-d.looks)/200+life.stats[0]/400){life.people.push(d);d.role="partner";d.rel=between(55,75);apply({h:14});done(`${d.first} said yes. We are dating!`)}
          else{apply({h:-10});done(`${d.first} politely turned me down.`)}
        },!socialLeft()))),plain("Not today",()=>{dates=null;drawSheet()}));
      return out;
    }else if(!taken()){
      out.push(box(el("b",{textContent:"Find someone"}),small("Meet three new people. Costs 1 energy."),row(...[["Men","m"],["Women","f"],["Anyone",null]].map(([label,g])=>plain(label,()=>{
        life.social++;
        dates=[0,1,2].map(()=>{const d=person("friend",Math.max(18,a+between(-6,6)),{g:g||undefined});life.people.pop();return d});
        saveLife();drawSheet()},!socialLeft())))));
    }
  }
  if(ptab==="Friends"){
    out.push(box(row(
      plain("Meet someone new",()=>{snap=measure();life.social++;const f=person("friend",Math.max(3,a+between(-2,3)),{rel:between(35,55)});popFace(portrait(f));done(`I met ${f.first} ${f.last}, who seems ${f.trait}.`)},a<4||!socialLeft()))));
    out.push(el("details",{className:"box",open:open.has("pets")},el("summary",{},el("b",{textContent:"Adopt a pet"}),small(`${PETS.length} animals`)),
      ...PETS.map(pt=>{const [name,g,t,cost,,min]=pt;const names_=["Mochi","Biscuit","Simba","Luna","Pepper","Coco","Rocky","Nala","Tofu","Ziggy","Peanut","Shadow","Maple","Bubbles"];
        const r=el("div",{className:"item"},el("div",{className:"named"},artNode(tile(g,t)),el("div",{},el("b",{textContent:name}),small(a<min?`From age ${min}`:`${usd(cost)}${familyPays(cost)?", family pays":""}`))),
          plain("Adopt",()=>{snap=measure();pay(cost);const q={id:++life.nextId,seed:1,role:"pet",kind:[name,g,t],first:any(names_),last:"",g:"x",age:between(0,2),rel:60,alive:true};life.people.push(q);popFace(tile(g,t,"art big"));apply({h:12});done(`I adopted a ${name.toLowerCase()} and named it ${q.first}.`)},a<min||!canPay(cost)));
        return r})));
    out[out.length-1].ontoggle=e=>e.target.open?open.add("pets"):open.delete("pets");
  }
  if(list.length)out.push(...list.map(personCard));
  else out.push(box(small({Family:"You have no family left.",Love:"No love story yet.",Friends:"No friends yet. Meet someone, or befriend a classmate or coworker.",School:"You are not studying right now.",Work:"Get a job to meet coworkers."}[ptab])));
  return out;
}
const ROAD=[["The light turns yellow and you are close to the line. You...","Slow down and stop if it is safe","Speed up to beat it","Sound the horn"],["A child's ball rolls into the road. You...","Brake and watch for the child","Steer around it quickly","Keep your speed"],["It starts raining heavily. You...","Slow down and leave a bigger gap","Follow the car ahead closely","Switch the lights off"],["Your phone rings while driving. You...","Leave it until you have parked","Answer it quickly","Read the message at the next bend"]];
const netWorth=()=>life.money+life.assets.reduce((s,a)=>s+a.value,0)+Object.values(life.funds).reduce((s,v)=>s+v,0)-life.debt;
function buy(item_,loan){
  const [name,group,g,t,price,,,,joy]=item_;
  snap=measure();
  if(loan){const down=Math.round(price*.2);life.money-=down;life.debt+=price-down}else pay(price);
  life.assets.push({name,value:price,cond:100,years:0,rented:false,done:false});
  popFace(tile(g,t,"art big"));apply({h:joy});done(`I bought a ${name.toLowerCase()}${loan?" with a loan":""}.`);
}
function assetsView(){
  const a=life.age,out=[box(el("b",{textContent:"Net worth "+usd(netWorth())}),small(`Cash ${usd(life.money)} · Debt ${usd(life.debt)}`))];
  if(atab==="Invest"){
    if(a<18)return [...out,box(small("Investing opens when you are 18."))];
    for(const [name,g,t,,,note] of FUNDS){
      const v=life.funds[name]||0;
      out.push(box(el("div",{className:"named"},artNode(tile(g,t)),el("div",{},el("b",{textContent:name}),small(`${note} · you hold ${usd(v)}`))),row(
        ...[500,5000,50000].map(n=>plain("Put in "+usd(n),()=>{life.money-=n;life.funds[name]=v+n;saveLife();drawLife();drawSheet()},life.money<n)),
        plain("Put in all",()=>{life.funds[name]=v+life.money;life.money=0;saveLife();drawLife();drawSheet()},life.money<1),
        plain("Take out",()=>{life.money+=v;life.funds[name]=0;saveLife();drawLife();drawSheet()},!v))));
    }
    return out;
  }
  if(atab==="Mine"){
    if(!life.assets.length)out.push(box(small("You own nothing yet.")));
    life.assets.forEach((x,i)=>{
      const [name,group,g,t,price]=priceOf(x.name),fix=Math.round(price*.04);
      out.push(box(el("div",{className:"named"},artNode(tile(g,t)),el("div",{},el("b",{textContent:name}),small(`Worth ${usd(x.value)} · ${x.years} yr${x.rented?" · rented out":""}`))),meter("Condition",x.cond),row(
        plain(`Repair (${usd(fix)})`,()=>{snap=measure();life.money-=fix;x.cond=100;popFace(tile(g,t,"art big"));done(`I fixed up my ${name.toLowerCase()}.`)},x.cond>85||life.money<fix),
        plain("Enjoy it",()=>{snap=measure();x.done=true;x.cond=clamp(x.cond-8);popFace(tile(g,t,"art big"));
          if(group==="Vehicles"&&name!=="Bicycle"&&Math.random()<.07){x.cond=clamp(x.cond-40);apply({hp:-14,h:-8});done(`I had an accident in my ${name.toLowerCase()}.`)}
          else{apply({h:6,st:-10});done(`I enjoyed my ${name.toLowerCase()}.`)}},x.done||x.rented),
        group==="Homes"&&plain(x.rented?"Stop renting":"Rent out",()=>{x.rented=!x.rented;saveLife();drawSheet()},a<18),
        plain("Sell",()=>{snap=measure();life.money+=x.value;life.assets.splice(i,1);popFace(tile(g,t,"art big"));done(`I sold my ${name.toLowerCase()} for ${usd(x.value)}.`)}))));
    });
    return out;
  }
  if(atab==="Vehicles"&&!life.licence){
    if(quiz)return [...out,heading("Driving test"),box(el("b",{textContent:quiz.q}),...quiz.opts.map(([text,right])=>plain(text,()=>{
      quiz=null;snap=measure();popFace(tile("car","blue","art big"));
      if(right&&Math.random()<.35+life.stats[2]/130){life.licence=true;apply({h:12});done("I passed my driving test!")}
      else{apply({h:-9});done(right?"I got the question right but stalled on the road. I failed.":"Wrong answer. I failed my driving test.")}
    },false,"answer")))];
    out.push(box(el("b",{textContent:"Driving licence"}),small(a<18?"You can take the test at 18.":"You need a licence before buying a motor vehicle."),row(
      plain("Take the driving test ($80)",()=>{
        life.money-=80;life.triedDrive=a;const [q,r,...w]=any(ROAD);
        quiz={q,opts:[[r,true],...w.map(x=>[x,false])].sort(()=>Math.random()-.5)};saveLife();drawLife();drawSheet()},a<18||life.money<80||life.triedDrive===a))));
  }
  out.push(...SHOP.filter(s=>s[1]===atab&&(!s[10]||s[10]===life.era)).map(s=>{
    const [name,group,g,t,price,upkeep,,,,min]=s,motor=group==="Vehicles"&&!["Bicycle","Yacht","Private jet"].includes(name);
    const miss=a<min?`From age ${min}`:motor&&!life.licence?"Needs a licence":"";
    const big=price>=3000;
    return box(el("div",{className:"named"},artNode(tile(g,t)),el("div",{},el("b",{textContent:name}),small(`${usd(price)}${upkeep?` · ${usd(upkeep)} a year`:""}${miss?" · "+miss:""}`))),row(
      plain("Buy",()=>buy(s,false),!!miss||!canPay(price)),
      big&&group!=="Things"&&plain("Buy with loan (20% down)",()=>buy(s,true),!!miss||life.money<price*.2||life.debt+price*.8>Math.max(60000,netWorth()*3+(life.job?life.job.pay*6:0)))));
  }));
  return out;
}
function drawWorld(){
  const top=$("sbody").scrollTop,people=screenName==="people";
  $("sTitle").textContent=people?"Relationships":"Assets";
  if(people){
    sync();
    $("sSub").textContent=`${life.people.filter(p=>p.role!=="ex").length} people in your life`;
    const left=socialLeft();
    $("vitals").replaceChildren(el("div",{},el("b",{textContent:left?"Social energy":"Worn out. Age up."}),el("div",{className:"dots"},...Array.from({length:SOCIAL},(_,i)=>el("i",{className:i<left?"on":""})))),meter("Happiness",life.stats[0]));
  }else{
    $("sSub").textContent=`${life.assets.length} owned`;
    $("vitals").replaceChildren();
  }
  const tabs=people?Object.keys(PEOPLE_TABS):["Homes","Vehicles","Things","Invest","Mine"],cur=people?ptab:atab;
  $("stabs").replaceChildren(...tabs.map(n=>{
    const b=plain(n,()=>{people?ptab=n:atab=n;viewing=dates=quiz=null;drawSheet();$("sbody").scrollTop=0});
    b.setAttribute("aria-current",n===cur);return b}));
  $("sbody").replaceChildren(...(people?peopleView():assetsView()));$("sbody").scrollTop=top;
}
function openWorld(name){
  if(life.dead){ended();return}
  if(screenName===name&&!$("sheet").hidden){closeWork();return}
  viewing=dates=quiz=null;open.clear();ptab="Family";atab=life.assets.length?"Mine":life.age<18?"Things":"Homes";
  showScreen(name);
}
$("people").onclick=()=>openWorld("people");
$("assets").onclick=()=>openWorld("assets");
