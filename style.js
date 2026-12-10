const CONTENT = {
  name: "Player Cran",           
  age: "32",                   
  nicknames: ["Crybaby", "Menace", "Professional Backseat Teaser", "Tite Champion"],
  signature: "YOUR FAVORITE TEAMMATE. ♡",
  musicOnByDefault: false,

  spawn: `Hey, you! Welcome to your birthday adventure!

You've been assigned a very important mission today.

Your objective? Explore this little world, collect your rewards, and enjoy your special day.

Warning: This adventure contains questionable humor, unexpected compliments, roasting of a certain player's aim (mine), and possible emotional damage.

Also, a certain word may appear more than once. You know the one.

Good luck, Player Cran!`,

  worlds: {
    val: { title: "THE BATTLEFIELD", game: "VALORANT", icon: "🎯",
      dialogue: `Welcome to the battlefield!

Where my aim is questionable, my panic is loud, and your commentary is free of charge.

Somehow, we keep coming back for another match.

Thank you for surviving the chaos, and for watching my back while you were at it.`,
      memories: [
        { t: "Aim Not Found", d: "Some players have crosshair placement. One of us has vibes, panic, and a very patient teammate." },
        { t: "The Human Alarm System", d: "Whenever things get scary, the loudest sound in the match isn't the game. It's me. Thank you for never muting me." },
        { t: "Backseat Commentary", d: "Free, unlimited, and unsolicited. You always have something to say about my gameplay, and somehow I'd miss it if you stopped." },
        { t: "Bodyguard Mode", d: "Under all the teasing, you're the one who looks out for me when things get dangerous. I noticed. I always notice." } ] },

    aion: { title: "THE FORGOTTEN KINGDOM", game: "AION 2", icon: "🏰",
      dialogue: `Welcome to the kingdom!

A place filled with adventures, endless grinding, learning as we go, and helping each other along the way.

You were still figuring things out yourself, and you still found ways to teach me.

May your drops be lucky and your adventures unforgettable.`,
      memories: [
        { t: "Learning Together", d: "Even when you're new to a game and still working things out, you somehow manage to explain things to me. That's not easy, and I appreciate it." },
        { t: "Guide Delivery Service", d: "Videos, guides, and websites arrive 'for fun.' We both know it's homework. Thank you for the homework." },
        { t: "The Endless Grind", d: "Farming, repeating, and doing it all again. It's always better with someone to complain to." },
        { t: "Boss Fights & Bad Decisions", d: "Whether we win or wipe, the fight is a little more fun with you around." } ] },

    gen: { title: "THE DREAMSCAPE", game: "GENSHIN IMPACT", icon: "🌸",
      dialogue: `Welcome, Traveler!

Not every adventure needs to be about defeating enemies or collecting treasures.

Sometimes, the best part is simply having someone to explore the world with, and someone to share the most random thoughts with along the way.`,
      memories: [
        { t: "Random Exploration", d: "No map, no plan, no clue. Just wandering around and talking about nothing. Honestly, my favorite way to play." },
        { t: "Nonsense Conversations", d: "Half of what we talk about makes no sense, and I wouldn't change a thing." },
        { t: "Hidden Chest: A Wish", d: "I wish you more calm days, more good luck, and more people who appreciate you exactly as you are." },
        { t: "A Little Appreciation", d: "Thank you for being easy to explore the world with, in-game and out of it." } ] }
  },

  badges: [
    { icon: "😭", t: "LEGENDARY CRYBABY", d: "For acting tough but getting emotional easily. Don't worry, it's secretly one of your best qualities." },
    { icon: "📣", t: "THE TITE CHRONICLES", d: "For saying one particular word so many times that it practically became his personality. The teammate has filed several official complaints and has her own theories about it. HAHAHA." },
    { icon: "🚨", t: "THE HUMAN ALARM SYSTEM", d: "For having a teammate who screams louder than the actual game whenever she panics. You've survived it every time." },
    { icon: "🎯", t: "AIM NOT FOUND", d: "For never letting me forget my questionable gameplay. The search party is still out." },
    { icon: "🎙", t: "PROFESSIONAL BACKSEAT TEASER", d: "For always having something to say about my gameplay. Commentary is free, and it never stops." },
    { icon: "🛡", t: "THE UNOFFICIAL GUIDE & BODYGUARD", d: "For protecting one teammate from danger while sending her homework disguised as helpful gaming resources." },
    { icon: "🧠", t: "TEACHER IN TRAINING", d: "For finding ways to teach me even when you're still learning the game yourself." },
    { icon: "🌀", t: "NONSENSE CONVERSATION CERTIFIED", d: "For turning random thoughts and jokes that make no sense into some of my favorite conversations." },
    { icon: "🍬", t: "SECRETLY SWEET", d: "Acts tough. Is not tough. Please don't tell anyone, it's our secret." },
    { icon: "🎂", t: "SURVIVED ANOTHER YEAR", d: "Congratulations! Another level unlocked. Difficulty is still set to Chaos." },
    { icon: "💜", t: "FRIENDSHIP ACHIEVEMENT", d: "One unexpected online encounter turned into something worth appreciating." }
  ],

  chests: [
    { icon: "🧪", t: "GOOD LUCK POTION", d: "May life give you more wins than losses, and may your drops finally be ridiculous." },
    { icon: "💎", t: "HAPPINESS CRYSTAL", d: "A little reminder that you deserve good things, and the people who appreciate you for exactly who you are." },
    { icon: "🛡", t: "PROTECTION CHARM", d: "For the days when everything feels a little too difficult. You don't have to be strong all the time." },
    { icon: "📜", t: "TRANSLATION SCROLL", d: "Not everyone will understand your humor the way you mean it. You don't have to change who you are. Just remember that words carry further than we expect, and a little extra care goes a long way." },
    { icon: "🍬", t: "INFINITE CANDY", d: "Because growing older doesn't mean you have to stop being childish. Keep the silly side." },
    { icon: "👑", t: "LEGENDARY ITEM", d: "You are important, and you are appreciated more than you probably realize. Looks and personality included." }
  ],

  gardenIntro: `Congratulations, Player Cran!

You've completed your adventure.

But wait... there's one last message waiting for you.`,

  letterTitle: "BEFORE YOU END THIS ADVENTURE...",

  

letter: [
    "Happy birthday!",
    "I don't really know where to start, but I just want to say that I'm really glad I got to know you.",
    "It's funny how we became friends and ended up spending so much time playing games together. From Valorant to AION 2 and Genshin, we've had our fair share of random moments, chaos, and probably too much teasing. Even though we've never met in person or taken pictures together, I'm still happy that I got to make these memories with you.",
    "One thing I really appreciate about you is how you help me whenever I need it. You tease me a lot about my gameplay, especially when I start panicking and screaming, but you also protect me in-game and help me understand things. I find it really sweet that even when you're still new to a game, you still try to find ways to teach me. Sometimes you even send me videos and websites so I can learn. You might think those are just small things, but I do appreciate them.",
    "I also enjoy how random our conversations are. We don't always have to talk about something important. Sometimes we just say the most random things, make stupid jokes, and somehow keep the conversation going. And of course, I can never forget how often you say \"tite.\" I honestly don't know how that word became such a big part of our friendship, but now I can't help teasing you about it. HAHAHA.",
    "But seriously, there's something I want you to know.",
    "I hope you realize how important you are. I hope you learn to see the good things about yourself because you really do have a lot going for you. You have the looks, the personality, and your own way of making people laugh. I know you like joking around, but sometimes people might not understand your jokes the way you mean them. I hope you don't let those moments make you think less of yourself. Just remember to be mindful of how your words might affect others, too.",
    "You don't have to be funny all the time or act like nothing bothers you. You can be soft, emotional, tired, or even have days when you don't feel like talking. You don't always have to pretend to be okay. I hope you know that you are still worth appreciating even on days when you're not at your best.",
    "For this new chapter of your life, I wish you good health, happiness, success, and more reasons to smile. I hope you get the things you've been working hard for, and I hope life gives you more good days than bad ones. I also hope you meet people who appreciate you, understand your humor, and remind you how much you matter.",
    "Thank you for being someone I can play games with, laugh with, and share random conversations with. Thank you for helping me, looking out for me, and putting up with me even when I'm being loud or making questionable decisions in-game.",
    "I'm happy that our paths crossed, and I hope we get to make more memories together. We still have a lot of games to play, things to learn, and probably a lot more arguments about my gameplay. So please don't think you're getting rid of me anytime soon.",
    "And please, don't cry too much after reading this. I know you're a crybaby, but let's not make that your birthday achievement. HAHAHA.",
    "Happy birthday again! I hope you enjoy your day. Always take care of yourself, and never forget that you're important.",
    "I'm really glad you're here.",
],

  ending: {
    title: "QUEST COMPLETED!",
    l1: "Thank you for being part of this little adventure.",
    l2: "Until our next adventure, Player Cran.",
    bday: "Happy Birthday! ♡"
  }
};


