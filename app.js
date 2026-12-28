"use strict";
/* Tigo Island — KG2 prototype. Static, no backend. Progress in localStorage. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const rand = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rand(a.length)];
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
const sample = (a, n, exclude) => shuffle(a.filter((x) => x !== exclude)).slice(0, n);
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const toBn = (n) => String(n).split("").map((d) => BN_DIGITS[+d] ?? d).join("");

/* ---------- content banks (KG2) ---------- */
const EN_WORDS = [
  {w:"cat",e:"🐱"},{w:"dog",e:"🐶"},{w:"sun",e:"☀️"},{w:"pig",e:"🐷"},{w:"hen",e:"🐔"},
  {w:"fish",e:"🐟"},{w:"bird",e:"🐦"},{w:"cake",e:"🍰"},{w:"ball",e:"⚽"},{w:"mango",e:"🥭"},
  {w:"apple",e:"🍎"},{w:"banana",e:"🍌"},{w:"tiger",e:"🐯"},{w:"elephant",e:"🐘"},{w:"book",e:"📖"},
  {w:"bus",e:"🚌"},{w:"egg",e:"🥚"},{w:"frog",e:"🐸"},{w:"goat",e:"🐐"},{w:"hat",e:"🎩"},
  {w:"kite",e:"🪁"},{w:"lion",e:"🦁"},{w:"moon",e:"🌙"},{w:"nose",e:"👃"},{w:"orange",e:"🍊"},
  {w:"pen",e:"🖊️"},{w:"queen",e:"👑"},{w:"rain",e:"🌧️"},{w:"ship",e:"🚢"},{w:"tree",e:"🌳"},
  {w:"umbrella",e:"☂️"},{w:"van",e:"🚐"},{w:"water",e:"💧"},{w:"box",e:"📦"},{w:"yak",e:"🐃"},{w:"zebra",e:"🦓"}
];
const CVC = ["cat","dog","sun","pig","hen","bus","egg","hat","pen","box","cup","top","bed","map","net","jam","fox","cow","bee","ant"];
const SIGHT = ["I","am","is","the","and","my","we","see","go","no","yes","you","he","she","it","in","on","at","can","like"];
const DIGRAPHS = [{d:"sh",w:"ship",e:"🚢"},{d:"sh",w:"fish",e:"🐟"},{d:"ch",w:"chair",e:"🪑"},{d:"ch",w:"chick",e:"🐤"},{d:"th",w:"thumb",e:"👍"},{d:"th",w:"three",e:"3️⃣"},{d:"ck",w:"duck",e:"🦆"},{d:"ng",w:"ring",e:"💍"}];
const RHYMES = [["cat","hat"],["sun","fun"],["pig","big"],["hen","pen"],["dog","frog"],["bee","tree"],["cake","snake"],["moon","spoon"]];
const SWARA = [["অ","অজগর","🐍"],["আ","আম","🥭"],["ই","ইলিশ","🐟"],["ঈ","ঈগল","🦅"],["উ","উট","🐪"],["ঊ","ঊষা","🌅"],["ঋ","ঋতু","🍂"],["এ","একতারা","🪕"],["ঐ","ঐরাবত","🐘"],["ও","ওল","🥔"],["ঔ","ঔষধ","💊"]];
const BANJAN = [["ক","কলম","🖊️"],["খ","খরগোশ","🐰"],["গ","গরু","🐄"],["ঘ","ঘড়ি","⏰"],["চ","চাঁদ","🌙"],["ছ","ছাতা","☂️"],["জ","জাহাজ","🚢"],["ট","টমেটো","🍅"],["ড","ডিম","🥚"],["ত","তারা","⭐"],["দ","দরজা","🚪"],["ন","নৌকা","⛵"],["প","পাখি","🐦"],["ফ","ফুল","🌸"],["ব","বই","📖"],["ভ","ভাত","🍚"],["ম","মাছ","🐟"],["র","রিকশা","🛺"],["ল","লিচু","🍒"],["শ","শাপলা","🪷"],["স","সাপ","🐍"],["হ","হাতি","🐘"]];
const BN_WORDS = [{w:"মাছ",e:"🐟"},{w:"ফুল",e:"🌸"},{w:"আম",e:"🥭"},{w:"কলম",e:"🖊️"},{w:"বই",e:"📖"},{w:"জাম",e:"🍇"},{w:"পানি",e:"💧"},{w:"ভাত",e:"🍚"},{w:"নৌকা",e:"⛵"},{w:"পাখি",e:"🐦"},{w:"গরু",e:"🐄"},{w:"হাতি",e:"🐘"}];
const OBJECTS = ["🍎","🥭","🍌","⭐","🎈","🐟","🌸","🍊","🧁","⚽"];
const SHAPES = [{n:"circle",e:"⭕"},{n:"square",e:"🟦"},{n:"triangle",e:"🔺"},{n:"star",e:"⭐"},{n:"heart",e:"❤️"},{n:"rectangle",e:"🟩"}];
const STICKERS = ["🦁","🐘","🦋","🌈","🚀","🍦","🎈","🐢","🦉","🌻","🍓","⚽","🎨","🪁","🐬","🍰"];

