/* ===========================================================================
   Siclef engine. One core that runs a life year by year:
     RNG        seeded generator whose state is saved with the life
     bus        on / emit events that systems and screens can listen to
     economy    cycles of boom and bust drive wages, prices, funds and housing
     health     conditions that start, worsen, get treated, cured or kill
     effects    auras (derived from your situation) and timed modifiers
     timers     decisions now come back later as delayed consequences
     NPCs       every person has a personality, moods and goals that make things happen
     events     a rule-based scheduler with conditions, weights and cooldowns
   Every year ENG.begin() runs before the old yearly code and ENG.end() after it.
   =========================================================================== */
const ENG={handlers:{},rules:[],npcRules:[],listeners:{},queue:[],VERSION:1};
const ST4=["Happiness","Health","Smarts","Looks"];

/* ---------- state ---------- */
ENG.ensure=function(){
  const e=life.eng??={v:1};
  e.rs??=((life.seed|0)^0x9e3779b9)|0;
  e.mods??=[];e.cond??=[];e.timers??=[];e.hist??=[];e.flags??={};e.cool??={};e.once??={};e.insured??=false;e.scn??=null;
  e.eco??={phase:0,growth:2.8,infl:2.4,rate:3.2,unemp:5,mkt:0,house:.03,wage:2.4,cpi:1,age:life.age,log:[]};
  return e;
};

/* ---------- seeded random, state lives in life.eng.rs ---------- */
ENG.r=function(){
  const e=life.eng;let a=(e.rs=(e.rs+0x6D2B79F5)|0);
  let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;
};
ENG.between=(a,b)=>a+Math.floor(ENG.r()*(b-a+1));
ENG.range=(a,b)=>a+ENG.r()*(b-a);
ENG.pick=a=>a[Math.floor(ENG.r()*a.length)];
ENG.luck=()=>((life.luck??50)-50)/700;
ENG.chance=p=>ENG.r()<Math.max(0,Math.min(1,p+ENG.luck()));
ENG.normal=()=>{let s=0;for(let i=0;i<6;i++)s+=ENG.r();return(s-3)/.707};
ENG.weighted=(items,wf)=>{const w=items.map(wf),sum=w.reduce((a,b)=>a+b,0);if(sum<=0)return null;let x=ENG.r()*sum;for(let i=0;i<items.length;i++)if((x-=w[i])<0)return items[i];return items.at(-1)};

/* ---------- event bus ---------- */
ENG.on=(ev,fn)=>(ENG.listeners[ev]??=[]).push(fn);
ENG.emit=(ev,data)=>{
  const e=life?.eng;if(e){e.hist.push({age:life.age,ev,d:typeof data==="string"?data:data?.id||data?.title||""});if(e.hist.length>240)e.hist.splice(0,e.hist.length-240)}
  for(const fn of ENG.listeners[ev]||[]){try{fn(data)}catch(err){console.warn("engine listener",ev,err)}}
};

/* ---------- flags and timers ---------- */
ENG.flag=(k,v=true)=>{life.eng.flags[k]=v};
ENG.hasFlag=k=>!!life.eng.flags[k];
ENG.later=(years,key,data={})=>{life.eng.timers.push({due:life.age+years,key,data})};
ENG.runTimers=function(lines,delta){
  const e=life.eng,due=e.timers.filter(t=>t.due<=life.age);
  e.timers=e.timers.filter(t=>t.due>life.age);
  for(const t of due){const h=ENG.handlers[t.key];if(h){h(t.data,lines,delta);ENG.emit("timer",t.key)}}
};

/* ---------- economy ---------- */
const PHASES=["Expansion","Peak","Recession","Recovery"];
const PHASE_MEAN={growth:[3.4,1.6,-2.6,1.8],infl:[2.4,4.2,1.1,1.8],unemp:[4.8,4.2,9,7]};
const PHASE_NEXT=[[.62,.38,0,0],[.15,.3,.55,0],[0,0,.4,.6],[.7,0,.05,.25]];
const SHOP_BASE=SHOP.map(s=>s[4]);
ENG.shop=()=>{const c=life.eng.eco.cpi;SHOP.forEach((s,i)=>{s[4]=Math.round(SHOP_BASE[i]*c)})};
ENG.ecoStep=function(lines){
  const E=life.eng.eco;let ph=E.phase;
  ph=ENG.weighted([0,1,2,3],i=>PHASE_NEXT[ph][i]);
  const changed=ph!==E.phase;E.phase=ph;
  const g=PHASE_MEAN.growth[ph]+ENG.normal()*1.1;
  const infl=Math.max(-1,Math.min(11,PHASE_MEAN.infl[ph]+ENG.normal()*.7));
  E.growth=+g.toFixed(1);E.infl=+infl.toFixed(1);
  E.rate=+Math.max(.25,Math.min(12,E.rate*.6+(infl+1.2+(ph===2?-1.5:0))*.4)).toFixed(1);
  E.unemp=+Math.max(2.5,Math.min(20,PHASE_MEAN.unemp[ph]+ENG.normal()*.8)).toFixed(1);
  E.mkt=+((g*2.6+ENG.normal()*9+(ph===2?-7:ph===3?6:0))/100).toFixed(3);
  E.house=+((g*1.0+infl*.5-E.rate*.45+ENG.normal()*2.5)/100).toFixed(3);
  E.wage=+Math.max(0,infl*.75+g*.3).toFixed(1);
  E.cpi=+(E.cpi*(1+infl/100)).toFixed(4);
  E.age=life.age;E.log.push([life.age,ph,E.growth,E.infl,E.mkt]);if(E.log.length>60)E.log.shift();
  if(changed)lines.push({0:"The economy is growing strongly.",1:"The economy is overheating. Prices are climbing.",2:"A recession has hit. Jobs are getting scarce.",3:"The economy is slowly recovering."}[ph]);
  ENG.shop();ENG.setReturns();
  ENG.emit("economy",PHASES[ph]);
};
ENG.setReturns=function(){
  const E=life.eng.eco,m=E.mkt,r=E.rate/100,h=E.house;
  const set=(n,mean,vol)=>{const f=FUNDS.find(x=>x[0]===n);if(f){f[3]=+(mean-vol).toFixed(3);f[4]=+(mean+vol).toFixed(3)}};
  set("Savings account",r*.8,.004);set("Bonds",r+.01,.015);set("Index fund",m,.04);set("Tech stocks",m*1.7,.14);set("Gold",.03-m*.3,.07);set("Crypto",m*3.2,.5);set("Real estate trust",h+.02,.05);
  for(const s of SHOP)if(s[1]==="Homes"){s[6]=+(h-.04).toFixed(3);s[7]=+(h+.05).toFixed(3)}
};
ENG.hirePenalty=()=>life?.eng?Math.max(-.05,(life.eng.eco.unemp-5.5)/55):0;
ENG.loanRate=()=>life?.eng?Math.max(.03,life.eng.eco.rate/100+.035):.05;
ENG.econJobs=function(lines,delta){
  const E=life.eng.eco,j=life.job;
  if(j){
    j.pay=Math.round(j.pay*(1+E.wage/100*.55));
    if(E.phase===2&&!j.part&&ENG.chance((E.unemp-5.5)/70*(j.perf<50?1.8:.7))){lines.push("My company cut staff in the downturn and I lost my job.");life.job=null;delta[0]-=8;life.stress=clamp(life.stress+10);ENG.emit("laidoff")}
  }
};

