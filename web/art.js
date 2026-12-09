/* Original vector art: game icons and a face generator. Everything is drawn in code, so it works offline. */
const GLYPH={
code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.500 2.500 4.500-5"/>',
chart:'<path d="M4 4v16h16M8 16v-4M12 16V8M16 16v-6"/>',
wrench:'<path d="M15 4a5 5 0 0 0-5 6.500L4 16.500 7.500 20l6-6A5 5 0 0 0 20 9l-3 3-4-1-1-4z"/>',
ruler:'<path d="M4 20V4l16 16zM8 16v-4l4 4zM4 8h2M4 12h2"/>',
cross:'<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>',
tooth:'<path d="M7 4c2-1 3 1 5 1s3-2 5-1c3 1 3 5 1 8-1 2-1 8-3 8s-1-5-3-5-1 5-3 5-2-6-3-8c-2-3-2-7 1-8z"/>',
paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="6" r="2"/><circle cx="14" cy="6" r="2"/><circle cx="18" cy="10" r="2"/><path d="M12 11c-3 0-6 4-5 7s4 1 5 1 4 2 5-1-2-7-5-7z"/>',
heart:'<path d="M12 20s-8-4.600-8-10.400A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.600C20 15.400 12 20 12 20z"/>',
pill:'<path d="M5 13l8-8a4.200 4.200 0 0 1 6 6l-8 8a4.200 4.200 0 0 1-6-6zM9 9l6 6"/>',
siren:'<path d="M7 17v-5a5 5 0 0 1 10 0v5M4 17h16v3H4zM12 3v1M4 7l1.500 1M20 7l-1.500 1"/>',
scales:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9c-1-2-6-2-6 .500s6 2 6 4.500-5 3-6 1M12 6v12"/>',
bank:'<path d="M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>',
case:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
horn:'<path d="M4 10v4h3l10 5V5L7 10zM20 9v6M8 14l1 6h3l-1-5"/>',
news:'<path d="M5 4h14v16H5zM8 8h8M8 12h3v4H8zM14 12h2M14 16h2"/>',
book:'<path d="M12 6c-2-2-5-2-8-1v14c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v14"/>',
cap:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10"/>',
brain:'<path d="M12 5a3 3 0 0 0-6 1 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1zM12 5a3 3 0 0 1 6 1 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
brush:'<path d="M20 4L10 14M14 12l-2-2M9 14c-4 0-3 5-6 6 4 1 9 0 8-4z"/>',
plane:'<path d="M12 2c1.500 0 1.500 3 1.500 6l8 5v2l-8-2v5l2.500 2v1.500L12 20l-4 1.500V20l2.500-2v-5l-8 2v-2l8-5c0-3 0-6 1.500-6z"/>',
chef:'<path d="M7 14a4 4 0 0 1 0-8 5 5 0 0 1 10 0 4 4 0 0 1 0 8v6H7zM7 16h10"/>',
bed:'<path d="M3 19V6M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5M7 13a2 2 0 1 0 0-.1"/>',
bolt:'<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>',
drop:'<path d="M12 3s7 7 7 12a7 7 0 0 1-14 0c0-5 7-12 7-12zM9 15a3 3 0 0 0 3 3"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
cut:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.500 9L20 18M8.500 15L20 6"/>',
hammer:'<path d="M13 6l5 5 3-3-5-5zM13 6l-3 2 3 3M14 11L5 20l-2-2 9-9"/>',
bag:'<path d="M5 8h14l1 13H4zM9 10V6a3 3 0 0 1 6 0v4"/>',
badge:'<circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7M12 6.500v5M9.500 9h5"/>',
flame:'<path d="M12 3c1 5 7 6 7 12a7 7 0 0 1-14 0c0-3 2-5 3-6 0 3 2 3 2 3s-1-5 2-9z"/>',
leaf:'<path d="M5 19C3 9 10 4 20 4c0 10-5 17-15 15zM5 19C8 13 12 10 16 8"/>',
truck:'<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
broom:'<path d="M20 3l-8 9M8 10l6 5-4 6c-3 0-6-2-7-5zM7 16l2 2"/>',
mask:'<path d="M3 4h12v7a6 6 0 0 1-12 0zM6 8h1M11 8h1M6.500 12a3 3 0 0 0 5 0M15 9h6v5a6 6 0 0 1-9 5"/>',
note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
video:'<rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 10l6-3v10l-6-3z"/>',
star:'<path d="M12 3l2.700 5.800 6.300.700-4.700 4.300 1.300 6.200-5.600-3.200L6.400 20l1.300-6.200L3 9.500l6.300-.700z"/>',
pen:'<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>',
game:'<path d="M7 7h10c3 0 5 5 5 9 0 3-3 3-5 0H7c-2 3-5 3-5 0 0-4 2-9 5-9zM7 10v4M5 12h4M16 11h.1M18 13h.1"/>',
ball:'<circle cx="12" cy="12" r="9"/><path d="M12 8l4 3-1.500 4.500h-5L8 11zM12 3v5M16 11l4.500-2M14.500 15.500l3 3.500M9.500 15.500l-3 3.500M8 11L3.500 9"/>',
vote:'<path d="M4 13h16v8H4zM8 13V3h8v10M10 7l2 2 3-4"/>',
medal:'<circle cx="12" cy="15" r="6"/><path d="M8 10L5 3h5l2 6 2-6h5l-3 7M12 13v4"/>',
rocket:'<path d="M12 3c4 2 5 7 4 12H8C7 10 8 5 12 3zM8 12l-4 4v3l4-2M16 12l4 4v3l-4-2M10 18l2 4 2-4"/><circle cx="12" cy="9" r="1.5"/>',
cart:'<path d="M2 4h3l3 11h11l3-8H7"/><circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/>',
camera:'<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.500" r="3.500"/>',
cup:'<path d="M4 9h13v5a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zM17 11h2a3 3 0 0 1 0 6h-3M8 3v3M12 3v3"/>',
gym:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',
home:'<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',
car:'<path d="M3 17v-5l3-6h12l3 6v5zM3 12h18M6 17v3M18 17v3M7 14.500h.1M17 14.500h.1"/>',
bike:'<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h6l2 8M10 8l4 8H6M9 5h3M16 8l-1-3h3"/>',
ring:'<circle cx="12" cy="15" r="6"/><path d="M9 4h6l2 2-5 4-5-4z"/>',
watch:'<circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 2M9 6l1-4h4l1 4M9 18l1 4h4l1-4"/>',
laptop:'<path d="M5 5h14v11H5zM2 19h20"/>',
phone:'<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18h2"/>',
boat:'<path d="M3 15h18l-3 6H6zM12 3v12M12 4l7 8h-7M10 7l-5 6h5"/>',
castle:'<path d="M3 21V6h3v3h2V6h3v3h2V6h3v3h2V6h3v15zM10 21v-5a2 2 0 0 1 4 0v5"/>',
pig:'<path d="M5 11c1-5 14-6 15 2l2 1v3l-3 1-1 3h-3v-2h-5v2H7l-1-4c-2-1-3-3-3-5zM9 9h4M16 12h.1"/>',
trend:'<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
gift:'<path d="M4 10h16v11H4zM2 7h20v3H2zM12 7v14M12 7C8 7 6 3 9 3s3 4 3 4 0-4 3-4 1 4-3 4"/>',
people:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-9 14-9 14 0M16 4a4 4 0 0 1 0 8M18 15c3 1 4 3 4 6"/>',
chat:'<path d="M4 4h16v12H10l-5 5v-5H4zM8 9h8M8 12h5"/>',
baby:'<circle cx="12" cy="13" r="8"/><path d="M12 5c-2-2 1-4 2-2M9 12h.1M15 12h.1M9 16c2 2 4 2 6 0"/>',
fish:'<path d="M3 12c4-7 11-7 15 0-4 7-11 7-15 0zM18 12l4-4v8zM8 10h.1"/>',
skull:'<path d="M5 20h14M7 20V9a5 5 0 0 1 10 0v11M9 11h6M12 8v7"/>',
warn:'<path d="M12 3l10 18H2zM12 10v5M12 18h.1"/>',
pin:'<path d="M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z"/><circle cx="12" cy="9" r="2.500"/>'};