const FRIENDS={english:"🦉 Ollie the owl helps Tigo with English sounds",bangla:"🐬 Nodi the dolphin helps Tigo with Bangla",math:"🐘 Golu the elephant helps Tigo with numbers"};
const CURRICULUM={
 "en-sounds":["Communication, Language & Literacy","Hear and identify initial letter sounds"],
 "en-cvc":["Communication, Language & Literacy","Blend sounds to read simple CVC words"],
 "en-sight":["Communication, Language & Literacy","Recognise common sight words"],
 "en-digraph":["Communication, Language & Literacy","Know digraphs sh, ch, th, ck, ng"],
 "en-rhyme":["Communication, Language & Literacy","Hear and match rhyming words"],
 "bn-swara":["বাংলা ভাষা","স্বরবর্ণ চেনা ও শব্দের সঙ্গে মেলানো"],
 "bn-banjan":["বাংলা ভাষা","ব্যঞ্জনবর্ণ ও প্রথম বর্ণ চেনা"],
 "bn-words":["বাংলা ভাষা","ছবি দেখে পরিচিত শব্দ পড়া"],
 "bn-numbers":["বাংলা ভাষা ও গণিত","বাংলা সংখ্যা ১–২০ গোনা"],
 "ma-count":["Mathematics","Count objects reliably to 20"],
 "ma-order":["Mathematics","Before, after and between numbers to 50"],
 "ma-add":["Mathematics","Add within 20 using pictures"],
 "ma-sub":["Mathematics","Subtract within 20 using pictures"],
 "ma-shape":["Mathematics","Name shapes and continue patterns"]};
const SUBJECTS = {
  english:{name:"Phonics Forest",emoji:"🌳",img:"assets/island-english.jpg",bn:"English",color:"linear-gradient(140deg,#38b000,#1b7a43)",desc:"Sounds, blending and sight words"},
  bangla:{name:"Bangla River",emoji:"🌊",img:"assets/island-bangla.jpg",bn:"বাংলা",color:"linear-gradient(140deg,#00a6d6,#065a8a)",desc:"বর্ণ, শব্দ আর বাংলা সংখ্যা"},
  math:{name:"Number Mountain",emoji:"⛰️",img:"assets/island-math.jpg",bn:"Math",color:"linear-gradient(140deg,#9b5de5,#5a2a9a)",desc:"Counting, numbers and fun sums"}
};
const SKILLS = {
  english:[
    {id:"en-sounds",icon:"🔤",title:"Letter Sounds",sub:"Hear the sound, tap the picture",gen:qInitialSound},
    {id:"en-cvc",icon:"🧩",title:"Blend the Word",sub:"c-a-t makes cat!",gen:qCvc},
    {id:"en-sight",icon:"👀",title:"Sight Words",sub:"Words we read in a flash",gen:qSight},
    {id:"en-digraph",icon:"🤝",title:"Sound Friends",sub:"sh, ch, th, ck, ng",gen:qDigraph},
    {id:"en-rhyme",icon:"🎵",title:"Rhyming Words",sub:"cat – hat, sun – fun",gen:qRhyme}
  ],
  bangla:[
    {id:"bn-swara",icon:"অ",title:"স্বরবর্ণ",sub:"অ আ ই ঈ — শোনো আর ট্যাপ করো",gen:qSwara},
    {id:"bn-banjan",icon:"ক",title:"ব্যঞ্জনবর্ণ",sub:"ক খ গ ঘ — ছবি দেখে বর্ণ",gen:qBanjan},
    {id:"bn-words",icon:"🐟",title:"ছবি ও শব্দ",sub:"মাছ, ফুল, আম, কলম",gen:qBnWord},
    {id:"bn-numbers",icon:"১২",title:"বাংলা সংখ্যা",sub:"১ থেকে ২০ পর্যন্ত গুনি",gen:qBnNumber}
  ],
  math:[
    {id:"ma-count",icon:"🍎",title:"Count with Tigo",sub:"Tap how many you see",gen:qCount},
    {id:"ma-order",icon:"🔢",title:"Before, After, Between",sub:"Numbers up to 50",gen:qOrder},
    {id:"ma-add",icon:"➕",title:"Adding Fun",sub:"Add within 20 with pictures",gen:qAdd},
    {id:"ma-sub",icon:"➖",title:"Take Away",sub:"Subtract within 20",gen:qSubtract},
    {id:"ma-shape",icon:"🔺",title:"Shapes & Patterns",sub:"What comes next?",gen:qShapePattern}
  ]
};

