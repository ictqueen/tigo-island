"use strict";
/* Tigo Island — KG2 prototype. Static, no backend. Progress in localStorage. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const rand = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rand(a.length)];
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
const sample = (a, n, exclude) => shuffle(a.filter((x) => x !== exclude)).slice(0, n);
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const toBn = (n) => String(n).split("").map((d) => BN_DIGITS2[+d] ?? d).join("");

/* Attractive 3D word pictures (sprite sheets) */
const WORD_SPRITES={"cat": ["word-sheet-1", 0, 0], "dog": ["word-sheet-1", 1, 0], "sun": ["word-sheet-1", 2, 0], "pig": ["word-sheet-1", 3, 0], "hen": ["word-sheet-1", 0, 1], "fish": ["word-sheet-1", 1, 1], "bird": ["word-sheet-1", 2, 1], "cake": ["word-sheet-1", 3, 1], "ball": ["word-sheet-1", 0, 2], "mango": ["word-sheet-1", 1, 2], "apple": ["word-sheet-1", 2, 2], "banana": ["word-sheet-1", 3, 2], "tiger": ["word-sheet-2", 0, 0], "elephant": ["word-sheet-2", 1, 0], "book": ["word-sheet-2", 2, 0], "bus": ["word-sheet-2", 3, 0], "egg": ["word-sheet-2", 0, 1], "frog": ["word-sheet-2", 1, 1], "goat": ["word-sheet-2", 2, 1], "hat": ["word-sheet-2", 3, 1], "kite": ["word-sheet-2", 0, 2], "lion": ["word-sheet-2", 1, 2], "moon": ["word-sheet-2", 2, 2], "nose": ["word-sheet-2", 3, 2], "orange": ["word-sheet-3", 0, 0], "pen": ["word-sheet-3", 1, 0], "queen": ["word-sheet-3", 2, 0], "rain": ["word-sheet-3", 3, 0], "ship": ["word-sheet-3", 0, 1], "tree": ["word-sheet-3", 1, 1], "umbrella": ["word-sheet-3", 2, 1], "van": ["word-sheet-3", 3, 1], "water": ["word-sheet-3", 0, 2], "box": ["word-sheet-3", 1, 2], "yak": ["word-sheet-3", 2, 2], "zebra": ["word-sheet-3", 3, 2], "bn-mach": ["word-sheet-4", 0, 0], "bn-phul": ["word-sheet-4", 1, 0], "bn-aam": ["word-sheet-4", 2, 0], "bn-kolom": ["word-sheet-4", 3, 0], "bn-boi": ["word-sheet-4", 0, 1], "bn-jam": ["word-sheet-4", 1, 1], "bn-pani": ["word-sheet-4", 2, 1], "bn-bhaat": ["word-sheet-4", 3, 1], "bn-nouka": ["word-sheet-4", 0, 2], "bn-pakhi": ["word-sheet-4", 1, 2], "bn-goru": ["word-sheet-4", 2, 2], "bn-hati": ["word-sheet-4", 3, 2]};
const BN_IMG={"মাছ":"bn-mach","ফুল":"bn-phul","আম":"bn-aam","কলম":"bn-kolom","বই":"bn-boi","জাম":"bn-jam","পানি":"bn-pani","ভাত":"bn-bhaat","নৌকা":"bn-nouka","পাখি":"bn-pakhi","গরু":"bn-goru","হাতি":"bn-hati"};
function wordImg(key,cls){
  const s=WORD_SPRITES[key]; if(!s) return "";
  return `<span class="word-pic ${cls||""}" role="img" aria-label="${key}" style="background-image:url(assets/${s[0]}.jpg);background-position:${s[1]*33.333}% ${s[2]*50}%"></span>`;
}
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
 "ma-shape":["Mathematics","Name shapes and continue patterns"],
 "en-match":["Communication, Language & Literacy","Match pictures to written words"],
 "en-build":["Communication, Language & Literacy","Spell simple words letter by letter"],
 "bn-match":["বাংলা ভাষা","বর্ণ ও ছবির মিল খোঁজা"],
 "bn-build":["বাংলা ভাষা ও গণিত","বাংলা সংখ্যা ক্রমানুসারে সাজানো"],
 "bn-trace":["বাংলা ভাষা","আঙুল দিয়ে ব্যঞ্জনবর্ণ লেখার অনুশীলন"],
 "ma-match":["Mathematics","Match numerals to quantities"],
 "ma-build":["Mathematics","Order numbers in sequence"],
 "ma-trace":["Mathematics","Form numerals with finger tracing"]};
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
    {id:"en-rhyme",icon:"🎵",title:"Rhyming Words",sub:"cat – hat, sun – fun",gen:qRhyme},
    {id:"en-match",icon:"🃏",title:"Match the Pairs",sub:"Picture + word friends",gen:qEnMatch},
    {id:"en-build",icon:"🧱",title:"Build the Word",sub:"Drag letters to spell",gen:qEnBuild}
  ],
  bangla:[
    {id:"bn-swara",icon:"অ",title:"স্বরবর্ণ",sub:"অ আ ই ঈ — শোনো আর ট্যাপ করো",gen:qSwara},
    {id:"bn-banjan",icon:"ক",title:"ব্যঞ্জনবর্ণ",sub:"ক খ গ ঘ — ছবি দেখে বর্ণ",gen:qBanjan},
    {id:"bn-words",icon:"🐟",title:"ছবি ও শব্দ",sub:"মাছ, ফুল, আম, কলম",gen:qBnWord},
    {id:"bn-numbers",icon:"১২",title:"বাংলা সংখ্যা",sub:"১ থেকে ২০ পর্যন্ত গুনি",gen:qBnNumber},
    {id:"bn-match",icon:"🃏",title:"মিল খুঁজি",sub:"বর্ণ আর ছবি মেলাও",gen:qBnMatch},
    {id:"bn-build",icon:"🧱",title:"সংখ্যা সাজাই",sub:"১ ২ ৩ ক্রমে সাজাও",gen:qBnBuild}
  ],
  math:[
    {id:"ma-count",icon:"🍎",title:"Count with Tigo",sub:"Tap how many you see",gen:qCount},
    {id:"ma-order",icon:"🔢",title:"Before, After, Between",sub:"Numbers up to 50",gen:qOrder},
    {id:"ma-add",icon:"➕",title:"Adding Fun",sub:"Add within 20 with pictures",gen:qAdd},
    {id:"ma-sub",icon:"➖",title:"Take Away",sub:"Subtract within 20",gen:qSubtract},
    {id:"ma-shape",icon:"🔺",title:"Shapes & Patterns",sub:"What comes next?",gen:qShapePattern},
    {id:"ma-match",icon:"🃏",title:"Number Match",sub:"Match number + pictures",gen:qMaMatch},
    {id:"ma-build",icon:"🧱",title:"Order the Numbers",sub:"Drag 1, 2, 3 in order",gen:qMaBuild},
    {id:"ma-oddeven",icon:"👯",title:"Odd & Even Numbers",sub:"জোড় ও বিজোড় সংখ্যা",gen:qOddEven}
  ]
};

