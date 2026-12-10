/* Events: many more choices, world news, random life events and a pension. */
const age_=(a,b)=>()=>life.age>=a&&life.age<=b, single_=()=>!life.people.some(p=>["partner","spouse"].includes(p.role)&&p.alive), couple_=()=>life.people.some(p=>["partner","spouse"].includes(p.role)&&p.alive);
const rich_=()=>life.money>=20000, pet_=()=>life.people.some(p=>p.role==="pet"&&p.alive), car_=()=>life.assets.some(x=>priceOf(x.name)?.[1]==="Vehicles"), home_=()=>life.assets.some(x=>priceOf(x.name)?.[1]==="Homes"), uni_=()=>!!life.uni;
DILEMMAS.push(
["lemon",age_(5,11),"Lemonade stand","You could sell lemonade on the corner for the afternoon.",[
 ["Set up a stand",[[2,"I sold out and earned some pocket money.",{m:25,h:6,p:3}],[1,"It rained. Nobody came.",{h:-4}]]],["Play instead",[[1,"I had a fun afternoon.",{h:6}]]]]],
["imag",age_(3,8),"The imaginary friend","You have been talking to a friend nobody else can see.",[
 ["Keep the secret",[[1,"My friend and I had wonderful adventures.",{h:8,s:2}]]],["Tell my parents",[[1,"They smiled and played along.",{h:6}],[1,"They worried and took me to a doctor.",{h:-5}]]]]],
["bully2",age_(8,17),"Group chat","Someone is sharing an embarrassing photo of a classmate in the group chat.",[
 ["Report it",[[2,"The photo came down and the kid thanked me.",{p:6,h:6}],[1,"Everyone knew it was me. I lost some friends.",{p:-9,h:-4}]]],["Laugh along",[[1,"It felt funny until I saw how they looked at school.",{h:-10}]]],["Message the kid privately",[[1,"We became close friends.",{h:10,p:4}]]]]],
["dare",age_(10,19),"The dare","Your friends dare you to jump off the high rock into the river.",[
 ["Jump",[[3,"I jumped and everyone cheered.",{p:10,h:8}],[1,"I landed badly and hurt my back.",{hp:-14,h:-6}]]],["Say no",[[1,"A few teased me, but I stayed safe.",{p:-4}]]]]],
["sport_tryout",age_(8,18),"Team tryouts","Your school is holding tryouts for the team.",[
 ["Try out",[[1,"I made the team!",{p:8,hp:6,h:8,sk:{Sport:4}}],[2,"I did not make the cut, but I learned a lot.",{h:-4,sk:{Sport:3}}]]],["Skip it",[[1,"I stayed home. I wonder what would have happened.",{h:-3}]]]]],
["exam_stress",age_(13,24),"Exam week","The exams are close and you are exhausted.",[
 ["Pull all-nighters",[[1,"I crammed and did well but felt drained.",{g:8,hp:-8,st:14}],[1,"I fell asleep during the exam.",{g:-14,h:-6}]]],["Study sensibly",[[1,"A steady plan paid off.",{g:6,st:-4}]]],["Give up and relax",[[1,"I relaxed. My grades suffered.",{g:-10,h:5}]]]]],
["crush2",age_(12,25),"The note","You write a confession to someone you like.",[
 ["Give it to them",[[1,"They smiled. We started talking.",{h:12,p:3}],[2,"They laughed. It was awful.",{h:-12,p:-5}]]],["Throw it away",[[1,"I kept the feelings to myself.",{h:-3}]]]]],
["gap",age_(17,24),"Gap year","You could take a year to travel and work out what you want.",[
 ["Go travelling",[[2,"I saw incredible places and learned about myself.",{h:12,s:3,m:-1500}],[1,"I ran out of money and came home early.",{h:-3,m:-1000}]]],["Stay on track",[[1,"I kept my plans on track.",{g:3}]]]]],
["roommate",uni_,"The terrible roommate","Your roommate is messy, loud and never pays on time.",[
 ["Talk to them",[[2,"We worked out some rules.",{h:5,st:-6}],[1,"It made things worse.",{h:-6,st:8}]]],["Move out",[[1,"I found a quieter place, a little more expensive.",{m:-1200,st:-10}]]],["Ignore it",[[1,"I tried to ignore it and my grades slipped.",{g:-6,st:10}]]]]],
["intern",uni_,"The unpaid internship","A famous company offers an unpaid summer internship.",[
 ["Take it",[[2,"It looked great on my CV and taught me loads.",{x:2,s:2,m:-800}],[1,"I was mostly making coffee.",{m:-800,st:6}]]],["Work a paid job instead",[[1,"I earned money and saved a bit.",{m:2500}]]]]],
["startup",()=>life.age>=18&&life.age<=45&&life.money>=3000,"The big idea","A friend wants you to invest in their startup.",[
 ["Invest $3,000",[[1,"The startup took off and my share grew!",{m:9000,h:10}],[3,"The startup folded. The money is gone.",{m:-3000,h:-8}]]],["Say no",[[1,"I kept my money safe.",{}]]]]],
["crypto2",()=>life.age>=18&&life.money>=2000,"Hot tip","Someone online swears a new coin will triple by next week.",[
 ["Put in $2,000",[[1,"It went up and I sold in time.",{m:3500,h:8}],[2,"It crashed. I lost everything I put in.",{m:-2000,h:-9}]]],["Ignore it",[[1,"I stayed out and slept well.",{}]]]]],
["scam",()=>life.age>=16,"Prince of nowhere","An email says you have inherited millions, you just need to pay a small fee.",[
 ["Pay the fee",[[1,"It was a scam. I lost $500.",{m:-500,h:-6}]]],["Delete it",[[1,"I deleted it and carried on.",{}]]],["Reply with a joke",[[1,"We exchanged some very silly emails.",{h:4}]]]]],
["lost_dog",pet_,"Where is the pet?","Your pet has slipped out of the house.",[
 ["Search all night",[[3,"I found them safe in a neighbour's garden.",{h:10,st:10}],[1,"I never found them. I am heartbroken.",{h:-18}]]],["Put up posters",[[1,"A kind stranger called and returned them.",{h:8}]]]]],
["vet",pet_,"Vet bill","Your pet needs an operation that costs $1,200.",[
 ["Pay for it",[[1,"The operation went perfectly.",{m:-1200,h:10}]]],["Look for a cheaper way",[[1,"A charity helped with some of the cost.",{m:-500,h:6}],[1,"It was too late.",{h:-15}]]]]],
["neighbor",age_(18,80),"Noisy neighbours","The people next door party until 3am every night.",[
 ["Knock and ask nicely",[[2,"They apologised and have been quieter.",{st:-6,h:4}],[1,"They were rude about it.",{st:8}]]],["Call the police",[[1,"They got a warning. Things are frosty now.",{st:4}]]],["Join the party",[[1,"I ended up making a few new friends.",{h:8,hp:-4,p:3}]]]]],
["rent_hike",age_(18,70),"Rent increase","Your landlord raises the rent by 20%.",[
 ["Accept it",[[1,"I paid it and cut other spending.",{m:-1200,st:8}]]],["Negotiate",[[1,"I got the increase halved.",{m:-500}],[1,"The landlord would not budge.",{m:-1200,st:6}]]],["Move",[[1,"I found somewhere cheaper but it was a hassle.",{m:-700,st:12}]]]]],
["crash",car_,"The close call","Someone brakes suddenly in front of you.",[
 ["Swerve",[[1,"I avoided it. My heart was pounding.",{st:10}],[1,"I hit a barrier.",{hp:-14,m:-1800,h:-8}]]],["Brake hard",[[3,"I stopped just in time.",{st:6}],[1,"I clipped the car in front.",{m:-900,st:12}]]]]],
["speeding",car_,"Flashing lights","You were doing 20 over the speed limit.",[
 ["Pull over and apologise",[[2,"I got off with a fine.",{m:-250,h:-4}],[1,"I got a ticket and points.",{m:-500,h:-6}]]],["Try to outrun them",[[1,"I got away somehow. That was reckless.",{st:18}],[3,"I was caught and arrested.",{crime:true,m:-3000,h:-18}]]]]],
["blackout",home_,"Burst pipe","A pipe has burst and water is spreading through the house.",[
 ["Call a plumber",[[1,"The plumber fixed it fast.",{m:-600,st:6}]]],["Fix it myself",[[1,"I fixed it with some YouTube help.",{m:-60,h:6,s:1}],[1,"I made it much worse.",{m:-3500,st:14}]]]]],
["burglar",home_,"Noise downstairs","You hear someone moving around downstairs at night.",[
 ["Call the police",[[1,"They caught the burglar. Nothing was taken.",{st:10,h:3}]]],["Confront them",[[1,"The burglar ran off.",{p:4,st:12}],[1,"They had a weapon. I was hurt.",{hp:-18,h:-12}]]],["Hide",[[1,"They took some valuables and left.",{m:-1500,h:-8}]]]]],
["dating_app",single_,"Swipe right","A friend persuades you to try a dating app.",[
 ["Give it a go",[[2,"I had some fun dates and met someone nice.",{h:9}],[1,"Every date was a disaster.",{h:-6}]]],["Delete it",[[1,"I decided to meet people the old-fashioned way.",{}]]]]],
["anniv",couple_,"Anniversary","It is your anniversary.",[
 ["Plan a big surprise",[[2,"They loved it.",{h:14,m:-400}],[1,"The surprise went wrong, but we laughed.",{h:6,m:-400}]]],["Forget it",[[1,"They were hurt that I forgot.",{h:-10}]]]]],
["fight",couple_,"The argument","You and your partner argue about something small that has become big.",[
 ["Apologise first",[[2,"We made up quickly.",{h:6}]]],["Stand your ground",[[1,"We went quiet for days. It eventually passed.",{h:-8,st:8}],[1,"It was the last straw. They left.",{h:-16}]]]]],
["inherit",age_(25,75),"The letter","A solicitor writes: a distant relative has left you something.",[
 ["Claim it",[[1,"It was a small sum but it helped.",{m:4000,h:6}],[1,"It was a very generous gift!",{m:60000,h:14}],[1,"It was mostly debts. I had to pay some off.",{m:-2000,h:-8}]]]]],
["jury",age_(18,70),"Jury duty","You have been called to serve on a jury.",[
 ["Serve",[[1,"I found it fascinating and learned a lot.",{s:2,h:2,m:-200}]]],["Try to dodge it",[[1,"I got out of it with an excuse.",{}],[1,"They saw through me. A fine arrived.",{m:-300,h:-3}]]]]],
["charity_run",age_(10,60),"Charity run","Your friends are doing a 10km run for charity.",[
 ["Run it",[[2,"I finished and felt amazing.",{hp:6,h:9,p:3}],[1,"I collapsed halfway and was carried off.",{hp:-5,h:-5}]]],["Sponsor them",[[1,"I donated and cheered them on.",{m:-50,h:4}]]]]],
["viral",age_(12,40),"Gone viral","A video of you is spreading online.",[
 ["Lean into it",[[2,"I gained thousands of followers.",{p:12,h:10,fame:5}],[1,"The comments were cruel.",{p:-6,h:-14}]]],["Ask them to take it down",[[1,"It got buried quickly.",{h:-2}]]]]],
["mentor",working,"A mentor","A senior colleague offers to take you under their wing.",[
 ["Accept",[[1,"They taught me a great deal.",{perf:12,boss:6,sk:{Leadership:5}}]]],["Politely decline",[[1,"I preferred to find my own way.",{}]]]]],
["layoffs",working,"Rumours of layoffs","People say the company will cut jobs.",[
 ["Work harder",[[2,"I was safe when the cuts came.",{perf:10,st:10}],[1,"I was laid off anyway.",{fired:true,h:-12}]]],["Update your CV",[[1,"I found something promising, just in case.",{h:3}]]],["Ignore it",[[1,"Nothing happened this time.",{}]]]]],
["retire_party",age_(55,70),"Retirement party","A colleague retires and everyone is going to the party.",[
 ["Go and give a speech",[[1,"It was a lovely night.",{h:8,p:3}]]],["Send a card",[[1,"I sent a warm card.",{h:2}]]]]],
["grandkid",()=>life.age>=55&&life.people.some(p=>p.role==="child"),"Visit the family","Your children invite you for the weekend.",[
 ["Go",[[1,"A lovely weekend. I was spoiled.",{h:12}]]],["Stay home",[[1,"I stayed home and missed them.",{h:-8}]]]]],
["memoir",()=>life.age>=60,"Writing it all down","You think about writing your memoirs.",[
 ["Write them",[[1,"The memoir was a joy to write and my family loved it.",{h:10,s:2}]]],["Not today",[[1,"Maybe another year.",{}]]]]],
["scholar2",()=>life.age>=14&&life.age<=18,"Scholarship test","A scholarship exam is open to anyone who signs up.",[
 ["Sign up and prepare",[[2,"I won a scholarship place!",{g:8,s:2,m:1000}],[1,"I did not pass, but studying helped.",{s:2}]]],["Skip it",[[1,"I let it pass.",{}]]]]],
["strike",working,"The strike","Your coworkers call a strike for better pay.",[
 ["Join them",[[2,"The strike succeeded. We all got a raise.",{raise:.08,boss:-6}],[1,"The strike failed and my boss remembers.",{boss:-18,perf:-6}]]],["Cross the line",[[1,"Coworkers froze me out.",{perf:6,h:-8}]]]]],
["bus",age_(12,80),"The stranger on the bus","Someone on the bus looks unwell.",[
 ["Help them",[[2,"I called an ambulance. They thanked me.",{h:10}],[1,"It was nothing, but they smiled.",{h:4}]]],["Stay out of it",[[1,"I got off at my stop and felt uneasy.",{h:-4}]]]]],
["talent",age_(10,45),"Talent search","A scout is holding open auditions nearby.",[
 ["Audition",[[1,"The scout liked me! I got a callback.",{h:12,p:6,fame:4}],[3,"I was not picked, but it was a story.",{h:-4}]]],["Stay home",[[1,"I let the chance go.",{}]]]]]
);