/* ---------- question generators: {prompt, say, lang, visual, choices:[{label,sub,correct}]} ---------- */
function choices(correct, wrongs){ return shuffle([{label:correct,correct:true},...wrongs.map((w)=>({label:w,correct:false}))]); }
function qInitialSound(){
  const item = pick(EN_WORDS), letter = item.w[0];
  const wrong = sample(EN_WORDS.filter((x)=>x.w[0]!==letter),3).map((x)=>`${x.e}`);
  return {prompt:`Tap the picture that starts with “${letter}” — ${letter} for…?`,say:`Tap the picture that starts with the sound ${letter}.`,lang:"en",
    visual:`<span class="word">${letter.toUpperCase()} ${letter}</span>`,
    choices:shuffle([{label:item.e,sub:item.w,correct:true},...sample(EN_WORDS.filter((x)=>x.w[0]!==letter),3).map((x)=>({label:x.e,sub:x.w,correct:false}))]),
    praise:`${letter} for ${item.w}! You heard it!`};
}
function qCvc(){
  const w = pick(CVC), item = EN_WORDS.find((x)=>x.w===w);
  const wrong = sample(CVC,3,w);
  return {prompt:`Blend the sounds: ${w.split("").join(" – ")}. Which word is it?`,say:`Blend the sounds. ${w.split("").join(", ")}. Which word is it?`,lang:"en",
    visual:`<span>${item?item.e:"🔤"}</span>`,choices:choices(w,wrong),praise:`You blended ${w.split("").join("-")} — ${w}!`};
}
function qSight(){
  const w = pick(SIGHT);
  return {prompt:`Tap the word “${w}”`,say:`Tap the word ${w}.`,lang:"en",visual:`<span>👀</span>`,
    choices:choices(w,sample(SIGHT,3,w)),praise:`Yes! That word is “${w}”.`};
}
function qDigraph(){
  const item = pick(DIGRAPHS), others = ["sh","ch","th","ck","ng"].filter((d)=>d!==item.d);
  return {prompt:`${item.e} ${item.w} — which sound friends start this word?`,say:`${item.w}. Which sound friends?`,lang:"en",
    visual:`<span>${item.e}</span>`,choices:choices(item.d,sample(others,3)),praise:`${item.d} — ${item.w}! Great listening!`};
}
function qRhyme(){
  const [a,b] = pick(RHYMES), wrong = sample(RHYMES.map((r)=>r[1]),3,b);
  return {prompt:`Which word rhymes with “${a}”?`,say:`Which word rhymes with ${a}?`,lang:"en",
    visual:`<span class="word">${a}</span>`,choices:choices(b,wrong),praise:`${a} – ${b}! They rhyme!`};
}
function qSwara(){
  const idx = rand(SWARA.length); const [letter,word,emoji] = SWARA[idx];
  const wrong = sample(SWARA.map((s)=>s[0]),3,letter);
  return {prompt:`শোনো: “${letter}” — কোন বর্ণটি?`,say:`${letter}, ${word}`,lang:"bn",
    visual:`<span>${emoji}</span><div style="font-size:30px;font-weight:800">${word}</div>`,
    choices:choices(letter,wrong),praise:`${letter} — ${word}! খুব ভালো!`,audio:["bn-swara-"+idx],praiseAudio:["bn-swara-"+idx,"bn-praise"]};
}
function qBanjan(){
  const idx = rand(BANJAN.length); const [letter,word,emoji] = BANJAN[idx];
  const wrong = sample(BANJAN.map((s)=>s[0]),3,letter);
  return {prompt:`${emoji} ${word} — প্রথম বর্ণ কোনটি?`,say:`${word}. প্রথম বর্ণ কোনটি?`,lang:"bn",
    visual:`<span>${emoji}</span>`,choices:choices(letter,wrong),praise:`${letter} — ${word}! দারুণ!`,audio:["bn-word-"+idx,"bn-q-first"],praiseAudio:["bn-word-"+idx,"bn-praise"]};
}
function qBnWord(){
  const item = pick(BN_WORDS), wrong = sample(BN_WORDS.map((x)=>x.w),3,item.w);
  return {prompt:`ছবিটি দেখো। সঠিক শব্দ কোনটি?`,say:`ছবিটি দেখো। সঠিক শব্দ কোনটি?`,lang:"bn",
    visual:`<span>${item.e}</span>`,choices:choices(item.w,wrong),praise:`হ্যাঁ! এটা ${item.w}!`,audio:["bn-q-picture"],praiseAudio:[BN_WORD_AUDIO[item.w],"bn-praise"]};
}
function qBnNumber(){
  const n = 1 + rand(20), obj = pick(OBJECTS);
  const wrong = shuffle([n+1,n-1,n+2,n+10].filter((x)=>x>0&&x<=30)).slice(0,3);
  return {prompt:`গুনে বলো — কয়টি আছে?`,say:`গুনে বলো, কয়টি আছে?`,lang:"bn",
    visual:`<span class="objects">${obj.repeat(n)}</span>`,
    choices:choices(toBn(n),wrong.map(toBn)),praise:`ঠিক! ${toBn(n)}টি আছে!`,audio:["bn-q-count"],praiseAudio:["bn-num-"+n,"bn-praise"]};
}
function qCount(){
  const n = 3 + rand(15), obj = pick(OBJECTS);
  const wrong = shuffle([n+1,n-1,n+2,n-2].filter((x)=>x>0)).slice(0,3);
  return {prompt:`Count carefully. How many do you see?`,say:`Count carefully. How many do you see?`,lang:"en",
    visual:`<span class="objects">${obj.repeat(n)}</span>`,choices:choices(String(n),wrong.map(String)),
    praise:`You counted ${n}! Super counting!`};
}
function qOrder(){
  const kind = pick(["after","before","between"]);
  if(kind==="between"){ const n=3+rand(44);
    return {prompt:`Which number comes between ${n} and ${n+2}?`,say:`Which number comes between ${n} and ${n+2}?`,lang:"en",
      visual:`<span class="equation">${n} &nbsp; ? &nbsp; ${n+2}</span>`,choices:choices(String(n+1),[String(n+3),String(n-1),String(n+11)]),
      praise:`${n}, ${n+1}, ${n+2} — perfect order!`};}
  const n = kind==="after" ? 2+rand(47) : 3+rand(47), ans = kind==="after"?n+1:n-1;
  return {prompt:`Which number comes ${kind} ${n}?`,say:`Which number comes ${kind} ${n}?`,lang:"en",
    visual:`<span class="equation">${kind==="after"?`${n} → ?`:`? → ${n}`}</span>`,
    choices:choices(String(ans),[String(ans+2),String(Math.max(1,ans-2)),String(ans+10)]),
    praise:`Yes! ${ans} comes ${kind} ${n}.`};
}
function qAdd(){
  const a=2+rand(9), b=1+rand(Math.min(9,20-a)), obj=pick(OBJECTS);
  return {prompt:`Tigo has ${a}, then gets ${b} more. How many now?`,say:`${a} plus ${b}. How many now?`,lang:"en",
    visual:`<span class="objects">${obj.repeat(a)} ➕ ${obj.repeat(b)}</span><div class="equation">${a} + ${b} = ?</div>`,
    choices:choices(String(a+b),[String(a+b+1),String(a+b-1),String(a+b+2)]),praise:`${a} + ${b} = ${a+b}! Brilliant!`};
}
function qSubtract(){
  const a=5+rand(14), b=1+rand(a-1), obj=pick(OBJECTS);
  return {prompt:`There are ${a}. Tigo eats ${b}. How many are left?`,say:`${a} take away ${b}. How many are left?`,lang:"en",
    visual:`<span class="objects">${obj.repeat(a)}</span><div class="equation">${a} − ${b} = ?</div>`,
    choices:choices(String(a-b),[String(a-b+1),String(a-b+2),String(Math.max(0,a-b-1))]),praise:`${a} − ${b} = ${a-b}! You did it!`};
}
function qShapePattern(){
  if(Math.random()<0.5){ const s=pick(SHAPES);
    return {prompt:`Tap the ${s.n}`,say:`Tap the ${s.n}.`,lang:"en",visual:`<span>👀</span>`,
      choices:shuffle([{label:s.e,sub:s.n,correct:true},...sample(SHAPES.filter((x)=>x.n!==s.n),3).map((x)=>({label:x.e,sub:x.n,correct:false}))]),
      praise:`Yes, that is a ${s.n}!`};}
  const [x,y]=sample(["🔴","🔵","🟡","🟢","⭐","❤️"],2);
  const seq=[x,y,x,y,x];
  return {prompt:`What comes next in the pattern?`,say:`What comes next in the pattern?`,lang:"en",
    visual:`<span class="objects">${seq.join(" ")} ❓</span>`,
    choices:shuffle([{label:y,correct:true},{label:x,correct:false},{label:"🟣",correct:false},{label:"🟠",correct:false}]),
    praise:`The pattern continues — great spotting!`};
}