/* ---------- health ---------- */
// id, name, kind, onset(age)->base chance, risk(), hp per severity, mood per severity, cure chance per treatment, cost, deadly per severity, chronic, silent until severity 2
const COND=[
 {id:"flu",name:"Flu",kind:"illness",on:a=>.16,risk:()=>1+(life.stress>60?.3:0)+(life.stats[1]<40?.5:0),hp:-3,h:-2,cure:.95,cost:120,dead:.002,acute:true},
 {id:"pneu",name:"Pneumonia",kind:"illness",on:a=>a<8||a>55?.04:.015,risk:()=>1+(life.stats[1]<35?1:0),hp:-8,h:-4,cure:.85,cost:900,dead:.03,acute:true},
 {id:"bone",name:"Broken bone",kind:"injury",on:a=>a<30?.05:.025,risk:()=>1+(life.age>60?1:0),hp:-5,h:-3,cure:.9,cost:700,dead:0,acute:true},
 {id:"conc",name:"Concussion",kind:"injury",on:a=>.012,risk:()=>1,hp:-4,h:-3,cure:.8,cost:500,dead:.002,acute:true},
 {id:"asth",name:"Asthma",kind:"chronic",on:a=>a<14?.04:.008,risk:()=>1,hp:-2,h:-1,cure:.1,cost:300,dead:.004,chronic:true},
 {id:"back",name:"Chronic back pain",kind:"chronic",on:a=>a>28?.02+a/3000:0,risk:()=>1+(life.job&&!life.job.part?.2:0),hp:-2,h:-3,cure:.15,cost:600,dead:0,chronic:true},
 {id:"hyper",name:"High blood pressure",kind:"chronic",on:a=>a>38?.012+a/1800:0,risk:()=>1+life.stress/90,hp:-3,h:-1,cure:.2,cost:450,dead:.01,chronic:true,silent:true},
 {id:"diab",name:"Type 2 diabetes",kind:"chronic",on:a=>a>32?.008+a/3500:0,risk:()=>1+(life.stats[1]<45?.6:0),hp:-4,h:-2,cure:.1,cost:800,dead:.015,chronic:true,silent:true},
 {id:"heart",name:"Heart disease",kind:"chronic",on:a=>a>45?.006+(a-45)/1300:0,risk:()=>1+(life.stress>70?.7:0)+(hasCond("hyper")?1:0),hp:-7,h:-3,cure:.12,cost:5000,dead:.045,chronic:true,silent:true},
 {id:"canc",name:"Cancer",kind:"serious",on:a=>a>35?.003+(a-35)/2600:.0008,risk:()=>1,hp:-9,h:-6,cure:.55,cost:25000,dead:.12,chronic:true,silent:true},
 {id:"arth",name:"Arthritis",kind:"chronic",on:a=>a>52?.025+(a-52)/900:0,risk:()=>1,hp:-2,h:-3,cure:.1,cost:500,dead:0,chronic:true},
 {id:"cata",name:"Cataracts",kind:"chronic",on:a=>a>58?.04:0,risk:()=>1,hp:-1,h:-2,cure:.9,cost:3500,dead:0,chronic:true},
 {id:"dem",name:"Dementia",kind:"serious",on:a=>a>74?.03+(a-74)/300:0,risk:()=>1,hp:-4,h:-6,cure:.03,cost:4000,dead:.03,chronic:true},
 {id:"depr",name:"Depression",kind:"mental",on:a=>a>12?.014:0,risk:()=>1+(life.stress>65?1.2:0)+(life.stats[0]<30?1.6:0)+(life.people.filter(p=>p.alive&&["friend","partner","spouse"].includes(p.role)).length<2?.6:0),hp:-1,h:-6,cure:.55,cost:600,dead:.002,chronic:true},
 {id:"anx",name:"Anxiety disorder",kind:"mental",on:a=>a>10?.014:0,risk:()=>1+(life.stress>60?1:0),hp:-1,h:-4,cure:.5,cost:500,dead:0,chronic:true},
 {id:"burn",name:"Burnout",kind:"mental",on:a=>a>20?.01:0,risk:()=>(life.stress>80?5:life.stress>65?1.5:.2),hp:-2,h:-6,cure:.8,cost:400,dead:0,acute:true},
 {id:"insom",name:"Insomnia",kind:"mental",on:a=>a>15?.012:0,risk:()=>1+(life.stress>55?1:0),hp:-2,h:-3,cure:.6,cost:250,dead:0,chronic:true}];
