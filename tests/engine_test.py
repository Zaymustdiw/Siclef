"""Engine tests. Run: python3 tests/engine_test.py (needs playwright + a built build/assets)."""
import sys,json
from playwright.sync_api import sync_playwright
JS="""(E)=>{
 const out={fail:[],scen:{},ev:{},npc:{},errors:0,years:0,phases:{},tl:0};
 const ok=(c,m)=>{if(!c)out.fail.push(m)};
 const answer=()=>{for(let i=0;$("pop").open&&i<6;i++){const c=[...$("pChoices").children];if(c.length)c[Math.random()*c.length|0].click();else $("pop").close()}};
 randomize();setRadio("era",E);setEra(E);birth();
 // 1. seeded RNG is reproducible from saved state
 const s0=life.eng.rs;const a=[ENG.r(),ENG.r(),ENG.r()];life.eng.rs=s0;const b=[ENG.r(),ENG.r(),ENG.r()];
 ok(a.join()===b.join(),"rng not reproducible");ok(a.every(x=>x>=0&&x<1),"rng out of range");
 let y=0;
 while(!life.dead&&y<110){
   if(life.age>=6&&Math.random()<.5){for(const n of ["people","assets","acts","work"]){$(n).onclick();if(n==="acts"){actTab=ACT_TABS[Math.random()*ACT_TABS.length|0];drawSheet()}const bs=[...document.querySelectorAll("#sbody button:not(:disabled)")];if(bs.length)bs[Math.random()*bs.length|0].click();answer()}closeWork()}
   ageUp();answer();y++;out.years++;
   const e=life.eng,eco=e.eco;
   ok(Number.isFinite(eco.cpi)&&eco.cpi>0.5&&eco.cpi<200,"cpi "+eco.cpi);
   ok(eco.infl>=-1&&eco.infl<=11,"infl");ok(eco.rate>=.25&&eco.rate<=12,"rate");ok(eco.unemp>=2.5&&eco.unemp<=20,"unemp");
   ok(eco.phase>=0&&eco.phase<=3,"phase");out.phases[eco.phase]=(out.phases[eco.phase]||0)+1;
   ok(e.cond.every(c=>c.sev>=1&&c.sev<=5),"severity");
   ok(life.stats.every(v=>v>=0&&v<=100),"stat range");ok(Number.isFinite(life.money)&&life.money>=0,"money "+life.money);
   ok(life.stress>=0&&life.stress<=100,"stress");
   const j=JSON.parse(JSON.stringify(life));ok(JSON.stringify(j.eng)===JSON.stringify(life.eng),"eng not serialisable");
   out.errors+=e.hist.filter(h=>h.ev==="error").length;e.hist=e.hist.filter(h=>h.ev!=="error");
   for(const h of e.hist){if(h.ev==="scenario")out.scen[h.d]=(out.scen[h.d]||0)+1;if(h.ev==="event")out.ev[h.d]=(out.ev[h.d]||0)+1;if(h.ev==="npc")out.npc[h.d]=(out.npc[h.d]||0)+1}
   ok(!/NaN|undefined|\\[object/.test(life.log.at(-1).lines.join(" ")),"bad text: "+life.log.at(-1).lines.join(" | ").slice(0,200));
   ok(e.timers.every(t=>t.due>=life.age-1),"stale timer");
 }
 out.age=life.age;out.cause=life.eng.cause||"";
 // 2. loading an old save with no engine state must work
 const old=JSON.parse(JSON.stringify(life));delete old.eng;life=old;upgrade();ok(!!life.eng&&life.eng.mods.length>=0,"upgrade of old save");
 return out}"""
fails=0
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file:///home/claude/siclef/build/assets/index.html"); pg.wait_for_timeout(500)
    for era in ["Modern","Fantasy","Sci-fi","Modern"]:
        r=pg.evaluate(JS,era)
        print(era,"age",r["age"],"years",r["years"],"fail",sorted(set(r["fail"]))[:6],"engine errors",r["errors"])
        print("  scenarios",r["scen"]);print("  events",r["ev"]);print("  npc",r["npc"]);print("  phases",r["phases"])
        fails+=len(r["fail"])+r["errors"]
    print("page errors",errs[:3]);fails+=len(errs)
    b.close()
print("FAILED" if fails else "ALL PASSED");sys.exit(1 if fails else 0)