/* ---------- state ---------- */
const KEY="tigo-island-kg2-v1";
let state = load();
function load(){ try{ return JSON.parse(localStorage.getItem(KEY)) || fresh(); }catch(e){ return fresh(); } }
function fresh(){ return {stars:0,stickers:[],flowers:0,sound:true,skills:{},subjects:{},games:0,lastPlayed:null}; }
function save(){ localStorage.setItem(KEY,JSON.stringify(state)); renderHome(); }
function skillStat(id){ return state.skills[id] || (state.skills[id]={attempts:0,correct:0,sessions:0,secureSessions:0}); }
function mastery(id){ const s=state.skills[id]; if(!s||!s.attempts) return "New game ✨";
  if(s.secureSessions>=2) return "Secure 🌟"; const acc=s.correct/s.attempts;
  return acc>=0.65 ? "Practising 🌱" : "Needs help 🤲"; }

/* ---------- audio (prototype: device voice) ---------- */

/* Recorded Bangla voice pack (one sprite file, so it works on every device,
   even with no Bangla voice installed). */
const BN_WORD_AUDIO={"মাছ":"bn-word-16","ফুল":"bn-word-13","আম":"bn-swara-1","কলম":"bn-word-0","বই":"bn-word-14","জাম":"bn-word-jam","পানি":"bn-word-pani","ভাত":"bn-word-15","নৌকা":"bn-word-11","পাখি":"bn-word-12","গরু":"bn-word-2","হাতি":"bn-word-21"};
const BN_CLIPS={"bn-welcome": [0.0, 3.872], "bn-hint": [4.122, 3.736], "bn-num-1": [8.108, 0.69], "bn-num-10": [9.048, 0.963], "bn-num-11": [10.261, 0.736], "bn-num-12": [11.247, 0.781], "bn-num-13": [12.278, 0.599], "bn-num-14": [13.128, 0.781], "bn-num-15": [14.159, 0.736], "bn-num-16": [15.145, 0.645], "bn-num-17": [16.04, 0.918], "bn-num-18": [17.207, 0.736], "bn-num-19": [18.193, 0.781], "bn-num-2": [19.224, 0.872], "bn-num-20": [20.346, 0.918], "bn-num-3": [21.514, 0.599], "bn-num-4": [22.363, 0.645], "bn-num-5": [23.258, 0.736], "bn-num-6": [24.244, 0.645], "bn-num-7": [25.139, 0.781], "bn-num-8": [26.17, 0.69], "bn-num-9": [27.111, 1.736], "bn-praise": [29.096, 2.372], "bn-q-count": [31.718, 2.463], "bn-q-first": [34.432, 2.281], "bn-q-picture": [36.963, 3.236], "bn-swara-0": [40.449, 1.963], "bn-swara-1": [42.662, 1.645], "bn-swara-10": [44.556, 1.736], "bn-swara-2": [46.542, 1.781], "bn-swara-3": [48.574, 1.827], "bn-swara-4": [50.65, 1.736], "bn-swara-5": [52.636, 1.736], "bn-swara-6": [54.622, 1.781], "bn-swara-7": [56.653, 2.054], "bn-swara-8": [58.957, 2.054], "bn-swara-9": [61.261, 1.781], "bn-try": [63.292, 2.372], "bn-word-0": [65.914, 0.736], "bn-word-1": [66.9, 0.918], "bn-word-10": [68.068, 1.099], "bn-word-11": [69.417, 1.008], "bn-word-12": [70.676, 0.69], "bn-word-13": [71.616, 0.645], "bn-word-14": [72.511, 0.781], "bn-word-15": [73.542, 0.918], "bn-word-16": [74.71, 1.008], "bn-word-17": [75.968, 0.781], "bn-word-18": [76.999, 0.827], "bn-word-19": [78.076, 0.872], "bn-word-2": [79.198, 0.781], "bn-word-20": [80.229, 0.872], "bn-word-21": [81.352, 0.736], "bn-word-3": [82.337, 0.872], "bn-word-4": [83.459, 0.827], "bn-word-5": [84.536, 0.736], "bn-word-6": [85.522, 1.19], "bn-word-7": [86.962, 0.781], "bn-word-8": [87.994, 0.781], "bn-word-9": [89.025, 0.645], "bn-word-jam": [89.92, 0.963], "bn-word-pani": [91.133, 0.645]};
let bnPlayer=null, bnTimer=null;
function playBn(keys){
  if(!state.sound || typeof Audio==="undefined") return false;
  const list=(keys||[]).filter((k)=>BN_CLIPS[k]);
  if(!list.length) return false;
  if(!bnPlayer){ bnPlayer=new Audio("assets/audio/bn-voice.mp3"); bnPlayer.preload="auto"; }
  clearTimeout(bnTimer);
  let i=0;
  const step=()=>{
    if(i>=list.length){ bnPlayer.pause(); return; }
    const [start,dur]=BN_CLIPS[list[i++]];
    bnPlayer.currentTime=start;
    bnPlayer.play().catch(()=>{});
    bnTimer=setTimeout(step,(dur+0.18)*1000);
  };
  step();
  return true;
}
function speak(text,lang,audioKeys){
  if(lang==="bn" && audioKeys && playBn(audioKeys)) return;
  if(!state.sound || !("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang = lang==="bn" ? "bn-BD" : "en-GB"; u.rate=0.88; u.pitch=1.12;
  const voices=speechSynthesis.getVoices();
  const v=voices.find((x)=>x.lang && x.lang.toLowerCase().startsWith(lang==="bn"?"bn":"en") && /female|zira|samantha|google/i.test(x.name))
        || voices.find((x)=>x.lang && x.lang.toLowerCase().startsWith(lang==="bn"?"bn":"en"));
  if(v) u.voice=v;
  speechSynthesis.speak(u);
}
function beep(ok){
  if(!state.sound) return;
  try{ const ctx=beep.ctx||(beep.ctx=new (window.AudioContext||window.webkitAudioContext)());
    [ok?660:330, ok?880:262].forEach((f,i)=>{ const o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=f;o.type="sine";g.gain.setValueAtTime(.12,ctx.currentTime+i*.13);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.13+.22);
      o.connect(g).connect(ctx.destination);o.start(ctx.currentTime+i*.13);o.stop(ctx.currentTime+i*.13+.24);});
  }catch(e){}
}

/* ---------- navigation (browser-back stays inside Tigo Island) ---------- */
let currentView="home", currentSubject=null, lastHomeBack=0;
function show(view,opts={}){
  const prev=currentView; currentView=view;
  $$(".view").forEach((v)=>v.classList.toggle("active",v.id==="view-"+view));
  window.scrollTo({top:0,behavior:"smooth"}); if(view==="home") renderHome();
  const entry={tigo:true,view,subject:currentSubject};
  const hash=view==="subject"&&currentSubject?"#"+currentSubject:"#"+view;
  if(typeof history!=="undefined"){
    if(opts.replace) history.replaceState(entry,"",hash);
    else if(opts.push!==false && view!==prev) history.pushState(entry,"",hash);
  }
}
function toast(msg){
  let t=$("#tigoToast");
  if(!t){ t=document.createElement("div"); t.id="tigoToast"; t.className="tigo-toast"; document.body.appendChild(t); }
  t.textContent=msg; t.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>t.classList.remove("show"),2400);
}
/* Seed a guard entry so the first Back on the home screen stays in the app
   instead of leaving to whatever page was open before (e.g. ICT Queen). */
