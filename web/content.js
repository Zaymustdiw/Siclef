/* v0.16 content pack 1: shop, jobs, funds, world news. Plain data, no new systems. */
(function(){
const have=new Set(SHOP.map(s=>s[0]));
// name,group,glyph,tint,price,upkeep,lo,hi,joy,minage
const rows=`Studio flat,Homes,home,slate,90000,2400,-.02,.07,6,18
Suburban house,Homes,home,green,320000,5200,-.03,.09,12,18
Lake cottage,Homes,leaf,teal,210000,3500,-.02,.08,10,18
Ski chalet,Homes,home,blue,780000,11000,-.03,.09,15,18
Beach villa,Homes,home,gold,1400000,19000,-.03,.10,18,18
Farmhouse,Homes,leaf,brown,380000,6500,-.03,.08,11,18
Loft,Homes,home,indigo,420000,7000,-.03,.09,12,18
Mansion,Homes,castle,purple,6500000,90000,-.04,.10,26,18
Castle estate,Homes,castle,red,25000000,400000,-.04,.08,32,18
Houseboat,Homes,boat,teal,160000,4000,-.06,.02,9,18
Treehouse,Homes,leaf,green,40000,300,-.04,.04,6,18
Underground bunker,Homes,shield,slate,220000,2500,-.03,.05,5,18
Vineyard,Homes,leaf,purple,2800000,60000,-.02,.09,20,21
Ranch,Homes,home,orange,1900000,38000,-.02,.08,17,21
Lighthouse,Homes,home,blue,340000,4200,-.02,.07,10,18
Windmill home,Homes,home,gold,120000,2200,-.03,.05,8,18
Yurt,Homes,home,brown,9000,100,-.08,.0,3,16
Tiny house,Homes,home,orange,55000,900,-.04,.05,6,16
Bicycle,Vehicles,bike,green,300,0,-.2,-.1,3,8
Electric scooter,Vehicles,bike,teal,700,20,-.25,-.1,4,12
Moped,Vehicles,bike,orange,2200,200,-.15,-.06,5,16
Motorbike,Vehicles,bike,red,9000,500,-.12,-.05,9,16
Hatchback,Vehicles,car,blue,17000,900,-.14,-.07,6,18
Family sedan,Vehicles,car,slate,28000,1200,-.14,-.07,7,18
SUV,Vehicles,car,indigo,46000,1800,-.14,-.07,9,18
Minivan,Vehicles,car,teal,36000,1500,-.14,-.07,6,18
Electric car,Vehicles,car,green,52000,700,-.13,-.05,10,18
Sports car,Vehicles,car,red,130000,4500,-.1,-.03,18,18
Supercar,Vehicles,car,gold,420000,12000,-.06,.05,26,21
Limousine,Vehicles,car,slate,180000,9000,-.1,-.04,17,21
Vintage convertible,Vehicles,car,pink,75000,2000,-.01,.1,15,21
Off-road jeep,Vehicles,car,brown,38000,1800,-.12,-.05,10,18
Camper van,Vehicles,truck,orange,62000,2000,-.1,-.04,12,18
Speedboat,Vehicles,boat,blue,110000,6500,-.1,-.04,16,18
Yacht,Vehicles,boat,teal,6500000,350000,-.08,-.02,30,21
Sailboat,Vehicles,boat,indigo,90000,4000,-.08,-.02,13,18
Jet ski,Vehicles,boat,teal,14000,800,-.14,-.06,9,16
Hot air balloon,Vehicles,plane,red,32000,3000,-.08,-.02,14,18
Private jet,Vehicles,plane,slate,38000000,1500000,-.08,-.02,40,21
Tractor,Vehicles,truck,green,45000,1500,-.08,-.03,6,16
Quad bike,Vehicles,bike,orange,9500,500,-.12,-.05,8,16
Snowmobile,Vehicles,bike,blue,13000,700,-.12,-.05,8,16
Submarine,Vehicles,boat,gold,3000000,120000,-.05,0,28,25
Monster truck,Vehicles,truck,red,160000,6000,-.08,-.01,16,21
Rickshaw,Vehicles,bike,gold,2500,100,-.1,-.04,4,14
Guitar,Things,note,brown,700,0,-.08,.02,6,8
Violin,Things,note,brown,2500,50,-.05,.05,6,8
Drum kit,Things,note,red,1800,0,-.1,-.03,7,8
Synthesizer,Things,note,indigo,2200,0,-.1,-.03,7,10
Saxophone,Things,note,gold,3200,50,-.06,.02,6,10
Cello,Things,note,brown,6000,100,-.04,.04,7,10
Harp,Things,note,pink,9000,100,-.03,.05,8,10
Oil painting,Things,brush,orange,8000,0,-.02,.12,7,16
Antique vase,Things,gift,teal,24000,0,-.02,.1,6,18
Rare book,Things,book,brown,12000,0,-.01,.12,5,16
Vinyl collection,Things,note,slate,2500,0,-.02,.08,6,12
Comic collection,Things,book,red,1800,0,-.05,.2,5,8
Coin collection,Things,star,gold,5000,0,-.01,.1,4,10
Stamp collection,Things,pen,blue,2500,0,-.02,.08,3,8
Fossil,Things,flask,brown,14000,0,-.01,.08,5,12
VR headset,Things,game,purple,600,0,-.3,-.15,6,10
Smartwatch,Things,bolt,slate,400,0,-.3,-.12,4,10
3D printer,Things,wrench,teal,900,0,-.25,-.1,5,12
Game console,Things,game,blue,500,0,-.25,-.1,7,6
Laptop,Things,laptop,slate,1400,0,-.3,-.15,5,10
Camera kit,Things,camera,indigo,3500,0,-.2,-.05,6,12
Home cinema,Things,star,purple,12000,200,-.2,-.06,9,16
Smart home system,Things,bolt,teal,8000,300,-.2,-.05,7,18
Surfboard,Things,fish,blue,700,0,-.12,-.03,5,8
Skis,Things,star,blue,1200,0,-.15,-.05,5,8
Golf clubs,Things,gym,green,2200,0,-.1,-.03,5,12
Mountain bike,Things,bike,orange,2800,0,-.15,-.05,6,10
Climbing gear,Things,gym,red,900,0,-.12,-.04,5,12
Tennis racket,Things,gym,lime,300,0,-.15,-.05,3,6
Fishing gear,Things,fish,teal,500,0,-.1,-.03,4,8
Designer watch,Things,star,gold,18000,0,-.03,.12,8,18
Designer handbag,Things,bag,pink,6500,0,-.04,.1,6,16
Diamond necklace,Things,ring,gold,45000,0,-.02,.1,9,18
Tuxedo,Things,bag,slate,1200,0,-.2,-.08,4,14
Cigar humidor,Things,gift,brown,2800,100,-.03,.04,4,21
Whiskey cask,Things,gift,orange,15000,200,0,.14,7,21
Champagne cellar,Things,gift,gold,60000,800,-.01,.12,10,21
Hot tub,Things,drop,teal,9000,400,-.12,-.04,8,18
Swimming pool,Things,drop,blue,70000,2500,-.05,.02,14,18
Home library,Things,book,brown,25000,300,-.02,.06,9,18
Vegetable garden,Things,leaf,green,2500,200,-.05,0,5,10
Greenhouse,Things,leaf,green,12000,400,-.05,0,6,16
Sauna,Things,flame,orange,14000,400,-.1,-.03,7,18
Home studio,Things,note,purple,22000,300,-.15,-.04,9,16
Bee hives,Things,leaf,gold,900,50,-.05,0,4,12
Chicken coop,Things,leaf,orange,700,60,-.05,0,3,8
Solar panels,Things,bolt,gold,16000,0,-.04,.02,6,18
Telescope observatory,Things,star,indigo,48000,500,-.04,.02,9,12
Trophy cabinet,Things,cup,gold,3000,0,-.01,.04,4,14
Suit of armour,Things,shield,slate,19000,0,-.01,.1,6,14
Pinball machine,Things,game,red,6000,100,-.06,.04,7,10
Arcade cabinet,Things,game,purple,4200,60,-.08,.03,7,8
Karaoke machine,Things,note,pink,600,0,-.2,-.08,5,8
Ant farm,Things,leaf,brown,40,0,-.3,-.1,2,5
Chess set,Things,star,slate,250,0,-.03,.04,3,6
Espresso machine,Things,chef,brown,1400,50,-.15,-.05,5,14
Pottery wheel,Things,brush,orange,800,20,-.1,-.03,5,10
Sewing machine,Things,pen,pink,500,0,-.1,-.03,4,10
Woodworking tools,Things,hammer,brown,2400,0,-.08,-.02,5,12`.split("\n");
for(const r of rows){const [n,g,gl,t,p,u,lo,hi,j,m]=r.split(",");if(have.has(n))continue;SHOP.push([n,g,gl,t==="lime"?"green":t,+p,+u,+lo,+hi,+j,+m])}

/* ---------- extra funds ---------- */
FUNDS.push(["Gold",  "star","gold",-.12,.2,"A calm store of value"],["Government bonds","bank","blue",.01,.045,"Very safe, slow"],["Index fund","trend","teal",-.18,.28,"Spread across the market"],
 ["Green energy stocks","bolt","green",-.3,.42,"Volatile, long-term bet"],["Crypto coins","chart","purple",-.7,1.4,"Could be worth nothing, or a fortune"],["Rental apartments","home","orange",-.05,.14,"Rent comes in, repairs go out"],
 ["Farmland","leaf","brown",0,.09,"Slow and steady"],["Art fund","brush","pink",-.15,.3,"Taste and luck"],["Biotech stocks","flask","indigo",-.4,.6,"Breakthrough or bust"],["Dividend stocks","cup","slate",-.08,.14,"Paid to wait"]);

/* ---------- more jobs ---------- */
const add=(arr,rowsArr)=>{const names=new Set(arr.map(x=>x[0]));for(const r of rowsArr)if(!names.has(r[0]))arr.push(r)};
add(GIGS,[["Paint fences",11,40,160],["Wash windows",13,60,220],["Deliver flyers",11,20,90],["Clean gutters",14,50,200],["Repair bikes",13,40,260],["Walk a llama at a fair",12,30,120],["Teach guitar",15,100,600],["Be a film extra",14,60,350],["Sell homemade candles",13,30,500],["Fix computers",14,50,700],["Proofread essays",15,40,350],["Mystery shop",18,20,120],["Wait tables at a banquet",16,80,300],["Move house for neighbours",15,60,260],["Run a car boot stall",12,20,260],["Take wedding videos",18,400,2600],["Draw portraits at a market",13,20,400],["Sell crafts online",13,30,900],["Test video games",16,50,500],["Paint a mural",16,200,2200]]);
add(PART,[["Bakery assistant",4300,15,0],["Bookshop clerk",4100,15,30],["Ice cream scooper",3500,14,0],["Golf caddie",5000,14,0],["Farm hand",4400,14,0],["Lifeguard trainer",5200,17,10],["Dog groomer",5000,16,0],["Florist's helper",4200,15,0],["Cinema usher",3700,14,0],["Stable hand",4300,14,0],["Museum guide",5300,17,40],["Ski lift operator",5600,16,0],["Camp counsellor",4700,16,0],["Bike courier",5800,17,0],["Tour guide",6100,18,35],["Sports referee",3900,14,20]]);
add(TRACKS,[
["Culinary",{age:18},[["Kitchen porter",24000],["Line cook",32000],["Sous chef",48000],["Head chef",75000],["Restaurateur",160000]]],
["Hospitality",{age:18},[["Receptionist",26000],["Duty manager",42000],["Hotel manager",78000],["Resort director",150000]]],
["Agriculture",{age:18,hp:30},[["Farm worker",25000],["Farm manager",46000],["Estate manager",80000]]],
["Fishing",{age:18,hp:40},[["Deckhand",26000],["Boat mate",44000],["Skipper",72000]]],
["Mining",{age:18,hp:50},[["Mine labourer",36000],["Blaster",62000],["Mine foreman",92000]]],
["Journalism",{age:18,s:55},[["Junior reporter",30000],["Reporter",46000],["Senior editor",84000],["Editor in chief",150000]]],
["Marketing",{age:18,s:50},[["Marketing assistant",32000],["Marketing manager",62000],["Brand director",120000],["Chief marketing officer",210000]]],
["Real estate",{age:18},[["Estate agent trainee",28000],["Estate agent",52000],["Property developer",140000]]],
["Fitness",{age:18,hp:60},[["Gym instructor",28000],["Personal trainer",44000],["Gym owner",110000]]],
["Beauty",{age:18,l:45},[["Salon assistant",24000],["Stylist",36000],["Salon owner",90000]]],
["Logistics",{age:18},[["Warehouse operative",28000],["Supervisor",42000],["Logistics manager",76000]]],
["Aviation crew",{age:20,l:50},[["Cabin crew",36000],["Senior cabin crew",54000],["Purser",74000]]],
["Libraries",{age:18,s:55},[["Library assistant",26000],["Librarian",42000],["Chief librarian",68000]]],
["Translation",{age:18,s:60},[["Translator",34000],["Interpreter",58000],["Diplomatic linguist",98000]]],
["Photography",{age:18,l:40},[["Studio assistant",24000],["Photographer",42000],["Magazine photographer",90000]]],
["Construction",{age:18,hp:45},[["Labourer",30000],["Bricklayer",44000],["Site manager",82000],["Contractor",130000]]],
["Telecoms",{age:18,s:50},[["Installer",30000],["Network technician",52000],["Network director",120000]]],
["Environment",{age:18,s:55},[["Field assistant",28000],["Ecologist",50000],["Conservation director",96000]]],
["Public service",{age:18},[["Clerk",28000],["Case worker",42000],["Department head",90000]]],
["Sports coaching",{age:18,hp:50},[["Assistant coach",26000],["Coach",52000],["Head coach",150000]]]]);
`gym orange:Gym instructor|Personal trainer|Gym owner|Fitness
chef red:Kitchen porter|Line cook|Sous chef|Head chef|Restaurateur|Bakery assistant|Culinary|Cater a party
leaf green:Farm worker|Farm manager|Farm hand|Agriculture|Estate manager|Stable hand|Florist's helper
boat blue:Deckhand|Boat mate|Skipper|Fishing
news indigo:Junior reporter|Reporter|Senior editor|Editor in chief|Journalism
camera teal:Photographer|Studio assistant|Magazine photographer|Photography|Take wedding videos|Be a film extra
book brown:Librarian|Library assistant|Bookshop clerk|Libraries|Chief librarian
plane slate:Cabin crew|Senior cabin crew|Purser|Aviation crew
brush pink:Paint a mural|Draw portraits at a market|Paint fences|Sell crafts online
hammer orange:Labourer|Bricklayer|Site manager|Contractor|Construction|Mine labourer
home gold:Estate agent|Estate agent trainee|Property developer|Real estate`.split("\n").forEach(row=>{const [h,names]=row.split(":");const [g,t]=h.split(" ");names.split("|").forEach(n=>{if(!ART_OF[n])ART_OF[n]=[g,t]})});

/* ---------- more world news ---------- */
const news=[
["n_fish","Fish stocks collapse and seafood prices jump.",.03,{mult:.97}],["n_gold","Gold hits a record high.",.04,{h:2}],["n_inv","A famous inventor opens a free school nearby.",.03,{h:3,sk:{Science:2}}],
["n_snow","A huge snowstorm closes everything for a week.",.05,{h:-2,st:4}],["n_marathon","A city marathon turns the streets into a party.",.05,{h:5,p:1}],["n_scandal","A political scandal shakes the government.",.05,{st:5}],
["n_nobel","A local scientist wins a major prize. Pride fills the town.",.03,{h:4}],["n_strike","A transport strike makes commuting miserable.",.05,{st:6}],["n_comet","A bright comet lights up the night sky.",.03,{h:6}],
["n_cyber","A cyber attack takes down banks for a day.",.03,{st:5}],["n_vaccine","A new vaccine campaign reaches your area.",.04,{hp:2}],["n_film","A film shot in your city makes it famous.",.04,{h:4,p:1}],
["n_tax","A new tax changes how everyone saves.",.05,{mult:.97}],["n_flood","Heavy rain floods low streets.",.04,{hp:-1,st:5,homeDmg:true}],["n_wildfire","Smoke from distant wildfires hangs in the air.",.04,{hp:-3,h:-2}],
["n_cheap","Food prices fall for the first time in years.",.04,{mult:1.03}],["n_robot","Robots arrive in shops and factories.",.04,{st:3,sk:{Computing:2}}],["n_olympics","The Olympics are on, and the whole country watches.",.04,{h:6}],
["n_art","A street artist paints a mural that goes viral.",.04,{h:3}],["n_park","A new park opens in your neighbourhood.",.05,{h:4,hp:1}],["n_wifi","Fast internet reaches everyone in your area.",.04,{h:2,sk:{Computing:1}}],
["n_bank","A bank scare makes people queue for cash.",.03,{st:6,mult:.96}],["n_holiday","A new public holiday is announced.",.03,{h:4}],["n_museum","A great museum opens its doors for free.",.03,{h:3,sk:{Art:2}}],
["n_dog","A rescue dog becomes the town hero.",.03,{h:3}],["n_blackout","A blackout leaves the city in the dark for a night.",.04,{st:4,h:1}],["n_cinema","A blockbuster everyone is talking about opens.",.05,{h:3}],
["n_chef","A celebrity chef opens a restaurant down the street.",.03,{h:2}],["n_bridge","A new bridge cuts travel time in half.",.03,{st:-3}],["n_tour","A huge tour comes to town and tickets sell out.",.05,{h:4}],
["n_drought","A long drought hits the harvest.",.03,{mult:.97,st:3}],["n_news","A good-news week lifts everyone's spirits.",.04,{h:3}],["n_gas","Fuel prices spike.",.05,{mult:.97}],
["n_ai","A new AI tool changes how people work.",.04,{st:4,sk:{Computing:2}}],["n_charity","A charity drive raises record amounts.",.04,{h:3}],["n_music","A new music scene explodes in your city.",.04,{h:3,sk:{Music:1}}],
["n_dragon","A dragon is spotted over the northern hills.",.07,{h:3,st:3},"Fantasy"],["n_wizard","A wizard's tower opens its doors to visitors.",.06,{h:4,sk:{Science:2}},"Fantasy"],["n_goblin","Goblin raiders harass the roads.",.07,{st:6,mult:.96},"Fantasy"],
["n_fair","A grand tournament and fair comes to town.",.07,{h:6,p:1},"Fantasy"],["n_plague","A mysterious fever spreads. Healers are overworked.",.04,{hp:-4,st:6,flu:true},"Fantasy"],["n_elf","Elven envoys arrive with strange gifts.",.05,{h:3},"Fantasy"],
["n_harvest","A magical harvest fills every barn.",.06,{mult:1.04,h:4},"Fantasy"],["n_eclipse","A blood moon rises. Everyone whispers about omens.",.04,{st:5},"Fantasy"],
["n_solar","A solar storm knocks out comms across the colonies.",.06,{st:5,hp:-1},"Sci-fi"],["n_firstc","First contact signal received. Nobody knows what it means.",.03,{st:8,h:3},"Sci-fi"],["n_belt","A mining boom in the asteroid belt lifts wages.",.06,{mult:1.04},"Sci-fi"],
["n_warp","A new warp lane opens, cutting trips to days.",.05,{h:4},"Sci-fi"],["n_glitch","A city AI glitch scrambles transport for a day.",.06,{st:5},"Sci-fi"],["n_synth","A new synth-food hits the shelves.",.06,{h:2,hp:1},"Sci-fi"],
["n_riot","Habitat workers strike over air taxes.",.05,{st:6,mult:.96},"Sci-fi"],["n_hack","Megacorp data leak exposes millions of people.",.05,{st:5},"Sci-fi"]];
const ids=new Set(WORLD.map(w=>w[0]));for(const n of news)if(!ids.has(n[0]))WORLD.push(n);
})();
