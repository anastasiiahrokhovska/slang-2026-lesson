const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const XP = { vibes: 0, reply: 0, read: 0, pairs: 0, sort: 0 }, XP_MAX = 45;
const LEVELS = [[0, '🧍 NPC'], [10, '🎬 Side character'], [20, '✨ Main character'], [30, '💅 Slay'], [40, '👑 Icon']];
function setXP(k, v) {
  if (!k) return; XP[k] = v;
  const tot = Object.values(XP).reduce((a, b) => a + b, 0);
  $('#xpTxt').textContent = tot + '/' + XP_MAX; $('#meterFill').style.width = (tot / XP_MAX * 100) + '%';
  $('#lvl').textContent = LEVELS.filter(l => tot >= l[0]).pop()[1];
}
function burst() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const em = ['✨', '💖', '🎉', '💅', '🔥', '👑'];
  for (let i = 0; i < 26; i++) {
    const s = el('span', 'conf', em[i % em.length]); const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 260;
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d - 60 + 'px'); s.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
    document.body.appendChild(s); setTimeout(() => s.remove(), 1500);
  }
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- 1. warm-up ---------- */
const poster = [
  ['living rent-free in my head', 'не виходить з голови', '9:41 AM'],
  ['be so for real', 'та ти серйозно?', '9:41 AM'],
  ['clock it', 'помітити, розкусити', '9:41 AM'],
  ['nonchalant', 'незворушний, невимушено-спокійний', '9:41 AM'],
  ['soft launch', 'ненав’язливо показати щось нове, напр. стосунки', '9:41 AM'],
  ['gagged', 'в шоці, мову відібрало', '9:41 AM'],
  ['it’s giving flop', 'це виглядає як провал', '9:41 AM'],
  ['AI slop', 'сміттєвий контент, створений ШІ', '9:41 AM'],
  ['ate', 'зробити щось ідеально, «рознести»', '9:41 AM'],
  ['delulu', 'людина, що живе в ілюзіях', '9:41 AM']
];
(function warmup() {
  const box = $('#notifs'); const cnt = $('#knowCount');
  poster.forEach(([w, uk, t]) => {
    const n = el('div', 'notif');
    n.innerHTML = `<span class="tt" aria-hidden="true">♪</span><div class="nt"><b>${w}</b><span class="uk2">${uk}</span></div><time>${t}</time>`;
    const know = el('button', 'know', '✓'); know.type = 'button'; know.setAttribute('aria-label', 'I knew this word');
    n.appendChild(know);
    n.addEventListener('click', e => { if (e.target === know) return; n.classList.toggle('open'); });
    know.addEventListener('click', () => { n.classList.toggle('known'); cnt.textContent = box.querySelectorAll('.known').length; });
    box.appendChild(n);
  });
  const qs = [
    'Do you use English slang? Where did you learn it?',
    'Which word from the list is already living rent-free in your head?',
    'What is the newest English word you learned from TikTok or Instagram?',
    'Is slang good or bad for a language? Why?',
    'Which Ukrainian slang word would be the hardest to explain to a foreigner?',
    'Have you ever used a slang word in the wrong situation? What happened?',
    'Which app do you spend the most time on? Are you terminally online?',
    'What would your FYP say about you?',
    'What is something that is mid but everyone loves?',
    'Older people say young people talk strangely. Are they right?'
  ];
  const pk = $('#picker'), qb = $('#qbox');
  qs.forEach((q, i) => {
    const b = el('button', null, i + 1); b.type = 'button';
    b.addEventListener('click', () => { b.classList.add('used'); qb.innerHTML = `<span class="hand">question ${i + 1}</span>${q}`; });
    pk.appendChild(b);
  });
})();

