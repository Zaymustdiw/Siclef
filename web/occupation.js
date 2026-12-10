/* Occupation: study, jobs, special careers and businesses. Loaded after the main script. */
var CURRENCY="$";
const usd=n=>(n<0?"-":"")+CURRENCY+Math.abs(Math.round(n)).toLocaleString("en-US");
const rnd=(a,b)=>a+Math.random()*(b-a);
const chance=p=>Math.random()<p+(((typeof life!=="undefined"&&life&&life.luck!=null)?life.luck:50)-50)/700;
const SKILLS=["Maths","Science","Language","Computing","Art","Music","Sports","Acting","Cooking","Writing","Business","Leadership"];
const TALENT_SKILL={Music:["Music"],Sports:["Sports"],Academics:["Maths","Science"],Art:["Art"],Acting:["Acting"],Business:["Business"]};

/* ---------- study ---------- */
// [label, log text, effects, minimum age, cost, risk:[probability, text, effects]]
const SCHOOL=[
["Study harder","I studied harder than usual.",{g:9,s:3,h:-3},6],
["Hire a tutor","A tutor helped me catch up.",{g:12,s:4},6,600],
["Ask a teacher for help","My teacher explained the hard parts to me.",{g:6,s:2},6],
["Read in the library","I spent my breaks reading in the library.",{s:4,sk:{Language:5}},6],
["Do extra homework","I did extra homework without being asked.",{g:7,h:-4},6],
["Make a new friend","I made a new friend in class.",{h:8,p:6},6],
["Help a classmate","I helped a classmate who was struggling.",{h:5,p:8,sk:{Leadership:3}},6],
["Enter a spelling bee","I competed in the spelling bee.",{sk:{Language:6},h:3},6],
["Enter the science fair","I built a project for the science fair.",{sk:{Science:9},s:2},8],
["Maths olympiad","I sat the maths olympiad.",{sk:{Maths:9},s:3,h:-2},9],
["School play","I took a part in the school play.",{sk:{Acting:9},p:6,h:5},7],
["Talent show","I performed at the talent show.",{sk:{Music:6,Acting:3},p:8,h:6},7],
["Run for class president","I won the election for class president!",{p:15,sk:{Leadership:12},h:8},11,0,[.55,"I lost the election for class president.",{h:-7,sk:{Leadership:4}}]],
["Apply to be prefect","I was made a school prefect.",{p:8,sk:{Leadership:10}},13,0,[.4,"I was not picked as prefect.",{h:-4}]],
["Pull a prank","My prank had the whole class laughing.",{p:10,h:7},8,0,[.4,"My prank went wrong and I got detention.",{g:-6,h:-6}]],
["Skip class","I skipped class to hang out.",{h:7,g:-10,s:-2},9],
["Cheat on a test","I cheated on a test and got away with it.",{g:14},10,0,[.45,"I was caught cheating on a test.",{g:-20,p:-8,h:-10}]]];
// [club, skill, minimum age]
const CLUBS=[["Debate","Language",10],["Science","Science",8],["Maths","Maths",8],["Chess","Maths",6],["Coding","Computing",9],["Robotics","Computing",11],["Art","Art",6],["Photography","Art",11],["Band","Music",8],["Choir","Music",6],["Drama","Acting",8],["Cooking","Cooking",9],["Newspaper","Writing",11],["Young entrepreneurs","Business",12],["Student council","Leadership",12],["Football","Sports",6],["Cricket","Sports",6],["Basketball","Sports",8],["Swimming","Sports",6],["Athletics","Sports",8],["Badminton","Sports",8],["Martial arts","Sports",7]];
// short courses: [name, skill, gain, cost, minimum age]
const COURSES=[["Coding bootcamp","Computing",18,2500,14],["Cooking class","Cooking",15,400,10],["Acting class","Acting",15,600,8],["Music lessons","Music",15,500,6],["Art class","Art",15,350,6],["Sports coaching","Sports",15,450,6],["Writing workshop","Writing",15,300,12],["Language course","Language",15,500,8],["Maths masterclass","Maths",15,450,10],["Science camp","Science",15,700,9],["Business seminar","Business",15,900,15],["Public speaking","Leadership",15,550,12]];
// [programme, years, yearly fee, minimum smarts, skill]
const TRADE=[["Electrician",2,3000,25,"Science"],["Plumbing",2,2800,20,"Maths"],["Auto mechanic",2,3000,20,"Science"],["Carpentry",1,2500,0,"Art"],["Welding",1,2600,0,"Science"],["Culinary arts",2,5000,20,"Cooking"],["Cosmetology",1,3000,0,"Art"],["Paramedic",1,4000,45,"Science"],["IT support",1,3000,35,"Computing"],["Flight school",2,30000,60,"Maths"]];
const UNI=[["Computer Science",60,"Computing"],["Engineering",65,"Maths"],["Mathematics",65,"Maths"],["Physics",70,"Science"],["Biology",55,"Science"],["Nursing",50,"Science"],["Pharmacy",65,"Science"],["Psychology",45,"Language"],["Economics",55,"Business"],["Business",40,"Business"],["Accounting",50,"Maths"],["Marketing",40,"Business"],["English",35,"Writing"],["Journalism",40,"Writing"],["History",35,"Language"],["Political Science",45,"Leadership"],["Education",40,"Leadership"],["Architecture",65,"Art"],["Arts",0,"Art"],["Music",25,"Music"],["Film & Theatre",25,"Acting"],["Sports Science",30,"Sports"],["Hospitality",20,"Cooking"],["Agriculture",30,"Science"]];
// [programme, years, yearly fee, minimum smarts, degree earned, degrees that qualify ("any" = any degree)]
const GRAD=[["Medical school",5,20000,75,"Medicine",["Biology","Pharmacy","Nursing"]],["Dental school",4,18000,70,"Dentistry",["Biology","Pharmacy"]],["Law school",3,16000,65,"Law","any"],["Veterinary school",4,15000,65,"Veterinary",["Biology","Agriculture"]],["MBA",2,22000,55,"MBA","any"],["Master's degree",2,9000,65,"Master's","any"],["PhD",4,4000,82,"PhD",["Master's"]]];
const CAMPUS=[
["Study harder","I buried myself in coursework.",{g:10,s:3,h:-4},0],
["Join a study group","My study group got me through the term.",{g:7,p:6},0],
["Do an internship","I completed an internship in my field.",{x:1,sk:{Business:6},m:2000,h:-3},0],
["Research with a professor","I helped a professor with research.",{s:5,sk:{Science:6},g:4},0],
["Join a society","I joined a student society.",{p:8,sk:{Leadership:6},h:5},0],
["Go to a party","I had a great night at a campus party.",{h:12,p:5,g:-5},0,[.15,"I partied too hard and missed an exam.",{g:-15,hp:-5}]],
["Study abroad","I spent a term studying abroad.",{h:14,sk:{Language:12},s:3},4000]];