const hasCond=id=>life.eng.cond.some(c=>c.id===id);
const condDef=id=>COND.find(c=>c.id===id);
ENG.catch=function(id,lines,quiet){
  if(hasCond(id))return false;const d=condDef(id);if(!d)return false;
  life.eng.cond.push({id,since:life.age,sev:1,known:!d.silent,treated:0});
  if(!quiet&&lines)lines.push(d.silent?"I have been feeling off lately.":`I was diagnosed with ${d.name.toLowerCase()}.`);
  ENG.emit("condition",id);return true;
};
ENG.healthStep=function(lines,delta){
  const e=life.eng,age=life.age;
  // onset
  for(const d of COND){
    if(hasCond(d.id))continue;
    const base=d.on(age);if(!base)continue;
    let p=base*.6*d.risk()*(life.stats[1]<50?1.25:1)*(e.insured?.9:1);
    if(ENG.chance(Math.min(.5,p)-ENG.luck())){ENG.catch(d.id,lines);if(!d.silent&&d.kind==="injury")delta[1]-=4}
  }
  // progression. Most people see a doctor on their own when they can afford it
  let drain=0,mood=0;
  for(const c of e.cond){
    const dd=condDef(c.id);if(!c.known||c.treated)continue;
    const cost=ENG.treatCost(dd),kid=life.age<18;
    if((kid||life.money>=cost*2.5)&&ENG.r()<.55){if(!kid)life.money-=cost;c.treated=1;c.auto=1}
  }
  for(const c of [...e.cond]){
    const d=condDef(c.id);
    if(c.treated){c.treated=0;if(ENG.r()<d.cure*.5&&!d.chronic){e.cond.splice(e.cond.indexOf(c),1);lines.push(`My ${d.name.toLowerCase()} cleared up.`);continue}
      c.sev=Math.max(1,c.sev-1)}
    else{
      if(d.acute){if(ENG.r()<.6){e.cond.splice(e.cond.indexOf(c),1);if(d.id!=="flu"||ENG.r()<.3)lines.push(`My ${d.name.toLowerCase()} went away by itself.`);continue}else c.sev++}
      else if(ENG.r()<.17+(life.age>65?.1:0)+(d.kind==='serious'?.1:0))c.sev=Math.min(5,c.sev+1);
    }
    if(!c.known&&c.sev>=2){c.known=true;lines.push(`My symptoms got worse. A doctor told me I have ${d.name.toLowerCase()}.`)}
    drain+=d.hp*Math.min(3,c.sev)*.22;mood+=d.h*Math.min(3,c.sev)*.25;
    if(d.dead&&c.sev>=4&&ENG.r()<d.dead*(c.sev-3)*1.5*(c.auto?.5:1)){life.eng.cause=d.name.toLowerCase();delta[1]-=200;ENG.emit("conddeath",d.id)}
  }
  delta[1]+=Math.max(-5,Math.round(drain));delta[0]+=Math.max(-5,Math.round(mood));
  if(e.insured){const prem=Math.round(900*e.eco.cpi);if(life.money>=prem)life.money-=prem;else{e.insured=false;lines.push("I could not pay my health insurance and it lapsed.")}}
};
ENG.treatCost=d=>{const c=Math.round(d.cost*life.eng.eco.cpi);return life.eng.insured?Math.round(c*.25):c};
ENG.treat=function(id){
  const c=life.eng.cond.find(x=>x.id===id),d=condDef(id);if(!c)return "";
  c.known=true;c.treated=1;
  if(d.chronic&&ENG.r()<d.cure){life.eng.cond.splice(life.eng.cond.indexOf(c),1);return `My ${d.name.toLowerCase()} was cured.`}
  return `My doctor treated my ${d.name.toLowerCase()}.`;
};

/* ---------- effects: auras are derived from your life, mods are saved and timed ---------- */
ENG.mod=function(id,label,fx,years){
  const e=life.eng,m=e.mods.find(x=>x.id===id);
  if(m){m.years=Math.max(m.years,years);m.fx=fx;m.label=label}else e.mods.push({id,label,fx,years});
};
ENG.auras=function(){
  const a=[],nw=netWorth(),friends=life.people.filter(p=>p.alive&&["friend","partner","spouse"].includes(p.role)&&p.rel>45).length;
  if(life.age>=18){
    if(nw>1e6)a.push(["Comfortable wealth",{h:1}]);if(nw>5e7)a.push(["Wealth fatigue",{h:-1,st:2}]);
    if(life.debt>Math.max(8000,(life.job?.pay||0)*.8))a.push(["Money worries",{h:-2,st:6}]);
  }
  if(life.age>=12){
    if(friends>=4)a.push(["Close circle",{h:2}]);else if(friends<2)a.push(["Lonely",{h:-3}]);
  }
  if(life.job&&life.job.perf>75&&life.job.boss>55)a.push(["Thriving at work",{h:2}]);
  if(life.job&&life.job.perf<30)a.push(["Struggling at work",{h:-2,st:4}]);
  if((life.special?.fame||0)>60)a.push(["Fame",{h:1,st:3}]);
  if(life.jail>0)a.push(["Prison",{h:-3,hp:-1}]);
  if(life.age>=65&&life.stats[1]>60)a.push(["Active retirement",{h:2}]);
  if(life.age<=12&&["Wealthy","Filthy rich"].includes(life.family))a.push(["Comfortable childhood",{h:1}]);
  if(["Struggling"].includes(life.family)&&life.age<=18)a.push(["Tight household",{h:-1,st:3}]);
  return a;
};
ENG.effectsStep=function(lines,delta){
  const all=[...ENG.auras().map(([l,f])=>({label:l,fx:f})),...life.eng.mods];
  for(const m of all){const f=m.fx;if(f.h)delta[0]+=f.h;if(f.hp)delta[1]+=f.hp;if(f.s)delta[2]+=f.s;if(f.l)delta[3]+=f.l;if(f.st)life.stress=clamp(life.stress+f.st);if(f.m)life.money=Math.max(0,life.money+f.m)}
  for(const m of life.eng.mods){m.years--;if(m.years<=0)lines.push(`${m.label} faded.`)}
  life.eng.mods=life.eng.mods.filter(m=>m.years>0);
};