/* ---------- 2. vocabulary ---------- */
const groups = [
  { t: '😮 Reactions', pics: ['gagged.jpg', 'laugh.jpg'], alt: ['A woman covering her mouth in shock', 'Two friends laughing very hard'], w: [
    ['gagged', 'в шоці, мову відібрало', 'When she walked in, I was literally gagged.'],
    ['I’m screaming / I’m dead', 'я помираю (від сміху)', 'That meme?! I’m screaming.'],
    ['be so for real', 'та ти серйозно?', 'Be so for real, you paid 200 dollars for that?'],
    ['ate (and left no crumbs)', 'зробити щось ідеально, «рознести»', 'She ate that performance and left no crumbs.'],
    ['slay', 'виглядати чи виступити круто', 'You slayed that presentation.'],
    ['crash out', 'зірватися, втратити контроль через емоції', 'I’m about to crash out over this group project.'],
    ['spill the tea', 'розповісти плітки', 'Okay, spill the tea. What happened at the party?']
  ]},
  { t: '💅 Vibes and style', pics: ['shades.jpg', 'beats.jpg'], alt: ['A woman in big sunglasses and gold rings', 'A smiling woman listening to music'], w: [
    ['it’s giving…', 'це дає вайб…; виглядає як…', 'That outfit is giving old money. This plan is giving flop.'],
    ['main character energy', 'впевнена, яскрава поведінка «головної героїні»', 'She walked in with her coffee and main character energy.'],
    ['aura farming', 'свідомо «качати ауру», створювати крутий імідж', 'He’s aura farming with that slow-motion walk.'],
    ['baddie', 'впевнена, стильна дівчина з характером', 'She’s a total baddie: great style, zero stress.'],
    ['mid', 'посередній, нічим не видатний', 'The movie was mid. I expected more.'],
    ['nonchalant', 'незворушний, невимушено-спокійний', 'She was so nonchalant about the exam.'],
    ['clock it', 'помітити, розкусити (брехню чи секрет)', 'I clocked that he was lying immediately.']
  ]},
  { t: '📱 Online life', pics: ['cjbed.jpg', 'charging.jpg'], alt: ['A game character scrolling TikTok instead of studying', 'A game character lying down charging her phone'], w: [
    ['FYP (For You Page)', 'головна стрічка рекомендацій у TikTok', 'My FYP knows me better than my friends do.'],
    ['AI slop', 'низькоякісний «сміттєвий» контент від ШІ', 'My feed is 90% AI slop now.'],
    ['brain rot', '«гниття мозку»: безглуздий контент, якого забагато', 'Three hours of videos? That’s pure brain rot.'],
    ['doomscrolling', 'безкінечне гортання тривожних новин', 'I was doomscrolling at 2 a.m. again.'],
    ['rage bait', 'контент, що навмисно злить людей заради переглядів', 'That video is rage bait. Don’t comment.'],
    ['terminally online', 'живе в інтернеті, постійно онлайн', 'He’s terminally online. He knows every meme.'],
    ['lore', 'передісторія; дивні чи цікаві факти про людину', 'Wait, you lived in three countries? That’s actual lore.'],
    ['parasocial', 'однобічний «зв’язок» з блогером чи зіркою', 'I cried when she quit YouTube. It’s so parasocial.']
  ]},
  { t: '💔 People and feelings', pics: ['pout.jpg', 'gum.jpg'], alt: ['A girl blowing a kiss to the camera', 'A close-up of a pink bubble gum bubble'], w: [
    ['situationship', 'стосунки без чіткого статусу', 'We’re not dating. It’s a situationship.'],
    ['soft launch', 'ненав’язливо показати щось нове, напр. стосунки', 'She soft-launched her boyfriend with a photo of two coffees.'],
    ['the ick', 'раптова відраза до людини, яка подобалась', 'He chewed so loudly. Instant ick.'],
    ['red flag / beige flag', 'тривожна ознака / дивна, але нешкідлива риса', 'He never replies = red flag. He alphabetises his books = beige flag.'],
    ['ghosting', 'раптово зникнути без пояснень', 'He ghosted me after our third date.'],
    ['rizz', 'харизма, вміння фліртувати', 'He’s got serious rizz.'],
    ['delulu', 'живе в ілюзіях', 'She thinks he’ll text back? She’s so delulu.'],
    ['living rent-free (in my head)', 'не виходить з голови', 'That song is living rent-free in my head.']
  ]},
  { t: '💸 Daily life', pics: ['cjcoins.jpg', 'yellow.jpg'], alt: ['A game character counting coins at a table', 'A girl in a yellow t-shirt taking a selfie'], w: [
    ['cooked', '«приїхали»: у великій халепі', 'I haven’t studied at all. I’m cooked.'],
    ['lock in', 'зібратися й максимально зосередитися', 'Time to lock in for finals.'],
    ['touch grass', 'вийди з інтернету, подихай повітрям', 'You’ve been online for 8 hours. Go touch grass.'],
    ['side quest', 'побічна пригода, невеличка несподівана справа', 'I only wanted milk, but it turned into a side quest.'],
    ['canon event', 'неминуча подія, через яку проходять усі', 'Getting lost on your first day is a canon event.'],
    ['girl dinner', '«вечеря» з того, що знайшлося вдома: перекуси', 'Cheese, grapes and crackers. It’s girl dinner.'],
    ['performative', 'напоказ, заради іміджу', 'Reading a book on the metro for the photo? Performative.'],
    ['no cap', 'без брехні, чесно', 'No cap, that was the best pizza of my life.']
  ]}
];
(function vocab() {
  const root = $('#groups');
  groups.forEach(g => {
    const sec = el('div', 'group');
    const pics = el('div', 'pics');
    g.pics.forEach((p, i) => { const f = el('div', 'photo'); f.innerHTML = `<img src="img/${p}" alt="${g.alt[i]}">`; pics.appendChild(f); });
    const right = el('div');
    right.appendChild(el('h3', null, g.t));
    const ul = el('ul', 'words');
    g.w.forEach(([w, uk, ex]) => {
      const li = el('li', null, `<b class="term">${w}</b> <span class="uk">— ${uk}</span><span class="ex">“${ex}”</span>`);
      li.addEventListener('click', () => li.classList.toggle('show'));
      ul.appendChild(li);
    });
    right.appendChild(ul);
    sec.append(pics, right); root.appendChild(sec);
  });
  const t = $('#toggleUk');
  t.addEventListener('click', () => {
    const h = document.body.classList.toggle('hide-uk');
    t.textContent = h ? '👀 Show translations' : '🙈 Hide translations';
    if (!h) document.querySelectorAll('.words li.show').forEach(l => l.classList.remove('show'));
  });
})();