/* ---------- jobs ---------- */
// [title, yearly pay, minimum age, minimum smarts]
const PART=[["Newspaper delivery",1800,12,0],["Pet sitter",2200,13,0],["Grocery bagger",3200,15,0],["Fast food crew",4200,15,0],["Cinema attendant",3800,15,0],["Library assistant",3600,15,40],["Lifeguard",4800,16,0],["Barista",5200,16,25],["Waiter",5400,16,15],["Shop cashier",4600,16,20],["Pizza delivery",5600,18,0],["Warehouse packer",6000,18,0],["Gym receptionist",4900,17,20],["Call centre agent",6200,18,35],["Private tutor",7500,16,70],["Freelance designer",7000,16,45],["Junior coder",9500,16,70],["Event staff",4000,16,0]];
// [field, requirements, [[title, pay] ...lowest first]]
const TRACKS=[
["Technology",{deg:["Computer Science"],bootcamp:45},[["Junior developer",55000],["Software developer",82000],["Senior developer",118000],["Engineering manager",155000],["Chief technology officer",260000]]],
["Cyber security",{deg:["Computer Science"],s:65},[["Security analyst",64000],["Penetration tester",92000],["Security architect",135000],["Chief security officer",210000]]],
["Data",{deg:["Mathematics","Computer Science","Economics"],s:65},[["Data analyst",58000],["Data scientist",96000],["Head of data",160000]]],
["IT support",{deg:["IT support","Computer Science"]},[["Help desk technician",34000],["System administrator",56000],["IT manager",88000]]],
["Engineering",{deg:["Engineering"]},[["Graduate engineer",58000],["Engineer",78000],["Senior engineer",105000],["Chief engineer",150000]]],
["Architecture",{deg:["Architecture"]},[["Architectural assistant",40000],["Architect",72000],["Principal architect",130000]]],
["Medicine",{deg:["Medicine"]},[["Resident doctor",68000],["Doctor",140000],["Surgeon",260000],["Chief of surgery",390000]]],
["Dentistry",{deg:["Dentistry"]},[["Associate dentist",90000],["Dentist",150000],["Practice owner",230000]]],
["Veterinary",{deg:["Veterinary"]},[["Junior vet",55000],["Veterinarian",90000],["Head vet",130000]]],
["Nursing",{deg:["Nursing"]},[["Nurse",48000],["Senior nurse",66000],["Matron",95000]]],
["Pharmacy",{deg:["Pharmacy"]},[["Pharmacy intern",42000],["Pharmacist",95000],["Pharmacy director",140000]]],
["Emergency",{deg:["Paramedic"]},[["Ambulance technician",32000],["Paramedic",46000],["Emergency services chief",84000]]],
["Law",{deg:["Law"]},[["Paralegal",45000],["Lawyer",105000],["Law firm partner",240000],["Judge",290000]]],
["Finance",{deg:["Accounting","Economics","Business","Mathematics"],s:55},[["Junior accountant",44000],["Accountant",66000],["Finance manager",110000],["Chief financial officer",240000]]],
["Banking",{deg:["Economics","Business","Accounting","MBA"],s:60},[["Bank teller",30000],["Loan officer",52000],["Investment banker",180000],["Managing director",420000]]],
["Management",{deg:["MBA"]},[["Associate manager",75000],["Director",150000],["Vice president",250000],["Chief executive",600000]]],
["Marketing",{deg:["Marketing","Business"]},[["Marketing assistant",36000],["Marketing manager",68000],["Marketing director",130000]]],
["Journalism",{deg:["Journalism","English"]},[["Junior reporter",32000],["Journalist",52000],["News anchor",125000],["Editor in chief",160000]]],
["Education",{deg:["Education","English","Mathematics","History"]},[["Teaching assistant",26000],["Teacher",46000],["Head of department",64000],["Principal",98000]]],
["Academia",{deg:["PhD"]},[["Lecturer",60000],["Associate professor",90000],["Professor",135000],["Dean",190000]]],
["Science",{deg:["Biology","Physics","Master's","PhD"],s:65},[["Lab technician",36000],["Researcher",62000],["Lead scientist",115000]]],
["Psychology",{deg:["Psychology"]},[["Support worker",30000],["Counsellor",52000],["Clinical psychologist",105000]]],
["Design",{deg:["Arts","Architecture"],skill:["Art",55]},[["Junior designer",36000],["Graphic designer",52000],["Art director",98000],["Creative director",160000]]],
["Aviation",{deg:["Flight school"]},[["First officer",70000],["Airline pilot",135000],["Senior captain",230000]]],
["Kitchen",{skill:["Cooking",25]},[["Kitchen helper",19000],["Line cook",30000],["Sous chef",50000],["Head chef",78000],["Celebrity chef",240000]]],
["Hotels",{deg:["Hospitality"]},[["Front desk agent",27000],["Hotel manager",64000],["Regional director",130000]]],
["Electrical",{deg:["Electrician"]},[["Apprentice electrician",28000],["Electrician",54000],["Master electrician",80000]]],
["Plumbing",{deg:["Plumbing"]},[["Apprentice plumber",28000],["Plumber",55000],["Master plumber",78000]]],
["Mechanics",{deg:["Auto mechanic","Welding"]},[["Apprentice mechanic",27000],["Mechanic",46000],["Garage manager",68000]]],
["Beauty",{deg:["Cosmetology"]},[["Salon assistant",20000],["Hair stylist",32000],["Celebrity stylist",90000]]],
["Construction",{},[["Labourer",25000],["Carpenter",38000],["Site supervisor",58000],["Construction manager",90000]]],
["Retail",{},[["Shop assistant",23000],["Floor supervisor",32000],["Store manager",52000],["Area manager",82000]]],
["Office",{s:35},[["Receptionist",25000],["Office clerk",31000],["Office manager",54000],["Operations manager",88000]]],
["Sales",{s:25},[["Sales trainee",28000],["Sales representative",46000],["Sales manager",86000]]],
["Police",{age:19,hp:50,s:40},[["Police officer",42000],["Detective",62000],["Inspector",84000],["Police chief",140000]]],
["Fire service",{hp:65},[["Firefighter",40000],["Fire captain",65000],["Fire chief",110000]]],
["Farming",{},[["Farm hand",20000],["Farm supervisor",34000],["Farm manager",56000]]],
["Driving",{},[["Delivery driver",24000],["Truck driver",42000],["Fleet manager",62000]]],
["Cleaning",{},[["Janitor",19000],["Cleaning supervisor",28000],["Facilities manager",50000]]]];
// one-off gigs: [name, minimum age, lowest pay, highest pay]
const GIGS=[["Walk the neighbours' dogs",10,30,90],["Mow lawns",12,60,180],["Wash cars",11,40,150],["Babysit",14,100,320],["Sell old stuff online",13,50,700],["Tutor a student",15,200,900],["Busk on the street",12,20,500],["Sell artwork",12,10,900],["Build a website",15,300,3000],["Photograph a wedding",18,500,2500],["Rideshare weekends",20,1500,5000],["Translate documents",18,200,1800],["Cater a party",18,300,2200],["Join a paid study",18,100,800]];
const INTERVIEW=[["Why do you want this job?","I want to learn and grow here.","The pay looks nice.","I am not sure yet."],["What is your biggest weakness?","I say yes to too much, so I am learning to plan.","I have none.","Mornings."],["A coworker takes credit for your work. What do you do?","Talk to them calmly first.","Shout at them in the meeting.","Quit on the spot."],["Where do you see yourself in five years?","Doing this well and leading others.","In your chair.","On a beach."],["How do you handle pressure?","I list what matters and start there.","I ignore it.","I cry a little."]];

/* ---------- special careers ---------- */
// fame needed for each rank is in the third column
const sport=n=>({name:n+" player",group:"Sport",age:16,max:30,retire:38,meter:"Fame",req:{skill:["Sports",55],hp:60},ranks:[["Academy player",12000,0],["Professional",90000,20],["Star player",900000,50],["Legend",4000000,80]],
  acts:[["Train hard",4,"I trained harder than anyone.",{hp:3,sk:{Sports:4}}],["Play a big match",13,"I was brilliant in a big match.",{h:8},[.4,"I played badly in a big match.",-6,{h:-8}]],["Sign an endorsement",5,"I signed an endorsement deal.",{m:20000},null,20],["Play through pain",9,"I played through an injury and the fans loved it.",{hp:-8},[.35,"My injury got much worse.",-8,{hp:-22}]]]});
const SPECIAL=[
{name:"Actor",group:"Entertainment",age:8,meter:"Fame",req:{skill:["Acting",20]},ranks:[["Extra",4000,0],["Supporting actor",55000,20],["Lead actor",450000,50],["Movie star",3500000,80]],
 acts:[["Audition",12,"I landed a role at an audition.",{h:8},[.45,"I did not get the part.",0,{h:-5}]],["Rehearse",3,"I rehearsed until it felt natural.",{sk:{Acting:6}}],["Walk the red carpet",6,"I turned heads on the red carpet.",{h:5},null,20],["Do a talk show",8,"My talk show appearance went viral.",{},[.2,"I said something silly on live TV.",-9,{h:-8}],20]]},
{name:"Musician",group:"Entertainment",age:12,meter:"Fame",req:{skill:["Music",30]},ranks:[["Street performer",2500,0],["Indie artist",30000,18],["Signed artist",300000,45],["Superstar",5000000,80]],
 acts:[["Write songs",3,"I wrote some songs I am proud of.",{sk:{Music:7}}],["Play a local gig",7,"The crowd loved my gig.",{h:7}],["Release an album",16,"My album was a hit.",{h:12},[.4,"My album flopped.",-5,{h:-10}]],["Go on tour",11,"I finished a sold-out tour.",{m:30000,hp:-7},null,18]]},
{name:"Content creator",group:"Entertainment",age:13,meter:"Fame",req:{},ranks:[["New creator",150,0],["Rising creator",9000,18],["Popular creator",110000,45],["Internet icon",1500000,78]],
 acts:[["Post a video",7,"I posted a video and gained followers.",{}],["Livestream",6,"I held a long livestream.",{hp:-3}],["Collab with a creator",11,"A collab brought me a wave of followers.",{h:7},[.25,"The collab turned into drama.",-8,{h:-8}]],["Start a trend",20,"My challenge became a trend!",{h:12},[.65,"Nobody joined my challenge.",-2,{h:-4}]]]},
{name:"Model",group:"Entertainment",age:16,max:30,retire:45,meter:"Fame",req:{l:70},ranks:[["Catalogue model",9000,0],["Runway model",60000,22],["Cover model",350000,50],["Supermodel",2500000,80]],
 acts:[["Photo shoot",8,"My photo shoot turned out great.",{l:1}],["Fashion week",14,"I walked at fashion week.",{h:9},[.3,"I tripped on the runway.",-6,{h:-10}]],["Work out",3,"I stuck to a healthy workout routine.",{hp:5,l:4}],["Land a campaign",10,"I became the face of a campaign.",{m:25000},[.4,"The brand picked someone else.",0,{h:-4}],20]]},
{name:"Author",group:"Arts",age:14,meter:"Fame",req:{skill:["Writing",25]},ranks:[["Aspiring writer",600,0],["Published author",18000,18],["Bestseller",220000,45],["Literary giant",1400000,80]],
 acts:[["Write a chapter",3,"I finished another few chapters.",{sk:{Writing:7}}],["Publish a book",16,"My book was well received.",{h:12},[.4,"Publishers rejected my manuscript.",0,{h:-9}]],["Book signing",7,"People queued for my book signing.",{h:7},null,18],["Sell film rights",12,"I sold the film rights to my book.",{m:80000,h:10},null,45]]},
{name:"Pro gamer",group:"Sport",age:14,max:26,retire:35,meter:"Fame",req:{skill:["Computing",20]},ranks:[["Amateur gamer",800,0],["Team player",28000,20],["Champion",180000,50],["Esports legend",1200000,80]],
 acts:[["Practise",4,"I practised for hours.",{hp:-3,sk:{Computing:4}}],["Enter a tournament",14,"I placed high in a tournament.",{h:10,m:3000},[.45,"I was knocked out early.",-2,{h:-7}]],["Stream your games",7,"My stream drew a crowd.",{}],["Rest your wrists",1,"I took proper breaks.",{hp:6,h:4}]]},
sport("Football"),sport("Cricket"),sport("Basketball"),sport("Tennis"),
{name:"Politician",group:"Public service",age:25,meter:"Approval",election:true,req:{skill:["Leadership",30]},ranks:[["City councillor",35000,0],["Mayor",90000,30],["Member of parliament",140000,50],["Government minister",200000,68],["Head of government",400000,85]],
 acts:[["Meet voters",7,"I spent time listening to voters.",{sk:{Leadership:4}}],["Give a speech",11,"My speech moved the crowd.",{h:6},[.3,"My speech fell flat.",-6,{h:-5}]],["Launch a public project",14,"My new project helped the community.",{h:8},[.35,"My project ran badly over budget.",-12,{h:-8}]],["Run a campaign ad",9,"My campaign ad landed well.",{m:-5000}]]},
{name:"Military",group:"Public service",age:18,max:34,retire:60,meter:"Merit",req:{hp:50},ranks:[["Private",26000,0],["Sergeant",42000,18],["Lieutenant",60000,36],["Captain",78000,54],["Major",98000,70],["General",190000,90]],
 acts:[["Physical training",5,"I topped the fitness test.",{hp:6}],["Study tactics",6,"I studied tactics and strategy.",{s:3,sk:{Leadership:6}}],["Lead a drill",8,"I led my unit well.",{sk:{Leadership:8}}],["Volunteer for a mission",16,"I served with distinction on a mission.",{h:6},[.25,"I was injured on a mission.",5,{hp:-25,h:-10}]]]},
{name:"Astronaut",group:"Science",age:27,max:45,retire:55,meter:"Merit",req:{deg:["Engineering","Physics","Medicine","Flight school","PhD"],s:85,hp:75},ranks:[["Astronaut candidate",70000,0],["Astronaut",125000,30],["Mission commander",210000,70]],
 acts:[["Simulator training",7,"I aced the simulator.",{s:2}],["Survival training",8,"I got through survival training.",{hp:3,h:-4}],["Fly a space mission",24,"I flew to space and saw Earth from above!",{h:25,hp:-8},null,30],["Give a school talk",5,"My talk inspired a room full of children.",{h:8}]]}];