const $ = s => document.querySelector(s);
const stage = $('#stage');
const state = { seen: new Set(), music: false, tw: null };

const LOCS = [
  { id: "spawn", name: "SPAWN POINT", icon: "🏡", x: 50, y: 88, theme: "spawn" },
  { id: "val", name: "THE BATTLEFIELD", icon: "🎯", x: 20, y: 66, theme: "val" },
  { id: "aion", name: "FORGOTTEN KINGDOM", icon: "🏰", x: 78, y: 62, theme: "aion" },
  { id: "gen", name: "THE DREAMSCAPE", icon: "🌸", x: 24, y: 38, theme: "gen" },
  { id: "hall", name: "HALL OF FAME", icon: "🏆", x: 76, y: 36, theme: "hall" },
  { id: "treasure", name: "TREASURE ROOM", icon: "🧰", x: 50, y: 52, theme: "treasure" },
  { id: "garden", name: "SECRET GARDEN", icon: "🌙", x: 50, y: 14, theme: "garden" }
];
const FIRST6 = LOCS.slice(0, 6);

function sprite(rows, pal, sc) {
  const c = document.createElement('canvas'); c.className = 'spr';
  c.width = rows[0].length * sc; c.height = rows.length * sc;
  const g = c.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(x * sc, y * sc, sc, sc); } }));
  return c;
}
const HERO = ["..hhhh..", ".hhhhhh.", ".ssssss.", ".sesses.", ".ssssss.", "..bbbb..", ".bbbbbb.", "sbbbbbbs", "..l..l..", ".ll..ll."];
const HPAL = { h: "#8b6fe0", s: "#f5cfa0", e: "#2a2150", b: "#ff9ec7", l: "#3a2f6a" };
const HOUSE = ["...rrrr...", "..rrrrrr..", ".rrrrrrrr.", "rrrrrrrrrr", ".wwwwwwww.", ".wwwddwww.", ".wwwddwww."];
const SPAL = { r: "#c0306f", w: "#fff3dc", d: "#6b4a2a" };
const heroEl = sc => sprite(HERO, HPAL, sc);