// colour pairs for the icon tiles
const TINT={red:["#ff6b6b","#ff2e55"],orange:["#ffb347","#ff7a1a"],gold:["#ffe14d","#ffc400"],green:["#9dff5c","#3ddc4b"],teal:["#5cfff0","#14d4c0"],blue:["#6cc0ff","#2f8cff"],indigo:["#a99bff","#7a5cff"],purple:["#d48bff","#b13cff"],pink:["#ff8ad0","#ff2e9a"],brown:["#e0b080","#c28040"],slate:["#b8b0cc","#7e7496"]};
// which picture each name in the game gets: "glyph colour: name|name|..."
const ART_OF={};
`code indigo:Technology|Computer Science|Coding|Coding bootcamp|Junior coder|Build a website|App startup|IT support
shield slate:Cyber security
chart teal:Data|Finance|Economics|Accounting|Sales
wrench orange:Engineering|Mechanics|Auto mechanic|Robotics|Welding|Car maker
ruler brown:Architecture
cross red:Medicine|Nursing|Medical school|Emergency|Paramedic
tooth teal:Dentistry|Dental school
paw brown:Veterinary|Veterinary school|Pet sitter|Walk the neighbours' dogs
pill pink:Pharmacy|Join a paid study
siren blue:Police
scales slate:Law|Law school|Debate
coin gold:Babysit|Lemonade stand|Private tutor|Tutor a student
bank green:Banking|Business|MBA|Management|Young entrepreneurs|Business seminar|Real estate agency
case indigo:Office|Business studies|Master's degree
horn orange:Marketing|Public speaking|Student council
news slate:Journalism|Newspaper delivery|Newspaper
book blue:Education|English|History|Academia|Library assistant|Language course|Writing workshop|Translate documents
cap purple:PhD|Political Science
flask green:Science|Biology|Physics|Mathematics|Maths|Maths masterclass|Science camp
brain pink:Psychology|Chess
brush pink:Design|Arts|Art|Art class|Freelance designer|Sell artwork
plane blue:Aviation|Flight school|Airline
chef orange:Kitchen|Culinary arts|Cooking|Cooking class|Hospitality|Fast food crew|Cater a party|Restaurant|Bakery
bed purple:Hotels|Hotel
bolt gold:Electrical|Electrician
drop blue:Plumbing|Wash cars|Swimming|Lifeguard
cut pink:Beauty|Cosmetology|Hair salon|Clothing brand
hammer brown:Construction|Carpentry|Warehouse packer
bag orange:Retail|Grocery bagger|Shop cashier|Online shop|Sell old stuff online
badge blue:Gym receptionist|Call centre agent|Event staff|Cinema attendant
flame red:Fire service
leaf green:Farming|Agriculture|Farm|Mow lawns
truck teal:Driving|Pizza delivery|Rideshare weekends
broom teal:Cleaning|Cleaning service
mask purple:Actor|Drama|Acting class|Film & Theatre|Film studio
note pink:Musician|Music|Band|Choir|Music lessons|Busk on the street|Record label
video red:Content creator
star pink:Model
pen indigo:Author
game purple:Pro gamer|Game studio
ball green:Football player|Football|Sports Science|Sports coaching|Basketball player|Basketball|Cricket|Cricket player|Tennis player|Badminton|Athletics|Martial arts
vote blue:Politician
medal brown:Military
rocket indigo:Astronaut
cart gold:Food cart
camera slate:Photography|Photography studio|Photograph a wedding
cup brown:Barista|Waiter|Coffee shop
gym red:Gym`.split("\n").forEach(row=>{const [head,names]=row.split(":");const [g,t]=head.split(" ");names.split("|").forEach(n=>ART_OF[n]=[g,t])});