/* ---------- businesses ---------- */
// [type, minimum age, start-up cost, risk, skill]
const VENTURES=[["Lemonade stand",8,80,.2,"Business"],["Online shop",13,800,.5,"Computing"],["Cleaning service",18,3000,.2,"Leadership"],["Food cart",18,6000,.3,"Cooking"],["Photography studio",18,9000,.35,"Art"],["Hair salon",18,18000,.25,"Art"],["Clothing brand",18,22000,.6,"Art"],["Bakery",18,30000,.25,"Cooking"],["App startup",18,40000,1.2,"Computing"],["Coffee shop",18,45000,.3,"Cooking"],["Farm",18,70000,.4,"Science"],["Gym",18,90000,.3,"Sports"],["Game studio",18,110000,.9,"Computing"],["Real estate agency",21,120000,.5,"Business"],["Restaurant",18,150000,.45,"Cooking"],["Record label",21,250000,.8,"Music"],["Film studio",23,700000,.9,"Acting"],["Hotel",25,1200000,.35,"Leadership"],["Car maker",28,5000000,.7,"Science"],["Airline",30,12000000,.6,"Leadership"]];

/* ---------- state ---------- */
function upgrade(){ // fills in fields that older saved lives do not have
  const fresh=!life.people;
  life.seed??=(Math.random()*2**31|0)+1;life.skin??=skinFor(life.country);life.gender??="x";
  life.people??=[];life.nextId??=0;life.social??=0;life.assets??=[];life.funds??={};life.licence??=false;
  const olderSave=fresh&&life.age>0;
  const born=(life.log[0].lines.find(l=>l.startsWith("My family is "))||"").slice(13,-1);
  life.family??=FAMILY.find(f=>f.toLowerCase()===born)||"Middle class";
  life.job??=null;life.uni??=null;life.degrees??=[];life.debt??=0;life.done??={};
  life.grades??=clamp(life.stats[2]);
  life.pop??=50;life.clubs??=[];
  life.stress??=10;life.used??=0;life.cert??=true;life.record??={warnings:0,fired:0,quits:0,crimes:0};life.seen??={};life.pending??=null;
  life.clubs??=[];life.xp??={};life.special??=null;life.biz??=[];
  if(!life.skills){life.skills=Object.fromEntries(SKILLS.map(k=>[k,0]));(TALENT_SKILL[life.talent]||[]).forEach(k=>life.skills[k]=30)}
  if(olderSave){makeFamily();life.people.forEach(p=>p.age+=life.age);life.people=life.people.filter(p=>p.age<90);sync()}
  if(life.uni&&!life.uni.name)life.uni={name:life.uni.major,kind:"University",len:4,fee:6000,year:life.uni.year,pays:life.uni.pays,degree:life.uni.major};
}
const jobTitle=()=>life.special?SPECIAL.find(c=>c.name===life.special.name).ranks[life.special.rank][0]:life.job?life.job.title:life.uni?life.uni.kind+" student":life.biz.length&&life.age>=18?"Business owner":null;
const bump=(i,d)=>life.stats[i]=clamp(life.stats[i]+d);
function apply(fx={}){
  if(fx.h)bump(0,fx.h);if(fx.hp)bump(1,fx.hp);if(fx.s)bump(2,fx.s);if(fx.l)bump(3,fx.l);
  if(fx.g)life.grades=clamp(life.grades+fx.g);
  if(fx.p)life.pop=clamp(life.pop+fx.p);
  if(fx.x)life.xp.internship=(life.xp.internship||0)+fx.x;
  if(fx.m)life.money=Math.max(0,life.money+fx.m);
  for(const k in fx.sk||{})life.skills[k]=clamp(life.skills[k]+fx.sk[k]);
  if(fx.st)life.stress=clamp(life.stress+fx.st);
  if(fx.debt)life.debt+=fx.debt;
  const j=life.job;
  if(j&&fx.perf)j.perf=clamp(j.perf+fx.perf);
  if(j&&fx.boss)j.boss=clamp((j.boss??50)+fx.boss);
  if(j&&fx.raise)j.pay=Math.round(j.pay*(1+fx.raise));
  if(life.special&&fx.fame)life.special.fame=clamp(life.special.fame+fx.fame);
  const b=life.biz[0];
  if(b&&fx.br)b.rep=clamp(b.rep+fx.br);
  if(b&&fx.bq)b.quality=clamp(b.quality+fx.bq);
  if(fx.crime)life.record.crimes++;
  if(fx.fired&&j){life.record.fired++;life.job=null}
  if(fx.quit&&j)life.job=null;
  if(fx.warn)warn(fx.warn);
}
// parents cover small costs for their children
const familyPays=cost=>life.age<18&&cost<={"Struggling":0,"Working class":400,"Middle class":1500,"Wealthy":10000,"Filthy rich":1e9}[life.family];
const canPay=cost=>!cost||familyPays(cost)||life.money>=cost;
function pay(cost){if(cost&&!familyPays(cost))life.money-=cost}
function record(text){
  life.log[life.log.length-1].lines.push(text);
  $("log").lastElementChild.append(line(text));
  $("log").scrollTop=$("log").scrollHeight;
}
/* ---------- time, stress and consequences ---------- */
// how much of a year each commitment eats
const budget=()=>Math.max(1,(life.age<12?3:5)-(life.job?(life.job.part?1:2):0)-(life.uni?2:0)-(life.special?2:0)-life.biz.length);
const timeLeft=()=>Math.max(0,budget()-life.used);
function warn(n){
  const rec=life.record,before=rec.warnings;rec.warnings+=n;
  if(life.age>=18)return;
  if(before<5&&rec.warnings>=5){life.cert=false;life.clubs=[];life.grades=clamp(life.grades-30);record("I was expelled from school. I will not get a school certificate.");bump(0,-20)}
  else if(before<3&&rec.warnings>=3){life.grades=clamp(life.grades-15);record("I was suspended from school. Two more warnings and I am out.");bump(0,-8)}
}
const penalty=()=>life.record.fired*.1+life.record.crimes*.25+Math.max(0,life.record.quits-2)*.06+(typeof ENG!=="undefined"?ENG.hirePenalty():0);
let snap=null,popArt="";
const measure=()=>({Happiness:life.stats[0],Health:life.stats[1],Smarts:life.stats[2],Looks:life.stats[3],Stress:life.stress,Money:life.money,Debt:life.debt,Grades:life.grades,Popularity:life.pop,
  Performance:life.job?.perf,"Boss":life.job?.boss,Fame:life.special?.fame,Fans:life.special&&life.studio?.[life.special.name]?.fans,...Object.fromEntries(SKILLS.map(k=>[k,life.skills[k]]))});