function show(html, theme, after) {
  clearInterval(state.tw);
  stage.classList.add('out');
  setTimeout(() => {
    stage.className = 'scene out t-' + theme;
    stage.innerHTML = html; stage.scrollTop = 0;
    document.body.classList.contains('edit') && setEditable(true);
    fx.theme = theme;
    requestAnimationFrame(() => stage.classList.remove('out'));
    after && after();
  }, 350);
  $('#hud').hidden = (theme === 'title');
  updateProg();
}
function typewriter(id, text, done) {
  const el = $('#' + id); el.textContent = ''; let i = 0;
  const box = el.parentElement;
  const finish = () => { clearInterval(state.tw); el.textContent = text; box.classList.add('cur'); done && done(); };
  state.tw = setInterval(() => { el.textContent += text[i++]; if (i >= text.length) finish(); }, 22);
  box.onclick = () => { if (i < text.length) { i = text.length; finish(); } };
}
const dlg = (npc, id) => `<div class="dlg"><b>${npc}</b><span id="${id}" data-e></span></div>`;
const backBtn = `<div class="row"><button class="pbtn" onclick="toMap()">◀ RETURN TO MAP</button></div>`;
function modal(t, d) { $('#mTitle').textContent = t; $('#mText').textContent = d; $('#modal').hidden = false; }
$('#mClose').onclick = () => $('#modal').hidden = true;
function updateProg() {
  const n = FIRST6.filter(l => state.seen.has(l.id)).length;
  $('#progTxt').textContent = n + '/6'; $('#progBar').style.width = (n / 6 * 100) + '%';
}
function setEditable(on) { stage.querySelectorAll('[data-e]').forEach(e => e.contentEditable = on); }
$('#editBtn').onclick = () => { const on = document.body.classList.toggle('edit'); setEditable(on); };

