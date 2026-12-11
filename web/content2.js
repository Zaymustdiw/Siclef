/* v0.16 content pack 2: hobbies, travel, more activities, choices and random events. */
(function(){
const cpi=()=>life.eng&&life.eng.eco?life.eng.eco.cpi:1;
const pick_=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- hobbies: row = [label, sub, cost, minAge, glyph, tint, skill, text, effects] ---------- */
const HOBBY=[
["Learn guitar","Strings and sore fingers",0,8,"note","brown","Music","I practised guitar until I could play a whole song.",{h:4}],
["Learn piano","Scales every evening",0,6,"note","indigo","Music","I practised piano and my hands are getting faster.",{h:3}],
["Sing in a choir","Voices together",0,8,"note","pink","Music","I joined a choir and we sounded great.",{h:5,p:1}],
["Write songs","Turn feelings into lyrics",0,10,"pen","purple","Music","I wrote a song I am proud of.",{h:5}],
["Paint landscapes","Easel outdoors",120,8,"brush","orange","Art","I painted a landscape I wanted to keep.",{h:5}],
["Sketch portraits","Faces take patience",0,8,"pen","slate","Art","I filled a sketchbook with portraits.",{h:4}],
["Pottery class","Clay and wheel",160,10,"brush","brown","Art","I made a bowl that only wobbles a little.",{h:5}],
["Photography walk","Chasing light",0,10,"camera","teal","Art","I took photos I am happy to show people.",{h:4}],
["Write a short story","Make something up",0,10,"pen","blue","Writing","I finished a short story.",{h:4,s:1}],
["Keep a journal","Notes on your year",0,8,"book","brown","Writing","I kept a journal all year. It helped me think.",{h:3,st:-8}],
["Start a blog","Words for the internet",0,12,"laptop","indigo","Writing","My blog found a few loyal readers.",{h:4,p:1}],
["Learn to code","Build small programs",0,10,"code","teal","Computing","I built a few small programs and fixed my own bugs.",{h:3,s:2}],
["Build a robot","Wires and patience",250,12,"wrench","slate","Computing","I built a little robot that moves.",{h:5,s:2}],
["Learn chess","Think five moves ahead",0,6,"star","slate","Maths","I studied chess and my games improved.",{h:3,s:2}],
["Solve puzzles","Sudoku and crosswords",0,8,"brain","indigo","Maths","I solved puzzles all year. My mind feels sharper.",{h:2,s:3}],
["Learn a language","An hour a day",0,8,"chat","green","Language","I stuck with my language lessons and can hold a chat now.",{h:3}],
["Learn to cook","New dish every week",150,8,"chef","red","Cooking","I cooked something new each week and nailed a few.",{h:4}],
["Bake bread","Flour, water, time",40,8,"chef","orange","Cooking","My bread came out with a proper crust.",{h:4}],
["Grow vegetables","A small garden",60,8,"leaf","green","Science","I grew my own vegetables and they tasted better.",{h:4,hp:2}],
["Keep bees","Honey and stings",300,16,"leaf","gold","Science","My bees made honey this year.",{h:4,hp:1}],
["Go birdwatching","Quiet mornings",0,8,"fish","teal","Science","I logged dozens of bird species.",{h:4,st:-6}],
["Stargazing","Telescope nights",0,8,"star","indigo","Science","I spent clear nights counting stars and planets.",{h:5,s:1}],
["Join a debate club","Win with words",0,12,"chat","red","Leadership","I joined debates and learned to stand my ground.",{h:3,p:1}],
["Volunteer weekly","Help in your community",0,12,"heart","pink","Leadership","I volunteered every week and it felt good.",{h:6,p:2}],
["Run a book club","Read, then argue",0,14,"book","brown","Writing","My book club became the highlight of my month.",{h:5,p:1}],
["Learn to dance","Salsa, ballet or hip-hop",180,8,"star","pink","Acting","I learned to dance and stopped being shy about it.",{h:6,hp:3}],
["Act in a play","Community theatre",0,10,"mask","purple","Acting","I got a part in a play and the crowd loved it.",{h:6,p:2}],
["Do stand-up comedy","Open mic night",0,16,"mask","red","Acting","I tried stand-up. Some jokes landed, some did not.",{h:5,p:2}],
["Learn magic tricks","Cards and coins",30,8,"star","gold","Acting","I learned some tricks that fooled my friends.",{h:4}],
["Practice martial arts","Discipline and bruises",350,8,"shield","red","Sports","I trained martial arts and earned a new belt.",{h:3,hp:5,st:-6}],
["Take swimming lessons","Laps in the pool",100,6,"drop","blue","Sports","I swam laps all year and my stamina rose.",{h:3,hp:5}],
["Learn to surf","Wait for the wave",250,10,"fish","teal","Sports","I stood up on my board for the first time.",{h:6,hp:4}],
["Go rock climbing","Up the wall",200,10,"gym","orange","Sports","I climbed routes I thought were impossible.",{h:5,hp:5}],
["Run a 10k","Train for race day",60,10,"gym","green","Sports","I ran a 10k and finished with a smile.",{h:4,hp:6}],
["Yoga class","Stretch and breathe",150,10,"leaf","teal","Sports","I did yoga all year and sleep better.",{h:4,hp:4,st:-12}],
["Play football","Weekly match",0,6,"gym","green","Sports","I played football every week with a team.",{h:5,hp:4,p:1}],
["Play basketball","Pick-up games",0,6,"gym","orange","Sports","I got a lot better at basketball.",{h:5,hp:4}],
["Join a cycling club","Group rides",120,10,"bike","red","Sports","I rode with a cycling club and made friends.",{h:5,hp:5,p:1}],
["Learn to sail","Wind and knots",400,12,"boat","blue","Sports","I learned to sail and love the open water.",{h:6,hp:2}],
["Learn to fly","Lessons in a small plane",2500,16,"plane","slate","Science","I logged solo hours in a small plane.",{h:8,s:2}],
["Take a business course","Evening classes",400,16,"chart","slate","Business","I finished a business course.",{h:2,s:2}],
["Join Toastmasters","Public speaking",90,16,"horn","indigo","Leadership","I learned to speak in public without shaking.",{h:3,p:1}],
["Learn first aid","A skill that saves lives",60,12,"cross","red","Science","I earned a first aid certificate.",{h:3}],
["Learn woodworking","Make furniture",200,12,"hammer","brown","Art","I built a small table and it does not wobble.",{h:5}],
["Knit and sew","Make your own clothes",50,10,"pen","pink","Art","I made my own clothes and got compliments.",{h:4,l:1}],
["Make films","Shoot with friends",150,12,"camera","purple","Acting","I shot a short film with my friends.",{h:6,p:1}],
["Stream games","Play for an audience",0,12,"game","purple","Computing","I streamed games and found a small audience.",{h:4,p:1}],
["Collect something","Cards, coins, bottle caps",50,6,"gift","gold",null,"I added some good pieces to my collection.",{h:3}],
["Learn to meditate","Ten quiet minutes",0,10,"brain","teal",null,"I meditated daily and feel more settled.",{h:4,st:-14}],
["Join a hiking club","Weekend trails",40,10,"leaf","green","Sports","I hiked with a club to places I had never seen.",{h:6,hp:5,p:1}]
];

/* ---------- extra rows for existing tabs ---------- */
const MORE={
Body:[
["Cold shower habit","Wake up the body",0,14,"drop","blue",null,"I took cold showers all year. I feel awake.",{hp:3,st:-4}],
["Sleep routine","Regular bedtime",0,6,"bed","indigo",null,"I fixed my sleep and everything got easier.",{hp:4,h:3,st:-10}],
["Get a massage","Loosen up",120,16,"heart","pink",null,"A massage melted my stress away.",{st:-18,h:3}],
["Skin care routine","Better skin",100,12,"drop","teal",null,"My skin looks better after a year of care.",{l:4}],
["Whiten teeth","A brighter smile",250,14,"tooth","blue",null,"My smile is much brighter.",{l:4,h:2}],
["Get a tattoo","Ink for life",200,18,"pen","slate",null,"I got a tattoo and I love how it looks.",{l:2,h:3,p:-1}],
["Get piercings","Small statements",80,14,"star","pink",null,"I got a piercing and it suits me.",{l:2,h:2}],
["Detox retreat","Quiet and juice",1500,18,"leaf","green",null,"A detox retreat left me rested and lighter.",{hp:5,st:-16,h:4}],
["Sports physio","Fix a nagging pain",180,16,"cross","teal",null,"The physio fixed my aching back.",{hp:5}],
["Eye test and glasses","See clearly",120,6,"cross","blue",null,"I can see properly again.",{hp:2,h:2}],
["Hair transplant","Fuller hair",8000,25,"cut","orange",null,"The hair transplant worked and I look younger.",{l:8,h:4}],
["Marathon training","A year of running",300,16,"gym","red",null,"I trained hard and ran a marathon.",{hp:8,h:5,st:-6}]],
Fun:[
["Go to a concert","Live music",90,10,"note","purple",null,"The concert was unforgettable.",{h:8}],
["Go to a festival","Tents and bands",250,14,"note","orange",null,"A festival weekend of music, mud and friends.",{h:9,p:1}],
["Watch a film marathon","Popcorn and sofa",15,8,"camera","slate",null,"I watched films all week and I regret nothing.",{h:5}],
["Visit a theme park","Rides and queues",120,6,"star","red",null,"The theme park was exhausting and brilliant.",{h:8}],
["Go bowling","Strikes and spares",30,6,"game","blue",null,"I bowled a strike and the room cheered.",{h:4}],
["Karaoke night","Sing badly together",40,14,"note","pink",null,"Karaoke night was loud and wonderful.",{h:7,p:1}],
["Go to the zoo","Animals everywhere",40,4,"fish","green",null,"I loved the zoo.",{h:6}],
["Camping trip","Under the stars",100,8,"leaf","green",null,"I camped and slept to the sound of crickets.",{h:7,hp:2,st:-10}],
["Beach day","Sun and sand",20,4,"drop","gold",null,"A day at the beach recharged me.",{h:6,st:-8}],
["Visit a museum","Learn something",20,6,"book","brown","Science","I wandered a museum and learned a lot.",{h:3,s:2}],
["Go to the opera","Dress up",180,18,"mask","purple",null,"The opera was grand and moving.",{h:6,s:1}],
["Escape room","Beat the clock",35,10,"brain","indigo",null,"We escaped with seconds to spare.",{h:6,s:1}],
["Paintball day","Dodge and shoot",50,12,"shield","red",null,"Paintball left me bruised and laughing.",{h:6,hp:1}],
["Gaming marathon","All night session",0,8,"game","blue",null,"I gamed all night and felt a bit foggy after.",{h:6,hp:-1}],
["Host a dinner party","Cook for friends",150,18,"chef","red",null,"My dinner party was the talk of the week.",{h:6,p:2}],
["Go clubbing","Dance until late",60,18,"star","purple",null,"I danced until sunrise.",{h:7,hp:-1,p:1}],
["Go fishing","Patience pays",20,6,"fish","teal",null,"I caught a fish worth bragging about.",{h:5,st:-10}],
["Ski trip","Snow and speed",900,10,"star","blue",null,"I skied all week.",{h:8,hp:3}],
["Visit a spa","Full day of rest",220,16,"drop","teal",null,"The spa day left me glowing.",{st:-22,l:2,h:4}]],
Money:[
["Sell old things","Declutter for cash",0,10,"bag","gold",null,"I sold old things and made some quick cash.",{m:220}],
["Create a budget","Know your numbers",0,16,"chart","blue","Business","I made a budget and stuck to it.",{m:150,st:-4}],
["Open a savings account","Interest, slowly",0,14,"bank","green",null,"I put some money aside and it earns interest.",{m:60}],
["Negotiate your bills","Call and haggle",0,18,"chat","orange","Business","I haggled and cut my bills.",{m:420}],
["Take a side hustle","Extra income",0,16,"cart","teal","Business","My side hustle earned a bit extra.",{m:900,st:5}],
["Enter a competition","Prizes up for grabs",10,10,"cup","gold",null,"I entered a competition and won a small prize.",{m:200,h:3}],
["Sell a photo licence","Stock photography",0,14,"camera","indigo","Art","I sold some of my photos for a bit of cash.",{m:600}],
["Flip a bargain","Buy low, sell high",200,16,"cart","orange","Business","I flipped a bargain for a nice profit.",{m:700,h:2}]],
Life:[
["Adopt a houseplant","A tiny friend",15,6,"leaf","green",null,"My new plant is thriving.",{h:3}],
["Declutter your home","Fresh start",0,10,"broom","teal",null,"I decluttered and my mind feels lighter too.",{st:-12,h:3}],
["Redecorate","New paint and cushions",600,18,"brush","pink",null,"My home looks fresh and I love it.",{h:6}],
["Call an old friend","Catch up",0,10,"chat","blue",null,"We talked for hours as if no time had passed.",{h:6,p:1}],
["Write letters","Pen and paper",5,10,"pen","brown",null,"I wrote letters to people who matter to me.",{h:5}],
["Join a faith group","Community and meaning",0,10,"heart","gold",null,"I found a community that welcomes me.",{h:5,st:-8}],
["Take a digital detox","A month offline",0,12,"bolt","slate",null,"I put my phone down for a month and felt free.",{st:-18,h:5}],
["Learn to drive better","Advanced lessons",300,17,"car","blue",null,"My driving is much safer now.",{hp:1,s:1}],
["Plan a big party","Birthday or anniversary",500,16,"gift","pink",null,"My party was loud, warm and full of people.",{h:8,p:2}],
["Write your will","A calm future",400,25,"scales","slate",null,"My will is written and I rest easier.",{st:-8}]]
};

const lvl=k=>(life.hobbyLv&&life.hobbyLv[k])||0;
function doRow(r){
  const [label,,cost,,g,t,skill,text,fx]=r;
  life.hobbyLv??={};life.hobbyLv[label]=Math.min(10,lvl(label)+1);
  const L=life.hobbyLv[label],mult=1+L*.08;
  const f={};for(const k in fx)f[k]=typeof fx[k]==="number"&&k!=="m"?Math.round(fx[k]*mult):fx[k];
  apply(f);
  if(skill)life.skills[skill]=clamp(life.skills[skill]+between(3,6)+(L>3?2:0));
  if(chance(.07)&&["gym","shield","bike","boat","plane"].includes(g)){bump(1,-5);done(text+" I picked up an injury though.");return}
  done(text+(L===10?" I have mastered this now.":""));
}
function rowsFor(list){
  return list.map(r=>{const [label,sub,cost,min,g,t,skill]=r;const L=lvl(label);
    return act(g,t,label,`${sub}${L?` · Level ${L}`:""}${skill?` · ${skill}`:""}`,Math.round(cost*cpi()),min,()=>doRow(r))});
}

/* ---------- travel ---------- */
const TRIPS=[
["Paris","Cafes and museums",2800,16],["London","Theatre and tea",2600,16],["Rome","Ruins and pasta",2400,16],["Barcelona","Beach and architecture",2200,16],["Amsterdam","Canals and bikes",2100,16],
["Santorini","White walls, blue sea",3200,18],["Istanbul","Bazaars and mosques",1800,16],["Cairo","Pyramids and the Nile",1900,16],["Marrakech","Souks and spice",1700,16],["Cape Town","Mountain and coast",2600,16],
["Dubai","Skyscrapers and desert",3100,18],["Mumbai","Colour and noise",1500,16],["Bangkok","Street food and temples",1400,16],["Bali","Rice terraces",1800,16],["Singapore","Clean and bright",2400,16],
["Tokyo","Neon and ramen",3000,16],["Kyoto","Temples and gardens",2800,16],["Seoul","Food and pop culture",2300,16],["Beijing","Great Wall and old streets",2200,16],["Hong Kong","Harbour lights",2400,16],
["Sydney","Harbour and surf",3400,16],["Queenstown","Adventure sports",3300,16],["Fiji","Island time",3600,18],["Hawaii","Volcanoes and waves",3500,16],["New York","The city that never sleeps",2800,16],
["Los Angeles","Sun and studios",2500,16],["Las Vegas","Lights and luck",1800,21],["Toronto","Skyline and lakes",2000,16],["Mexico City","Murals and tacos",1700,16],["Rio de Janeiro","Samba and beaches",2300,16],
["Buenos Aires","Tango and steak",2100,16],["Machu Picchu","Inca trails",2600,18],["Iceland","Ice and northern lights",3100,16],["Norway fjords","Cliffs and water",3000,16],["Swiss Alps","Trains and peaks",3400,16],
["Safari in Kenya","Big five at sunrise",4200,18],["Antarctica cruise","The end of the world",11000,21],["Galapagos","Wildlife up close",5200,18],["Maldives","Overwater villa",4800,18],["Road trip","Home soil, open road",600,16]];
const TRIPS_F=[["The Crystal Spires","Cities of glass",900,14],["Dragon Peaks","Climb the old mountains",1100,14],["The Whispering Wood","Elven paths",700,14],["Port Saltmarrow","Sea trade and rum",600,14],["The Sunken Library","Books under the sea",1200,14],["Emberhold","Dwarven forges",800,14],["The Sky Isles","Floating villages",1500,14],["The Bone Desert","Ruins and mirages",900,14],["Ironhaven","Walled capital",700,14],["Moonlit Lake","Quiet and silver",500,14]];
const TRIPS_S=[["Luna City","Domes and dust",2800,14],["Mars Colony","Red cliffs",4200,14],["Europa Station","Under the ice",5200,14],["Titan Harbour","Methane seas",6000,14],["Orbital Ring","Zero-g gardens",3500,14],["Asteroid Casino","Spin the wheel",2400,18],["Saturn Rings Cruise","Float among ice",7000,14],["Neon Arcology","Endless lights",1500,14],["Deep Space Observatory","See the galaxy",3000,14],["Terraform Reserve","A new forest",1800,14]];
const MISH=[["I lost my wallet and had to borrow money for the way home.",{m:-300,st:6}],["I got food poisoning and spent two days in bed.",{hp:-6,h:-3}],["My flight was cancelled and I slept at the airport.",{st:10,h:-2}],["It rained the whole week.",{h:-3}]];
const LUCK=[["I met people I still message today.",{h:4,p:2}],["I found a hidden spot nobody else knew about.",{h:5}],["I tried a local dish that changed my life.",{h:3,hp:1}],["A stranger invited me to a local celebration.",{h:6,p:1}],["I picked up some of the language.",{h:2,sk:{Language:4}}]];
function trip(r){
  life.visited??={};life.visited[r[0]]=(life.visited[r[0]]||0)+1;
  const first=life.visited[r[0]]===1;
  if(chance(.14)){const [t,fx]=pick_(MISH);apply(fx);done(`In ${r[0]}: ${t}`);return}
  const bonus=chance(.3)?pick_(LUCK):null;
  apply({h:first?10:6,st:-16,s:first?1:0,...(bonus?{p:bonus[1].p||0}:{})});
  if(bonus&&bonus[1].sk)for(const k in bonus[1].sk)life.skills[k]=clamp(life.skills[k]+bonus[1].sk[k]);
  done(`I ${first?"visited":"went back to"} ${r[0]}. ${first?"It was everything I hoped.":"It felt familiar and good."}${bonus?" "+bonus[0]:""}`);
}
function travelView(){
  const list=life.era==="Fantasy"?TRIPS_F:life.era==="Sci-fi"?TRIPS_S:TRIPS;
  const n=Object.keys(life.visited||{}).length;
  const out=[heading("Travel"),box(el("b",{textContent:`Places visited: ${n}`}),small(n>=20?"A true wanderer.":n>=8?"You have seen a lot.":"Pick a destination. Each trip takes time and money."))];
  const sorted=list.slice().sort((a,b)=>a[2]-b[2]);
  for(const r of sorted){
    const c=Math.round(r[2]*cpi()),seen=(life.visited||{})[r[0]];
    out.push(act("plane",seen?"green":"teal",r[0],`${r[1]}${seen?" · been "+seen+"x":""}`,c,r[3],()=>trip(r)));
  }
  return out;
}
function hobbyView(){
  const lv=Object.values(life.hobbyLv||{}),n=lv.length;
  return [heading("Hobbies"),box(el("b",{textContent:`Hobbies tried: ${n}`}),small(n?`Best level: ${Math.max(0,...lv)} of 10. Repeating a hobby raises its level and its effect.`:"Pick up something new. Repeating a hobby makes it stronger.")),...rowsFor(HOBBY.filter(r=>life.age>=r[3]-4))];
}

const _dsC=drawSheet;drawSheet=function(){_dsC();const a=document.querySelector('#stabs [aria-current=true]');if(a&&a.scrollIntoView)a.scrollIntoView({inline:'center',block:'nearest'})};
ACT_TABS.splice(ACT_TABS.indexOf("Fun")+1,0,"Hobbies","Travel");
const _avC=actsView;
actsView=function(){
  if(life.jail>0)return _avC();
  if(actTab==="Hobbies")return hobbyView();
  if(actTab==="Travel")return travelView();
  const out=_avC();
  if(MORE[actTab]){out.push(heading("More to do"),...rowsFor(MORE[actTab].filter(r=>life.age>=r[3]-2)))}
  return out;
};

/* ---------- choices: the dilemma format, ids start with c_ ---------- */
const A=(a,b)=>()=>life.age>=a&&life.age<=b;
const W=(a,b)=>()=>life.age>=a&&life.age<=b&&!!life.job;
const D=[
["c_sleepover",A(6,13),"The sleepover","A friend invites you to a sleepover, but their older brother says it will be scary.",[["Go",[[2,"We told stories and laughed all night.",{h:8,p:1}],[1,"I got scared and called home at midnight.",{h:-3}]]],["Stay home",[[1,"I stayed in and felt left out.",{h:-3}]]]]],
["c_pet_found",A(5,16),"A stray","A thin stray dog follows you home.",[["Keep it",[[2,"We named him Biscuit and he became part of the family.",{h:10}],[1,"My parents said no, but a neighbour took him in.",{h:2}]]],["Call the shelter",[[1,"The shelter found him a home.",{h:3}]]]]],
["c_lost_phone",A(11,40),"Lost phone","You find a phone on the bus.",[["Hand it in",[[3,"The owner thanked me and sent a gift.",{m:40,p:3,h:5}],[1,"Nobody cared, but I felt good.",{h:3}]]],["Keep it",[[1,"I sold it. I felt bad every time I thought about it.",{m:180,h:-6}],[1,"It was locked and useless.",{h:-2}]]]]],
["c_science_trip",A(8,15),"School trip","Your class is going on a trip to a science museum.",[["Pay attention",[[1,"I learned a lot and asked good questions.",{s:4,h:3}]]],["Mess around with friends",[[2,"We got in trouble but it was fun.",{h:5,s:-1}],[1,"We broke an exhibit and got detention.",{h:-4,s:-1}]]]]],
["c_talent_show",A(7,17),"Talent show","Your school is holding a talent show.",[["Enter",[[2,"I got a loud round of applause.",{h:7,p:3}],[1,"I froze on stage.",{h:-6}]]],["Watch from the crowd",[[1,"It was a fun night.",{h:3}]]]]],
["c_cheat2",A(12,22),"The answer sheet","A friend offers you the answers to tomorrow's test.",[["Take them",[[1,"I passed, and so did my guilt.",{h:-5,s:-1}],[1,"The teacher noticed and I got zero.",{h:-8,s:-2}]]],["Refuse and study",[[2,"I studied hard and got a good mark.",{s:3,h:4}],[1,"I studied and still struggled. At least it was my own work.",{h:1}]]]]],
["c_prank",A(10,19),"Prank","Your friends want to prank the teacher.",[["Join in",[[1,"It was hilarious and we got away with it.",{h:7,p:2}],[2,"We got caught and spent a week in detention.",{h:-3,p:-2}]]],["Say no",[[1,"They called me boring, but I stayed out of trouble.",{p:-1}]]]]],
["c_sports_trial",A(10,18),"Team trial","The school team holds trials this week.",[["Try out",[[1,"I made the team and loved it.",{hp:4,h:6,p:2}],[1,"I did not make it, but I learned a lot.",{h:-2,hp:2}]]],["Skip it",[[1,"I spent the week at home.",{}]]]]],
["c_first_crush",A(11,17),"Crush","You have a crush on someone in your class.",[["Tell them",[[1,"They felt the same and we had a lovely few weeks.",{h:10}],[1,"They said no kindly. It hurt but it passed.",{h:-5}]]],["Keep it secret",[[1,"I kept it to myself and moved on.",{h:-1}]]]]],
["c_graduation",A(17,19),"Graduation night","After the ceremony everyone heads to a big party.",[["Go all out",[[2,"It was the best night of my teenage years.",{h:9,p:2}],[1,"I overdid it and spent the next day sick.",{h:2,hp:-4}]]],["Go home early",[[1,"I got a good sleep and a good start.",{hp:2}]]]]],
["c_gap_year",A(17,22),"Gap year","You could take a year off to see the world.",[["Do it",[[2,"I came back changed in the best way.",{h:10,s:2,m:-1500,sk:{Language:4}}],[1,"I ran out of money and came home early.",{h:2,m:-2000}]]],["Go straight on",[[1,"I stayed on track.",{s:1}]]]]],
["c_roommate",A(18,28),"Bad roommate","Your roommate never washes up and leaves loud music on.",[["Talk to them",[[2,"We made a cleaning chart and it worked.",{st:-6,h:3}],[1,"They shrugged and nothing changed.",{st:6}]]],["Move out",[[1,"I found a better place for a bit more rent.",{m:-600,st:-8}]]],["Put up with it",[[1,"I put up with it and it wore me down.",{st:10,h:-3}]]]]],
["c_job_gossip",W(18,60),"Office gossip","A coworker tells you something juicy about the boss.",[["Spread it",[[1,"It got back to the boss and I paid for it.",{boss:-20,h:-3}],[1,"Everyone laughed and I felt popular.",{p:2}]]],["Keep quiet",[[1,"I kept quiet and people trusted me.",{boss:6,p:1}]]]]],
["c_ask_raise",W(22,60),"Ask for a raise","You have worked hard and feel underpaid.",[["Ask",[[2,"The boss agreed to a raise.",{raise:.08,boss:4}],[2,"The answer was no, but they noticed me.",{boss:-2,st:4}]]],["Wait",[[1,"I waited another year.",{}]]]]],
["c_overtime",W(22,60),"Overtime","Your boss asks for extra hours at a busy time.",[["Say yes",[[2,"I earned a bonus and some respect.",{m:900,boss:6,st:8,h:-2}],[1,"I burned out a bit.",{st:14,hp:-3,boss:4}]]],["Say no",[[1,"I protected my evenings.",{h:3,boss:-4}]]]]],
["c_remote_work",W(24,60),"Work from home","Your company offers remote work.",[["Take it",[[2,"I saved money on commuting and slept in.",{m:600,st:-8,h:3}],[1,"I felt isolated working alone.",{h:-4,st:6}]]],["Stay in the office",[[1,"I enjoyed the office life.",{p:1}]]]]],
["c_side_project",A(18,50),"A side project","You have an idea for a little project you could build at night.",[["Build it",[[1,"It took off a little and brought extra money.",{m:2500,h:6,s:2}],[2,"It was a lot of work for small results, but I learned a ton.",{s:3,h:3,st:6}]]],["Rest instead",[[1,"I rested well.",{st:-6}]]]]],
["c_wedding_invite",A(20,60),"Wedding invite","A friend invites you to their wedding abroad.",[["Go",[[2,"I danced all night and met wonderful people.",{h:9,m:-1400,p:2}],[1,"The trip cost a fortune, but it was worth it.",{h:6,m:-2000}]]],["Send a gift",[[1,"I sent a gift and a kind note.",{m:-100}]]]]],
["c_new_city",A(21,45),"Opportunity elsewhere","A friend says you could do well in another city.",[["Move there",[[2,"I started over and loved the fresh energy.",{h:8,p:1,m:-1000}],[1,"It was harder than I thought. I felt lonely at first.",{h:-4,st:8}]]],["Stay",[[1,"I stayed where I knew everyone.",{h:2}]]]]],
["c_pup_adopt",A(18,70),"A dog needs a home","A friend can no longer look after their dog.",[["Take the dog",[[2,"The dog changed my life for the better.",{h:10,hp:3,m:-600}],[1,"The dog was a handful and chewed up my place.",{h:3,m:-900,st:6}]]],["Say no",[[1,"I helped them find another home.",{h:1}]]]]],
["c_neighbours",A(22,70),"Loud neighbours","Your neighbours party until 3 a.m. every weekend.",[["Knock and talk",[[2,"They apologised and kept it down.",{st:-6,p:1}],[1,"They were rude about it.",{st:8}]]],["Call the landlord",[[1,"The landlord handled it quietly.",{st:-4}]]],["Buy earplugs",[[1,"I slept fine in the end.",{m:-20}]]]]],
["c_inherit_item",A(30,80),"Family heirloom","An elderly relative offers you a family heirloom.",[["Accept it",[[2,"It was worth more than I thought.",{m:3500,h:6}],[1,"It was worth little, but it means a lot.",{h:7}]]],["Let it go to a cousin",[[1,"I told them to keep it in the family.",{h:2}]]]]],
["c_garden_club",A(35,90),"Garden club","Neighbours invite you to join a garden club.",[["Join",[[2,"I made friends and my garden has never looked better.",{h:7,p:1}],[1,"It was cliquey, but I learned a few tricks.",{h:2}]]],["Pass",[[1,"I stuck to my own plot.",{}]]]]],
["c_class_reunion",A(28,60),"Class reunion","Your school is holding a reunion.",[["Go",[[2,"It was lovely to see everyone again.",{h:8,p:2}],[1,"Everyone compared jobs and I felt small.",{h:-4}]]],["Skip it",[[1,"I skipped it and watched a film.",{}]]]]],
["c_blood_donor",A(18,65),"Donate blood","A blood drive is held outside your work.",[["Donate",[[1,"I felt good about helping.",{h:5,hp:1}],[1,"I felt dizzy but proud.",{h:3,hp:-1}]]],["Walk past",[[1,"I kept walking.",{}]]]]],
["c_bad_review",A(18,60),"Online review","A customer posts a harsh review about you online.",[["Reply politely",[[2,"My reply won people over.",{p:2,h:3}],[1,"It made things worse.",{st:8}]]],["Ignore",[[1,"I let it fade away.",{}]]],["Argue back",[[1,"It went viral and not in a good way.",{p:-5,st:10}]]]]],
["c_mentor",A(20,45),"A mentor","A senior person offers to mentor you.",[["Accept",[[3,"My mentor opened doors and taught me a lot.",{s:3,p:2,h:5,boss:4}],[1,"We did not click, but I learned something.",{s:1}]]],["Decline",[[1,"I figured things out on my own.",{}]]]]],
["c_investment_tip",A(20,65),"A hot tip","A coworker swears a certain stock is about to double.",[["Invest $2,000",[[1,"It doubled and I was thrilled.",{m:2000,h:5}],[2,"It crashed and I lost the lot.",{m:-2000,h:-5,st:8}]]],["Ignore it",[[1,"I ignored it and moved on.",{}]]]]],
["c_street_music",A(14,60),"Street musician","A street musician plays beautifully outside your work.",[["Stop and listen",[[1,"It was the best part of my day.",{h:5,st:-6}]]],["Tip them",[[1,"They smiled and played me a song.",{m:-5,h:4}]]],["Walk on",[[1,"I was late anyway.",{}]]]]],
["c_taxi_ride",A(18,80),"Wrong change","A shop clerk gives you too much change.",[["Return it",[[1,"The clerk was grateful.",{h:3,p:1}]]],["Keep it",[[1,"I kept it and felt a little guilty.",{m:50,h:-2}]]]]],
["c_ghosted",A(16,40),"Ghosted","Someone you liked stops replying to your messages.",[["Message once more",[[1,"They apologised and we spoke properly.",{h:4}],[2,"Silence. It hurt.",{h:-5}]]],["Let it go",[[1,"I let it go and felt lighter after a week.",{h:-1}]]]]],
["c_new_year",A(16,70),"New Year's resolution","The new year starts. You could pick a resolution.",[["Get fit",[[2,"I stuck to it more than I expected.",{hp:6,h:3}],[1,"I quit in February.",{h:-1}]]],["Learn something",[[2,"I learned something new and it stuck.",{s:3,h:3}],[1,"I never started.",{}]]],["Save money",[[2,"I saved a nice amount.",{m:1500,h:2}],[1,"I spent it all by March.",{}]]]]],
["c_hospital_volunteer",A(18,70),"Hospital visit","A relative of a friend is in the hospital and has no visitors.",[["Visit them",[[2,"They were so thankful and we became friends.",{h:7,p:1}],[1,"It was awkward, but I did a kind thing.",{h:3}]]],["Send a card",[[1,"I sent a card and a message.",{h:1}]]]]],
["c_art_class",A(14,70),"Art class","You see a poster for a beginners' art class.",[["Sign up",[[2,"I loved it and kept painting.",{h:6,sk:{Art:6}}],[1,"I was bad at it but enjoyed the company.",{h:3,sk:{Art:2}}]]],["Skip",[[1,"I kept scrolling.",{}]]]]],
["c_bake_off",A(10,80),"Bake-off","A local bake-off needs entrants.",[["Enter",[[2,"I won a rosette and got a shop discount for a month.",{h:7,p:2,sk:{Cooking:4}}],[1,"My cake collapsed, but everyone laughed with me.",{h:3,sk:{Cooking:2}}]]],["Judge",[[1,"I ate far too much cake.",{h:4,hp:-1}]]]]],
["c_stray_cat",A(8,80),"Cat on the doorstep","A cat starts visiting your door every day.",[["Feed it",[[2,"The cat moved in.",{h:7}],[1,"It disappeared after a week.",{h:-1}]]],["Ignore it",[[1,"I let it be.",{}]]]]],
["c_hike_lost",A(14,60),"Lost on a trail","You get lost on a hiking trail as the sun goes down.",[["Retrace your steps",[[2,"I found the path just in time.",{h:3,st:6}],[1,"I spent a cold night outside.",{hp:-4,st:12}]]],["Call for help",[[1,"Rescue arrived and I felt silly.",{st:6,p:-1}]]]]],
["c_gym_buddy",A(16,60),"Gym buddy","Someone at the gym asks if you want to train together.",[["Say yes",[[2,"We pushed each other and both got fitter.",{hp:5,h:4,p:1}],[1,"They talked more than they trained.",{h:1}]]],["Train alone",[[1,"I did my own thing.",{hp:1}]]]]],
["c_lucky_ticket",A(18,80),"Raffle ticket","A charity raffle sells tickets for $20.",[["Buy one",[[1,"I won a small prize.",{m:200,h:5}],[8,"I did not win, but it was for charity.",{m:-20,h:1}]]],["Skip",[[1,"I kept my money.",{}]]]]],
["c_dating_app",A(18,55),"Dating app","A friend urges you to try a dating app.",[["Try it",[[2,"I went on a few great dates.",{h:7,p:1}],[1,"It was exhausting and a bit rude.",{h:-3,st:5}]]],["No thanks",[[1,"I preferred to meet people in person.",{}]]]]],
["c_flat_tyre",A(18,80),"Flat tyre","Your tyre blows out on a quiet road.",[["Fix it yourself",[[2,"I fixed it and felt capable.",{h:3,s:1}],[1,"I made it worse and had to call a tow.",{m:-90,st:6}]]],["Call for help",[[1,"Help took an hour, but it was fine.",{m:-60}]]]]],
["c_leaky_roof",A(25,85),"Leaky roof","Your roof starts to leak after a storm.",[["Hire a pro",[[2,"The pro did a good job.",{m:-900}],[1,"It cost more than the quote.",{m:-1800,st:6}]]],["Patch it yourself",[[1,"My patch held for now.",{m:-120,s:1}],[1,"It leaked again the next week.",{m:-400,st:6}]]]]],
["c_garage_sale",A(20,80),"Garage sale","You could clear out the garage and hold a sale.",[["Do it",[[2,"I made some cash and got a clear garage.",{m:350,st:-4}],[1,"Nobody came.",{h:-2}]]],["Skip it",[[1,"The boxes are still there.",{}]]]]],
["c_surprise_party",A(14,80),"Surprise party","Friends are planning a surprise party for your birthday.",[["Act surprised",[[1,"It was a lovely night.",{h:8,p:1}]]],["Say you knew",[[1,"They were a little disappointed, but it was still fun.",{h:4}]]]]],
["c_famous_stranger",A(14,80),"Famous face","You spot a celebrity in a cafe.",[["Say hello",[[2,"They were kind and signed a napkin.",{h:6}],[1,"They ignored me. Awkward.",{h:-2}]]],["Leave them in peace",[[1,"I let them have their coffee.",{h:1}]]]]],
["c_jury",A(21,70),"Jury duty","You receive a letter calling you for jury duty.",[["Serve",[[1,"It was a long case but I learned a lot.",{s:2,m:-100,st:4}]]],["Try to dodge",[[1,"I got out of it with an excuse.",{}],[1,"They saw through me and I got a fine.",{m:-250,st:4}]]]]],
["c_reading_nook",A(6,90),"Quiet afternoon","You have a free afternoon and nothing to do.",[["Read a book",[[1,"I got lost in a good book.",{h:4,s:2,st:-8}]]],["Nap",[[1,"I slept and woke up refreshed.",{hp:2,st:-8}]]],["Go for a walk",[[1,"A walk cleared my head.",{hp:2,h:3}]]]]],
["c_strange_noise",A(18,80),"A noise in the night","You hear a noise downstairs at 3 a.m.",[["Go and look",[[3,"It was the cat.",{st:3}],[1,"Someone had tried the door. They ran off.",{st:10,h:-3}]]],["Stay in bed",[[1,"I stayed in bed and listened. Nothing else happened.",{st:6}]]]]],
["c_chain_letter",A(10,25),"Chain message","Everyone is forwarding a chain message that promises luck.",[["Forward it",[[1,"Nothing happened, but friends got spooked.",{p:-1}]]],["Delete it",[[1,"I deleted it and carried on.",{}]]]]],
["c_new_diet",A(16,70),"Fad diet","A friend swears by a new fad diet.",[["Try it",[[1,"I lost some weight but felt weak.",{l:2,hp:-3}],[1,"It did not suit me at all.",{h:-3,hp:-3}]]],["Eat normally",[[1,"I kept eating well.",{hp:1}]]]]],
["c_baby_sit",A(14,25),"Babysitting job","A neighbour asks you to babysit for the night.",[["Say yes",[[2,"The kids were angels and I got a tip.",{m:80,h:3}],[1,"The kids ran riot.",{m:60,st:8}]]],["Say no",[[1,"I did something else.",{}]]]]],
["c_acting_call",A(14,40),"Casting call","There is an open casting call for a local film.",[["Go and audition",[[1,"I got a small part!",{h:8,p:3,sk:{Acting:4}}],[3,"I did not get a part, but it was fun.",{h:1,sk:{Acting:2}}]]],["Skip",[[1,"I stayed home.",{}]]]]],
["c_volunteer_abroad",A(18,45),"Volunteer abroad","A charity invites you to volunteer abroad for a month.",[["Go",[[2,"It changed how I see the world.",{h:10,s:2,m:-900,sk:{Language:3}}],[1,"It was tough. I got ill but I would go again.",{h:5,hp:-4,m:-900}]]],["Not now",[[1,"I stayed home.",{}]]]]],
["c_haunted",A(10,60),"The haunted house","Friends dare you to enter an abandoned house.",[["Go in",[[2,"We found nothing but a ghost of a story to tell.",{h:6,p:1}],[1,"I fell through a floorboard and hurt my ankle.",{hp:-6,h:-2}]]],["Refuse",[[1,"I stayed outside and laughed with them later.",{}]]]]],
["c_local_hero",A(18,70),"Fire alarm","A fire alarm goes off in your building at night.",[["Help your neighbours",[[2,"I helped an elderly neighbour out safely.",{h:6,p:3}],[1,"It was a false alarm, but my neighbours remember.",{h:2,p:1}]]],["Leave quickly",[[1,"I got out and waited outside.",{}]]]]],
["c_scholarship_essay",A(16,22),"Scholarship essay","You could apply for a scholarship that needs a long essay.",[["Apply",[[1,"I won part of the funding.",{m:3000,h:6,s:1}],[2,"I did not win, but the essay taught me a lot.",{s:2}]]],["Skip it",[[1,"I skipped it and wondered about it later.",{}]]]]],
["c_retire_hobby",A(60,95),"A late hobby","You finally have time for something you always wanted to try.",[["Try painting",[[2,"I paint every week now.",{h:7,sk:{Art:5}}],[1,"My paintings are awful but I love them.",{h:5}]]],["Try gardening",[[2,"My garden is the pride of the street.",{h:7,hp:2}]]],["Try travelling",[[1,"I took a lovely trip.",{h:7,m:-1800}]]]]],
["c_grandkid_visit",A(55,95),"Visitors","The family wants to visit for a week.",[["Welcome everyone",[[2,"The house was full of love and noise.",{h:9,st:4}],[1,"I was exhausted by day three.",{h:4,hp:-2}]]],["Short visit only",[[1,"We had a nice afternoon.",{h:3}]]]]],
["c_memory_book",A(50,95),"Memory book","You could write down your memories for the family.",[["Write it",[[2,"My family treasures what I wrote.",{h:7,s:1}],[1,"I never finished it, but it was a start.",{h:2}]]],["Not now",[[1,"I will do it later.",{}]]]]]
];
for(const d of D)if(!DILEMMAS.some(x=>x[0]===d[0]))DILEMMAS.push(d);

/* ---------- random events: quiet lines that colour a year ---------- */
const R=(id,when,w,cool,text,fx)=>ENG.rule({id,when,w,cool,run:l=>{l.push(typeof text==="function"?text():text);if(fx)apply(typeof fx==="function"?fx():fx)}});
const adult=()=>life.age>=18, worker=()=>life.job&&!life.job.part, kid=()=>life.age>=5&&life.age<=17;
R("c_found_money",adult,1,4,"I found some cash in an old coat.",()=>({m:between(20,200)}));
R("c_good_sleep",()=>life.age>=6,.8,4,"I had a stretch of really good sleep and it showed.",{hp:2,st:-6});
R("c_bad_back",()=>life.age>=35,.8,4,"I slept badly and my back has been sore.",{hp:-2});
R("c_sunny",()=>life.age>=4,1,3,"A sunny spring lifted everyone's spirits.",{h:3});
R("c_compliment",()=>life.age>=8,1,3,"A stranger gave me a lovely compliment out of the blue.",{h:3});
R("c_parking",()=>adult()&&life.assets.some(a=>priceOf(a.name)?.[1]==="Vehicles"),1,4,"I got a parking fine that I should have seen coming.",{m:-70});
R("c_boss_praise",worker,1,3,"My boss praised my work in front of the team.",{boss:5,h:3});
R("c_deadline",worker,1,3,"A tight deadline cost me a few late nights.",{st:8,hp:-1});
R("c_team_lunch",worker,.8,4,"The team went out for a long lunch and I got to know them better.",{h:3,p:1});
R("c_new_hire",worker,.8,5,"A friendly new colleague joined my team and we get along.",{h:3,p:1});
R("c_work_award",()=>worker()&&life.job.perf>70,.6,6,"I was named employee of the month.",{m:300,h:6,p:2,boss:6});
R("c_train",worker,.7,5,"My company paid for a training course and I picked up useful skills.",()=>({s:2,sk:{Business:3}}));
R("c_class_star",kid,1,4,"A teacher singled me out for good work.",{h:4,s:1});
R("c_cold_snap",kid,.8,4,"I came down with a cold and missed a few days of school.",{hp:-2,s:-1});
R("c_new_friend",()=>life.age>=6&&life.age<=30,1,3,"I made a new friend through a shared hobby.",{h:4,p:1});
R("c_bill_error",adult,.8,5,"A billing error was in my favour this time.",()=>({m:between(30,180)}));
R("c_fridge",()=>adult()&&life.assets.length>0,.8,6,"My fridge broke down and I had to replace it.",()=>({m:-between(300,700)}));
R("c_old_photo",()=>life.age>=30,.8,4,"I found an old photo album and spent an evening remembering.",{h:3});
R("c_rain_walk",()=>life.age>=8,.8,4,"I walked home in a downpour and laughed the whole way.",{h:3});
R("c_cousin_visit",()=>life.age>=4&&life.people.some(p=>p.alive),.7,5,"A relative came to stay and the house was lively.",{h:3,st:2});
})();