function popup(title,text,deltas,choices){
  $("pArt").innerHTML=popArt;popArt="";
  $("pTitle").textContent=title;$("pText").textContent=text;
  $("pDelta").replaceChildren(...deltas);$("pChoices").replaceChildren(...choices);
  if(!$("pop").open)$("pop").showModal();
}
function changes(){
  if(!snap)return [];
  const now=measure(),out=[];
  for(const k in now){
    const d=Math.round((now[k]??0)-(snap[k]??0));
    if(!d||snap[k]===undefined||now[k]===undefined)continue;
    const bad=(k==="Stress"||k==="Debt")?d>0:d<0;
    out.push(el("span",{className:bad?"down":"",textContent:`${k} ${d>0?"+":"-"}${k==="Money"||k==="Debt"?usd(Math.abs(d)):Math.abs(d)}`}));
  }
  return out;
}
const okay=()=>plain("OK",()=>$("pop").close(),false,"primary");
function done(text){
  sync();record(text);saveLife();drawLife();if(!$("sheet").hidden)drawSheet();
  popup("What happened",text,changes(),[okay()]);snap=null;
}
// effort tires you out, fun winds you down
const STRAIN={"Study harder":12,"Hire a tutor":8,"Do extra homework":12,"Maths olympiad":10,"Run for class president":10,"Work harder":16,"Work overtime":20,"Train hard":12,"Play through pain":16,"Research with a professor":10,"Do an internship":12,
  "Make a new friend":-6,"Pull a prank":-4,"Skip class":-14,"Read in the library":-3,"Take a holiday":-32,"Befriend coworkers":-9,"Chat with the boss":3,"Go to a party":-18,"Study abroad":-8,"Rest your wrists":-18,"Work out":-8};

/* ---------- one year passes ---------- */
function workYear(age,lines,delta){
  const studied=life.done.studied;
  life.done={};life.used=0;
  // stress builds with commitments and slowly drains
  life.stress=clamp(life.stress-14+(life.job?(life.job.part?7:15):0)+(life.uni?13:0)+(life.special?10:0)+life.biz.length*9+life.clubs.length*3);
  if(life.stress>=90){lines.push("I burned out and needed weeks to recover.");delta[0]-=18;delta[1]-=14;life.stress=55;if(life.job)life.job.perf=clamp(life.job.perf-20);life.grades=clamp(life.grades-12)}
  else if(life.stress>=70){lines.push("Stress is wearing me down.");delta[0]-=8;delta[1]-=6}
  if(age>=19&&age<65&&!life.job&&!life.special&&!life.biz.length&&!life.uni&&!(/Wealthy|rich/.test(life.family)&&age<26)){
    const cost=Math.round(7000*(life.eng?.eco?.cpi||1));
    if(life.money>=cost){life.money-=cost;lines.push(`With no income, living cost me ${usd(cost)}.`);delta[0]-=5}
    else{life.debt+=cost-life.money;life.money=0;lines.push("With no income, I fell behind on bills and borrowed to get by.");delta[0]-=10;delta[1]-=1}
  }
  // a young body recovers when life is calm
  if(age<55&&life.stress<60&&life.stats[1]<80)delta[1]+=3;
  if(age>=6&&age<18){
    life.grades=clamp(life.grades*.8+life.stats[2]*.2+rnd(-6,3)-(studied?0:7)-(life.stats[0]<25?8:0));
    if(!studied&&life.grades<35)lines.push("My grades are slipping badly.");
    life.skills.Maths=clamp(life.skills.Maths+1);life.skills.Language=clamp(life.skills.Language+1);
  }
  for(const c of life.clubs){const k=CLUBS.find(x=>x[0]===c)[1];life.skills[k]=clamp(life.skills[k]+5)}
  if(age===18){
    life.clubs=[];
    if(life.grades<35)life.cert=false;
    lines.push(!life.cert?"I left school without a certificate.":life.grades>=80?"I graduated from school with excellent grades.":"I got my school certificate.");
    if(!life.cert)delta[0]-=10;
  }
  const u=life.uni;
  if(u){
    if(!studied)life.grades=clamp(life.grades-14);
    u.year++;delta[2]+=u.kind==="Trade school"?2:4;
    life.skills[u.skill||"Language"]=clamp(life.skills[u.skill||"Language"]+10);
    if(u.pays==="loan")life.debt+=u.fee;
    if(u.year>=u.len){
      if(life.grades<20){lines.push(`I was thrown out of ${u.name} for poor grades.`);delta[0]-=16;life.uni=null}
      else if(life.grades<40){u.year--;lines.push(`I failed my final exams and have to repeat a year of ${u.name}.`);delta[0]-=10}
      else{life.degrees.push(u.degree);lines.push(`I completed ${u.name}${life.grades>=85?" with distinction":""}.`);delta[0]+=10;life.uni=null}
    }else if(life.grades<18){lines.push(`I was thrown out of ${u.name} for poor grades.`);delta[0]-=16;life.uni=null}
  }
  jobYear(age,lines,delta);
  specialYear(age,lines,delta);
  if(typeof studioYear==='function')studioYear(lines,delta);
  if(typeof lifeYear==='function')lifeYear(lines,delta);
  bizYear(lines,delta);
  if(life.debt&&age>=18&&!life.uni){
    life.debt=Math.round(life.debt*(1+(typeof ENG!=="undefined"?ENG.loanRate():.05)));
    const due=Math.min(life.money,life.debt,Math.max(1000,Math.round(life.debt*.12)));
    life.money-=due;life.debt-=due;if(!life.debt)lines.push("I paid off all my loans.");
  }
}
function jobYear(age,lines,delta){
  const j=life.job;if(!j)return;
  const earned=Math.round(age>=18?j.pay*.38:j.pay*.8); // the rest goes on tax and living costs
  life.money+=earned;j.years++;j.inRank=(j.inRank||0)+1;
  lines.push(`I saved ${usd(earned)} from my job as ${j.title.toLowerCase()}.`);
  if(j.field){life.xp[j.field]=(life.xp[j.field]||0)+1}
  j.perf=clamp(j.perf+rnd(-14,-3)-(life.stats[0]<25?8:0));j.boss=clamp((j.boss??50)+rnd(-6,5));
  if(j.perf>=75&&j.inRank>=2&&chance(.3+j.boss/400))promote(lines);
  else if(j.perf<28&&chance(.65)){life.record.fired++;lines.push(`I was fired from my job as ${j.title.toLowerCase()}.`);delta[0]-=12;life.job=null}
  else if(chance(.02)){lines.push("My company made cuts and I lost my job.");delta[0]-=10;life.job=null}
  if(age>=65&&life.job){lines.push("I retired from my job.");life.job=null}
}
function promote(lines){
  const j=life.job,t=TRACKS.find(x=>x[0]===j.field);
  if(!t||j.rank>=t[2].length-1){j.pay=Math.round(j.pay*1.08);lines.push("I got a pay rise for good work.");return false}
  j.rank++;const [title,money]=t[2][j.rank];j.title=title;j.pay=Math.max(money,Math.round(j.pay*1.1));j.inRank=0;
  lines.push(`I was promoted to ${title.toLowerCase()}!`);bump(0,10);return true;
}
function specialYear(age,lines,delta){
  const sp=life.special;if(!sp)return;
  const c=SPECIAL.find(x=>x.name===sp.name);
  const income=Math.round(c.ranks[sp.rank][1]*rnd(.7,1.3)*(age>=18?.45:.8));
  life.money+=income;sp.years++;lines.push(`I made ${usd(income)} as ${c.ranks[sp.rank][0].toLowerCase()}.`);
  sp.fame=clamp(sp.fame-(c.meter==="Merit"?-2:4));
  if(!c.election){
    let r=0;c.ranks.forEach((x,i)=>{if(sp.fame>=x[2])r=i});
    if(r>sp.rank){lines.push(`I am now ${c.ranks[r][0].toLowerCase()}!`);delta[0]+=14}
    if(r<sp.rank)lines.push("My star has faded a little.");
    sp.rank=r;
  }else if(sp.years%4===0&&sp.fame<25){lines.push("I lost my seat at the election.");delta[0]-=14;life.special=null;return}
  if(age>=(c.retire||80)){lines.push(`I retired from my career as ${c.name.toLowerCase()}.`);life.special=null}
}
function bizYear(lines,delta){
  for(const b of [...life.biz]){
    const v=VENTURES.find(x=>x[0]===b.type),skill=life.skills[v[4]];
    const price={low:.92,normal:1,high:1.2}[b.price];
    let market=1+rnd(-v[3],v[3]),note="";
    if(v[3]>=.8&&chance(.07)){market*=4;note=" It was a breakout year!"}
    else if(chance(.05)){market*=.4;note=" A bad market hurt sales."}
    const revenue=b.invested*.9*(.5+b.rep/100)*(.8+b.quality/250)*(.9+skill/500)*(1+b.staff*.12)*price*Math.max(0,market);
    const cost=b.invested*(.6+b.staff*.07);
    const profit=Math.round(revenue-cost);b.profit=profit;b.years++;
    b.rep=clamp(b.rep-3+(b.price==="low"?5:b.price==="high"&&b.quality<70?-6:0)+(b.quality>=70?4:0));
    b.quality=clamp(b.quality-(b.touched?4:12));if(!b.touched){b.rep=clamp(b.rep-7);note+=" I neglected it."}b.touched=false;
    const mine=Math.round(profit>0?profit*b.share*(life.age>=18?.7:1):profit*b.share);
    if(life.money+mine<0){
      life.money=0;life.biz.splice(life.biz.indexOf(b),1);
      lines.push(`${b.name} went bankrupt.`);delta[0]-=18;continue;
    }
    life.money+=mine;
    lines.push(`${b.name} ${mine>=0?"earned me "+usd(mine):"lost "+usd(-mine)}.${note}`);
  }
}