/* ---------- generic quiz ---------- */
function makeQuiz(listSel, scoreSel, items, { image = false, name } = {}) {
  const list = $(listSel), bar = $(scoreSel);
  let score = 0, done = 0;
  const sc = el('span'); const rs = el('button', 'btn ghost', '↺ Try again'); rs.type = 'button';
  bar.append(sc, rs);
  const upd = () => { sc.textContent = `Score: ${score} / ${items.length}` + (done === items.length ? (score === items.length ? '  🎉' : '  ✨') : ''); setXP(name, score); if (done === items.length && score === items.length) burst(); };
  function render() {
    score = 0; done = 0; list.innerHTML = ''; upd();
    items.forEach((it, i) => {
      const card = el('div', 'q' + (image ? ' img' : ''));
      if (image) { const ph = el('div', 'ph'); ph.innerHTML = `<img src="img/${it.img}" alt="${it.alt || ''}">`; card.appendChild(ph); }
      else if (!it.chat) card.appendChild(el('span', 'n', i + 1));
      const body = el('div');
      body.appendChild(it.chat ? el('div', 'bubble', it.q) : el('p', 'txt', it.q));
      const opts = el('div', 'opts'); const fb = el('p', 'fb');
      shuffle(it.o).forEach(o => {
        const b = el('button', 'opt', o); b.type = 'button';
        b.addEventListener('click', () => {
          opts.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.textContent === it.a) x.classList.add('ok'); });
          done++;
          if (o === it.a) { score++; fb.textContent = '✓ ' + (it.f || ''); } else { b.classList.add('no'); fb.textContent = '✗ ' + (it.f || ''); }
          upd();
        });
        opts.appendChild(b);
      });
      body.append(opts, fb); card.appendChild(body); list.appendChild(card);
    });
  }
  rs.addEventListener('click', render); render();
}