/* ---------- world news: affects everyone ---------- */
// [id, headline, chance, effects, min age]
const WORLD=[
["boom","The economy is booming this year.",.07,{raiseAll:.04,mult:1.1}],["slump","A recession hits. Prices rise and jobs get scarce.",.07,{raiseAll:-.02,mult:.85,lay:.08}],
["flu","A nasty flu wave spreads through the country.",.06,{hp:-6,flu:true}],["pandemic","A global pandemic changes everyday life for a while.",.012,{hp:-5,st:14,mult:.88,lay:.12,flu:true}],
["heat","A record heatwave hits.",.05,{hp:-3,h:-3}],["fest","A huge festival is held in the city.",.06,{h:6,p:2}],["tech","A new gadget changes how everyone lives.",.05,{h:3,sk:{Computing:2}}],
["cup","The national team wins a big tournament. The whole country celebrates.",.05,{h:8}],["election","A tense election dominates the news.",.06,{st:6}],["war","A distant war sends prices up.",.03,{st:8,mult:.93}],["quake","A storm damages homes in your area.",.03,{homeDmg:true,st:8}]];
function newsYear(lines,delta){
  const ev=WORLD.filter(w=>(!w[4]||w[4]===life.era)&&Math.random()<w[2]);
  for(const [,txt,,fx] of ev.slice(0,2)){
    lines.push(txt);
    if(fx.hp)delta[1]=(delta[1]||0)+fx.hp;if(fx.h)delta[0]+=fx.h;if(fx.st)life.stress=clamp(life.stress+fx.st);
    if(fx.p)life.pop=clamp(life.pop+fx.p);
    for(const k in fx.sk||{})life.skills[k]=clamp(life.skills[k]+fx.sk[k]);
    if(fx.mult&&life.age>=18){const d=Math.round(life.money*(fx.mult-1)*.15);life.money=Math.max(0,life.money+d)}
    if(fx.raiseAll&&life.job)life.job.pay=Math.round(life.job.pay*(1+fx.raiseAll));
    if(fx.lay&&life.job&&!life.job.part&&chance(fx.lay*(life.job.perf<50?2:.8))){lines.push("I lost my job in the downturn.");life.job=null}
    if(fx.homeDmg){const h=life.assets.find(x=>priceOf(x.name)?.[1]==="Homes");if(h){const c=Math.round(h.value*.03);life.money=Math.max(0,life.money-c);lines.push(`The storm cost me ${usd(c)} in repairs.`)}}
    if(fx.flu&&chance(.25)){delta[1]=(delta[1]||0)-6;lines.push("I caught it and spent a week in bed.")}
  }
}