/* ---------- scenarios: decisions with weighted outcomes and chain reactions ---------- */
// def: {title,text,art:[glyph,tint],choices:[[label,[[weight,result,fx],...]]]}
ENG.scenario=function(def){life.eng.queue??=[];life.eng.queue.push(def)};
ENG.fx=function(fx){
  apply(fx);
  const e=life.eng;
  if(fx.cond)for(const id of [].concat(fx.cond))ENG.catch(id,null,true);
  if(fx.cure)for(const id of [].concat(fx.cure)){const i=e.cond.findIndex(c=>c.id===id);if(i>=0)e.cond.splice(i,1)}
  if(fx.mod)ENG.mod(fx.mod.id,fx.mod.label,fx.mod.fx,fx.mod.years);
  if(fx.later)ENG.later(fx.later.in,fx.later.key,fx.later.data||{});
  if(fx.flag)for(const k in fx.flag)e.flags[k]=fx.flag[k];
  if(fx.rel){const p=life.people.find(x=>x.id===fx.rel[0]);if(p)p.rel=clamp(p.rel+fx.rel[1])}
  if(fx.role){const p=life.people.find(x=>x.id===fx.role[0]);if(p)p.role=fx.role[1]}
  if(fx.gone){const i=life.people.findIndex(x=>x.id===fx.gone);if(i>=0)life.people.splice(i,1)}
  if(fx.cared){const p=life.people.find(x=>x.id===fx.cared);if(p)p.cared=life.age}
  if(fx.insure!==undefined)e.insured=!!fx.insure;
  if(fx.jail)hitJail(fx.jail,fx.why||"in a case against me");
};
ENG.runScenario=function(def){
  const [g,t]=def.art||["star","indigo"];popArt=tile(g,t,"art big");
  popup(def.title,def.text,[],def.choices.map(([label,outs])=>plain(label,()=>{
    const w=outs.reduce((a,o)=>a+o[0],0);let x=ENG.r()*w;
    const [,result,fx]=outs.find(o=>(x-=o[0])<0)||outs.at(-1);
    snap=measure();life.pending=null;life.eng.scn=null;
    ENG.fx(fx||{});ENG.emit("scenario",def.title);done(result);
  })));
};
const _dilE=dilemma;
dilemma=function(id){if(id==="__eng"){const d=life.eng?.scn;if(d)return ENG.runScenario(d);life.pending=null;return}return _dilE(id)};
const _afterE=afterYear;
afterYear=function(){
  ENG.ensure();const q=life.eng.queue;
  if(q&&q.length&&life.age>=4){const d=q.shift();life.eng.scn=d;life.pending="__eng";saveLife();ENG.runScenario(d);return}
  _afterE();
};

/* ---------- timed consequence handlers ---------- */
ENG.handlers.lender=(d,lines)=>{
  if(!life.eng.flags.lender)return;
  const owe=Math.round(life.eng.flags.lender*1.5);
  ENG.scenario({title:"The collectors",text:`The lender who gave you money wants ${usd(owe)} back. They are not smiling.`,art:["warn","red"],choices:[
    ["Pay in full",[[1,`I paid ${usd(owe)} and the lender left me alone.`,{m:-owe,flag:{lender:0},st:-6}]]],
    ["Pay half and plead",[[2,"The lender accepted half and a warning.",{m:-Math.round(owe/2),flag:{lender:0},st:6,h:-4}],[1,"The lender did not like that and sent some people round.",{hp:-14,m:-Math.round(owe/2),flag:{lender:0},h:-10}]]],
    ["Disappear",[[1,"I vanished for a while. They never found me, but I look over my shoulder.",{flag:{lender:0},st:10,h:-8,p:-5}],[1,"They found me. It did not end well.",{hp:-22,m:-owe,flag:{lender:0},h:-14}]]]]});
};
ENG.handlers.lawsuit=(d,lines)=>{
  const sum=d.sum||8000;
  ENG.scenario({title:"You are being sued",text:`Someone is suing you for ${usd(sum)} after what happened. A lawyer would cost ${usd(Math.round(sum*.25))}.`,art:["case","slate"],choices:[
    ["Hire a lawyer",[[3,"My lawyer got the case dismissed.",{m:-Math.round(sum*.25),h:4}],[2,"My lawyer settled it for less.",{m:-Math.round(sum*.25+sum*.3),h:-2}]]],
    ["Settle now",[[1,`I settled for ${usd(Math.round(sum*.7))} to make it go away.`,{m:-Math.round(sum*.7),st:-4}]]],
    ["Fight it myself",[[1,"The judge ruled in my favour.",{h:8,p:3}],[2,"I lost and owe everything plus costs.",{m:-Math.round(sum*1.3),h:-8,st:8}]]]]});
};
ENG.handlers.reunion=(d)=>{const p=life.people.find(x=>x.id===d.id);if(p&&p.alive){p.rel=clamp(p.rel+12);ENG.scenario({title:"A reunion",text:`${p.first} ${p.last} has invited you to a reunion.`,art:["people","pink"],choices:[["Go",[[3,"It was lovely to catch up.",{h:10,rel:[p.id,10]}],[1,"It was awkward.",{h:-3}]]],["Skip it",[[1,"I stayed home.",{h:-2,rel:[p.id,-6]}]]]]})}};