/* ---------- 3. match the vibe ---------- */
makeQuiz('#vibesQ', '#vibesS', [
  { img: 'gagged.jpg', alt: 'A woman covering her mouth in shock', q: '', o: ['gagged', 'ate', 'clocked'], a: 'gagged', f: 'gagged = в шоці, мову відібрало' },
  { img: 'laugh.jpg', alt: 'Two friends laughing', q: '', o: ['I’m dead', 'I’m cooked', 'I’m gagged'], a: 'I’m dead', f: 'I’m dead = я помираю від сміху' },
  { img: 'cjbed.jpg', alt: 'A game character scrolling TikTok instead of studying', q: '', o: ['doomscrolling', 'touching grass', 'soft launching'], a: 'doomscrolling', f: 'doomscrolling = безкінечне гортання стрічки' },
  { img: 'cjcoins.jpg', alt: 'A game character counting his last coins', q: '', o: ['cooked', 'slay', 'the ick'], a: 'cooked', f: 'cooked = у великій халепі (тут: без грошей)' },
  { img: 'charging.jpg', alt: 'A game character lying down charging her phone', q: '', o: ['terminally online', 'touch grass', 'girl dinner'], a: 'terminally online', f: 'terminally online = завжди в інтернеті' },
  { img: 'noodles.jpg', alt: 'A person in a sheet mask eating noodles in sunglasses', q: '', o: ['nonchalant', 'gagged', 'delulu'], a: 'nonchalant', f: 'nonchalant = незворушний, спокійний' },
  { img: 'yellow.jpg', alt: 'A girl in a yellow t-shirt that says smile now, figure it out later', q: '', o: ['delulu', 'rage bait', 'brain rot'], a: 'delulu', f: 'delulu = живе в ілюзіях: «усміхнись зараз, розберешся потім»' },
  { img: 'news.jpg', alt: 'A woman in hair rollers reading a newspaper with a shocked face', q: '', o: ['spill the tea', 'lock in', 'touch grass'], a: 'spill the tea', f: 'spill the tea = розповісти плітки' },
  { img: 'shades.jpg', alt: 'A woman in big sunglasses and gold rings', q: '', o: ['baddie', 'mid', 'cooked'], a: 'baddie', f: 'baddie = впевнена, стильна дівчина' },
  { img: 'beats.jpg', alt: 'A smiling woman with headphones', q: '', o: ['main character energy', 'the ick', 'rage bait'], a: 'main character energy', f: 'main character energy = вайб «головної героїні»' }
], { image: true, name: 'vibes' });

