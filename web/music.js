/* Soundtrack: one long track per mood, cross-faded. Starts on the first tap and remembers if you mute it. */
const TRACKS_={menu:"audio/menu.flac",Modern:"audio/modern.flac",Fantasy:"audio/fantasy.flac","Sci-fi":"audio/scifi.flac"};
const MUS={els:{},cur:null,on:true,started:false,vol:.55};
try{MUS.on=localStorage.getItem("siclef.sound")!=="off"}catch(e){}
function musEl(k){
  if(!MUS.els[k]){const a=new Audio(TRACKS_[k]);a.loop=true;a.preload="none";a.volume=0;MUS.els[k]=a}
  return MUS.els[k];
}
function musWant(){return $("life").hidden?"menu":(typeof eraNow==="function"?eraNow():"Modern")}
function musFade(a,to,ms,stop){
  clearInterval(a._f);const from=a.volume,t0=performance.now();
  a._f=setInterval(()=>{const p=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*p));if(p>=1){clearInterval(a._f);if(stop)a.pause()}},60);
}
function musSync(){
  if(!MUS.started)return;
  const want=MUS.on?musWant():null;
  if(want===MUS.cur)return;
  if(MUS.cur)musFade(musEl(MUS.cur),0,900,true);
  MUS.cur=want;
  if(want){const a=musEl(want);const p=a.play();if(p&&p.catch)p.catch(()=>{});musFade(a,MUS.vol,1400)}
  const b=$("snd");if(b){b.setAttribute("aria-pressed",MUS.on);b.classList.toggle("off",!MUS.on)}
}
function musToggle(){
  MUS.on=!MUS.on;try{localStorage.setItem("siclef.sound",MUS.on?"on":"off")}catch(e){}
  MUS.started=true;musSync();document.querySelectorAll(".sndbtn").forEach(b=>b.classList.toggle("off",!MUS.on));
}
const SND_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="w" d="M16 9c1.500 1.800 1.500 4.200 0 6M18.500 6.500c3 3 3 8 0 11"/><path class="x" d="M17 9l5 6M22 9l-5 6"/></svg>';
for(const host of [document.querySelector("header"),document.querySelector("#life .bar")]){
  if(!host)continue;const b=document.createElement("button");b.type="button";b.className="icon sndbtn";b.setAttribute("aria-label","Sound");b.innerHTML=SND_SVG;
  b.onclick=e=>{e.stopPropagation();musToggle()};
  if(host.tagName==="HEADER")host.insertBefore(b,$("random"));else host.append(b);
  b.classList.toggle("off",!MUS.on);
}
// browsers only allow sound after a tap
addEventListener("pointerdown",()=>{if(!MUS.started){MUS.started=true;musSync()}},{once:false,capture:true});
setInterval(musSync,1500);
document.addEventListener("visibilitychange",()=>{if(document.hidden){if(MUS.cur)musEl(MUS.cur).pause()}else if(MUS.cur){const p=musEl(MUS.cur).play();if(p&&p.catch)p.catch(()=>{})}});