if(typeof history!=="undefined"&&typeof window!=="undefined"){
history.replaceState({tigo:true,view:"home",subject:null,root:true},"","#home");
history.pushState({tigo:true,view:"home",subject:null,guard:true},"","#home");
window.addEventListener("popstate",(e)=>{
  const st=e.state;
  if(!st||!st.tigo) return;
  if(st.root){
    const now=Date.now();
    if(now-lastHomeBack<2500){ history.back(); return; } /* double-back exits */
    lastHomeBack=now;
    history.pushState({tigo:true,view:"home",subject:null,guard:true},"","#home");
    show("home",{push:false});
    toast("🐯 Tumi Tigo Island-ei acho! Ber hote abar back dao.");
    return;
  }
  if(st.view==="subject"&&st.subject){ openSubject(st.subject,true); return; }
  if(st.view==="game"||st.view==="result"){ session=null; show("home",{push:false}); return; }
  if(st.view==="album") renderAlbum();
  session=null;
  if("speechSynthesis" in window) speechSynthesis.cancel();
  show(st.view,{push:false});
});
}
$$("[data-go]").forEach((b)=>b.addEventListener("click",()=>show(b.dataset.go)));
$("#brandBtn").addEventListener("click",()=>show("home"));
$("#soundBtn").addEventListener("click",()=>{ state.sound=!state.sound; save();
  $("#soundBtn").textContent=state.sound?"🔊":"🔇"; if(state.sound) speak("Sound on!","en"); });