/* ---------- the menu ---------- */
let tab="Study",open=new Set(),interview=null,pick_=null;
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids.filter(k=>k!=null&&k!==false));return e};
const small=t=>el("small",{textContent:t});
const box=(...kids)=>el("div",{className:"box"},...kids);
const heading=t=>el("h3",{textContent:t});
const row=(...kids)=>el("div",{className:"actions"},...kids);
const named=(title,text)=>{
  const words=el("div",{},el("b",{textContent:title}),text);
  return ART_OF[title]?el("div",{className:"named"},artNode(tile(...ART_OF[title])),words):words;
};
const item=(title,sub,btn)=>el("div",{className:"item"},named(title,small(sub)),btn);
const meter=(label,v)=>{const i=el("i");i.style.width=v+"%";return el("div",{className:"meter"},el("span",{},label,el("b",{textContent:v+"%"})),el("div",{},i))};
const plain=(label,run,off,cls="")=>el("button",{type:"button",className:"pill "+cls,textContent:label,disabled:!!off,onclick:run});
// most actions can be used once a year
const once=(label,key,run,off,time=1)=>plain(label,()=>{
  if(timeLeft()<time)return;
  snap=measure();life.used+=time;life.done[key]=1;
  const strain=STRAIN[label.replace(/ \(.*\)$/,"")]??5;
  if(/Study|tutor|homework/i.test(label))life.done.studied=1;
  const tired=life.stress>=65&&strain>6&&chance((life.stress-55)/80);
  life.stress=clamp(life.stress+strain);
  const biz=key.match(/^(\d):/);if(biz&&life.biz[+biz[1]])life.biz[+biz[1]].touched=true;
  if(tired){bump(0,-6);done(`I tried to ${label.toLowerCase()}, but I was too stressed and it went nowhere.`)}else run();
},off||life.done[key]||timeLeft()<time);
// things that take no time, like walking away
const free=(label,run,off,cls)=>plain(label,()=>{snap=measure();run()},off,cls);
function group(title,count,...kids){
  const d=el("details",{className:"box",open:open.has(title)},el("summary",{},named(title,""),small(count)),...kids);
  d.ontoggle=()=>d.open?open.add(title):open.delete(title);
  return d;
}
const CLEAN=["Police","Law","Education","Fire service","Banking","Finance"];
const lacking=req=>{
  if(req.age&&life.age<req.age)return "From age "+req.age;
  if(req.deg&&!req.deg.some(d=>life.degrees.includes(d))&&!(req.bootcamp&&life.skills.Computing>=req.bootcamp))
    return "Needs "+req.deg.join(" or ")+(req.bootcamp?` (or Computing ${req.bootcamp})`:"");
  if(req.s&&life.stats[2]<req.s)return `Needs ${req.s} smarts`;
  if(req.hp&&life.stats[1]<req.hp)return `Needs ${req.hp} health`;
  if(req.l&&life.stats[3]<req.l)return `Needs ${req.l} looks`;
  if(req.skill&&life.skills[req.skill[0]]<req.skill[1])return `Needs ${req.skill[0]} skill ${req.skill[1]}`;
  return "";
};
// [skill that decides it, what happens if you lose]
const CHECK={"Enter a spelling bee":["Language","I went out in the first round of the spelling bee."],"Enter the science fair":["Science","My science project fell apart in front of the judges."],"Maths olympiad":["Maths","I could barely answer anything at the maths olympiad."],"School play":["Acting","I forgot my lines in the school play."],"Talent show":["Music","The talent show crowd was not impressed."]};
function schoolActions(list){
  return row(...list.filter(a=>life.age>=a[3]).map(([label,text,fx,,cost,risk])=>
    once(cost?`${label} (${usd(cost)})`:label,"school:"+label,()=>{
      pay(cost);
      const c=CHECK[label];
      if(c&&!chance(.15+life.skills[c[0]]/130)){apply({h:-8,p:-5,sk:{[c[0]]:3}});done(c[1])}
      else if(label==="Make a new friend"&&!chance(.3+life.pop/140)){apply({h:-7,p:-4});done("I tried to make a friend but got brushed off.")}
      else if(label==="Skip class"&&chance(.4)){apply({g:-12,warn:1});done("I skipped class and got caught. That is a warning.")}
      else if(risk&&chance(risk[0])){apply(risk[2]);if(/prank|cheat/i.test(label))warn(label==="Cheat on a test"?2:1);done(risk[1])}
      else{
        if(label==="Make a new friend"){const q=person("friend",Math.max(4,life.age+between(-1,1)),{rel:between(50,68)});text=`I made a new friend in class, ${q.first}.`}
        else if(label==="Help a classmate"){const q=life.people.filter(x=>x.role==="classmate"&&x.alive);if(q.length){const x=any(q);setRel(x,10);text=`I helped ${x.first} who was struggling.`}}
        apply(fx);done(text)}
    },!canPay(cost))));
}
function enrol(name,kind,len,fee,skill,degree,need=0){
  if(kind!=="Trade school"&&!chance(Math.max(.08,Math.min(.95,.45+(life.grades-55)/90+(life.stats[2]-need)/90)))){bump(0,-10);return done(`${name} rejected my application.`)}
  const pays=/Wealthy|rich/.test(life.family)?"family":life.stats[2]>=85||life.grades>=90?"scholarship":"loan";
  life.uni={name,kind,len,fee,skill,degree,year:0,pays};
  if(life.job&&!life.job.part)life.job=null;
  done(`I enrolled in ${name}.`);
}
function studyTab(){
  const a=life.age,out=[];
  if(a<6)out.push(box(small("School starts at age 6. Until then, just enjoy being little.")));
  else if(a<18){
    out.push(box(item(a<11?"Primary school":a<16?"Secondary school":"Sixth form",`Age ${a}`,""),meter("Grades",life.grades),meter("Popularity",life.pop)),
      heading("Things to do"),box(schoolActions(SCHOOL)),
      heading("Clubs and teams"),box(small(`Join up to 3. Each one builds a skill every year. (${life.clubs.length}/3)`),
        ...CLUBS.filter(c=>a>=c[2]).map(([n,k])=>{const on=life.clubs.includes(n);
          return item(n,"Builds "+k,plain(on?"Leave":"Join",()=>{snap=measure();if(!on){life.used++;life.stress=clamp(life.stress+3)}
            on?life.clubs.splice(life.clubs.indexOf(n),1):life.clubs.push(n);
            done(on?`I left the ${n} club.`:`I joined the ${n} club.`)},!on&&(life.clubs.length>=3||!timeLeft())))})));
  }else if(life.uni){
    const u=life.uni;
    out.push(box(item(u.name,`${u.kind}, year ${u.year+1} of ${u.len} · paid by ${u.pays}`,""),meter("Grades",life.grades),meter("Popularity",life.pop)),
      heading("Campus life"),box(row(
        ...CAMPUS.map(([label,text,fx,cost,risk])=>once(cost?`${label} (${usd(cost)})`:label,"campus:"+label,()=>{
          pay(cost);if(risk&&chance(risk[0])){apply(risk[2]);done(risk[1])}else{apply(fx);done(text)}},!canPay(cost))),
        once("Cheat on an exam","ucheat",()=>{if(chance(.4)){life.uni=null;apply({h:-25});done("I was caught cheating and expelled from university.")}else{apply({g:18});done("I cheated on an exam and nobody noticed.")}}),
        u.pays==="loan"&&once("Apply for a scholarship","scholar",()=>{
          if(chance(life.grades/160)){u.pays="scholarship";done("I won a scholarship!")}else done("My scholarship application was rejected.")}),
        free("Drop out",()=>{life.uni=null;apply({h:-6});done(`I dropped out of ${u.name}.`)}))));
  }else{
    out.push(box(small((life.degrees.length?"Qualifications: "+life.degrees.join(", "):"Highest qualification: school certificate")+(life.debt?` · Debt ${usd(life.debt)}`:"")),
      small("Rich families pay your fees. 85+ smarts or 90+ grades earns a scholarship. Otherwise you take a loan.")));
    const has=n=>life.degrees.includes(n);
    if(!life.cert)out.push(box(el("b",{textContent:"No school certificate"}),small("Universities will not take you. Trade school is still open."),row(
      once("Sit the equivalency exam ($300)","equiv",()=>{life.money-=300;if(chance(life.stats[2]/120)){life.cert=true;done("I passed the equivalency exam!")}else{bump(0,-8);done("I failed the equivalency exam.")}},life.money<300))));
    out.push(heading("Higher education"),
      group("University",`${UNI.length} subjects, 4 years`,...UNI.filter(m=>!has(m[0])).map(([n,s,k])=>
        item(n,s?`Needs ${s} smarts`:"Open to everyone",once("Apply","uni:"+n,()=>enrol(n,"University",4,6000,k,n,s),life.stats[2]<s||!life.cert)))),
      group("Trade school",`${TRADE.length} courses, 1 to 2 years`,...TRADE.filter(m=>!has(m[0])).map(([n,y,f,s,k])=>
        item(n,`${y} yr · ${usd(f)} a year${s?` · ${s} smarts`:""}`,once("Enrol","trade:"+n,()=>enrol(n,"Trade school",y,f,k,n,s),life.stats[2]<s)))),
      group("Graduate school","Medicine, law, MBA and more",...GRAD.filter(g=>!has(g[4])).map(([n,y,f,s,d,from])=>{
        const ok=from==="any"?life.degrees.some(x=>UNI.some(u=>u[0]===x)):from.some(has);
        return item(n,`${y} yr · ${usd(f)} a year · ${s} smarts · ${from==="any"?"any university degree":"needs "+from.join(" or ")}`,
          once("Apply","grad:"+n,()=>enrol(n,"Graduate",y,f,"Science",d,s),!ok||life.stats[2]<s))})));
  }
  if(a>=6)out.push(heading("Short courses"),group("Learn a skill",`${COURSES.length} courses`,...COURSES.filter(c=>a>=c[4]).map(([n,k,g,cost])=>
    item(n,`${usd(cost)}${familyPays(cost)?", family pays":""} · ${k} +${g}`,once("Take","course:"+n,()=>{pay(cost);apply({sk:{[k]:g}});done(`I took a ${n.toLowerCase()}.`)},!canPay(cost))))));
  out.push(heading("Your skills"),box(el("div",{className:"skills"},...SKILLS.map(k=>meter(k,life.skills[k])))));
  return out;
}
function hire(field,rank,title,money,part){
  life.job={field,rank,title,pay:money,part,perf:50,boss:50,years:0,inRank:0};
  if(!part)life.special=null;
  done(`I got a ${part?"part-time ":""}job as ${title.toLowerCase()}.`);
}
function jobsTab(){
  const a=life.age,j=life.job,out=[];
  if(interview){
    const {q,opts,t,rank}=interview;const [title,money]=t[2][rank];
    return [heading(`Interview: ${title}`),box(el("b",{textContent:q}),...opts.map(([text,odds])=>plain(text,()=>{
      interview=null;snap=measure();
      const bonus=Math.min(.15,((life.xp[t[0]]||0)+(life.xp.internship||0))*.04)+(life.stats[2]-50)/400;
      if(chance(odds+bonus-penalty()))hire(t[0],rank,title,money,false);else done(`I interviewed for ${title.toLowerCase()} but was not hired.`);
    },false,"answer")))];
  }
  if(j)out.push(heading("Your job"),box(item(j.title,`${j.part?"Part-time":j.field||"Full-time"} · ${usd(j.pay)} a year · ${j.years} yr`,""),
    meter("Performance",j.perf),meter("Boss likes you",Math.round(j.boss??50)),row(
      once("Work harder","hard",()=>{j.perf=clamp(j.perf+18);bump(0,-4);done("I put extra effort into my job.")}),
      once("Work overtime","over",()=>{const m=Math.round(j.pay*.08);life.money+=m;j.perf=clamp(j.perf+8);bump(1,-4);bump(0,-4);done(`I worked overtime and made an extra ${usd(m)}.`)}),
      once("Chat with the boss","boss",()=>{j.boss=clamp((j.boss??50)+14);done("I had a good chat with my boss.")}),
      once("Befriend coworkers","mates",()=>{const q=life.people.filter(x=>x.role==="coworker"&&x.alive);let t="I got closer to my coworkers.";if(q.length){const x=any(q);setRel(x,10);t=`I got closer to ${x.first} at work.`}bump(0,8);done(t)}),
      once("Train on the job","train",()=>{j.perf=clamp(j.perf+10);bump(2,2);apply({sk:{Leadership:4}});done("I completed a training course at work.")}),
      once("Take a holiday","holiday",()=>{bump(0,14);bump(1,4);j.perf=clamp(j.perf-6);done("I took a well-earned holiday.")}),
      once("Ask for a raise","raise",()=>{
        if(j.perf>=60&&chance(.35+(j.boss??50)/200)){j.pay=Math.round(j.pay*1.1);bump(0,6);done("My boss gave me a raise.")}
        else{j.boss=clamp((j.boss??50)-8);bump(0,-5);done("My boss turned down my request for a raise.")}}),
      !j.part&&once("Ask for promotion","promo",()=>{
        const lines=[];
        if(j.perf>=70&&(j.inRank||0)>=1&&chance(.2+(j.boss??50)/200)){promote(lines);done(lines[0])}
        else{j.boss=clamp((j.boss??50)-6);done("I was told I am not ready for a promotion yet.")}}),
      free("Quit",()=>{life.job=null;life.record.quits++;done(`I quit my job as ${j.title.toLowerCase()}.`)}))));
  if(a>=10)out.push(heading("Quick gigs"),group("Odd jobs","Once a year each",...GIGS.filter(g=>a>=g[1]).map(([n,,lo,hi])=>
    item(n,`${usd(lo)} to ${usd(hi)}`,once("Do it","gig:"+n,()=>{if(chance(.18)){bump(0,-7);return done(`${n}: it went wrong and I earned nothing.`)}const m=Math.round(rnd(lo,hi));life.money+=m;done(`${n}: I earned ${usd(m)}.`)})))));
  if(a>=12&&a<65)out.push(heading("Part-time"),group("Part-time jobs",`${PART.filter(p=>a>=p[2]).length} open to your age`,...PART.map(([title,money,min,s])=>{
    const miss=lacking({age:min,s});
    return item(title,`${usd(money)} a year${miss?" · "+miss:""}`,once(j?.title===title?"Current":"Apply","job:"+title,()=>{
      if(chance(.75-penalty()))hire(null,0,title,money,true);else done(`I applied to be ${title.toLowerCase()} but was not hired.`)},miss||j?.title===title))})));
  if(a>=18&&a<65){
    out.push(heading(`Full-time careers (${TRACKS.length} fields)`));
    if(life.uni)out.push(box(small("Finish or leave your studies to work full-time.")));
    else{
      const sorted=[...TRACKS].sort((x,y)=>!!lacking(x[1])-!!lacking(y[1]));
      for(const t of sorted){
        const miss=life.record.crimes&&CLEAN.includes(t[0])?"Your record rules this out":lacking(t[1]),rank=(life.xp[t[0]]||0)>=8?Math.min(2,t[2].length-1):(life.xp[t[0]]||0)>=4?1:0,[title,money]=t[2][rank];
        out.push(group(t[0],miss?"Locked":`Hiring: ${title}, ${usd(money)}`,
          small("Ladder: "+t[2].map(r=>r[0]).join(" → ")),miss?small(miss):null,
          once(j?.field===t[0]?"You work here":`Apply as ${title.toLowerCase()}`,"track:"+t[0],()=>{
            const [q,...as]=INTERVIEW[Math.random()*INTERVIEW.length|0];
            interview={q,t,rank,opts:[[as[0],.85],[as[1],.4],[as[2],.25]].sort(()=>Math.random()-.5)};
            drawSheet();$("sbody").scrollTop=0},miss||j?.field===t[0])));
      }
    }
  }
  if(a>=65)out.push(box(small("You are past retirement age. Gigs, careers in public life and your businesses are still open.")));
  if(a<10)out.push(box(small("Odd jobs open at age 10.")));
  return out;
}
function careersTab(){
  const sp=life.special,a=life.age,out=[];
  if(sp){
    const c=SPECIAL.find(x=>x.name===sp.name),r=c.ranks[sp.rank],next=c.ranks[sp.rank+1];
    out.push(heading("Your career"),box(item(r[0],`${c.name} · about ${usd(r[1])} a year · ${sp.years} yr`,""),meter(c.meter,sp.fame),
      small(next?`Next: ${next[0]} at ${c.meter.toLowerCase()} ${next[2]}`:"You are at the very top."),row(
        ...c.acts.map(([label,gain,text,fx,risk,need])=>once(label,"sp:"+label,()=>{
          if(risk&&chance(risk[0])){sp.fame=clamp(sp.fame+risk[2]);apply(risk[3]);done(risk[1])}
          else{sp.fame=clamp(sp.fame+gain);apply(fx);done(text)}
        },(need&&sp.fame<need)||(fx.m<0&&life.money<-fx.m))),
        c.election&&next&&once("Run for higher office","elect",()=>{
          if(sp.fame>=next[2]&&chance(.35+(sp.fame-next[2])/60+life.skills.Leadership/400)){sp.rank++;bump(0,18);done(`I won the election and became ${next[0].toLowerCase()}!`)}
          else{sp.fame=clamp(sp.fame-12);bump(0,-12);done(`I lost the race for ${next[0].toLowerCase()}.`)}},sp.fame<next[2]),
        free("Retire from this",()=>{life.special=null;done(`I left my career as ${c.name.toLowerCase()}.`)}))));
    if(typeof studioView==='function')out.push(...studioView(sp,c));
  }
  for(const g of [...new Set(SPECIAL.filter(c=>!c.era||c.era===life.era).map(c=>c.group))]){
    out.push(heading(g),box(...SPECIAL.filter(c=>c.group===g&&(!c.era||c.era===life.era)).map(c=>{
      const miss=life.record.crimes&&c.group==="Public service"?"Your record rules this out":a<c.age?"From age "+c.age:a>(c.max||70)?"Too old to start":lacking(c.req);
      const on=sp?.name===c.name;
      return item(c.name,on?"Your current career":miss||c.ranks.map(x=>x[0]).join(" → "),once(on?"Current":"Try out","try:"+c.name,()=>{
        const bonus=c.req.skill?(life.skills[c.req.skill[0]]-c.req.skill[1])/150:(life.stats[3]-50)/300;
        if(chance(.35+bonus-penalty())){
          life.special={name:c.name,rank:0,fame:c.meter==="Approval"?20:5,years:0};
          if(life.job&&!life.job.part)life.job=null;
          done(`I started out as ${c.ranks[0][0].toLowerCase()}!`);
        }else{bump(0,-8);done(`I tried to become ${c.name.toLowerCase()} but did not make it this year.`)}
      },miss||on))})));
  }
  return out;
}
const worth=b=>Math.max(0,Math.round((b.invested*(.5+b.rep/200+b.quality/400)+Math.max(0,b.profit)*2)*b.share));
function bizTab(){
  const a=life.age,out=[];
  if(a<8)return [box(small("You can run your first lemonade stand at age 8."))];
  if(pick_){
    const [type,,cost]=pick_;
    const input=el("input",{type:"text",id:"bizName",maxLength:28,value:`${life.name.split(" ").pop()}'s ${type}`});
    const open_=(loan)=>{
      snap=measure();life.used++;
      const name=input.value.trim()||type;
      if(loan){life.debt+=cost}else pay(cost);
      life.biz.push({type,name,invested:cost,touched:true,rep:35,quality:45,staff:0,price:"normal",share:1,profit:0,years:0,branches:1});
      pick_=null;done(`I started ${name}${loan?" with a bank loan":""}.`);
    };
    return [heading("Name your "+type.toLowerCase()),box(el("label",{},"Business name",input),small("Start-up cost "+usd(cost)),row(
      plain("Pay and open",()=>open_(false),!canPay(cost)||!timeLeft(),"primary"),
      a>=18&&plain("Open with a loan",()=>open_(true),!timeLeft()||life.debt+cost>Math.max(100000,life.money*5)),
      plain("Cancel",()=>{pick_=null;drawSheet()})))];
  }
  life.biz.forEach((b,i)=>{
    const base=VENTURES.find(v=>v[0]===b.type)[2],k=i+":";
    const spend=(label,part,run)=>{const c=Math.max(20,Math.round(base*part));return once(`${label} (${usd(c)})`,k+label,()=>{life.money-=c;run()},life.money<c)};
    out.push(heading(b.name),box(
      item(b.type,`${b.branches} location${b.branches>1?"s":""} · ${b.staff} staff · you own ${Math.round(b.share*100)}%`,""),
      small(`Worth about ${usd(worth(b))} to you · ${b.years?`last year ${b.profit>=0?"profit":"loss"} ${usd(Math.abs(b.profit))}`:"first results after you age up"}`),
      meter("Reputation",b.rep),meter("Quality",b.quality),
      small("Prices"),row(...["low","normal","high"].map(p=>plain(p[0].toUpperCase()+p.slice(1),()=>{b.price=p;saveLife();drawSheet()},false,b.price===p?"primary":""))),
      row(
        spend("Advertise",.1,()=>{b.rep=clamp(b.rep+14);done(`I advertised ${b.name}.`)}),
        spend("Improve quality",.12,()=>{b.quality=clamp(b.quality+16);done(`I upgraded things at ${b.name}.`)}),
        once("Work the floor",k+"floor",()=>{b.quality=clamp(b.quality+6);b.rep=clamp(b.rep+4);bump(0,-3);apply({sk:{Business:5,Leadership:3}});done(`I put in long hours at ${b.name}.`)}),
        free("Hire staff",()=>{b.staff++;done(`I hired someone at ${b.name}.`)},b.staff>=5*b.branches||b.type==="Lemonade stand"),
        free("Let staff go",()=>{b.staff--;b.rep=clamp(b.rep-5);done(`I let someone go from ${b.name}.`)},!b.staff),
        spend("Open a new location",1,()=>{b.invested+=base;b.branches++;done(`${b.name} opened a new location.`)}),
        b.share>.5&&worth(b)>0&&once("Take an investor",k+"inv",()=>{const c=Math.round(worth(b)*.3);life.money+=c;b.share*=.75;done(`An investor paid ${usd(c)} for part of ${b.name}.`)},b.years<1),
        free("Sell",()=>{const c=worth(b);life.money+=c;life.biz.splice(i,1);done(`I sold ${b.name} for ${usd(c)}.`)},!b.years),
        free("Close down",()=>{life.biz.splice(i,1);done(`I closed ${b.name}.`)}))));
  });
  out.push(heading("Start a business"),box(small(`You can run 3 at once. (${life.biz.length}/3)`),...VENTURES.map(v=>{
    const [type,min,cost,risk]=v;
    return item(type,`${usd(cost)} · ${risk>=.8?"very risky":risk>=.45?"risky":"steady"}${a<min?` · from age ${min}`:""}`,
      plain("Start",()=>{pick_=v;drawSheet();$("sbody").scrollTop=0},a<min||life.biz.length>=3))})));
  if(a>=18)out.push(heading("Bank"),box(small(`You owe ${usd(life.debt)}. Loans grow 5% a year and are paid back automatically.`),row(
    ...[10000,50000,250000].map(n=>free("Borrow "+usd(n),()=>{life.money+=n;life.debt+=n;done(`I borrowed ${usd(n)} from the bank.`)},life.debt+n>Math.max(100000,life.money*3))),
    free("Repay",()=>{const n=Math.min(life.money,life.debt);life.money-=n;life.debt-=n;done(`I repaid ${usd(n)} of my loans.`)},!life.debt||!life.money))));
  return out;
}
const TABS={Study:studyTab,Jobs:jobsTab,Careers:careersTab,Business:bizTab};
function drawSheet(){
  if(screenName!=="work")return drawWorld();
  $("sTitle").textContent="Occupation";
  const top=$("sbody").scrollTop,total=budget(),left=timeLeft();
  const stress=meter("Stress",life.stress);if(life.stress>=65)stress.classList.add("bad");
  $("vitals").replaceChildren(
    el("div",{},el("b",{textContent:left?`Time left this year`:"No time left. Age up."}),el("div",{className:"dots"},...Array.from({length:total},(_,i)=>el("i",{className:i<left?"on":""})))),
    stress);
  $("stabs").replaceChildren(...Object.keys(TABS).map(n=>{
    const b=plain(n,()=>{tab=n;interview=pick_=null;drawSheet();$("sbody").scrollTop=0});
    b.setAttribute("aria-current",n===tab);return b}));
  $("sSub").textContent=life.record.crimes||life.record.fired||life.record.warnings?
    `Record: warnings ${life.record.warnings} · firings ${life.record.fired} · offences ${life.record.crimes}`:"Clean record";
  $("sbody").replaceChildren(...TABS[tab]());$("sbody").scrollTop=top;
}
let screenName="work";
const DOCK=["work","people","assets","menu"];
function closeWork(){$("sheet").hidden=true;$("life").classList.remove("working");DOCK.forEach(id=>$(id).removeAttribute("aria-current"))}
function showScreen(name){
  closeWork();screenName=name;
  $("sheet").hidden=false;$("life").classList.add("working");$(name).setAttribute("aria-current","true");
  drawSheet();$("sbody").scrollTop=0;
}
$("work").onclick=()=>{
  if(life.dead){ended();return}
  if(screenName==="work"&&!$("sheet").hidden){closeWork();return}
  interview=pick_=null;open.clear();tab=life.age<18?"Study":"Jobs";showScreen("work");
};
$("sClose").onclick=closeWork;