/* ---------- NPCs: personalities and things that happen because of them ---------- */
const PERS=["Kind","Ambitious","Lazy","Jealous","Loyal","Reckless","Greedy","Funny","Shy","Wise"];
ENG.pers=p=>{p.pers??=[ENG.pick(PERS),ENG.pick(PERS)].filter((x,i,a)=>a.indexOf(x)===i);p.mood??=ENG.between(35,75);return p.pers};
const is=(p,t)=>ENG.pers(p).includes(t);
const real=p=>p.role!=="pet"&&p.alive!==false;
const adult=p=>p.age>=18;
const cooled=(p,id)=>(p.cd??={})&&life.age-(p.cd[id]??-99)>=6;
const mark=(p,id)=>{(p.cd??={})[id]=life.age};
ENG.npcRule=r=>ENG.npcRules.push(r);

ENG.npcRule({id:"loan",roles:["friend","sibling","child","mother","father"],p:p=>.02+(is(p,"Greedy")?.04:0)+(is(p,"Lazy")?.03:0)+(is(p,"Reckless")?.02:0),when:p=>adult(p)&&life.money>3000&&p.rel>30,
 run:p=>{const n=Math.round(Math.min(life.money*.25,ENG.between(8,60)*100));
  ENG.scenario({title:`${p.first} needs money`,text:`${p.first} asks to borrow ${usd(n)}.`,art:["coin","gold"],choices:[
   ["Lend it",[[is(p,"Loyal")||is(p,"Kind")?4:2,`${p.first} paid me back with thanks.`,{rel:[p.id,8],h:3}],[is(p,"Greedy")||is(p,"Reckless")||is(p,"Lazy")?4:1,`${p.first} never paid me back.`,{m:-n,rel:[p.id,-4],h:-4}]]],
   ["Lend half",[[1,`I lent ${p.first} half. They were grateful.`,{m:-Math.round(n/2),rel:[p.id,5]}]]],
   ["Say no",[[1,`${p.first} was upset, but understood.`,{rel:[p.id,-8],h:-2}],[is(p,"Jealous")||is(p,"Greedy")?2:0,`${p.first} told everyone I am stingy.`,{rel:[p.id,-16],p:-3}]].filter(o=>o[0]>0)]]})}});
ENG.npcRule({id:"jealous",roles:["friend","sibling","coworker","classmate"],p:p=>is(p,"Jealous")?.07:.008,when:p=>p.rel<75&&(life.job?.perf>65||(life.special?.fame||0)>30||life.money>40000||life.stats[3]>75),
 run:(p,lines)=>{p.rel=clamp(p.rel-14);p.mood=Math.max(10,p.mood-20);lines.push(`${p.first} has grown jealous of how well things are going for me.`)}});
ENG.npcRule({id:"rival",roles:["coworker"],p:p=>is(p,"Ambitious")?.09:.015,when:p=>!!life.job&&!life.job.part,
 run:(p,lines)=>{if(ENG.chance(.5+(life.job.perf-50)/150)){lines.push(`${p.first} tried to get ahead of me at work, but I outworked them.`);life.job.boss=clamp(life.job.boss+4)}else{lines.push(`${p.first} took credit for my work and the boss noticed.`);life.job.perf=clamp(life.job.perf-8);life.job.boss=clamp(life.job.boss-6);p.rel=clamp(p.rel-18)}}});
ENG.npcRule({id:"parentsick",roles:["mother","father"],p:p=>p.age>58?.05+(p.age-58)/250:0,when:p=>!p.sick,
 run:p=>{p.sick=life.age;p.cared=null;ENG.scenario({title:`${p.first} is unwell`,text:`${kin(p)} ${p.first} has fallen ill and needs care. Hospital bills are ${usd(6000)}.`,art:["cross","red"],choices:[
   ["Pay for the best care",[[3,`${p.first} recovered well. They are so grateful.`,{m:-6000,rel:[p.id,14],cared:p.id,h:4}],[1,`The treatment did not work, but I did everything I could.`,{m:-6000,rel:[p.id,6],cared:p.id,h:-6}]]],
   ["Look after them at home",[[2,`I cared for ${p.first} myself. It was hard but meaningful.`,{st:12,rel:[p.id,16],cared:p.id,h:3}],[1,"The stress of caring for them wore me out.",{st:18,hp:-6,rel:[p.id,10],cared:p.id}]]],
   ["Hope for the best",[[1,`${p.first} managed on their own. I felt guilty.`,{rel:[p.id,-12],h:-6}]]]]})}});
ENG.npcRule({id:"proposal",roles:["partner"],p:p=>p.rel>78&&life.age>=21?.2:0,when:p=>!life.people.some(x=>x.role==="spouse"&&x.alive),
 run:p=>{ENG.scenario({title:`${p.first} proposes`,text:`${p.first} gets down on one knee and asks you to marry them.`,art:["ring","pink"],choices:[
   ["Say yes",[[1,`I said yes! ${p.first} and I got married.`,{role:[p.id,"spouse"],rel:[p.id,10],h:16,m:-4000,p:2}]]],
   ["Not yet",[[2,`${p.first} understood, but was a little hurt.`,{rel:[p.id,-10],h:-4}],[1,`${p.first} said they would wait.`,{rel:[p.id,2]}]]],
   ["Say no",[[1,`${p.first} left. It was the end of us.`,{role:[p.id,"ex"],rel:[p.id,-40],h:-16}]]]]})}});