$$("[data-subject]").forEach((b)=>b.addEventListener("click",()=>openSubject(b.dataset.subject)));
$("#albumBtn").addEventListener("click",()=>{ renderAlbum(); show("album"); });
$("#parentBtn").addEventListener("click",()=>show("parent"));
$("#treasureBtn").addEventListener("click",()=>startTreasure());
$("#missionBtn").addEventListener("click",()=>startMission());

function renderHome(){
  $("#starCount").textContent=state.stars;
  $("#soundBtn").textContent=state.sound?"🔊":"🔇";
  $("#albumCount").textContent=`${state.stickers.length} sticker${state.stickers.length===1?"":"s"} collected`;
  for(const sub of Object.keys(SUBJECTS)){
    const done=SKILLS[sub].filter((s)=>state.skills[s.id]&&state.skills[s.id].sessions>0).length;
    $("#prog-"+sub).textContent = done?`🐾 ${done}/${SKILLS[sub].length} games played`:"🐾 Start here!";
  }
  const fl=["🌻","🌷","🌼","🌺","🌸"];
  $("#flowers").textContent = state.flowers? Array.from({length:Math.min(state.flowers,12)},(_,i)=>fl[i%fl.length]).join("") : "🌱";
  $("#gardenText").textContent = state.flowers
    ? `You grew ${state.flowers} flower${state.flowers===1?"":"s"} by learning. Keep going!`
    : "Finish a game and a flower will grow here.";
}
function openSubject(sub,fromHistory){ currentSubject=sub;
  const s=SUBJECTS[sub];
  $("#subjectHead").style.background=s.color;
  $("#subjectHead").innerHTML=`<img class="subject-img" src="${s.img}" alt=""><h2>${s.name}</h2><p>${s.desc}</p><p class="friend-line">${FRIENDS[sub]}</p>`;
  $("#skillList").innerHTML="";
  for(const skill of SKILLS[sub]){
    const b=document.createElement("button"); b.className="skill";
    b.innerHTML=`<span class="ic">${skill.icon}</span><span><strong>${skill.title}</strong><small>${skill.sub}</small><br><span class="mastery">${mastery(skill.id)}</span></span><span class="play">▶️</span>`;
    b.addEventListener("click",()=>startGame([{subject:sub,skill}],5,skill.title));
    $("#skillList").appendChild(b);
  }
  if(!fromHistory){ if(sub==="bangla") playBn(["bn-welcome"]); else speak(`${s.name}! Pick a game.`,"en"); }
  show("subject",{push:!fromHistory});
}