/* ---------- choices that come to you ---------- */
// [id, when it can happen, title, situation, [[choice, [[weight, outcome, effects] ...]] ...]]
const kid=(a,b)=>()=>life.age>=a&&life.age<=b;
const working=()=>!!life.job, owner=()=>life.biz.length>0&&life.age>=16, famous=()=>!!life.special;
const DILEMMAS=[
["toy",kid(4,8),"The shiny toy","A classmate left a toy you really want on the bench.",[
 ["Give it to the teacher",[[1,"The teacher praised me in front of everyone.",{p:6,h:6}]]],
 ["Keep it",[[1,"I kept the toy and nobody found out. It felt a bit wrong.",{h:3}],[1,"Someone saw it in my bag. I was in trouble.",{h:-10,p:-12,warn:1}]]]]],
["veg",kid(3,9),"Dinner standoff","Your plate is full of vegetables.",[
 ["Eat them",[[1,"I ate every bite.",{hp:6,h:-3}]]],["Hide them",[[1,"I got away with it.",{h:5,hp:-4}],[1,"My parents found them in a plant pot.",{h:-7}]]]]],
["bully",kid(8,17),"Trouble in the corridor","A bigger student is picking on someone from your class.",[
 ["Tell a teacher",[[2,"The teacher stepped in. My classmate thanked me.",{p:5,h:6}],[1,"Some kids called me a snitch.",{p:-10,h:-4}]]],
 ["Stand up to them",[[1,"They backed down. People were impressed.",{p:18,h:10}],[1,"It turned into a scuffle and we were both punished.",{hp:-12,warn:1,p:4}]]],
 ["Walk past",[[1,"I walked past. I kept thinking about it all week.",{h:-9}]]]]],
["test",kid(10,17),"The leaked answers","A friend offers you the answers to tomorrow's exam.",[
 ["Refuse and revise",[[1,"I revised late and did it honestly.",{g:6,st:9,s:2}]]],
 ["Take them",[[3,"I aced the exam. Nobody knows.",{g:20}],[2,"The leak was traced to us. Zero marks.",{g:-28,warn:2,h:-12}]]]]],
["party",kid(14,24),"Big night","There is a party the night before something important.",[
 ["Go",[[2,"I had the night of the year.",{h:12,p:10,g:-8,st:-14,perf:-8}],[1,"I overslept and missed everything the next day.",{g:-16,perf:-18,h:-6}]]],
 ["Stay in",[[1,"I stayed in and was ready in the morning.",{g:7,perf:6,p:-5}]]]]],
["phone",kid(11,17),"Screen time","Your parents want your phone off at ten.",[
 ["Agree",[[1,"I slept properly for once.",{hp:6,st:-8,h:-3}]]],["Sneak it",[[1,"I scrolled until three every night.",{h:5,g:-9,hp:-6}],[1,"I got caught and lost the phone for a month.",{h:-11,p:-6}]]]]],
["wallet",()=>life.age>=12,"A wallet on the pavement","It is full of cash and has an ID card inside.",[
 ["Return it",[[3,"The owner thanked me warmly.",{h:9}],[1,"The owner insisted on giving me a reward.",{h:9,m:300}]]],
 ["Keep the cash",[[3,"I pocketed the money.",{m:450,h:-4}],[1,"A camera caught me. The police got involved.",{h:-18,crime:true,warn:1}]]]]],
["boss_late",working,"Unpaid weekend","Your boss asks you to work all weekend for nothing.",[
 ["Do it",[[1,"My boss noticed the effort.",{boss:16,perf:9,st:18}]]],["Say no politely",[[2,"My boss accepted it, a little coldly.",{boss:-8,st:-6}],[1,"My boss held it against me.",{boss:-22,perf:-6}]]],
 ["Complain loudly",[[1,"The team backed me and the request was dropped.",{h:8,boss:-12}],[1,"I was let go for my attitude.",{fired:true,h:-16}]]]]],
["till",working,"Nobody is counting","The accounts have a gap you could quietly use.",[
 ["Report it",[[1,"My honesty earned real trust.",{boss:18,perf:4}]]],["Ignore it",[[1,"I left it alone.",{}]]],
 ["Take the money",[[1,"I took it and nobody has noticed.",{m:6000,st:16}],[1,"An audit caught me. I was fired and fined.",{fired:true,crime:true,m:-9000,h:-25}]]]]],
["credit",working,"Stolen idea","A coworker presents your idea as their own.",[
 ["Raise it calmly",[[2,"The truth came out and I got the credit.",{perf:10,boss:8}],[1,"Nobody believed me.",{h:-9,st:8}]]],
 ["Let it go",[[1,"They got praised for my work.",{h:-8,perf:-6}]]],["Shout at them",[[1,"I made a scene and got a formal complaint.",{boss:-20,perf:-10,h:4}]]]]],
["rival_offer",working,"Poached","Another company offers more pay for a risky new role.",[
 ["Take it",[[2,"The move paid off.",{raise:.3,h:10,boss:0}],[1,"The new company collapsed within months.",{fired:true,h:-18}]]],
 ["Use it to bargain",[[1,"My boss matched part of the offer.",{raise:.15,h:6}],[1,"My boss told me to go ahead and leave.",{boss:-18,st:10}]]],
 ["Stay loyal",[[1,"My boss appreciated the loyalty.",{boss:12}]]]]],
["sick_work",working,"Coming down with something","You feel ill and a big deadline is due.",[
 ["Work through it",[[1,"I delivered, then felt awful.",{perf:12,hp:-10,st:10}],[1,"I made a serious mistake while feverish.",{perf:-16,hp:-12}]]],
 ["Take sick leave",[[1,"I rested and recovered.",{hp:7,perf:-6,st:-10}]]]]],
["review",owner,"One-star storm","An angry review of your business is spreading.",[
 ["Apologise and fix it",[[1,"Customers respected the response.",{m:-500,br:8,bq:6}]]],["Argue back",[[1,"People took my side.",{br:9}],[3,"It made everything much worse.",{br:-24,h:-9,st:10}]]],["Ignore it",[[1,"It lingered for months.",{br:-11}]]]]],
["cheap",owner,"A cheaper supplier","You can cut costs with lower-grade supplies.",[
 ["Keep quality",[[1,"Regulars noticed I never cut corners.",{br:5,bq:5}]]],["Switch",[[1,"I saved money and few noticed.",{m:3000,bq:-14}],[1,"Customers noticed fast.",{m:1500,br:-22,bq:-18}]]]]],
["tax",()=>owner()&&life.age>=18,"Tax season","You could leave some cash sales off the books.",[
 ["Declare everything",[[1,"I paid every bit I owed.",{m:-800,h:2}]]],["Hide some",[[2,"I kept the extra money.",{m:5000,st:14}],[1,"I was audited, fined and given a record.",{m:-15000,crime:true,br:-14,h:-18}]]]]],
["scandal",famous,"Cameras outside","A false rumour about you is trending.",[
 ["Answer it honestly",[[2,"Fans believed me.",{fame:6}],[1,"Answering only fed it.",{fame:-10,st:12}]]],["Stay silent",[[1,"It faded slowly.",{fame:-6,st:6}]]],["Stir it up",[[1,"The drama made me bigger.",{fame:15,h:-6}],[2,"Sponsors walked away.",{fame:-18,m:-5000}]]]]],
["invest",()=>life.age>=20&&life.money>=2000,"Hot tip","A friend swears an investment will triple your money.",[
 ["Put in half your savings",[[1,"It actually tripled that stake!",{win:true,h:18}],[3,"It was worthless. The money is gone.",{lose:true,h:-18,st:12}]]],["Pass",[[1,"I kept my money safe.",{}]]]]],
["lend",()=>life.age>=18&&life.money>=1000,"A loan to a friend","An old friend asks to borrow $1,000.",[
 ["Lend it",[[1,"They paid me back with a thank-you gift.",{m:200,h:8}],[1,"They stopped answering my calls.",{m:-1000,h:-10}]]],["Say no",[[1,"Things have been awkward since.",{h:-5}]]]]],
["gym",()=>life.age>=18&&life.age<=70,"Check-up","The doctor says you need to look after yourself.",[
 ["Change your habits",[[1,"I felt better within months.",{hp:11,st:-8,h:3}]]],["Shrug it off",[[2,"I carried on as before.",{hp:-9}],[1,"I ended up in hospital with a big bill.",{hp:-20,m:-3000,h:-10}]]]]],
["scam",()=>life.age>=18,"You have won!","A message says you won a prize and need to pay a small fee.",[
 ["Delete it",[[1,"Obviously a scam.",{}]]],["Pay the fee",[[1,"It was a scam and they emptied some of my account.",{m:-2500,h:-12}]]]]]];