/* ---------- random life events ---------- */
const RANDOM=[
["I found $20 in an old coat.",.06,()=>{life.money+=20;},4],["I got food poisoning from a bad takeaway.",.05,()=>{bump(1,-6);},6],["I sprained my ankle.",.05,()=>{bump(1,-5);bump(0,-3)},8],
["An old friend got in touch out of the blue.",.05,()=>{const q=life.people.filter(x=>x.role==="friend"&&x.alive);if(q.length)setRel(any(q),8);bump(0,5)},12],["I won a small raffle prize.",.04,()=>{life.money+=rnd(50,400)|0;bump(0,4)},10],
["My phone broke and I had to replace it.",.05,()=>{life.money=Math.max(0,life.money-(life.age>=16?400:0));bump(0,-3)},12],["I had a vivid dream that stayed with me for days.",.05,()=>bump(0,3),5],["A stranger paid me a kind compliment.",.06,()=>{bump(0,4);bump(3,1)},10],
["I got a parking fine.",.04,()=>{if(car_())life.money=Math.max(0,life.money-120)},18],["I spent the year binge-reading and learned loads.",.04,()=>{bump(2,3)},8],["I found a hobby I really enjoy.",.05,()=>{bump(0,6);life.stress=clamp(life.stress-6)},8],
["I got a bad back from sitting too much.",.04,()=>bump(1,-4),25],["A tax refund landed in my account.",.04,()=>{life.money+=rnd(100,1200)|0},20],["My neighbour brought me home-made food.",.05,()=>bump(0,4),10],["I had a very good year for sleep.",.05,()=>{bump(1,3);life.stress=clamp(life.stress-8)},6]];
function randomYear(lines,delta){
  const ok=RANDOM.filter(r=>life.age>=r[3]&&Math.random()<r[1]);
  if(ok.length){const r=any(ok);r[2]();lines.push(r[0])}
  // pension
  if(life.age>=65){
    life.worked??=0;
    const p=Math.round(Math.max(6000,Math.min(60000,(life.lastPay||0)*.35)));
    life.money+=p;if(life.age===65)lines.push(`I started getting a pension of ${usd(p)} a year.`);
  }
  if(life.job)life.lastPay=life.job.pay;
}
const _ly=lifeYear;lifeYear=function(lines,delta){newsYear(lines,delta);randomYear(lines,delta);return _ly(lines,delta)};