function title() {
  show(`<div style="height:6vh"></div>
    <div id="heroSlot" style="display:flex;gap:20px;justify-content:center;align-items:flex-end"></div>
    <h1>PLAYER CRAN:<br>THE BIRTHDAY QUEST</h1>
    <p class="sub">One more year. Another adventure. Countless memories.</p>
    <div class="quest"><span class="tag">A NEW QUEST HAS APPEARED!</span>
      <b>Quest:</b> Celebrate ${CONTENT.name}<br><b>Difficulty:</b> Emotional Damage<br><b>Reward:</b> A Birthday Surprise
      <div id="qd" hidden style="margin-top:10px;border-top:2px dashed #8b6fe0;padding-top:10px">Explore 6 locations, open chests, unlock badges, then find the Secret Garden. Age to unlock: ${CONTENT.age}. Estimated time: 10 minutes and one tissue.</div></div>
    <div class="row"><button class="pbtn" id="go">▶ START ADVENTURE</button><button class="pbtn" id="qb">QUEST DETAILS</button></div>`, 'title', () => {
    const s = $('#heroSlot'); s.append(heroEl(8), sprite(HOUSE, SPAL, 9));
    $('#go').onclick = () => { startMusicOnce(); wipe(() => scene('spawn')); };
    $('#qb').onclick = () => $('#qd').hidden = !$('#qd').hidden;
  });
}
function wipe(cb) { // pixel transition
  const w = document.createElement('div');
  w.style.cssText = 'position:fixed;inset:0;z-index:30;background:#0d1033;clip-path:circle(0% at 50% 50%);transition:clip-path .5s steps(8)';
  document.body.append(w); requestAnimationFrame(() => w.style.clipPath = 'circle(100% at 50% 50%)');
  setTimeout(() => { cb(); setTimeout(() => { w.style.opacity = 0; w.style.transition = 'opacity .4s'; setTimeout(() => w.remove(), 400); }, 400); }, 550);
}
function toMap() {
  show(`<h2>ADVENTURE MAP</h2><p class="sub">Tap a location to explore. Secret Garden unlocks after the other six.</p>
  <div class="map">${LOCS.map(l => {
    const lock = l.id === 'garden' && !FIRST6.every(f => state.seen.has(f.id));
    const cls = lock ? 'lock' : state.seen.has(l.id) ? 'done' : 'todo';
    return `<button class="node ${cls}" style="left:${l.x}%;top:${l.y}%" data-id="${l.id}"><em>${lock ? '🔒' : l.icon}</em>${l.name}</button>`;
  }).join('')}</div>`, 'map', () => {
    document.querySelectorAll('.node').forEach(n => n.onclick = () => {
      if (n.classList.contains('lock')) return modal('LOCKED', 'Finish the other six locations first, Player!');
      scene(n.dataset.id);
    });
  });
}
$('#homeBtn').onclick = toMap;