ENG.npcRule({id:"tuition",roles:["child"],p:p=>p.age>=17&&p.age<=22?.18:0,when:p=>true,
 run:p=>{ENG.scenario({title:`${p.first}'s future`,text:`${p.first} has a place at university. Fees would be ${usd(12000)}.`,art:["book","blue"],choices:[
   ["Pay the fees",[[1,`${p.first} is on their way. I am so proud.`,{m:-12000,rel:[p.id,14],h:8}]]],
   ["Help with half",[[1,`${p.first} took a loan for the rest.`,{m:-6000,rel:[p.id,6],h:3}]]],
   ["Tell them to work first",[[1,`${p.first} was disappointed but found a job.`,{rel:[p.id,-12],h:-3}]]]]})}});
ENG.npcRule({id:"grandkid",roles:["child"],p:p=>p.age>=25&&p.age<=40?.05:0,when:p=>true,
 run:(p,lines)=>{lines.push(`${p.first} had a baby. I am a grandparent!`);life.stats[0]=clamp(life.stats[0]+10);p.rel=clamp(p.rel+6)}});
ENG.npcRule({id:"gift",roles:["mother","father","friend","spouse","partner"],p:p=>is(p,"Kind")||is(p,"Loyal")?.06:.015,when:p=>p.rel>55,
 run:(p,lines)=>{const g=Math.round(ENG.between(5,40)*(life.eng.eco.cpi)*10);life.money+=g;p.rel=clamp(p.rel+3);lines.push(`${p.first} surprised me with a gift worth ${usd(g)}.`)}});
ENG.npcRule({id:"moves",roles:["friend","sibling"],p:p=>.025,when:p=>adult(p)&&p.rel<80,
 run:(p,lines)=>{p.rel=clamp(p.rel-22);lines.push(`${p.first} moved far away for a new job. We hardly speak now.`);ENG.later(ENG.between(2,5),"reunion",{id:p.id})}});
ENG.npcRule({id:"betray",roles:["friend","coworker"],p:p=>is(p,"Reckless")||is(p,"Greedy")?.04:.004,when:p=>p.rel<65,
 run:(p,lines)=>{p.rel=clamp(p.rel-35);life.stats[0]=clamp(life.stats[0]-6);lines.push(`${p.first} betrayed my trust and spread a secret about me.`);if(life.pop)life.pop=clamp(life.pop-3)}});
ENG.npcRule({id:"wisdom",roles:["mother","father","friend"],p:p=>is(p,"Wise")?.06:.006,when:p=>p.rel>45,
 run:(p,lines)=>{lines.push(`${p.first} gave me advice that changed how I see things.`);life.skills.Language=clamp((life.skills.Language||0)+2);life.stats[2]=clamp(life.stats[2]+3)}});
ENG.npcRule({id:"fun",roles:["friend","sibling","partner"],p:p=>is(p,"Funny")?.07:.01,when:p=>p.rel>40,
 run:(p,lines)=>{lines.push(`${p.first} had me laughing all year.`);life.stats[0]=clamp(life.stats[0]+4);life.stress=clamp(life.stress-5);p.rel=clamp(p.rel+4)}});
ENG.npcStep=function(lines,delta){
  let scen=0,said=0;
  const people=life.people.filter(real).slice(0,60);
  for(const p of people){
    ENG.pers(p);
    // moods follow how you treat them
    p.mood=Math.max(0,Math.min(100,Math.round(p.mood*.7+p.rel*.3+ENG.between(-6,6))));
    if(p.sick&&life.age-p.sick>=3)p.sick=null;
    for(const r of ENG.npcRules){
      if(!r.roles.includes(p.role)||!cooled(p,r.id)||!r.when(p))continue;
      if(ENG.r()>=r.p(p))continue;
      const before=life.eng.queue?.length||0;
      if(r.id==="loan"||r.id==="parentsick"||r.id==="proposal"||r.id==="tuition"){if(scen>=1)continue}
      else if(said>=3)continue;
      const ln=[];r.run(p,ln);mark(p,r.id);
      if((life.eng.queue?.length||0)>before)scen++;
      for(const l of ln){lines.push(l);said++}
      ENG.emit("npc",r.id);break;
    }
  }
};

/* ---------- rule-based event scheduler ---------- */
// ENG.rule({id,when,w,cool,once,tags,run(lines,delta)})
ENG.rule=r=>ENG.rules.push(r);
ENG.eventStep=function(lines,delta){
  const e=life.eng,age=life.age;let n=0;
  const ok=ENG.rules.filter(r=>{try{return r.when()&&age-(e.cool[r.id]??-99)>=(r.cool??8)&&!(r.once&&e.once[r.id])}catch(x){return false}});
  while(n<2&&ok.length){
    const r=ENG.weighted(ok,r=>typeof r.w==="function"?r.w():(r.w??1));if(!r)break;
    ok.splice(ok.indexOf(r),1);
    if(ENG.r()>(r.p??.35))continue;
    e.cool[r.id]=age;if(r.once)e.once[r.id]=1;r.run(lines,delta);ENG.emit("event",r.id);n++;
  }
};
const heldFunds=()=>Object.values(life.funds||{}).reduce((a,b)=>a+b,0);
ENG.rule({id:"headhunt",when:()=>life.job&&!life.job.part&&life.job.perf>60&&life.age<60&&life.eng.eco.phase<2,w:2,cool:6,run:(l)=>{
  const up=Math.round(life.job.pay*ENG.range(.12,.28));
  ENG.scenario({title:"A headhunter calls",text:`A rival company offers you the same role for ${usd(life.job.pay+up)} a year.`,art:["case","indigo"],choices:[
   ["Take the offer",[[3,"I switched jobs and my pay jumped.",{raise:up/life.job.pay,boss:-60,perf:-10,st:8}],[1,"The new place was a nightmare, but the money is good.",{raise:up/life.job.pay,st:16,h:-4,boss:-60}]]],
   ["Use it to negotiate",[[2,"My boss matched part of the offer.",{raise:up/life.job.pay*.6,boss:4}],[1,"My boss was offended by my attempt.",{boss:-14}]]],
   ["Stay loyal",[[1,"I stayed where I am. My boss noticed.",{boss:8,h:2}]]]]})}});