/* ---------- question generators: {prompt, say, lang, visual, choices:[{label,sub,correct}]} ---------- */
function choices(correct, wrongs){ return shuffle([{label:correct,correct:true},...wrongs.map((w)=>({label:w,correct:false}))]); }
function qInitialSound(){
  const item = pick(EN_WORDS), letter = item.w[0];
  const wrong = sample(EN_WORDS.filter((x)=>x.w[0]!==letter),3).map((x)=>`${x.e}`);
  return {prompt:`Tap the picture that starts with “${letter}” — ${letter} for…?`,say:`Tap the picture that starts with the sound ${letter}.`,lang:"en",
    visual:`<span class="word">${letter.toUpperCase()} ${letter}</span>`,
    choices:shuffle([{label:wordImg(item.w),sub:item.w,correct:true},...sample(EN_WORDS.filter((x)=>x.w[0]!==letter),3).map((x)=>({label:wordImg(x.w),sub:x.w,correct:false}))]),
    praise:`${letter} for ${item.w}! You heard it!`,audio:["en-q-initial","en-sound-"+letter],praiseAudio:["en-sound-"+letter,"en-word-"+item.w,"en-praise"]};
}
function qCvc(){
  const w = pick(CVC), item = EN_WORDS.find((x)=>x.w===w);
  const wrong = sample(CVC,3,w);
  return {prompt:`Blend the sounds: ${w.split("").join(" – ")}. Which word is it?`,say:`Blend the sounds. ${w.split("").join(", ")}. Which word is it?`,lang:"en",
    visual:wordImg(w,"big")||`<span class="word">${w.split("").join(" – ")}</span>`,choices:choices(w,wrong),praise:`You blended ${w.split("").join("-")} — ${w}!`,audio:["en-q-blend",...w.split("").map((c)=>"en-sound-"+c),"en-q-which-word"],praiseAudio:["en-word-"+w,"en-praise"]};
}
function qSight(){
  const w = pick(SIGHT);
  return {prompt:`Tap the word “${w}”`,say:`Tap the word ${w}.`,lang:"en",visual:`<span>👀</span>`,
    choices:choices(w,sample(SIGHT,3,w)),praise:`Yes! That word is “${w}”.`,audio:["en-q-sight","en-sight-"+w.toLowerCase()],praiseAudio:["en-sight-"+w.toLowerCase(),"en-praise"]};
}
function qDigraph(){
  const item = pick(DIGRAPHS), others = ["sh","ch","th","ck","ng"].filter((d)=>d!==item.d);
  const atEnd=["ck","ng"].includes(item.d);
  return {prompt:`${item.e} ${item.w} — which sound friends ${atEnd?"end":"start"} this word?`,say:`${item.w}. Which sound friends?`,lang:"en",
    visual:wordImg(item.w,"big"),choices:choices(item.d,sample(others,3)),praise:`${item.d} — ${item.w}! Great listening!`,audio:["en-word-"+item.w,atEnd?"en-digraph-end":"en-q-digraph"],praiseAudio:["en-word-"+item.w,"en-praise"]};
}
function qRhyme(){
  const [a,b] = pick(RHYMES), wrong = sample(RHYMES.map((r)=>r[1]),3,b);
  return {prompt:`Which word rhymes with “${a}”?`,say:`Which word rhymes with ${a}?`,lang:"en",
    visual:(wordImg(a,"big")||"")+`<div class="word">${a}</div>`,choices:choices(b,wrong),praise:`${a} – ${b}! They rhyme!`,audio:["en-rhyme-"+a],praiseAudio:["en-word-"+a,"en-word-"+b,"en-praise"]};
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
    visual:wordImg(BN_IMG[item.w],"big"),choices:choices(item.w,wrong),praise:`হ্যাঁ! এটা ${item.w}!`,audio:["bn-q-picture"],praiseAudio:[BN_WORD_AUDIO[item.w],"bn-praise"]};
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
    praise:`You counted ${n}! Super counting!`,audio:["en-q-count"],praiseAudio:["en-num-"+n,"en-praise"]};
}
function qOrder(){
  const kind = pick(["after","before","between"]);
  if(kind==="between"){ const n=3+rand(44);
    return {prompt:`Which number comes between ${n} and ${n+2}?`,say:`Which number comes between ${n} and ${n+2}?`,lang:"en",
      visual:`<span class="equation">${n} &nbsp; ? &nbsp; ${n+2}</span>`,choices:choices(String(n+1),[String(n+3),String(n-1),String(n+11)]),
      praise:`${n}, ${n+1}, ${n+2} — perfect order!`,audio:["en-num-between","en-num-"+n,"en-and","en-num-"+(n+2)],praiseAudio:["en-num-"+n,"en-num-"+(n+1),"en-num-"+(n+2),"en-praise"]};}
  const n = kind==="after" ? 2+rand(47) : 3+rand(47), ans = kind==="after"?n+1:n-1;
  return {prompt:`Which number comes ${kind} ${n}?`,say:`Which number comes ${kind} ${n}?`,lang:"en",
    visual:`<span class="equation">${kind==="after"?`${n} → ?`:`? → ${n}`}</span>`,
    choices:choices(String(ans),[String(ans+2),String(Math.max(1,ans-2)),String(ans+10)]),
    praise:`Yes! ${ans} comes ${kind} ${n}.`,audio:["en-num-"+kind,"en-num-"+n],praiseAudio:["en-num-"+ans,"en-praise"]};
}
function qAdd(){
  const a=2+rand(9), b=1+rand(Math.min(9,20-a)), obj=pick(OBJECTS);
  return {prompt:`Tigo has ${a}, then gets ${b} more. How many now?`,say:`${a} plus ${b}. How many now?`,lang:"en",
    visual:`<span class="objects">${obj.repeat(a)} ➕ ${obj.repeat(b)}</span><div class="equation">${a} + ${b} = ?</div>`,
    choices:choices(String(a+b),[String(a+b+1),String(a+b-1),String(a+b+2)]),praise:`${a} + ${b} = ${a+b}! Brilliant!`,audio:["en-num-"+a,"en-plus","en-num-"+b,"en-q-howmany"],praiseAudio:["en-num-"+a,"en-plus","en-num-"+b,"en-equals","en-num-"+(a+b),"en-praise"]};
}
function qSubtract(){
  const a=5+rand(14), b=1+rand(a-1), obj=pick(OBJECTS);
  return {prompt:`There are ${a}. Tigo eats ${b}. How many are left?`,say:`${a} take away ${b}. How many are left?`,lang:"en",
    visual:`<span class="objects">${obj.repeat(a)}</span><div class="equation">${a} − ${b} = ?</div>`,
    choices:choices(String(a-b),[String(a-b+1),String(a-b+2),String(Math.max(0,a-b-1))]),praise:`${a} − ${b} = ${a-b}! You did it!`,audio:["en-num-"+a,"en-takeaway","en-num-"+b,"en-q-left"],praiseAudio:["en-num-"+a,"en-takeaway","en-num-"+b,"en-equals","en-num-"+(a-b),"en-praise"]};
}
function qShapePattern(){
  if(Math.random()<0.5){ const s=pick(SHAPES);
    return {prompt:`Tap the ${s.n}`,say:`Tap the ${s.n}.`,lang:"en",visual:`<span>👀</span>`,
      choices:shuffle([{label:s.e,sub:s.n,correct:true},...sample(SHAPES.filter((x)=>x.n!==s.n),3).map((x)=>({label:x.e,sub:x.n,correct:false}))]),
      praise:`Yes, that is a ${s.n}!`,audio:["en-shape-"+s.n],explain:`A ${s.n} — can you find it?`,praiseAudio:["en-shape-"+s.n,"en-praise"]};}
  const [x,y]=sample(["🔴","🔵","🟡","🟢","⭐","❤️"],2);
  const seq=[x,y,x,y,x];
  return {prompt:`What comes next in the pattern?`,say:`What comes next in the pattern?`,lang:"en",
    visual:`<span class="objects">${seq.join(" ")} ❓</span>`,
    choices:shuffle([{label:y,correct:true},{label:x,correct:false},{label:"🟣",correct:false},{label:"🟠",correct:false}]),
    praise:`The pattern continues — great spotting!`,audio:["en-q-pattern2"],explain:"Look at the pattern: it repeats again and again.",praiseAudio:["en-praise"]};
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
const BN_CLIPS={"bn-extra-0": [0, 1.513], "bn-extra-1": [1.763, 1.796], "bn-extra-10": [3.809, 2.078], "bn-extra-11": [6.137, 1.843], "bn-extra-12": [8.229, 1.843], "bn-extra-13": [10.322, 1.607], "bn-extra-14": [12.18, 1.937], "bn-extra-15": [14.366, 2.596], "bn-extra-2": [17.212, 1.796], "bn-extra-3": [19.257, 1.89], "bn-extra-4": [21.397, 2.078], "bn-extra-5": [23.725, 1.701], "bn-extra-6": [25.677, 1.89], "bn-extra-7": [27.816, 1.89], "bn-extra-8": [29.956, 1.749], "bn-extra-9": [31.954, 1.701], "bn-hint": [33.906, 3.736], "bn-jha": [37.892, 1.984], "bn-num-1": [40.126, 0.69], "bn-num-10": [41.066, 0.963], "bn-num-11": [42.279, 0.736], "bn-num-12": [43.265, 0.781], "bn-num-13": [44.296, 0.599], "bn-num-14": [45.145, 0.781], "bn-num-15": [46.177, 0.736], "bn-num-16": [47.162, 0.645], "bn-num-17": [48.057, 0.918], "bn-num-18": [49.225, 0.736], "bn-num-19": [50.211, 0.781], "bn-num-2": [51.242, 0.872], "bn-num-20": [52.364, 0.918], "bn-num-3": [53.532, 0.599], "bn-num-4": [54.381, 0.645], "bn-num-5": [55.276, 0.736], "bn-num-6": [56.262, 0.645], "bn-num-7": [57.157, 0.781], "bn-num-8": [58.188, 0.69], "bn-num-9": [59.128, 1.736], "bn-praise": [61.114, 2.372], "bn-q-count": [63.736, 2.463], "bn-q-first": [66.449, 2.281], "bn-q-match": [68.98, 2.643], "bn-q-order": [71.873, 2.313], "bn-q-picture": [74.436, 3.236], "bn-spell-1": [77.922, 0.713], "bn-spell-10": [78.885, 0.854], "bn-spell-11": [79.99, 0.666], "bn-spell-12": [80.906, 0.807], "bn-spell-13": [81.963, 0.619], "bn-spell-14": [82.832, 0.76], "bn-spell-15": [83.843, 0.713], "bn-spell-16": [84.806, 0.713], "bn-spell-17": [85.769, 0.76], "bn-spell-18": [86.78, 0.76], "bn-spell-19": [87.79, 0.901], "bn-spell-2": [88.941, 0.619], "bn-spell-20": [89.81, 0.901], "bn-spell-21": [90.962, 0.901], "bn-spell-22": [92.113, 0.949], "bn-spell-23": [93.312, 0.854], "bn-spell-24": [94.416, 0.901], "bn-spell-25": [95.568, 0.854], "bn-spell-26": [96.672, 1.043], "bn-spell-27": [97.965, 1.09], "bn-spell-28": [99.305, 0.949], "bn-spell-29": [100.503, 1.043], "bn-spell-3": [101.796, 0.619], "bn-spell-30": [102.665, 0.76], "bn-spell-4": [103.675, 0.713], "bn-spell-5": [104.638, 0.76], "bn-spell-6": [105.649, 0.713], "bn-spell-7": [106.612, 0.901], "bn-spell-8": [107.763, 0.666], "bn-spell-9": [108.68, 1.749], "bn-swara-0": [110.678, 1.963], "bn-swara-1": [112.891, 1.645], "bn-swara-10": [114.786, 1.736], "bn-swara-2": [116.772, 1.781], "bn-swara-3": [118.803, 1.827], "bn-swara-4": [120.88, 1.736], "bn-swara-5": [122.866, 1.736], "bn-swara-6": [124.851, 1.781], "bn-swara-7": [126.883, 2.054], "bn-swara-8": [129.187, 2.054], "bn-swara-9": [131.491, 1.781], "bn-trace": [133.522, 4.666], "bn-try": [138.438, 2.372], "bn-welcome": [141.06, 3.872], "bn-word-0": [145.182, 0.736], "bn-word-1": [146.168, 0.918], "bn-word-10": [147.336, 1.099], "bn-word-11": [148.685, 1.008], "bn-word-12": [149.943, 0.69], "bn-word-13": [150.884, 0.645], "bn-word-14": [151.779, 0.781], "bn-word-15": [152.81, 0.918], "bn-word-16": [153.978, 1.008], "bn-word-17": [155.236, 0.781], "bn-word-18": [156.267, 0.827], "bn-word-19": [157.344, 0.872], "bn-word-2": [158.466, 0.781], "bn-word-20": [159.497, 0.872], "bn-word-21": [160.619, 0.736], "bn-word-3": [161.605, 0.872], "bn-word-4": [162.727, 0.827], "bn-word-5": [163.804, 0.736], "bn-word-6": [164.79, 1.19], "bn-word-7": [166.23, 0.781], "bn-word-8": [167.261, 0.781], "bn-word-9": [168.293, 0.645], "bn-word-jam": [169.188, 0.963], "bn-word-pani": [170.401, 0.645]};
let bnPlayer=null, bnTimer=null;
const EN_CLIPS={"en-and": [0, 0.492], "en-build": [0.742, 4.145], "en-digraph-end": [5.137, 3.396], "en-equals": [8.782, 0.482], "en-even": [9.515, 2.031], "en-hint": [11.795, 3.963], "en-match-number": [16.008, 2.925], "en-match": [19.183, 3.69], "en-num-0": [23.124, 0.88], "en-num-1": [24.254, 0.6], "en-num-10": [25.104, 0.56], "en-num-11": [25.914, 0.68], "en-num-12": [26.844, 0.72], "en-num-13": [27.814, 0.72], "en-num-14": [28.784, 0.64], "en-num-15": [29.674, 0.72], "en-num-16": [30.644, 0.572], "en-num-17": [31.466, 0.88], "en-num-18": [32.596, 0.882], "en-num-19": [33.728, 0.88], "en-num-2": [34.858, 0.52], "en-num-20": [35.628, 0.602], "en-num-21": [36.48, 0.832], "en-num-22": [37.562, 0.902], "en-num-23": [38.714, 0.852], "en-num-24": [39.816, 0.872], "en-num-25": [40.938, 0.832], "en-num-26": [42.02, 0.772], "en-num-27": [43.042, 0.812], "en-num-28": [44.104, 0.562], "en-num-29": [44.916, 1.012], "en-num-3": [46.178, 0.56], "en-num-30": [46.988, 0.672], "en-num-31": [47.91, 0.812], "en-num-32": [48.972, 1.012], "en-num-33": [50.234, 0.772], "en-num-34": [51.256, 0.702], "en-num-35": [52.209, 0.512], "en-num-36": [52.971, 0.632], "en-num-37": [53.853, 0.922], "en-num-38": [55.025, 0.602], "en-num-39": [55.877, 0.772], "en-num-4": [56.899, 0.44], "en-num-40": [57.589, 0.662], "en-num-41": [58.501, 0.722], "en-num-42": [59.473, 0.702], "en-num-43": [60.425, 0.672], "en-num-44": [61.347, 0.632], "en-num-45": [62.229, 0.702], "en-num-46": [63.181, 0.642], "en-num-47": [64.073, 0.842], "en-num-48": [65.165, 0.582], "en-num-49": [65.997, 0.762], "en-num-5": [67.009, 0.68], "en-num-50": [67.939, 0.562], "en-num-6": [68.751, 0.76], "en-num-7": [69.761, 0.68], "en-num-8": [70.691, 0.48], "en-num-9": [71.421, 0.84], "en-num-after": [72.511, 3.254], "en-num-before": [76.016, 2.878], "en-num-between": [79.144, 2.831], "en-odd": [82.224, 2.36], "en-order": [84.835, 3.866], "en-plus": [88.951, 0.422], "en-praise": [89.623, 2.463], "en-q-add": [92.336, 2.596], "en-q-blend": [95.182, 2.078], "en-q-count": [97.51, 2.831], "en-q-digraph": [100.59, 3.396], "en-q-even": [104.236, 2.172], "en-q-howmany": [106.658, 1.352], "en-q-initial": [108.26, 3.443], "en-q-left": [111.953, 0.642], "en-q-odd": [112.845, 1.937], "en-q-oddeven": [115.032, 2.219], "en-q-order": [117.501, 3.16], "en-q-pattern": [120.911, 3.113], "en-q-pattern2": [124.274, 3.207], "en-q-rhyme": [127.732, 3.349], "en-q-shape": [131.33, 3.066], "en-q-sight": [134.646, 1.607], "en-q-sub": [136.504, 3.066], "en-q-which-word": [139.82, 2.031], "en-rhyme-bee": [142.101, 3.713], "en-rhyme-cake": [146.064, 3.616], "en-rhyme-cat": [149.93, 3.518], "en-rhyme-dog": [153.698, 4.006], "en-rhyme-hen": [157.955, 3.372], "en-rhyme-moon": [161.577, 3.616], "en-rhyme-pig": [165.442, 3.762], "en-rhyme-sun": [169.455, 3.421], "en-shape-circle": [173.125, 1.607], "en-shape-heart": [174.983, 1.607], "en-shape-rectangle": [176.84, 1.796], "en-shape-square": [178.886, 1.796], "en-shape-star": [180.931, 1.654], "en-shape-triangle": [182.836, 1.749], "en-sight-am": [184.834, 0.69], "en-sight-and": [185.775, 1.099], "en-sight-at": [187.124, 0.963], "en-sight-can": [188.337, 0.872], "en-sight-go": [189.459, 0.736], "en-sight-he": [190.445, 0.554], "en-sight-i": [191.249, 0.69], "en-sight-in": [192.189, 0.69], "en-sight-is": [193.13, 1.054], "en-sight-it": [194.434, 0.554], "en-sight-like": [195.238, 0.827], "en-sight-my": [196.314, 1.19], "en-sight-no": [197.755, 2.509], "en-sight-on": [200.513, 0.827], "en-sight-see": [201.59, 1.69], "en-sight-she": [203.53, 0.781], "en-sight-the": [204.561, 1.918], "en-sight-we": [206.729, 1.008], "en-sight-yes": [207.987, 0.872], "en-sight-you": [209.109, 0.554], "en-sound-a": [209.913, 0.918], "en-sound-b": [211.081, 0.69], "en-sound-c": [212.021, 0.599], "en-sound-d": [212.871, 0.918], "en-sound-e": [214.038, 0.599], "en-sound-f": [214.888, 1.372], "en-sound-g": [216.51, 0.781], "en-sound-h": [217.541, 0.554], "en-sound-i": [218.345, 1.19], "en-sound-j": [219.785, 0.918], "en-sound-k": [220.953, 0.554], "en-sound-l": [221.757, 1.736], "en-sound-m": [223.743, 1.054], "en-sound-n": [225.047, 1.327], "en-sound-o": [226.623, 0.645], "en-sound-p": [227.518, 0.554], "en-sound-q": [228.322, 0.781], "en-sound-r": [229.353, 1.463], "en-sound-s": [231.067, 1.281], "en-sound-t": [232.598, 0.599], "en-sound-u": [233.447, 2.19], "en-sound-v": [235.888, 1.599], "en-sound-w": [237.737, 2.099], "en-sound-x": [240.086, 1.099], "en-sound-y": [241.436, 0.872], "en-sound-z": [242.558, 2.372], "en-spell-1": [245.18, 2.925], "en-spell-10": [248.355, 2.737], "en-spell-11": [251.342, 4.007], "en-spell-12": [255.599, 2.878], "en-spell-13": [258.727, 4.619], "en-spell-14": [263.596, 4.29], "en-spell-15": [268.136, 5.325], "en-spell-16": [273.711, 4.76], "en-spell-17": [278.721, 5.043], "en-spell-18": [284.014, 6.031], "en-spell-19": [290.295, 4.713], "en-spell-2": [295.258, 3.349], "en-spell-20": [298.857, 4.478], "en-spell-21": [303.585, 4.996], "en-spell-22": [308.83, 5.043], "en-spell-23": [314.123, 5.654], "en-spell-24": [320.027, 5.419], "en-spell-25": [325.696, 5.043], "en-spell-26": [330.989, 5.654], "en-spell-27": [336.893, 5.701], "en-spell-28": [342.845, 5.796], "en-spell-29": [348.89, 5.278], "en-spell-3": [354.418, 3.066], "en-spell-30": [357.735, 3.913], "en-spell-31": [361.898, 4.996], "en-spell-32": [367.143, 5.184], "en-spell-33": [372.577, 5.607], "en-spell-34": [378.435, 5.137], "en-spell-35": [383.821, 5.09], "en-spell-36": [389.161, 5.043], "en-spell-37": [394.454, 5.466], "en-spell-38": [400.17, 5.231], "en-spell-39": [405.651, 4.996], "en-spell-4": [410.896, 3.301], "en-spell-40": [414.448, 3.866], "en-spell-41": [418.564, 4.384], "en-spell-42": [423.198, 4.76], "en-spell-43": [428.208, 5.184], "en-spell-44": [433.642, 5.231], "en-spell-45": [439.123, 5.043], "en-spell-46": [444.415, 4.996], "en-spell-47": [449.661, 5.654], "en-spell-48": [455.565, 5.231], "en-spell-49": [461.046, 5.043], "en-spell-5": [466.339, 3.537], "en-spell-50": [470.126, 3.584], "en-spell-6": [473.96, 3.301], "en-spell-7": [477.511, 3.443], "en-spell-8": [481.204, 3.678], "en-spell-9": [485.132, 3.254], "en-takeaway": [488.636, 0.542], "en-trace": [489.428, 2.736], "en-try": [492.414, 3.509], "en-welcome-en": [496.172, 3.236], "en-welcome-ma": [499.658, 3.418], "en-word-ant": [503.326, 0.736], "en-word-apple": [504.312, 0.645], "en-word-ball": [505.206, 0.872], "en-word-banana": [506.329, 1.008], "en-word-bed": [507.587, 0.827], "en-word-bee": [508.664, 0.736], "en-word-big": [509.65, 1.008], "en-word-bird": [510.908, 0.781], "en-word-book": [511.939, 0.918], "en-word-box": [513.107, 0.963], "en-word-bus": [514.32, 0.918], "en-word-cake": [515.488, 0.736], "en-word-cat": [516.473, 0.781], "en-word-chair": [517.505, 0.781], "en-word-chick": [518.536, 0.69], "en-word-cow": [519.476, 0.827], "en-word-cup": [520.553, 0.645], "en-word-dog": [521.448, 0.781], "en-word-duck": [522.479, 0.827], "en-word-egg": [523.556, 0.645], "en-word-elephant": [524.45, 0.918], "en-word-fish": [525.618, 0.69], "en-word-fox": [526.558, 0.872], "en-word-frog": [527.681, 1.19], "en-word-fun": [529.121, 0.781], "en-word-goat": [530.152, 0.781], "en-word-hat": [531.183, 0.69], "en-word-hen": [532.124, 0.554], "en-word-jam": [532.928, 1.008], "en-word-kite": [534.186, 0.736], "en-word-lion": [535.172, 0.963], "en-word-mango": [536.385, 2.054], "en-word-map": [538.689, 0.963], "en-word-moon": [539.902, 1.19], "en-word-net": [541.342, 0.872], "en-word-nose": [542.464, 0.963], "en-word-orange": [543.677, 0.872], "en-word-pen": [544.8, 0.736], "en-word-pig": [545.785, 0.918], "en-word-queen": [546.953, 0.963], "en-word-rain": [548.166, 0.872], "en-word-ring": [549.288, 0.736], "en-word-ship": [550.274, 0.599], "en-word-snake": [551.123, 0.872], "en-word-spoon": [552.245, 1.099], "en-word-sun": [553.595, 0.781], "en-word-three": [554.626, 0.599], "en-word-thumb": [555.476, 0.69], "en-word-tiger": [556.416, 0.827], "en-word-top": [557.493, 0.69], "en-word-tree": [558.433, 0.781], "en-word-umbrella": [559.464, 0.918], "en-word-van": [560.632, 0.827], "en-word-water": [561.708, 0.872], "en-word-yak": [562.831, 0.827], "en-word-zebra": [563.907, 0.872]};
function playBn(keys){
  if(!state.sound || typeof Audio==="undefined") return false;
  const clips=(keys&&keys[0]&&keys[0].startsWith("en-"))?EN_CLIPS:BN_CLIPS;
  const file=(clips===EN_CLIPS)?"assets/audio/en-voice-v29.mp3":"assets/audio/bn-voice-v29.mp3";
  const list=(keys||[]).filter((k)=>clips[k]);
  if(!list.length) return false;
  if(!bnPlayer || !bnPlayer.src.endsWith(file)){ if(bnPlayer) bnPlayer.pause(); bnPlayer=new Audio(file); bnPlayer.preload="auto"; }
  clearTimeout(bnTimer);
  let i=0;
  const step=()=>{
    if(i>=list.length){ bnPlayer.pause(); return; }
    const [start,dur]=clips[list[i++]];
    bnPlayer.currentTime=start;
    bnPlayer.play().catch(()=>{});
    bnTimer=setTimeout(step,(dur+0.18)*1000);
  };
  if(bnPlayer.readyState>=1) step();
  else bnPlayer.addEventListener("loadedmetadata",step,{once:true});
  bnPlayer.load && bnPlayer.readyState===0 && bnPlayer.load();
  return true;
}
function speak(text,lang,audioKeys){
  if(audioKeys && audioKeys.length && playBn(audioKeys)) return;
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
const BANJAN_EXTRA=[["ঙ","ব্যাঙ","🐸"],["ঞ","মিঞা","🧕"],["ঠ","ঠোঁট","👄"],["ঢ","ঢোল","🥁"],["ণ","হরিণ","🦌"],["থ","থালা","🍽️"],["ধ","ধান","🌾"],["য","যব","🌾"],["ষ","ষাঁড়","🐂"],["ড়","বড়","🐘"],["ঢ়","আষাঢ়","🌧️"],["য়","পায়রা","🕊️"],["ৎ","উৎসব","🎉"],["ং","রং","🎨"],["ঃ","দুঃখ","😢"],["ঁ","চাঁদ","🌙"]];
const BANJAN_ALL=[[...BANJAN[0],"bn-word-0"],[...BANJAN[1],"bn-word-1"],[...BANJAN[2],"bn-word-2"],[...BANJAN[3],"bn-word-3"],[...BANJAN_EXTRA[0],"bn-extra-0"],[...BANJAN[4],"bn-word-4"],[...BANJAN[5],"bn-word-5"],[...BANJAN[6],"bn-word-6"],["ঝ","ঝুড়ি","🧺","bn-jha"],[...BANJAN_EXTRA[1],"bn-extra-1"],[...BANJAN[7],"bn-word-7"],[...BANJAN_EXTRA[2],"bn-extra-2"],[...BANJAN[8],"bn-word-8"],[...BANJAN_EXTRA[3],"bn-extra-3"],[...BANJAN_EXTRA[4],"bn-extra-4"],[...BANJAN[9],"bn-word-9"],[...BANJAN_EXTRA[5],"bn-extra-5"],[...BANJAN[10],"bn-word-10"],[...BANJAN_EXTRA[6],"bn-extra-6"],[...BANJAN[11],"bn-word-11"],[...BANJAN[12],"bn-word-12"],[...BANJAN[13],"bn-word-13"],[...BANJAN[14],"bn-word-14"],[...BANJAN[15],"bn-word-15"],[...BANJAN[16],"bn-word-16"],[...BANJAN_EXTRA[7],"bn-extra-7"],[...BANJAN[17],"bn-word-17"],[...BANJAN[18],"bn-word-18"],[...BANJAN[19],"bn-word-19"],[...BANJAN_EXTRA[8],"bn-extra-8"],[...BANJAN[20],"bn-word-20"],[...BANJAN[21],"bn-word-21"],[...BANJAN_EXTRA[9],"bn-extra-9"],[...BANJAN_EXTRA[10],"bn-extra-10"],[...BANJAN_EXTRA[11],"bn-extra-11"],[...BANJAN_EXTRA[12],"bn-extra-12"],[...BANJAN_EXTRA[13],"bn-extra-13"],[...BANJAN_EXTRA[14],"bn-extra-14"],[...BANJAN_EXTRA[15],"bn-extra-15"]];

const EN_SPELL=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","twenty-one","twenty-two","twenty-three","twenty-four","twenty-five","twenty-six","twenty-seven","twenty-eight","twenty-nine","thirty","thirty-one","thirty-two","thirty-three","thirty-four","thirty-five","thirty-six","thirty-seven","thirty-eight","thirty-nine","forty","forty-one","forty-two","forty-three","forty-four","forty-five","forty-six","forty-seven","forty-eight","forty-nine","fifty"];
const BN_SPELL=["এক","দুই","তিন","চার","পাঁচ","ছয়","সাত","আট","নয়","দশ","এগারো","বারো","তেরো","চৌদ্দ","পনেরো","ষোলো","সতেরো","আঠারো","উনিশ","বিশ","একুশ","বাইশ","তেইশ","চব্বিশ","পঁচিশ","ছাব্বিশ","সাতাশ","আঠাশ","ঊনত্রিশ","ত্রিশ"];
const BN_DIGITS2=["০","১","২","৩","৪","৫","৬","৭","৮","৯"];
const bnNum=(n)=>String(n).split("").map((d)=>BN_DIGITS2[+d]).join("");
function openSpelling(kind){
  show("learn");
  const big=$("#learnBig");
  $("#learnTitle").textContent=kind==="en"?"🔤 Number Spelling 1–50":"🔤 বাংলা সংখ্যার বানান ১–৩০";
  $("#learnNote").textContent=kind==="en"?"Tap a number to hear its spelling!":"সংখ্যায় চাপ দাও, বানান শুনো!";
  $("#learnHead1").textContent=kind==="en"?"1 to 50":"১ থেকে ৩০";
  $("#learnHead2").style.display="none"; $("#banjanGrid").innerHTML="";
  $("#learnBack").textContent=kind==="en"?"⬅️ Number Mountain":"⬅️ বাংলা নদী";
  $("#learnBack").onclick=()=>openSubject(kind==="en"?"math":"bangla");
  const sg=$("#swaraGrid"); sg.innerHTML="";
  const items=kind==="en"?EN_SPELL.map((w,i)=>[String(i+1),w,"en-spell-"+(i+1),"en"])
                        :BN_SPELL.map((w,i)=>[bnNum(i+1),w,"bn-spell-"+(i+1),"bn"]);
  items.forEach(([num,word,audio,lang])=>{
    const b=document.createElement("button"); b.className="letter-card spell-card";
    b.innerHTML=`<span class="lc-letter">${num}</span><span class="lc-word">${word}</span>`;
    b.addEventListener("click",()=>{
      document.querySelectorAll(".letter-card.active").forEach((x)=>x.classList.remove("active"));
      b.classList.add("active");
      big.innerHTML=`<span class="lb-letter">${num}</span><span class="lb-word">${word}</span>`;
      speak(word,lang,[audio]);
    });
    sg.appendChild(b);
  });
  big.innerHTML=`<span class="lb-letter">${items[0][0]}</span><span class="lb-word">${items[0][1]}</span>`;
}
function openLearn(){
  show("learn");
  $("#learnTitle").textContent="📚 সব বর্ণ একসাথে শিখি";
  $("#learnNote").textContent="বর্ণে চাপ দাও, শুনো আর শিখো! Tap a letter to hear it.";
  $("#learnHead1").textContent="স্বরবর্ণ (১১টি)";
  $("#learnHead2").style.display=""; $("#learnHead2").textContent="ব্যঞ্জনবর্ণ";
  $("#learnBack").textContent="⬅️ বাংলা নদী";
  $("#learnBack").onclick=()=>openSubject("bangla");
  const big=$("#learnBig");
  const card=(letter,word,emoji,audio)=>{
    const b=document.createElement("button"); b.className="letter-card";
    b.innerHTML=`<span class="lc-letter">${letter}</span><span class="lc-emoji">${emoji}</span><span class="lc-word">${word}</span>`;
    b.addEventListener("click",()=>{
      document.querySelectorAll(".letter-card.active").forEach((x)=>x.classList.remove("active"));
      b.classList.add("active");
      big.innerHTML=`<span class="lb-letter">${letter}</span><span class="lb-word">${emoji} ${letter} তে ${word}</span>`;
      speak(`${letter} তে ${word}`,"bn",audio);
    });
    return b;
  };
  const sg=$("#swaraGrid"); sg.innerHTML="";
  SWARA.forEach(([l,w,e],i)=>sg.appendChild(card(l,w,e,["bn-swara-"+i])));
  const bg=$("#banjanGrid"); bg.innerHTML="";
  BANJAN_ALL.forEach(([l,w,e,a])=>bg.appendChild(card(l,w,e,[a])));
}
function openSubject(sub,fromHistory){ currentSubject=sub;
  const s=SUBJECTS[sub];
  $("#subjectHead").style.background=s.color;
  $("#subjectHead").innerHTML=`<img class="subject-img" src="${s.img}" alt=""><h2>${s.name}</h2><p>${s.desc}</p><p class="friend-line">${FRIENDS[sub]}</p>`;
  $("#skillList").innerHTML="";
  if(sub==="math"){
    const sp=document.createElement("button"); sp.className="skill learn-entry";
    sp.innerHTML=`<span class="ic">🔤</span><span><strong>Number Spelling 1–50</strong><small>one, two, three … fifty — tap to hear spelling</small></span><span class="play">▶️</span>`;
    sp.addEventListener("click",()=>openSpelling("en"));
    $("#skillList").appendChild(sp);
  }
  if(sub==="bangla"){
    const lb=document.createElement("button"); lb.className="skill learn-entry";
    lb.innerHTML=`<span class="ic">📚</span><span><strong>সব বর্ণ একসাথে শিখি</strong><small>স্বরবর্ণ + ব্যঞ্জনবর্ণ — সব বর্ণ এক জায়গায়, চাপ দিলেই শুনবে</small></span><span class="play">▶️</span>`;
    lb.addEventListener("click",openLearn);
    $("#skillList").appendChild(lb);
    const wb=document.createElement("button"); wb.className="skill learn-entry";
    wb.innerHTML=`<span class="ic">🖊️</span><span><strong>হোয়াইটবোর্ড — বর্ণ লেখো</strong><small>আঙুল দিয়ে বর্ণ লেখা অনুশীলন, রঙ আর রাবারসহ</small></span><span class="play">▶️</span>`;
    wb.addEventListener("click",openBoard);
    $("#skillList").appendChild(wb);
    const sp=document.createElement("button"); sp.className="skill learn-entry";
    sp.innerHTML=`<span class="ic">🔤</span><span><strong>বাংলা সংখ্যার বানান ১–৩০</strong><small>এক, দুই, তিন … ত্রিশ — চাপ দিলেই শুনবে</small></span><span class="play">▶️</span>`;
    sp.addEventListener("click",()=>openSpelling("bn"));
    $("#skillList").appendChild(sp);
  }
  for(const skill of SKILLS[sub]){
    const b=document.createElement("button"); b.className="skill";
    b.innerHTML=`<span class="ic">${skill.icon}</span><span><strong>${skill.title}</strong><small>${skill.sub}</small><br><span class="mastery">${mastery(skill.id)}</span></span><span class="play">▶️</span>`;
    b.addEventListener("click",()=>startGame([{subject:sub,skill}],5,skill.title));
    $("#skillList").appendChild(b);
  }
  if(!fromHistory){ playBn([sub==="bangla"?"bn-welcome":sub==="english"?"en-welcome-en":"en-welcome-ma"]); }
  show("subject",{push:!fromHistory});
}


/* ---------- interactive activities: match / build (drag) / trace ---------- */
function qEnMatch(){ const items=sample(EN_WORDS,3);
  return {type:"match",prompt:"Match the picture with its word!",say:"Match the pairs!",lang:"en",audio:["en-match"],
    pairs:items.map((x)=>[wordImg(x.w),x.w]),praise:"All matched! Super!",praiseAudio:["en-praise"],visual:"<span>🃏</span>",choices:[]};}
function qBnMatch(){ const idxs=shuffle(BANJAN.map((_,i)=>i)).slice(0,3);
  return {type:"match",prompt:"ছবির সঙ্গে বর্ণ মেলাও!",say:"মিল খুঁজি!",lang:"bn",audio:["bn-q-match"],
    pairs:idxs.map((i)=>[BANJAN[i][2]+" "+BANJAN[i][1],BANJAN[i][0]]),praise:"সব মিলে গেছে! দারুণ!",praiseAudio:["bn-praise"],visual:"<span>🃏</span>",choices:[]};}

function qOddEven(){
  const wantOdd=Math.random()<0.5;
  const pool=[]; for(let n=1;n<=20;n++) if((n%2===1)===wantOdd)pool.push(n);
  const ans=pick(pool);
  const wrongs=shuffle(pool.filter((n)=>n!==ans).map((n)=>wantOdd?n+1:n-1)).slice(0,3);
  const choices=shuffle([ans,...wrongs]).map((n)=>({label:String(n),correct:n===ans}));
  const dots=Array.from({length:ans},(_,i)=>i%2?"🔵":"🟠").join(" ");
  return {type:"mcq",prompt:wantOdd?"Tap the odd number!":"Tap the even number!",
    say:wantOdd?"Tap the odd number.":"Tap the even number.",lang:"en",
    audio:[wantOdd?"en-q-odd":"en-q-even"],
    explain:wantOdd?"Odd numbers have one left over without a pair.":"Even numbers make pairs, none left over.",
    visual:`<span style="font-size:34px;letter-spacing:4px">${dots}</span>`,
    praise:`${ans} ${wantOdd?"is an odd number":"is an even number"}!`,
    praiseAudio:["en-num-"+ans,wantOdd?"en-odd":"en-even","en-praise"],choices};
}
function qMaMatch(){ const ns=sample([2,3,4,5,6,7,8,9],3), obj=pick(OBJECTS);
  return {type:"match",prompt:"Match the number with the pictures!",say:"Match the pairs!",lang:"en",audio:["en-match-number"],
    pairs:ns.map((n)=>[obj.repeat(n),String(n)]),praise:"All matched! Super counting!",praiseAudio:["en-praise"],visual:"<span>🃏</span>",choices:[]};}
function qEnBuild(){ const w=pick(CVC), item=EN_WORDS.find((x)=>x.w===w);
  return {type:"build",prompt:`Build the word: ${w}`,say:`Build the word ${w}.`,lang:"en",audio:["en-build","en-word-"+w],
    tiles:w.split(""),visual:wordImg(w,"big"),praise:`You built ${w}!`,praiseAudio:["en-word-"+w,"en-praise"],choices:[]};}
function qBnBuild(){ const start=1+rand(12), seq=[start,start+1,start+2,start+3];
  return {type:"build",prompt:"সংখ্যাগুলো ক্রমে সাজাও",say:"সংখ্যা সাজাই",lang:"bn",audio:["bn-q-order"],
    tiles:seq.map(toBn),visual:"<span>🧱</span>",praise:"ঠিক ক্রমে সাজিয়েছো!",praiseAudio:["bn-praise"],choices:[]};}
function qMaBuild(){ const start=1+rand(30), seq=[start,start+1,start+2,start+3];
  return {type:"build",prompt:"Drag the numbers in order!",say:"Order the numbers!",lang:"en",audio:["en-order"],
    tiles:seq.map(String),visual:"<span>🧱</span>",praise:"Perfect order!",praiseAudio:["en-praise"],choices:[]};}
function qEnTrace(){ const l=pick("abcdefghijklmnopqrstuvwxyz".split(""));
  return {type:"trace",prompt:`Trace the letter ${l.toUpperCase()} ${l}`,say:`Trace the letter ${l}.`,lang:"en",audio:["en-trace","en-sound-"+l],
    char:l.toUpperCase()+l,visual:"<span>✏️</span>",praise:`Beautiful ${l}!`,praiseAudio:["en-sound-"+l,"en-praise"],choices:[]};}
function qBnTrace(){ const idx=rand(BANJAN.length);
  return {type:"trace",prompt:`বর্ণটি আঁকো: ${BANJAN[idx][0]}`,say:"বর্ণ আঁকি",lang:"bn",audio:["bn-trace","bn-word-"+idx],
    char:BANJAN[idx][0],visual:"<span>✏️</span>",praise:"খুব সুন্দর আঁকলে!",praiseAudio:["bn-praise"],choices:[]};}
function qMaTrace(){ const n=1+rand(9);
  return {type:"trace",prompt:`Trace the number ${n}`,say:`Trace the number ${n}.`,lang:"en",audio:["en-trace"],
    char:String(n),visual:"<span>✏️</span>",praise:`Beautiful ${n}!`,praiseAudio:["en-praise"],choices:[]};}

function praiseDelay(q){
  const keys=q.praiseAudio||[];
  let ms=0;
  for(const k of keys){ const c=BN_CLIPS[k]||EN_CLIPS[k]; if(c) ms+=(c[1]+0.18)*1000; }
  if(!ms) ms=Math.max(2200,(q.praise||"").length*90);
  return Math.max(2400,ms+700);
}
function completeActivity(q,firstTry){
  const slot=q._slot, st=skillStat(slot.skill.id);
  const ps=session.perSkill[slot.skill.id]||(session.perSkill[slot.skill.id]={total:0,correct:0});
  ps.total++; st.attempts++; session.correct++;
  if(firstTry){ ps.correct++; st.correct++; session.firstTry++; }
  beep(true); confetti();
  $("#feedback").textContent="✅ "+q.praise; $("#tigoSay").textContent="🐯 "+q.praise;
  $("#tigoSay").textContent="🐯 "+q.praise;
  speak(q.praise,q.lang,q.praiseAudio);
  session.index++;
  setTimeout(nextQuestion,praiseDelay(q));
}
function renderMatch(q,box){
  box.className="choices match-grid";
  let selected=null, matched=0, mistakes=0;
  const lefts=shuffle(q.pairs.map((p,i)=>({label:p[0],pair:i})));
  const rights=shuffle(q.pairs.map((p,i)=>({label:p[1],pair:i})));
  const mk=(item,side)=>{
    const b=document.createElement("button"); b.className="choice match-card"; b.innerHTML=item.label;
    b.setAttribute("aria-label",item.label);
    b.addEventListener("click",()=>{
      if(b.disabled) return;
      if(!selected){ selected={b,item,side}; b.classList.add("picked"); return; }
      if(selected.b===b){ b.classList.remove("picked"); selected=null; return; }
      if(selected.side===side){ selected.b.classList.remove("picked"); selected={b,item,side}; b.classList.add("picked"); return; }
      if(selected.item.pair===item.pair){
        [selected.b,b].forEach((x)=>{x.classList.remove("picked");x.classList.add("correct");x.disabled=true;});
        matched++; beep(true); selected=null;
        if(matched===q.pairs.length) completeActivity(q,mistakes===0);
      }else{
        mistakes++; beep(false);
        $("#tigoSay").textContent="🐯 "+(EXPLAIN[q._slot.skill.id]||"Try again, you can do it!");
        [selected.b,b].forEach((x)=>x.classList.add("try-again"));
        const s=selected; selected=null;
        setTimeout(()=>[s.b,b].forEach((x)=>x.classList.remove("picked","try-again")),700);
      }
    });
    return b;
  };
  const colL=document.createElement("div"), colR=document.createElement("div");
  colL.className="match-col"; colR.className="match-col";
  lefts.forEach((i)=>colL.appendChild(mk(i,"L")));
  rights.forEach((i)=>colR.appendChild(mk(i,"R")));
  box.append(colL,colR);
}
function renderBuild(q,box){
  box.className="choices build-box";
  let next=0, mistakes=0;
  const slots=document.createElement("div"); slots.className="build-slots";
  q.tiles.forEach(()=>{ const s=document.createElement("div"); s.className="build-slot"; s.textContent="·"; slots.appendChild(s); });
  const tray=document.createElement("div"); tray.className="build-tray";
  const place=(tile,btn)=>{
    if(tile===q.tiles[next]){
      slots.children[next].textContent=tile; slots.children[next].classList.add("filled");
      btn.disabled=true; btn.classList.add("correct"); next++; beep(true);
      if(next===q.tiles.length) completeActivity(q,mistakes===0);
    }else{
      mistakes++; beep(false); btn.classList.add("try-again");
      $("#tigoSay").textContent="🐯 "+(EXPLAIN[q._slot.skill.id]||"Try the next tile!");
      setTimeout(()=>btn.classList.remove("try-again"),700);
    }
  };
  shuffle(q.tiles.map((t,i)=>({t,i}))).forEach(({t})=>{
    const b=document.createElement("button"); b.className="choice tile"; b.textContent=t; b.draggable=true;
    b.setAttribute("aria-label","Tile "+t);
    b.addEventListener("click",()=>{ if(!b.disabled) place(t,b); });
    b.addEventListener("dragstart",(e)=>e.dataTransfer.setData("text/plain",t));
    tray.appendChild(b);
  });
  slots.addEventListener("dragover",(e)=>e.preventDefault());
  slots.addEventListener("drop",(e)=>{
    e.preventDefault(); const t=e.dataTransfer.getData("text/plain");
    const btn=[...tray.children].find((x)=>!x.disabled&&x.textContent===t);
    if(btn) place(t,btn);
  });
  box.append(slots,tray);
}
function renderTrace(q,box){
  box.className="choices trace-box";
  const wrap=document.createElement("div"); wrap.className="trace-wrap";
  const guide=document.createElement("div"); guide.className="trace-guide"; guide.textContent=q.char;
  const canvas=document.createElement("canvas"); canvas.width=520; canvas.height=360; canvas.className="trace-canvas";
  canvas.setAttribute("aria-label","Tracing area for "+q.char);
  const ctx=canvas.getContext("2d"); ctx.lineWidth=16; ctx.lineCap="round"; ctx.strokeStyle="#ff8a00";
  let drawing=false,last=null,strokes=0,distance=0;
  const pos=(e)=>{ const r=canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height}; };
  canvas.addEventListener("pointerdown",(e)=>{ drawing=true; last=pos(e); strokes++; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove",(e)=>{ if(!drawing) return; const p=pos(e);
    ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke();
    distance+=Math.hypot(p.x-last.x,p.y-last.y); last=p; });
  canvas.addEventListener("pointerup",()=>{ drawing=false; });
  const done=document.createElement("button"); done.className="big-btn"; done.textContent="✅ I traced it!";
  done.addEventListener("click",()=>{
    /* Shape check: compare drawn pixels with the guide letter mask.
       Coverage = how much of the letter was traced over.
       Precision = how much of the drawing stayed on the letter. */
    const mask=document.createElement("canvas"); mask.width=canvas.width; mask.height=canvas.height;
    const mctx=mask.getContext("2d");
    mctx.font="900 230px Arial, sans-serif"; mctx.textAlign="center"; mctx.textBaseline="middle";
    mctx.fillText(q.char,canvas.width/2,canvas.height/2+8);
    const md=mctx.getImageData(0,0,canvas.width,canvas.height).data;
    const dd=ctx.getImageData(0,0,canvas.width,canvas.height).data;
    const step=4, R=8;
    let guideTotal=0,guideHit=0,drawnTotal=0,drawnOn=0;
    const isGuide=(x,y)=>x>=0&&y>=0&&x<canvas.width&&y<canvas.height&&md[(y*canvas.width+x)*4+3]>40;
    for(let y=0;y<canvas.height;y+=step) for(let x=0;x<canvas.width;x+=step){
      const drawn=dd[(y*canvas.width+x)*4+3]>40;
      let near=false;
      for(let dy=-R;dy<=R&&!near;dy+=4) for(let dx=-R;dx<=R;dx+=4) if(isGuide(x+dx,y+dy)){ near=true; break; }
      if(isGuide(x,y)){ guideTotal++; if(drawn||near&&drawn) guideHit++; }
      if(drawn){ drawnTotal++; if(near) drawnOn++; }
    }
    /* coverage with tolerance: guide point counts if drawing within R */
    guideHit=0;
    for(let y=0;y<canvas.height;y+=step) for(let x=0;x<canvas.width;x+=step){
      if(!isGuide(x,y)) continue;
      let hit=false;
      for(let dy=-R;dy<=R&&!hit;dy+=4) for(let dx=-R;dx<=R;dx+=4){
        const nx=x+dx,ny=y+dy;
        if(nx>=0&&ny>=0&&nx<canvas.width&&ny<canvas.height&&dd[(ny*canvas.width+nx)*4+3]>40){ hit=true; break; }
      }
      if(hit) guideHit++;
    }
    const coverage=guideTotal?guideHit/guideTotal:0;
    const precision=drawnTotal?drawnOn/drawnTotal:0;
    if(distance<350||coverage<0.55||precision<0.55){
      beep(false);
      $("#feedback").textContent=q.lang==="bn"?"❌ বর্ণের ওপর দিয়ে আঁকো, আবার চেষ্টা করো!":"❌ Trace ON the letter — try again!";
      $("#tigoSay").textContent="🐯 "+(coverage<0.55
        ? (q.lang==="bn"?"বর্ণটার সব অংশে আঙুল চালাও।":"Cover the whole letter with your finger.")
        : (q.lang==="bn"?"বর্ণের লাইনের ওপর থাকো।":"Stay on the letter lines."));
      return;
    }
    done.disabled=true; completeActivity(q,strokes<=8);
  });
  const clear=document.createElement("button"); clear.className="big-btn secondary"; clear.textContent="🧽 Clear";
  clear.addEventListener("click",()=>{ ctx.clearRect(0,0,canvas.width,canvas.height); distance=0; strokes=0; });
  wrap.append(guide,canvas);
  box.append(wrap,clear,done);
}

const EXPLAIN={
 "en-sounds":"Listen to the first sound of each picture word. Which one starts like the letter?",
 "en-cvc":"Say each sound slowly, then push them together: c-a-t, cat!",
 "en-sight":"Sight words are read in a flash. Look at all the letters.",
 "en-digraph":"Two letters, one sound! sh, ch, th, ck, ng are sound friends.",
 "en-rhyme":"Rhyming words end with the same sound, like cat and hat.",
 "bn-swara":"শব্দটির প্রথম ধ্বনিটি শোনো — সেটাই স্বরবর্ণ।",
 "bn-banjan":"শব্দটি ধীরে বলো, প্রথম বর্ণটাই উত্তর।",
 "bn-words":"ছবিটা দেখো, তারপর শব্দটা পড়ে মেলাও।",
 "bn-numbers":"একটা একটা করে আঙুল দিয়ে গুনো।",
 "ma-count":"Touch each picture and count: 1, 2, 3…",
 "ma-order":"Say the numbers in order and find the missing one.",
 "ma-add":"Count all the pictures together to add.",
 "ma-sub":"Count what is left after taking away.",
 "ma-shape":"Look at the pattern: it repeats again and again.",
 "en-match":"Tap a picture, then tap the word that names it.",
 "en-build":"Drag the letters in order, or tap them one by one.",
 "en-trace":"Follow the big letter slowly with your finger.",
 "bn-match":"ছবিতে ট্যাপ করো, তারপর তার বর্ণে ট্যাপ করো।",
 "bn-build":"সংখ্যাগুলো ছোট থেকে বড় ক্রমে সাজাও।",
 "bn-trace":"বড় বর্ণটার ওপর ধীরে ধীরে আঙুল চালাও।",
 "ma-match":"Count the pictures, then match the number.",
 "ma-build":"Put the numbers in order, smallest first.",
 "ma-trace":"Follow the big number slowly with your finger."};
const HOME_TIP={
 "en-sounds":"At home: play I-spy with first sounds at the table.",
 "en-cvc":"At home: sound out 3-letter words on packets and signs.",
 "en-sight":"At home: spot sight words in a storybook together.",
 "en-digraph":"At home: hunt for sh/ch/th words around the house.",
 "en-rhyme":"At home: sing rhymes and clap the rhyming words.",
 "bn-swara":"বাড়িতে: দেয়ালে স্বরবর্ণের ছবি লাগিয়ে নাম বলুন।",
 "bn-banjan":"বাড়িতে: জিনিসের নাম বলে প্রথম বর্ণ জিজ্ঞেস করুন।",
 "bn-words":"বাড়িতে: ছবির বইয়ে শব্দ আঙুল দিয়ে দেখিয়ে পড়ুন।",
 "bn-numbers":"বাড়িতে: সিঁড়ি বা চামচ গুনুন বাংলায়।",
 "ma-count":"At home: count spoons, stairs and rickshaws together.",
 "ma-order":"At home: say numbers to 50 and stop — what comes next?",
 "ma-add":"At home: add mangoes or biscuits on a plate.",
 "ma-sub":"At home: take biscuits away and count what is left.",
 "ma-shape":"At home: find circles and squares around the room.",
 "en-match":"At home: label 5 toys with word cards and match them.",
 "en-build":"At home: build names with letter tiles or bottle caps.",
 "en-trace":"At home: trace letters in sand, rice or on a foggy mirror.",
 "bn-match":"বাড়িতে: বর্ণ কার্ড আর ছবি মেলানোর খেলা খেলুন।",
 "bn-build":"বাড়িতে: সংখ্যা কার্ড ১–১০ ক্রমে সাজান।",
 "bn-trace":"বাড়িতে: বালি বা চালের ওপর বর্ণ আঁকুন।",
 "ma-match":"At home: match number cards to groups of buttons.",
 "ma-build":"At home: line up number cards 1 to 10 in order.",
 "ma-trace":"At home: trace numbers on paper with a thick crayon."};

/* ---------- game engine ---------- */
let session=null;
function skillScore(id){ const s=state.skills[id]; if(!s||!s.attempts) return 0.5; return s.correct/s.attempts; }
function weakestSkill(sub){ return [...SKILLS[sub]].sort((a,b)=>skillScore(a.id)-skillScore(b.id))[0]; }
function startMission(){
  const plan=["english","bangla","math"].map((sub)=>({subject:sub,skill:Math.random()<0.7?weakestSkill(sub):pick(SKILLS[sub])}));
  startGame(plan,6,"Today’s Mission",true);
}
function startTreasure(){
  const all=Object.entries(SKILLS).flatMap(([subject,skills])=>skills.map((skill)=>({subject,skill})));
  startGame([...all].sort((a,b)=>skillScore(a.skill.id)-skillScore(b.skill.id)).slice(0,4),8,"Treasure Hunt 💎",true);
}
function renderGameNav(slot){
  currentSubject=slot.subject;
  const tabs=$("#subjectTabs"); tabs.innerHTML="";
  for(const [sub,s] of Object.entries(SUBJECTS)){
    const b=document.createElement("button");
    b.className="subject-tab "+sub+(sub===slot.subject?" active":"");
    b.innerHTML=`<img src="${s.img}" alt=""><span>${s.emoji} ${s.name}</span><small>${s.bn}</small>`;
    b.setAttribute("aria-label",s.name);
    b.addEventListener("click",()=>{
      if(sub===slot.subject) return;
      const skill=weakestSkill(sub);
      startGame([{subject:sub,skill}],5,skill.title);
    });
    tabs.appendChild(b);
  }
  $("#sidebarTitle").textContent=SUBJECTS[slot.subject].emoji+" "+SUBJECTS[slot.subject].name;
  const list=$("#topicList"); list.innerHTML="";
  for(const skill of SKILLS[slot.subject]){
    const b=document.createElement("button");
    b.className="topic-item"+(skill.id===slot.skill.id?" active":"");
    b.innerHTML=`<span class="topic-ic">${skill.icon}</span><span><strong>${skill.title}</strong><small>${mastery(skill.id)}</small></span>`;
    b.addEventListener("click",()=>{
      if(skill.id===slot.skill.id) return;
      startGame([{subject:slot.subject,skill}],5,skill.title);
    });
    list.appendChild(b);
  }
}
function startGame(plan,count,title,isQuest){
  session={plan,count,title,isQuest:!!isQuest,index:0,correct:0,firstTry:0,current:null,misses:0,perSkill:{}};
  show("game"); nextQuestion();
}
function nextQuestion(){
  if(session.index>=session.count) return finishGame();
  const slot=session.plan[session.index%session.plan.length];
  renderGameNav(slot);
  const q=slot.skill.gen(); q._slot=slot;
  session.current=q; session.misses=0;
  $("#promptText").textContent=q.prompt;
  $("#visual").innerHTML=q.visual;
  $("#feedback").textContent="";
  $("#tigoSay").textContent="🐯 "+(q.explain||EXPLAIN[slot.skill.id]||"You can do it!");
  $("#dots").innerHTML=Array.from({length:session.count},(_,i)=>`<i class="${i<session.index?"done":i===session.index?"now":""}"></i>`).join("");
  const box=$("#choices"); box.innerHTML="";
  if(q.type==="match"){ renderMatch(q,box); speak(q.say,q.lang,q.audio); return; }
  if(q.type==="build"){ renderBuild(q,box); speak(q.say,q.lang,q.audio); return; }
  if(q.type==="trace"){ renderTrace(q,box); speak(q.say,q.lang,q.audio); return; }
  box.className="choices"+(q.choices.length<=2?" two":"");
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
    $("#feedback").textContent="✅ "+q.praise; $("#tigoSay").textContent="🐯 "+q.praise;
    speak(q.praise,q.lang,q.praiseAudio||[q.lang==="bn"?"bn-praise":"en-praise"]);
    $$("#choices .choice").forEach((b)=>b.disabled=true);
    session.index++;
    setTimeout(nextQuestion,praiseDelay(q));
  }else{
    session.misses++; beep(false);
    btn.classList.add("try-again"); btn.disabled=true;
    if(session.misses===1){ $("#feedback").textContent=q.lang==="bn"?"❌ আবার চেষ্টা করো! শুনে দেখো।":"❌ Good try! Listen again and look carefully.";
      playBn([q.lang==="bn"?"bn-try":"en-try"]); setTimeout(()=>speak(q.say,q.lang,q.audio),2600); }
    else if(session.misses===2){ $("#tigoSay").textContent="🐯 "+(EXPLAIN[q._slot.skill.id]||""); $("#feedback").textContent=q.lang==="bn"?"🐯 টিগো সাহায্য করছে — একটা ভুল উত্তর চলে গেছে!":"🐯 Tigo hint: one wrong answer disappeared!"; playBn([q.lang==="bn"?"bn-hint":"en-hint"]);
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
function recommendations(){
  const all=Object.entries(SKILLS).flatMap(([sub,skills])=>skills.map((skill)=>({sub,skill,score:skillScore(skill.id),tried:!!(state.skills[skill.id]&&state.skills[skill.id].attempts)})));
  const weak=all.filter((x)=>x.tried).sort((a,b)=>a.score-b.score).slice(0,2);
  const fresh=all.filter((x)=>!x.tried).slice(0,1);
  const items=[...weak.map((x)=>`<li><b>${x.skill.title}</b> (${SUBJECTS[x.sub].name}) — practise next. ${HOME_TIP[x.skill.id]}</li>`),
    ...fresh.map((x)=>`<li><b>${x.skill.title}</b> (${SUBJECTS[x.sub].name}) — not tried yet, explore together.</li>`)];
  return items.length?`<div class="dash-box recommend"><strong>🎯 Try next / বাসায় অনুশীলন</strong><ul>${items.join("")}</ul></div>`:"";
}
function renderDash(){
  const rows=Object.entries(SUBJECTS).map(([sub,s])=>{
    const skills=SKILLS[sub].map((sk)=>`<div class="dash-skill">${sk.icon} <b>${sk.title}</b> — <span class="badge">${mastery(sk.id)}</span><br><small>${CURRICULUM[sk.id][0]}: ${CURRICULUM[sk.id][1]}</small></div>`).join("");
    return `<div class="dash-box"><strong>${s.emoji} ${s.name}</strong>${skills}</div>`;
  }).join("");
  $("#dashSummary").innerHTML=`<h3>⭐ ${state.stars} stars • 🎨 ${state.stickers.length} stickers • 🎮 ${state.games} games finished</h3>
    <p>${state.lastPlayed?`Last played: ${new Date(state.lastPlayed).toLocaleString()}`:"No games played yet — start with Today’s Mission (about 10 minutes)."}</p>
    <div class="dash-grid">${rows}</div>
    ${recommendations()}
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

$("#learnBack").addEventListener("click",()=>openSubject("bangla"));
/* ---------- whiteboard ---------- */
let board={color:"#123",size:10,erasing:false,drawing:false,last:null,history:[],strokes:0,idleTimer:null,written:[]};
function openBoard(){
  show("board");
  const letters=["","অ","আ","ই","ঈ","উ","ঊ","ঋ","এ","ঐ","ও","ঔ",
    ...BANJAN.map((x)=>x[0]),...BANJAN_EXTRA.map((x)=>x[0])];
  const wrap=$("#boardLetters"); wrap.innerHTML="";
  letters.forEach((l)=>{
    const b=document.createElement("button"); b.className="board-letter"+(l===""?" active":"");
    b.textContent=l===""?"খালি বোর্ড":l;
    b.addEventListener("click",()=>{
      wrap.querySelectorAll(".board-letter").forEach((x)=>x.classList.remove("active"));
      b.classList.add("active");
      $("#boardGuide").textContent=l;
      if(l) speak(l,"bn",[]);
    });
    wrap.appendChild(b);
  });
  requestAnimationFrame(sizeBoard);
}
function sizeBoard(){
  const c=$("#boardCanvas"),w=c.parentElement;
  const old=c.width?c.toDataURL():null;
  c.width=w.clientWidth; c.height=Math.max(420,Math.min(640,window.innerHeight-320));
  const ctx=c.getContext("2d"); ctx.lineCap="round"; ctx.lineJoin="round";
  if(old){ const img=new Image(); img.onload=()=>ctx.drawImage(img,0,0); img.src=old; }
}
function boardPos(e){ const r=$("#boardCanvas").getBoundingClientRect();
  return {x:(e.clientX-r.left)*($("#boardCanvas").width/r.width),y:(e.clientY-r.top)*($("#boardCanvas").height/r.height)}; }
function boardStart(e){ e.preventDefault(); const c=$("#boardCanvas");
  clearTimeout(board.idleTimer); if(!board.erasing)board.strokes++;
  board.history.push(c.toDataURL()); if(board.history.length>20)board.history.shift();
  board.drawing=true; board.last=boardPos(e); boardMove(e); }
function boardMove(e){ if(!board.drawing)return; e.preventDefault();
  const c=$("#boardCanvas"),ctx=c.getContext("2d"),p=boardPos(e);
  ctx.globalCompositeOperation=board.erasing?"destination-out":"source-over";
  ctx.strokeStyle=board.color; ctx.lineWidth=board.erasing?board.size*3:board.size;
  ctx.beginPath(); ctx.moveTo(board.last.x,board.last.y); ctx.lineTo(p.x,p.y); ctx.stroke();
  board.last=p; }
function boardEnd(){ board.drawing=false; }
const BOARD_LETTERS=["অ","আ","ই","ঈ","উ","ঊ","ঋ","এ","ঐ","ও","ঔ",
  "ক","খ","গ","ঘ","ঙ","চ","ছ","জ","ঝ","ঞ","ট","ঠ","ড","ঢ","ণ","ত","থ","দ","ধ","ন",
  "প","ফ","ব","ভ","ম","য","র","ল","শ","ষ","স","হ","ড়","ঢ়","য়","ৎ","ং","ঃ","ঁ"];
function maskOf(drawFn,w,h){
  const c=document.createElement("canvas"); c.width=w; c.height=h;
  const ctx=c.getContext("2d"); drawFn(ctx,w,h);
  const d=ctx.getImageData(0,0,w,h).data, pts=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++) if(d[(y*w+x)*4+3]>40) pts.push([x,y]);
  return pts;
}
function normalizeMask(pts,N){
  if(!pts.length)return null;
  let minX=1e9,minY=1e9,maxX=-1,maxY=-1;
  pts.forEach(([x,y])=>{minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);});
  const bw=Math.max(1,maxX-minX),bh=Math.max(1,maxY-minY),s=(N-8)/Math.max(bw,bh);
  const grid=new Set();
  pts.forEach(([x,y])=>{grid.add(Math.round(4+(x-minX)*s)+","+Math.round(4+(y-minY)*s));});
  return grid;
}
function dilate(grid){ const out=new Set();
  grid.forEach((k)=>{const [x,y]=k.split(",").map(Number);
    for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++)out.add((x+dx)+","+(y+dy));});
  return out; }
let letterTemplates=null;
function buildTemplates(){
  letterTemplates=BOARD_LETTERS.map((l)=>{
    const pts=maskOf((ctx,w,h)=>{ctx.font="800 180px 'Baloo Da 2',sans-serif";
      ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(l,w/2,h/2);},260,260);
    return {l,grid:normalizeMask(pts,64)};
  });
}
function recognizeLetter(){
  const c=$("#boardCanvas");
  const pts=maskOf((ctx,w,h)=>ctx.drawImage(c,0,0),c.width,c.height);
  const mine=normalizeMask(pts,64); if(!mine||mine.size<12)return null;
  if(!letterTemplates)buildTemplates();
  const mineD=dilate(mine); let best=null;
  for(const t of letterTemplates){
    if(!t.grid)continue;
    const tD=dilate(t.grid); let hit=0,prec=0;
    t.grid.forEach((k)=>{if(mineD.has(k))hit++;});
    mine.forEach((k)=>{if(tD.has(k))prec++;});
    const cov=hit/t.grid.size, pr=prec/mine.size;
    const f1=(cov+pr)?2*cov*pr/(cov+pr):0;
    if(!best||f1>best.f1)best={l:t.l,f1};
  }
  return best;
}
function convertLetter(){
  if(board.strokes===0)return;
  const res=recognizeLetter();
  const c=$("#boardCanvas"),ctx=c.getContext("2d");
  board.strokes=0; board.history=[];
  ctx.clearRect(0,0,c.width,c.height);
  if(!res)return;
  board.written.push(res.l);
  const strip=$("#boardStrip");
  strip.innerHTML="";
  board.written.forEach((l)=>{
    const s=document.createElement("button"); s.className="strip-letter"; s.textContent=l;
    s.addEventListener("click",()=>speak(l,"bn",[]));
    strip.appendChild(s);
  });
  speak(res.l,"bn",[]);
}

$("#boardBack").addEventListener("click",()=>openSubject("bangla"));
(function(){ const c=$("#boardCanvas");
  c.addEventListener("pointerdown",boardStart);
  c.addEventListener("pointermove",boardMove);
  c.addEventListener("pointerup",boardEnd);
  c.addEventListener("pointerleave",boardEnd);
  document.querySelectorAll(".color-btn").forEach((b)=>b.addEventListener("click",()=>{
    document.querySelectorAll(".color-btn").forEach((x)=>x.classList.remove("active"));
    b.classList.add("active"); board.color=b.dataset.color; board.erasing=false;
    $("#eraserBtn").classList.remove("active"); }));
  document.querySelectorAll(".size-btn").forEach((b)=>b.addEventListener("click",()=>{
    document.querySelectorAll(".size-btn").forEach((x)=>x.classList.remove("active"));
    b.classList.add("active"); board.size=+b.dataset.size; }));
  $("#eraserBtn").addEventListener("click",()=>{ board.erasing=!board.erasing;
    $("#eraserBtn").classList.toggle("active",board.erasing); });
  $("#clearBtn").addEventListener("click",()=>{ const cv=$("#boardCanvas");
    board.history.push(cv.toDataURL());
    cv.getContext("2d").clearRect(0,0,cv.width,cv.height); });
  $("#doneBtn").addEventListener("click",()=>{clearTimeout(board.idleTimer);convertLetter();});
  $("#undoBtn").addEventListener("click",()=>{ const prev=board.history.pop(); if(!prev)return;
    const cv=$("#boardCanvas"),ctx=cv.getContext("2d"),img=new Image();
    img.onload=()=>{ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0);}; img.src=prev; });
})();
renderHome();
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  let reloaded=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    if(reloaded) return; reloaded=true; location.reload();
  });
  navigator.serviceWorker.register("sw.js").then((r)=>r.update()).catch(()=>{});
}