/* ---------- game engine ---------- */
let session=null;
function startMission(){
  const plan=["english","bangla","math"].map((sub)=>({subject:sub,skill:pick(SKILLS[sub])}));
  startGame(plan,6,"Today’s Mission",true);
}
function startTreasure(){
  const all=Object.entries(SKILLS).flatMap(([subject,skills])=>skills.map((skill)=>({subject,skill})));
  startGame(shuffle(all).slice(0,4),8,"Treasure Hunt 💎",true);
}
function startGame(plan,count,title,isQuest){
  session={plan,count,title,isQuest:!!isQuest,index:0,correct:0,firstTry:0,current:null,misses:0,perSkill:{}};
  show("game"); nextQuestion();
}
function nextQuestion(){
  if(session.index>=session.count) return finishGame();
  const slot=session.plan[session.index%session.plan.length];
  const q=slot.skill.gen(); q._slot=slot;
  session.current=q; session.misses=0;
  $("#promptText").textContent=q.prompt;
  $("#visual").innerHTML=q.visual;
  $("#feedback").textContent="";
  $("#dots").innerHTML=Array.from({length:session.count},(_,i)=>`<i class="${i<session.index?"done":i===session.index?"now":""}"></i>`).join("");
  const box=$("#choices"); box.innerHTML=""; box.className="choices"+(q.choices.length<=2?" two":"");
  for(const c of q.choices){
    const b=document.createElement("button"); b.className="choice";
    b.innerHTML=c.label+(c.sub?`<small>${c.sub}</small>`:"");
    b.addEventListener("click",()=>answer(b,c));
    box.appendChild(b);
  }
  speak(q.say,q.lang,q.audio);
}
$("#hearBtn").addEventListener("click",()=>{ const b=$("#hearBtn"); b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); if(session&&session.current) speak(session.current.say,session.current.lang,session.current.audio); });
$("#quitGame").addEventListener("click",()=>{ session=null; show("home"); });

function answer(btn,choice){
  const q=session.current, slot=q._slot;
  const st=skillStat(slot.skill.id);
  const ps=session.perSkill[slot.skill.id]||(session.perSkill[slot.skill.id]={total:0,correct:0});
  if(!q._counted){ q._counted=true; ps.total++; st.attempts++; }
  if(choice.correct){
    session.correct++;
    if(session.misses===0){ session.firstTry++; ps.correct++; st.correct++; }
    btn.classList.add("correct"); beep(true);
    $("#feedback").textContent="🎉 "+q.praise;
    speak(q.praise,q.lang,q.praiseAudio||(q.lang==="bn"?["bn-praise"]:null));
    $$("#choices .choice").forEach((b)=>b.disabled=true);
    session.index++;
    setTimeout(nextQuestion,1350);
  }else{
    session.misses++; beep(false);
    btn.classList.add("try-again"); btn.disabled=true;
    if(session.misses===1){ $("#feedback").textContent=q.lang==="bn"?"💪 আবার চেষ্টা করো! শুনে দেখো।":"💪 Good try! Listen again and look carefully.";
      if(q.lang==="bn") playBn(["bn-try"]); setTimeout(()=>speak(q.say,q.lang,q.audio),q.lang==="bn"?2600:0); }
    else if(session.misses===2){ $("#feedback").textContent=q.lang==="bn"?"🐯 টিগো সাহায্য করছে — একটা ভুল উত্তর চলে গেছে!":"🐯 Tigo hint: one wrong answer disappeared!"; if(q.lang==="bn") playBn(["bn-hint"]);
      const wrong=$$("#choices .choice").find((b)=>!b.disabled && b!==btn && !b.classList.contains("correct"));
      // hide another wrong choice if present
      const buttons=$$("#choices .choice");
      const correctBtn=buttons[q.choices.findIndex((c)=>c.correct)];
      const other=buttons.find((b)=>b!==btn&&b!==correctBtn&&!b.disabled);
      if(other) other.disabled=true;
    }else{ $("#feedback").textContent="🤲 Let’s do it together — tap the glowing answer!";
      const buttons=$$("#choices .choice");
      const correctBtn=buttons[q.choices.findIndex((c)=>c.correct)];
      correctBtn.style.outline="6px solid #2a9d5c"; correctBtn.style.transform="scale(1.07)";
    }
  }
  save();
}
function finishGame(){
  const total=session.count, score=session.correct;
  state.stars+= session.isQuest?3:2;
  state.flowers+=1; state.games++; state.lastPlayed=new Date().toISOString();
  for(const [id,ps] of Object.entries(session.perSkill)){
    const st=skillStat(id); st.sessions++;
    if(ps.total>=3 && ps.correct/ps.total>=0.8) st.secureSessions++;
  }
  save();
  $("#resultTitle").textContent = score===total ? "WOW! Perfect! 🏆" : score>=total*0.6 ? "Great job, explorer! 🎉" : "Good trying! Tigo is proud 🐯";
  $("#resultText").textContent=`You finished ${session.title} and earned ${session.isQuest?3:2} stars. A new flower grew in Tigo’s garden! 🌻`;
  $("#resultStars").textContent="⭐".repeat(Math.max(1,Math.round(3*score/total)));
  $("#showParent").textContent="👨‍👩‍👧 Show Ammu/Abbu: tell them one new thing you learned today!";
  const picks=sample(STICKERS,3);
  const box=$("#stickerChoices"); box.innerHTML="";
  picks.forEach((st)=>{
    const b=document.createElement("button"); b.className="sticker-choice"; b.textContent=st;
    b.setAttribute("aria-label","Choose sticker "+st);
    b.addEventListener("click",()=>{
      if(b.classList.contains("picked")) return;
      $$(".sticker-choice").forEach((x)=>x.classList.remove("picked"));
      b.classList.add("picked");
      if(!state.stickers.includes(st)) state.stickers.push(st);
      save(); confetti(); beep(true);
      speak("Lovely sticker! It is in your album.","en");
    });
    box.appendChild(b);
  });
  const plan=session.plan,count=session.count,title=session.title,isQuest=session.isQuest;
  $("#playAgainBtn").onclick=()=>startGame(plan,count,title,isQuest);
  session=null;
  show("result",{replace:true}); confetti();
  speak("Great job! Choose your sticker.","en");
}
function confetti(){
  const box=$("#confetti"); const bits=["🎉","⭐","🌸","🎈","✨","🐾"];
  for(let i=0;i<26;i++){ const s=document.createElement("span"); s.className="confetti-piece";
    s.textContent=pick(bits); s.style.left=rand(100)+"vw"; s.style.animationDelay=(Math.random()*0.7)+"s";
    box.appendChild(s); setTimeout(()=>s.remove(),3400); }
}
function renderAlbum(){
  const g=$("#albumGrid");
  g.innerHTML=state.stickers.length
    ? state.stickers.map((s)=>`<div class="st">${s}</div>`).join("")
    : `<div class="empty">No stickers yet 🌱<br>Finish a game and choose your first sticker!</div>`;
}