ENG.rule({id:"investgain",when:()=>heldFunds()>40000,w:1,p:.25,cool:7,run:(l)=>{const e=life.eng.eco;l.push(e.mkt>0?"My investments have done well and I can feel the difference.":"My investments are under water, which is hard to watch.");life.stats[0]=clamp(life.stats[0]+(e.mkt>0?4:-4))}});
ENG.rule({id:"tenant",when:()=>life.assets.some(a=>a.rented),w:1.2,cool:5,run:(l)=>{
  ENG.scenario({title:"Tenant trouble",text:"Your tenant has stopped paying rent and the flat needs repairs.",art:["home","orange"],choices:[
   ["Evict them",[[2,"The eviction was messy but done.",{m:-1500,st:8}],[1,"The tenant left it wrecked.",{m:-6000,st:12}]]],
   ["Give them time",[[2,"They caught up on rent and thanked me.",{h:4}],[1,"They never paid.",{m:-3500,h:-4}]]]]})}});
ENG.rule({id:"midlife",when:()=>life.age>=40&&life.age<=52,w:1.5,p:.4,once:true,run:(l)=>{
  ENG.scenario({title:"Midlife",text:"You wake up one morning and wonder what it has all been for.",art:["brain","purple"],choices:[
   ["Change everything",[[2,"I made big changes and feel alive again.",{h:14,st:10,m:-3000}],[1,"The change was too much, too fast.",{h:-8,st:18,m:-3000}]]],
   ["Buy something shiny",[[1,"A new toy cheered me up for a while.",{h:6,m:-5000}]]],
   ["Talk to someone",[[2,"Talking helped more than I expected.",{h:10,st:-12,m:-300}]]],
   ["Push through",[[1,"I pushed through. It will pass.",{st:8,h:-3}]]]]})}});
ENG.rule({id:"retire",when:()=>life.age>=58&&life.age<=64&&heldFunds()+life.money>150000,w:1.2,p:.5,once:true,run:(l)=>{
  ENG.scenario({title:"Retirement plans",text:"You could retire early and live off your savings, or keep working a few more years.",art:["star","gold"],choices:[
   ["Retire early",[[2,"I retired and discovered that I love not setting an alarm.",{h:16,st:-30,quit:true}],[1,"I was bored within a year, but free.",{h:6,st:-25,quit:true}]]],
   ["Keep working",[[1,"I kept working and my savings grew.",{m:12000,st:6}]]],
   ["Go part-time",[[2,"Part-time gave me the best of both.",{h:8,st:-10,raise:-.3}]]]]})}});
ENG.rule({id:"screen",when:()=>life.age>=35&&life.eng.cond.some(c=>!c.known),w:1.5,p:.3,cool:4,run:(l)=>{
  ENG.scenario({title:"Strange symptoms",text:"You have been feeling tired and unwell for months. A check-up would cost $250.",art:["cross","red"],choices:[
   ["Get checked",[[1,"The check-up caught a problem early.",{m:-250,h:4,flag:{screened:1}}]]],
   ["Ignore it",[[1,"I told myself it was nothing.",{h:-2}]]]]})}});
ENG.rule({id:"cause",when:()=>life.age>=18&&life.age<=45&&life.job&&life.job.perf>55,w:.8,p:.2,cool:6,run:(l)=>{
  ENG.scenario({title:"A big project",text:"Your boss offers you the lead on a risky, high-profile project.",art:["trend","teal"],choices:[
   ["Take the lead",[[3,"The project was a hit.",{perf:12,boss:10,raise:.06,st:14}],[2,"The project struggled. I carry the blame.",{perf:-8,boss:-6,st:18}]]],
   ["Pass",[[1,"I stayed out of the spotlight.",{st:-4}]]]]})}});
ENG.rule({id:"recession_squeeze",when:()=>life.eng.eco.phase===2&&life.debt>5000,w:1.5,cool:3,run:(l,d)=>{l.push("With the recession biting, my debts feel heavier than ever.");d[0]-=4;life.stress=clamp(life.stress+8)}});
ENG.rule({id:"boom_bonus",when:()=>life.job&&life.eng.eco.phase===0,w:1,cool:4,p:.3,run:(l)=>{const b=Math.round(life.job.pay*.07);life.money+=b;l.push(`The good times meant a bonus of ${usd(b)}.`)}});
ENG.rule({id:"insure_offer",when:()=>life.age>=25&&!life.eng.insured&&life.money>2000,w:1,p:.25,cool:8,run:(l)=>{
  ENG.scenario({title:"Health insurance",text:"An insurer offers you health cover for $900 a year. It would cut treatment bills by three quarters.",art:["cross","teal"],choices:[
   ["Buy it",[[1,"I am covered now.",{insure:true,h:3}]]],["No thanks",[[1,"I will take my chances.",{}]]]]})}});

/* ---------- the year ---------- */
ENG.begin=function(age,lines,delta){
  ENG.ensure();
  ENG.ecoStep(lines);
  ENG.runTimers(lines,delta);
  ENG.healthStep(lines,delta);
  ENG.econJobs(lines,delta);
  ENG.npcStep(lines,delta);
  if(age>=4)ENG.eventStep(lines,delta);
  ENG.emit("year:start",age);
};
ENG.end=function(age,lines,delta){
  ENG.effectsStep(lines,delta);
  if(life.stats[1]+delta[1]<=0){
    const e=life.eng,worst=[...e.cond].sort((a,b)=>b.sev-a.sev)[0];
    lines.push(`The cause was ${e.cause||(worst?condDef(worst.id).name.toLowerCase():age>(life.span||70)?"old age":"failing health")}.`);
  }
  ENG.emit("year:end",age);
};
// the engine never throws into a life: a faulty system is logged and skipped
for(const k of ["begin","end"]){const f=ENG[k];ENG[k]=function(...a){try{return f.apply(ENG,a)}catch(err){console.error("ENG."+k,err);try{ENG.emit("error",String(err))}catch(_){}}}}