/* ---------- 4. reply like a friend ---------- */
makeQuiz('#replyQ', '#replyS', [
  { chat: 1, q: 'I forgot my wallet and my phone is on 2%.', o: ['Bro, you’re cooked.', 'Bro, you’re slaying.', 'Bro, that’s the ick.'], a: 'Bro, you’re cooked.', f: 'cooked = у великій халепі' },
  { chat: 1, q: 'My essay is due in two hours and I haven’t started.', o: ['Okay, time to lock in. I’ll help you.', 'Okay, time to ghost. I’ll help you.', 'Okay, time to spill the tea. I’ll help you.'], a: 'Okay, time to lock in. I’ll help you.', f: 'lock in = зосередитися' },
  { chat: 1, q: 'He texted me “hey” after three weeks of silence 🙄', o: ['Not him coming back after ghosting you! Red flag.', 'Not him coming back with so much rizz! Beige flag.', 'Not him coming back with main character energy! Mid.'], a: 'Not him coming back after ghosting you! Red flag.', f: 'ghosting + red flag = зникнув без пояснень, тривожний знак' },
  { chat: 1, q: 'I scrolled for four hours straight last night.', o: ['Girl, go touch grass.', 'Girl, that’s so canon.', 'Girl, you ate.'], a: 'Girl, go touch grass.', f: 'touch grass = вийди з інтернету' },
  { chat: 1, q: 'Her presentation was incredible! Everyone clapped.', o: ['She really ate and left no crumbs.', 'She really crashed out and left no crumbs.', 'She really ghosted and left no crumbs.'], a: 'She really ate and left no crumbs.', f: 'ate = зробити ідеально' },
  { chat: 1, q: 'The new season is… fine. Nothing special.', o: ['Yeah, honestly it’s mid.', 'Yeah, honestly it’s delulu.', 'Yeah, honestly it’s gagged.'], a: 'Yeah, honestly it’s mid.', f: 'mid = посередній' },
  { chat: 1, q: 'I think he likes me. He liked one of my photos 😍', o: ['Girl, you’re delulu.', 'Girl, you’re nonchalant.', 'Girl, you’re brain rot.'], a: 'Girl, you’re delulu.', f: 'delulu = живеш в ілюзіях' },
  { chat: 1, q: 'That song has been stuck in my head for a week!', o: ['Same! It’s living rent-free in my head.', 'Same! It’s giving rage bait in my head.', 'Same! It’s terminally cooked in my head.'], a: 'Same! It’s living rent-free in my head.', f: 'living rent-free = не виходить з голови' }
], { name: 'reply' });

/* ---------- 5. reading ---------- */
const tfn = ['True', 'False', 'Not stated'];
makeQuiz('#readQ', '#readS', [
  { q: 'Maya spent about two hours on TikTok.', o: tfn, a: 'True', f: '“Two hours later I was still doomscrolling.”' },
  { q: 'Her FYP was full of useful study videos.', o: tfn, a: 'False', f: 'It was full of AI slop.' },
  { q: 'Dana believed that Maya was studying.', o: tfn, a: 'False', f: 'She clocked the lie immediately.' },
  { q: 'Dana invited Maya to meet at a café.', o: tfn, a: 'True', f: '“Meet me at the café.”' },
  { q: 'Dana’s situationship ended with a big argument at a party.', o: tfn, a: 'False', f: 'He ghosted her for a week.' },
  { q: 'The guy posted his new girlfriend on Instagram.', o: tfn, a: 'True', f: 'He soft-launched her on Instagram.' },
  { q: 'Dana ordered a matcha latte.', o: tfn, a: 'Not stated', f: 'The text only says “her latte”.' },
  { q: 'Maya’s exam was on Sunday.', o: tfn, a: 'False', f: 'The exam was on Monday.' },
  { q: 'Maya studied from 8 p.m. until midnight.', o: tfn, a: 'True', f: '“I locked in at 8 p.m. and finished at midnight.”' }
], { name: 'read' });