function tile(glyph,tint="indigo",cls="art"){
  const [a,b]=TINT[tint]||TINT.indigo;
  return `<span class="${cls}" style="background:linear-gradient(145deg,${a},${b})"><svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[glyph]}</svg></span>`;
}
const artNode=html=>{const t=document.createElement("template");t.innerHTML=html;return t.content.firstChild};

// a little picture in front of each line of the life story
const LINE_ART=[[/passed away|funeral/,"skull","slate"],[/born|baby/,"baby","pink"],[/fired|expelled|suspended|warning|caught|police|rejected|failed|lost|bankrupt|went wrong|burned out/i,"warn","red"],
[/married|wedding|engaged|dating|girlfriend|boyfriend|partner|crush/,"heart","pink"],[/friend|classmate|coworker/,"people","teal"],[/graduated|school|university|exam|degree|enrolled|stud/,"cap","purple"],
[/promoted|won|raise|distinction|champion/,"star","gold"],[/job|work|retired|boss|career/,"case","indigo"],[/\$|money|saved|earned|paid|loan|debt/,"coin","green"],
[/house|flat|apartment|villa|mansion|moved/,"home","orange"],[/car|drive|driving|bike/,"car","blue"],[/cold|flu|sick|hospital|knees|health|walks/,"cross","red"],[/family|named|mother|father|brother|sister/,"people","orange"]];
function line(text){
  const p=document.createElement("p"),hit=LINE_ART.find(x=>x[0].test(text))||[0,"pin","slate"];
  p.className="line";p.append(artNode(tile(hit[1],hit[2],"art small")),document.createTextNode(text));
  return p;
}