function scene(id) {
  const L = LOCS.find(l => l.id === id); state.seen.add(id);
  const W = CONTENT.worlds[id];
  if (id === 'spawn') return show(`<h2>SPAWN POINT</h2><div id="hs" style="text-align:center"></div>${dlg('NPC GUIDE', 'tw')}
    <div class="row"><button class="pbtn" onclick="toMap()">CONTINUE ▶</button></div>`, 'spawn',
    () => { $('#hs').append(heroEl(8)); typewriter('tw', CONTENT.spawn); });
  if (W) return show(`<h2>${W.icon} ${W.title}</h2><p class="sub">${W.game}</p>${dlg('NPC', 'tw')}
    <div class="grid">${W.memories.map(m => `<div class="card"><h4 data-e>${m.t}</h4><span data-e>${m.d}</span></div>`).join('')}</div>${backBtn}`,
    L.theme, () => typewriter('tw', W.dialogue));
  if (id === 'hall') return show(`<h2>🏆 HALL OF FAME</h2><p class="sub">Tap a badge to unlock it.</p>
    <div class="grid">${CONTENT.badges.map((b, i) => `<div class="card badge locked" data-i="${i}" tabindex="0"><span class="ico">${b.icon}</span><h4 data-e>${b.t}</h4></div>`).join('')}</div>${backBtn}`,
    'hall', () => document.querySelectorAll('.badge').forEach(el => el.onclick = () => {
      const b = CONTENT.badges[el.dataset.i]; el.classList.remove('locked'); el.classList.add('pop');
      setTimeout(() => el.classList.remove('pop'), 700);
      modal('ACHIEVEMENT UNLOCKED: ' + b.t, b.d);
    }));
  if (id === 'treasure') return show(`<h2>🧰 THE TREASURE ROOM</h2><p class="sub">Open every chest.</p>
    <div class="grid">${CONTENT.chests.map((c, i) => `<div class="card chest" data-i="${i}" tabindex="0"><span class="ico">📦</span><h4 data-e>${c.t}</h4><p hidden data-e>${c.d}</p></div>`).join('')}</div>${backBtn}`,
    'treasure', () => document.querySelectorAll('.chest').forEach(el => el.onclick = () => {
      if (el.classList.contains('open')) return;
      const c = CONTENT.chests[el.dataset.i]; el.classList.add('open');
      el.querySelector('.ico').textContent = c.icon; el.querySelector('p').hidden = false;
    }));
  if (id === 'garden') return show(`<div class="moon"></div><h2>🌙 THE SECRET GARDEN</h2>${dlg('???', 'tw')}
    <div id="mb" style="text-align:center" hidden><button class="mailbox" id="mail" aria-label="Open mailbox">📮</button><p class="sub">Tap the glowing mailbox</p></div>`,
    'garden', () => { typewriter('tw', CONTENT.gardenIntro, () => $('#mb').hidden = false);
      $('#mail').onclick = () => { $('#mb').innerHTML = '<div class="envelope">💌</div>'; setTimeout(letter, 1100); }; });
}
function letter() {
  const paras = CONTENT.letter.map(p => p.startsWith('@@') ? `<p class="ach" data-e>${p.slice(2)}</p>` : `<p data-e>${p}</p>`).join('');
  show(`<article class="letter"><h2 data-e>${CONTENT.letterTitle}</h2>${paras}<p class="sig" data-e>${CONTENT.signature}</p></article>
    <div class="row"><button class="pbtn" id="fin">FINISH QUEST ▶</button></div>`, 'garden', () => $('#fin').onclick = ending);
}
function ending() {
  const E = CONTENT.ending;
  show(`<div style="height:8vh"></div><h1 data-e>${E.title}</h1><p class="sub" style="color:#3a2f55" data-e>${E.l1}</p>
    <p class="sub" style="color:#3a2f55" data-e>${E.l2}</p><div class="sub big" data-e>${E.bday}</div>
    <div class="row"><button class="pbtn" id="menu">RETURN TO MAIN MENU</button></div>`, 'end',
    () => $('#menu').onclick = () => { state.seen.clear(); title(); });
}

const cv = $('#fx'), g = cv.getContext('2d');
const fx = { theme: 'title', p: [] };
function resize() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener('resize', resize); resize();
for (let i = 0; i < 70; i++) fx.p.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + 1, s: Math.random() * .0006 + .0001, t: Math.random() * 6 });
(function loop(t) {
  g.clearRect(0, 0, cv.width, cv.height);
  const day = ['gen', 'end'].includes(fx.theme), flies = ['garden', 'spawn', 'aion', 'map'].includes(fx.theme);
  fx.p.forEach((p, i) => {
    p.y -= p.s; p.x += Math.sin(t / 900 + p.t) * .0004; if (p.y < 0) p.y = 1;
    const a = .4 + .6 * Math.abs(Math.sin(t / 700 + p.t));
    g.globalAlpha = a;
    g.fillStyle = day ? '#ffd0e8' : (flies && i % 2 ? '#ffe86b' : '#ffffff');
    const s = day || (flies && i % 2) ? p.r + 1 : p.r;
    g.fillRect(Math.round(p.x * cv.width), Math.round(p.y * cv.height), s, s);
  });
  requestAnimationFrame(loop);
})(0);

let ac, mt, step = 0;
const NOTES = [262, 330, 392, 330, 294, 349, 440, 349, 262, 330, 392, 523, 392, 330, 294, 247];
function tick() {
  const o = ac.createOscillator(), v = ac.createGain();
  o.type = 'square'; o.frequency.value = NOTES[step++ % NOTES.length];
  v.gain.setValueAtTime(.04, ac.currentTime); v.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + .3);
  o.connect(v); v.connect(ac.destination); o.start(); o.stop(ac.currentTime + .3);
}
function setMusic(on) {
  state.music = on; $('#musicBtn').textContent = on ? '♪ ON' : '♪ OFF';
  if (on) { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); mt = setInterval(tick, 340); } else clearInterval(mt);
}
$('#musicBtn').onclick = () => setMusic(!state.music);
let musicStarted = false;
function startMusicOnce() { if (!musicStarted) { musicStarted = true; setMusic(true); } }

title();