/* ---------- 6. pairs ---------- */
(function pairs() {
  const data = [
    ['clock it', 'помітити, розкусити'], ['nonchalant', 'незворушний'], ['soft launch', 'ненав’язливо показати нове'],
    ['gagged', 'в шоці'], ['AI slop', 'сміттєвий контент від ШІ'], ['ate', 'зробити ідеально'],
    ['delulu', 'живе в ілюзіях'], ['situationship', 'стосунки без статусу'], ['touch grass', 'вийди з інтернету'], ['side quest', 'побічна пригода']
  ];
  const box = $('#pairsBox'), bar = $('#pairsS');
  const sc = el('span'); const rs = el('button', 'btn ghost', '↺ Try again'); rs.type = 'button'; bar.append(sc, rs);
  let sel = null, found = 0, tries = 0;
  function render() {
    box.innerHTML = ''; found = 0; tries = 0; sel = null;
    const L = el('div', 'col'), R = el('div', 'col');
    const mk = (text, key, side) => { const b = el('button', 'pb', text); b.type = 'button'; b.dataset.k = key; b.dataset.s = side; b.addEventListener('click', () => pick(b)); return b; };
    shuffle(data.map((d, i) => i)).forEach(i => L.appendChild(mk(data[i][0], i, 'l')));
    shuffle(data.map((d, i) => i)).forEach(i => R.appendChild(mk(data[i][1], i, 'r')));
    box.append(L, R); upd();
  }
  const upd = () => { sc.textContent = `Matched: ${found} / ${data.length}  ·  Attempts: ${tries}` + (found === data.length ? '  🎉' : ''); setXP('pairs', found); if (found === data.length) burst(); };
  function pick(b) {
    if (b.classList.contains('done')) return;
    if (!sel) { sel = b; b.classList.add('sel'); return; }
    if (sel === b) { b.classList.remove('sel'); sel = null; return; }
    if (sel.dataset.s === b.dataset.s) { sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    tries++;
    if (sel.dataset.k === b.dataset.k) { sel.className = 'pb done'; b.className = 'pb done'; found++; }
    else { const a = sel; a.classList.remove('sel'); a.classList.add('bad'); b.classList.add('bad'); setTimeout(() => { a.classList.remove('bad'); b.classList.remove('bad'); }, 600); }
    sel = null; upd();
  }
  rs.addEventListener('click', render); render();
})();

/* ---------- 7. friends or formal ---------- */
(function sorter() {
  const data = [
    ['That outfit is giving main character energy.', 'Friends'],
    ['I would like to apply for the position of marketing assistant.', 'Formal'],
    ['Be so for real, you didn’t study?', 'Friends'],
    ['Thank you for your quick reply. I have attached my CV.', 'Formal'],
    ['Not me crashing out over a group chat.', 'Friends'],
    ['I am writing to ask for an extension on my essay.', 'Formal'],
    ['Honestly, that lecture was mid.', 'Friends'],
    ['Please find the report attached.', 'Formal']
  ];
  const box = $('#sortBox'), bar = $('#sortS');
  const sc = el('span'); const rs = el('button', 'btn ghost', '↺ Try again'); rs.type = 'button'; bar.append(sc, rs);
  let score = 0, done = 0;
  const upd = () => { sc.textContent = `Score: ${score} / ${data.length}` + (done === data.length ? '  🎉' : ''); setXP('sort', score); if (done === data.length && score === data.length) burst(); };
  function render() {
    box.innerHTML = ''; score = 0; done = 0; upd();
    data.forEach(([s, a]) => {
      const r = el('div', 'srow'); r.appendChild(el('span', 's', s));
      const b = el('div', 'b'); const fb = el('p', 'fb');
      ['Friends', 'Formal'].forEach(k => {
        const x = el('button', 'opt', k === 'Friends' ? '😎 Friends' : '💼 Formal'); x.type = 'button';
        x.addEventListener('click', () => {
          b.querySelectorAll('button').forEach(y => y.disabled = true); done++;
          if (k === a) { score++; r.classList.add('ok'); fb.textContent = '✓ Correct'; }
          else { r.classList.add('no'); fb.textContent = a === 'Friends' ? '✗ This is slang. Save it for friends and chats.' : '✗ This is polite and formal. Use it at work or school.'; }
          upd();
        });
        b.appendChild(x);
      });
      r.append(b, fb); box.appendChild(r);
    });
  }
  rs.addEventListener('click', render); render();
})();

/* ---------- 8. speaking ---------- */
(function speaking() {
  const prompts = [
    'Describe your last doomscrolling session.',
    'Tell us about someone who ate at something recently.',
    'Give one red flag and one beige flag for a friend.',
    'What is a canon event for students in Ukraine?',
    'Describe your girl dinner.',
    'What is your side quest this week?',
    'Explain “delulu” to a person who is 70.',
    'What do you do to lock in?',
    'Tell a story that gave you the ick.',
    'Which trend is performative? Why?',
    'Convince us to touch grass today.',
    'What would you soft-launch if you could?'
  ];
  let last = -1; const sp = $('#spin');
  $('#spinBtn').addEventListener('click', () => {
    let i; do { i = Math.floor(Math.random() * prompts.length); } while (i === last); last = i;
    sp.innerHTML = `<div><span class="hand">topic ${i + 1}</span>${prompts[i]}</div>`;
  });
  const takes = [
    'Slang makes English easier and more fun to learn.',
    'Slang words die faster than ever because of social media.',
    'You should use slang in a job interview.',
    'Using slang you don’t understand is embarrassing.',
    'Most viral words are mid.',
    'AI slop is going to ruin the internet.'
  ];
  const tk = $('#takes');
  takes.forEach(t => {
    const r = el('div', 'take'); r.appendChild(el('span', null, t));
    const b = el('div', 'b');
    const a = el('button', 'opt', '👍 Agree'), d = el('button', 'opt', '👎 Disagree'); a.type = d.type = 'button';
    a.addEventListener('click', () => { a.classList.add('on-a'); d.classList.remove('on-d'); });
    d.addEventListener('click', () => { d.classList.add('on-d'); a.classList.remove('on-a'); });
    b.append(a, d); r.appendChild(b); tk.appendChild(r);
  });
})();

/* ---------- 9. homework ---------- */
makeQuiz('#hwQ', '#hwS', [
  { q: 'I forgot to study and the exam is tomorrow. I’m ____.', o: ['cooked', 'ate', 'slay', 'mid'], a: 'cooked', f: 'cooked = у великій халепі' },
  { q: 'You’ve been online for five hours. Go ____ grass.', o: ['touch', 'lock', 'spill', 'clock'], a: 'touch', f: 'touch grass = вийди з інтернету' },
  { q: 'He didn’t reply for weeks. He totally ____ me.', o: ['ghosted', 'slayed', 'clocked', 'soft-launched'], a: 'ghosted', f: 'ghost = зникнути без пояснень' },
  { q: 'That video was made to make people angry. It’s pure ____.', o: ['rage bait', 'girl dinner', 'side quest', 'lore'], a: 'rage bait', f: 'rage bait = контент, що навмисно злить' },
  { q: 'She thinks he loves her after one like. She’s so ____.', o: ['delulu', 'nonchalant', 'mid', 'gagged'], a: 'delulu', f: 'delulu = живе в ілюзіях' },
  { q: 'I only went to buy milk, but it turned into a ____.', o: ['side quest', 'canon event', 'girl dinner', 'red flag'], a: 'side quest', f: 'side quest = побічна пригода' },
  { q: 'My feed is full of low-quality AI videos. It’s all AI ____.', o: ['slop', 'lore', 'rizz', 'tea'], a: 'slop', f: 'AI slop = сміттєвий контент від ШІ' },
  { q: 'Everyone cries after their first heartbreak. It’s a ____ event.', o: ['canon', 'soft', 'rage', 'performative'], a: 'canon', f: 'canon event = неминуча подія' },
  { q: 'I need to ____ in and finish this project tonight.', o: ['lock', 'touch', 'spill', 'crash'], a: 'lock', f: 'lock in = зосередитися' },
  { q: 'She posted a photo of two coffees to ____ launch her new boyfriend.', o: ['soft', 'girl', 'brain', 'rage'], a: 'soft', f: 'soft launch = ненав’язливо показати нове' }
]);
function revealList(sel, items) {
  const box = $(sel);
  items.forEach(([q, a], i) => {
    const r = el('div', 'rrow'); r.appendChild(el('span', 'n', i + 1)); r.lastChild.className = 'n';
    r.appendChild(el('span', 'txt', q));
    const b = el('button', 'btn ghost', 'Show answer'); b.type = 'button';
    const ans = el('div', 'ans', a);
    b.addEventListener('click', () => { const o = r.classList.toggle('open'); b.textContent = o ? 'Hide answer' : 'Show answer'; });
    r.append(b, ans); box.appendChild(r);
  });
}
revealList('#hwTrans', [
  ['Та ти серйозно? Ти заплатив 200 доларів за це?', 'Be so for real, you paid 200 dollars for that?'],
  ['Вона розірвала цю презентацію і не залишила жодних шансів.', 'She ate that presentation and left no crumbs.'],
  ['Я цілий тиждень не відкривав(-ла) підручник. Мені кінець.', 'I haven’t opened my book all week. I’m cooked.'],
  ['Ця пісня не виходить у мене з голови.', 'This song is living rent-free in my head.'],
  ['Він зник після третього побачення. Червоний прапор!', 'He ghosted me after our third date. Red flag!'],
  ['Годі гортати стрічку, піди подихай повітрям.', 'Stop doomscrolling and go touch grass.'],
  ['Фільм був посереднім, чесно.', 'The movie was mid, no cap.'],
  ['Вона думає, що він напише першим? Вона живе в ілюзіях.', 'She thinks he’ll text first? She’s so delulu.']
]);
revealList('#hwRewrite', [
  ['I was very surprised when I heard the news.', 'I was gagged when I heard the news.'],
  ['He suddenly stopped answering my messages.', 'He ghosted me.'],
  ['She did an excellent job at the concert.', 'She ate at the concert.'],
  ['The restaurant was average, nothing special.', 'The restaurant was mid.'],
  ['You should spend less time online.', 'Go touch grass.'],
  ['I must concentrate on my exam now.', 'I need to lock in for my exam.'],
  ['She is a very confident and stylish woman.', 'She’s such a baddie.'],
  ['I cannot stop thinking about that comment.', 'That comment is living rent-free in my head.']
]);
(function hwProgress() {
  const chk = document.querySelectorAll('.hwchk'), out = $('#hwDone');
  chk.forEach(c => c.addEventListener('change', () => { c.closest('.hwcard').classList.toggle('fin', c.checked); out.textContent = [...chk].filter(x => x.checked).length; }));
})();

/* ---------- 10. dictionary ---------- */
(function dictionary() {
  const key = t => t.replace(/^[^a-z0-9]+/i, '').toLowerCase();
  const all = [];
  groups.forEach(g => g.w.forEach(([w, uk, ex]) => all.push({ w, uk, ex, g: g.t.replace(/^\S+\s/, '') })));
  all.sort((a, b) => key(a.w).localeCompare(key(b.w)));
  const list = $('#dictList'), s = $('#dictSearch'), cnt = $('#dictCount'), empty = $('#dictEmpty'), lt = $('#dictLetters');
  let letter = '';
  const first = x => key(x.w)[0].toUpperCase();
  const rows = all.map(x => {
    const li = el('li', null, `<b class="term">${x.w}</b> <span class="uk">— ${x.uk}</span><span class="ex">“${x.ex}” · <u>${x.g}</u></span>`);
    li.style.cursor = 'default'; list.appendChild(li); return li;
  });
  const letters = [...new Set(all.map(first))];
  letters.forEach(L => { const b = el('button', 'lt', L); b.type = 'button'; b.addEventListener('click', () => { letter = letter === L ? '' : L; lt.querySelectorAll('.lt').forEach(x => x.classList.toggle('on', x.textContent === letter)); apply(); }); lt.appendChild(b); });
  function apply() {
    const q = s.value.trim().toLowerCase(); let n = 0;
    all.forEach((x, i) => {
      const ok = (!letter || first(x) === letter) && (!q || (x.w + ' ' + x.uk + ' ' + x.ex).toLowerCase().includes(q));
      rows[i].hidden = !ok; if (ok) n++;
    });
    cnt.textContent = n + (n === 1 ? ' word' : ' words'); empty.hidden = n > 0;
  }
  s.addEventListener('input', apply);
  $('#dictCopy').addEventListener('click', async e => {
    const txt = all.map(x => `${x.w} — ${x.uk}\n   “${x.ex}”`).join('\n');
    try { await navigator.clipboard.writeText(txt); e.target.textContent = '✓ Copied'; } catch (_) { e.target.textContent = 'Copy not available'; }
    setTimeout(() => e.target.textContent = '📋 Copy all', 1800);
  });
})();