/* ---------- parent ---------- */
let gateA=0,gateB=0,gateHeld=false,gateTimer=null;
function newGate(){
  gateA=6+rand(4); gateB=7+rand(3); gateHeld=false;
  $("#gateQ").innerHTML=`What is <b>${gateA} × ${gateB}</b>?`;
  $("#gateInput").value=""; $("#gateMsg").textContent="First press and hold the Open button for 2 seconds, then answer.";
  $("#gateBtn").textContent="Hold to open";
}
$("#parentBtn").addEventListener("click",newGate);
const gateBtnEl=$("#gateBtn");
function gatePress(e){ e.preventDefault(); gateBtnEl.textContent="Keep holding…";
  gateTimer=setTimeout(()=>{ gateHeld=true; gateBtnEl.textContent="Now tap Open"; $("#gateMsg").textContent="Good — now type the answer and tap Open."; },2000); }
function gateRelease(){ clearTimeout(gateTimer); if(!gateHeld) gateBtnEl.textContent="Hold to open"; }
gateBtnEl.addEventListener("pointerdown",gatePress);
gateBtnEl.addEventListener("pointerup",gateRelease);
gateBtnEl.addEventListener("pointerleave",gateRelease);
gateBtnEl.addEventListener("click",()=>{
  if(!gateHeld){ $("#gateMsg").textContent="Please press and hold the button for 2 seconds first."; return; }
  if(+$("#gateInput").value===gateA*gateB){ $("#parentGate").classList.add("hidden");
    $("#parentDash").classList.remove("hidden"); renderDash(); }
  else { $("#gateMsg").textContent="Please try again."; newGate(); }
});
function renderDash(){
  const rows=Object.entries(SUBJECTS).map(([sub,s])=>{
    const skills=SKILLS[sub].map((sk)=>`<div class="dash-skill">${sk.icon} <b>${sk.title}</b> — <span class="badge">${mastery(sk.id)}</span><br><small>${CURRICULUM[sk.id][0]}: ${CURRICULUM[sk.id][1]}</small></div>`).join("");
    return `<div class="dash-box"><strong>${s.emoji} ${s.name}</strong>${skills}</div>`;
  }).join("");
  $("#dashSummary").innerHTML=`<h3>⭐ ${state.stars} stars • 🎨 ${state.stickers.length} stickers • 🎮 ${state.games} games finished</h3>
    <p>${state.lastPlayed?`Last played: ${new Date(state.lastPlayed).toLocaleString()}`:"No games played yet — start with Today’s Mission (about 10 minutes)."}</p>
    <div class="dash-grid">${rows}</div>
    <p><b>How to read this:</b> Secure = at least 80% first-try correct in two separate sessions (min. 3 questions each). Practising = getting there. Needs help = play that game together and talk about the answers.</p>`;
}
$("#exportBtn").addEventListener("click",()=>{
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob);
  a.download="tigo-island-progress.json"; a.click(); URL.revokeObjectURL(a.href);
});
$("#resetBtn").addEventListener("click",()=>{
  if(confirm("Reset all stars, stickers and progress on this device?")){
    state=fresh(); save(); renderDash(); show("home");
  }
});

renderHome();
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(reloaded) return; reloaded=true; location.reload();
  });
  navigator.serviceWorker.register("sw.js").then((r)=>r.update()).catch(()=>{});
}