/* ---------- wiring into the old code ---------- */
const _upE=upgrade;
upgrade=function(){_upE();ENG.ensure();ENG.shop();ENG.setReturns()};
// drop the old hand-rolled economy headlines, the engine owns those now
for(const id of ["boom","slump"]){const i=WORLD.findIndex(w=>w[0]===id);if(i>=0)WORLD.splice(i,1)}

/* ---------- Health and Status screens ---------- */
ACT_TABS.splice(1,0,"Health");ACT_TABS.push("Status");
const _avE=actsView;
actsView=function(){
  if(life.jail>0)return _avE();
  if(actTab==="Health")return healthView();
  if(actTab==="Status")return statusView();
  return _avE();
};
function healthView(){
  ENG.ensure();const e=life.eng,out=[];
  out.push(box(el("b",{textContent:e.insured?"Insured: treatment costs are cut by 75%":"No health insurance"}),small(e.insured?`Premium ${usd(Math.round(900*e.eco.cpi))} a year.`:`Cover costs ${usd(Math.round(900*e.eco.cpi))} a year.`),row(
    e.insured?free("Cancel cover",()=>{e.insured=false;done("I cancelled my health insurance.")}):free("Buy cover",()=>{e.insured=true;done("I bought health insurance.")},life.age<18||life.money<900))));
  out.push(act("cross","teal","Full check-up","Reveals hidden conditions",Math.round(250*e.eco.cpi),10,()=>{
    let found=0;for(const c of e.cond)if(!c.known){c.known=true;found++}
    done(found?`The check-up found ${found} thing${found>1?"s":""} I did not know about.`:"The check-up found nothing wrong.")}));
  const known=e.cond.filter(c=>c.known);
  out.push(heading("Conditions"));
  if(!known.length)out.push(box(small("You have no known conditions.")));
  for(const c of known){
    const d=condDef(c.id),cost=ENG.treatCost(d);
    out.push(box(el("div",{className:"item"},el("div",{},el("b",{textContent:d.name}),small(`${d.kind} · since age ${c.since}${d.chronic?" · long-term":""}`)),el("small",{textContent:`Severity ${c.sev}/5`})),meter("Severity",c.sev*20),
      row(once(`Treat (${familyPays(cost)?"family pays":usd(cost)})`,"treat:"+c.id,()=>{pay(cost);done(ENG.treat(c.id))},!canPay(cost)||life.age<0,1))));
  }
  const hidden=e.cond.filter(c=>!c.known).length;if(hidden)out.push(box(small("Something does not feel right. A check-up might help.")));
  return out;
}
function statusView(){
  ENG.ensure();const E=life.eng.eco,out=[],pct=v=>(v>0?"+":"")+(v*100).toFixed(1)+"%";
  out.push(box(el("b",{textContent:`Economy: ${PHASES[E.phase]}`}),
    small(`Growth ${E.growth}% · Inflation ${E.infl}% · Interest ${E.rate}%`),small(`Unemployment ${E.unemp}% · Wage growth ${E.wage}%`),
    small(`Last year: stocks ${pct(E.mkt)} · housing ${pct(E.house)} · prices x${E.cpi.toFixed(2)} since birth`)));
  const hist=E.log.slice(-8);
  if(hist.length>2)out.push(box(el("b",{textContent:"Recent years"}),...hist.map(h=>small(`Age ${h[0]}: ${PHASES[h[1]]} · stocks ${pct(h[4])}`))));
  const auras=ENG.auras(),mods=life.eng.mods;
  out.push(heading("What is shaping my year"),box(...(auras.length||mods.length?[...auras.map(([l,f])=>small(`${l}: ${fxText(f)}`)),...mods.map(m=>small(`${m.label}: ${fxText(m.fx)} (${m.years}y left)`))]:[small("Nothing special right now.")])));
  const close=life.people.filter(p=>real(p)&&p.rel>=60&&p.age>=12).slice(0,8);
  if(close.length)out.push(heading("People I know well"),box(...close.map(p=>small(`${p.first} ${p.last} (${p.role}): ${ENG.pers(p).join(", ").toLowerCase()} · mood ${p.mood}%`))));
  const later=life.eng.timers.length;if(later)out.push(box(small(`${later} thing${later>1?"s":""} from my past may come back.`)));
  const h=life.eng.hist.filter(x=>x.ev==="scenario"||x.ev==="event"||x.ev==="npc").slice(-8).reverse();
  if(h.length)out.push(heading("Lately"),box(...h.map(x=>small(`Age ${x.age}: ${x.d||x.ev}`))));
  return out;
}
const fxText=f=>Object.entries(f).map(([k,v])=>`${({h:"happiness",hp:"health",s:"smarts",l:"looks",st:"stress",m:"money"})[k]||k} ${v>0?"+":""}${v}`).join(", ");

/* ---------- shady lender in the Money tab ---------- */
const _avE2=actsView;
actsView=function(){
  const out=_avE2();
  if(actTab==="Money"&&life.jail<=0&&life.age>=18){
    const e=life.eng.flags;
    out.push(heading("Off the books"),box(small(e.lender?`You owe a lender about ${usd(Math.round(e.lender*1.5))} and they will come for it.`:"No credit check, no questions. They always come back for it."),row(
      free("Borrow $5,000 quietly",()=>{life.money+=5000;ENG.flag("lender",5000);ENG.later(2,"lender");done("I borrowed $5,000 from a lender who does not ask questions.")},!!e.lender)))
    );
  }
  return out;
};