/* ---------- faces ---------- */
const SKIN=["#ffe0c7","#f6cba6","#e8b288","#d39a6a","#b87a4b","#8d5a36","#6a4229"];
const SKIN_RANGE={"Bangladesh":[2,5],"India":[2,5],"Pakistan":[2,4],"Nigeria":[5,6],"Egypt":[2,4],"Japan":[0,2],"South Korea":[0,2],"Germany":[0,2],"Mexico":[1,4]};
const skinFor=c=>{const [a,b]=SKIN_RANGE[c]||[0,6];return a+(Math.random()*(b-a+1)|0)};
const HAIR=["#1d1a1a","#3a2418","#5d3a1f","#8a5a2b","#c99a4a","#a8442a","#14101c"];
const SHIRT=["#4f46e5","#0d918c","#e5484d","#f2761b","#8b45e0","#2b6fe8","#1f9d55","#e0408c","#5a677d"];
const BACK=["#2d1b4e","#143a3a","#4a1830","#4a2c10","#3a1f5c","#10304d","#16402a","#5a1c40"];
// the same seed always draws the same person; they grow up and go grey with age
function face(seed,g,age,skin,mood=60,look=null){
  let s=(seed>>>0)||1;const rnd=n=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s%n};
  const sk=SKIN[skin]||SKIN[2];let hair=HAIR[skin>=4?[0,1,6][rnd(3)]:rnd(HAIR.length)];
  let style,eyes,glasses,beard,iris="#3a2418";const back=BACK[rnd(BACK.length)],shirt=SHIRT[rnd(SHIRT.length)],brow=(style=rnd(4),eyes=rnd(3),glasses=rnd(5)===0,beard=rnd(4),rnd(2));
  if(look){if(look.hair)hair=look.hair;if(look.style>=0)style=look.style;if(look.eye){eyes=1;iris=look.eye}if(look.glasses>=0)glasses=!!look.glasses;if(look.beard>=0)beard=look.beard?0:1}
  const old=age>=62,baby=age<4;if(old&&!(look&&look.hair))hair=["#c9c9cf","#e4e4e8","#a9a9b2"][rnd(3)];else if(age>=48&&rnd(2))hair="#8c8587";
  const long=look&&look.len>=0?look.len===1:g==="f"||(g==="x"&&style>1);
  let o=`<circle cx="32" cy="32" r="32" fill="${back}"/>`;
  if(long&&!baby)o+=[`<path d="M13 52V28C13 4 51 4 51 28v24z"/>`,`<path d="M15 42V27C15 5 49 5 49 27v15c-6 5-28 5-34 0z"/>`,`<circle cx="32" cy="10" r="8"/><path d="M15 34V27C15 7 49 7 49 27v7z"/>`,`<path d="M12 55c4-8 2-20 2-27C14 5 50 5 50 28c0 7-2 19 2 27z"/>`][style].replace(/\/>/g,` fill="${hair}"/>`);
  o+=`<path d="M10 64c1-13 11-17 22-17s21 4 22 17z" fill="${shirt}"/><rect x="27" y="40" width="10" height="11" rx="5" fill="${sk}"/>`;
  o+=`<circle cx="16.500" cy="30" r="3.500" fill="${sk}"/><circle cx="47.500" cy="30" r="3.500" fill="${sk}"/>`;
  o+=baby?`<circle cx="32" cy="30" r="17" fill="${sk}"/><path d="M30 13c-1-6 7-6 6-1-1-2-4-2-3 2" fill="${hair}"/>`:`<path d="M17 27C17 8 47 8 47 27v4c0 20-30 20-30 0z" fill="${sk}"/>`;
  if(!baby){
    const bald=g==="m"&&age>50&&style===0;
    if(!bald)o+=`<path fill="${hair}" d="${long?["M16 29C14 6 50 6 48 29C42 26 38 20 37 16C32 24 24 27 16 29z","M16 27C16 7 48 7 48 27C44 19 20 19 16 27z","M16 28C14 7 50 7 48 28C46 20 40 16 32 16s-14 4-16 12z","M16 30C13 6 51 6 48 30C45 22 30 24 24 15C22 22 19 24 16 30z"][style]
      :["M16 27C15 8 49 8 48 27C45 19 40 17 32 17s-13 2-16 10z","M16 28C12 4 50 6 48 28C46 16 28 22 20 17C18 20 17 23 16 28z","M16 26C14 3 52 5 48 26L44 18C36 22 26 20 20 17z","M17 26C13 20 17 11 23 12C25 6 39 6 41 12C47 11 51 20 47 26C44 17 20 17 17 26z"][style]}"/>`;
    if(g==="m"&&age>=22&&beard===0)o+=`<path d="M18 32c1 20 27 20 28 0-3 6-6 6-9 5-3-2-7-2-10 0-3 1-6 1-9-5z" fill="${hair}"/>`;
  }
  const y=baby?30:29;
  o+=eyes===0?`<circle cx="25" cy="${y}" r="2.200" fill="#1d1a2b"/><circle cx="39" cy="${y}" r="2.200" fill="#1d1a2b"/>`
    :eyes===1?`<ellipse cx="25" cy="${y}" rx="3" ry="2.600" fill="#fff"/><ellipse cx="39" cy="${y}" rx="3" ry="2.600" fill="#fff"/><circle cx="25" cy="${y}" r="1.700" fill="${iris}"/><circle cx="39" cy="${y}" r="1.700" fill="${iris}"/>`
    :`<path d="M22 ${y}q3-3 6 0M36 ${y}q3-3 6 0" fill="none" stroke="#1d1a2b" stroke-width="1.800" stroke-linecap="round"/>`;
  o+=`<path d="M22 ${y-5-brow}q3-2 6 0M36 ${y-5-brow}q3-2 6 0" fill="none" stroke="${baby?sk:hair}" stroke-width="1.600" stroke-linecap="round"/>`;
  o+=`<path d="${mood>=70?"M26 36q6 7 12 0z":mood>=40?"M27 37q5 4 10 0":mood>=20?"M27 38h10":"M27 40q5-4 10 0"}" fill="${mood>=70?"#8c2f3d":"none"}" stroke="#8c2f3d" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(g==="f"&&!baby)o+=`<circle cx="22" cy="35" r="2.600" fill="#ff7a8a" opacity=".35"/><circle cx="42" cy="35" r="2.600" fill="#ff7a8a" opacity=".35"/>`;
  if(old)o+=`<path d="M24 20q8-2 16 0M21 33l3 2M43 33l-3 2" fill="none" stroke="#00000033" stroke-width="1"/>`;
  if(glasses&&age>8)o+=`<g fill="none" stroke="#2b2b38" stroke-width="1.500"><circle cx="25" cy="29" r="5"/><circle cx="39" cy="29" r="5"/><path d="M30 29h4M20 28l-3-1M44 28l3-1"/></g>`;
  return `<svg class="face" viewBox="0 0 64 64" aria-hidden="true">${o}</svg>`;
}