function dilemma(id){
  const d=DILEMMAS.find(x=>x[0]===id);if(!d){life.pending=null;return}
  const [g,t]={toy:["gift","pink"],veg:["leaf","green"],bully:["people","red"],test:["book","blue"],party:["note","purple"],phone:["phone","slate"],wallet:["coin","brown"],boss_late:["case","indigo"],till:["bank","green"],credit:["chat","orange"],rival_offer:["trend","teal"],sick_work:["cross","red"],review:["star","gold"],cheap:["cart","orange"],tax:["coin","slate"],scandal:["camera","pink"],invest:["trend","gold"],lend:["coin","teal"],gym:["cross","green"],scam:["warn","red"]}[id]||["pin","indigo"];
  popArt=tile(g,t,"art big");
  const [,,title,text,choices]=d;
  popup(title,text,[],choices.map(([label,outcomes])=>plain(label,()=>{
    let roll=Math.random()*outcomes.reduce((a,o)=>a+o[0],0);
    const [,result,fx]=outcomes.find(o=>(roll-=o[0])<0);
    snap=measure();life.pending=null;
    const half=Math.round(life.money/2);
    apply(fx);if(fx.win)life.money+=half*2;if(fx.lose)life.money-=half;
    done(result);
  })));
}
function afterYear(){
  if(life.age<4||Math.random()>.7)return;
  const pool=DILEMMAS.filter(d=>d[1]()&&!(life.age-(life.seen[d[0]]??-99)<8));
  if(!pool.length)return;
  const d=pool[Math.random()*pool.length|0];
  life.seen[d[0]]=life.age;life.pending=d[0];saveLife();dilemma(d[0]);
}
$("pop").addEventListener("cancel",e=>e.preventDefault());
