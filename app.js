/* ===== 月亮邮局 · 交互与「AI」回信引擎 =====
   纯前端实现：根据心情与来信关键词，组合生成贴合语境的温柔回信。
   数据保存在浏览器 localStorage，不上传任何服务器。 */

const LS_KEY = 'moonpost_letters_v1';
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

/* ===== GitHub 仓库一键跳转 =====
   只需改下面这一个地址，页面里所有「GitHub 仓库 / 查看 GitHub 源码」按钮都会同步更新。
   若某个作品有独立仓库，给对应 <a> 加 data-repo="独立仓库地址" 即可覆盖默认值。 */
const REPO_URL = 'https://github.com/sanxian333/starfield-lab';
$$('[data-repo-link]').forEach(a => { a.href = a.dataset.repo || REPO_URL; });

/* ---------- 回信语料库：按情绪分类 ---------- */
const REPLY_DATA = {
  '焦虑': {
    comfort: [
      '你把它写得这么认真，说明你其实一直在很努力地面对。焦虑不是你的敌人，它只是太想提醒你「这件事很重要」。',
      '试着把呼吸放慢一点。此刻你不需要立刻解决所有事，只需要先把这口气喘匀。月亮陪你一起慢慢来。',
      '事情一件件来，路一步一步走。你现在担心的很多事，最后都会变成「还好当时没有放弃」。'
    ],
    advice: '今晚可以试试：把脑子里转个不停的事写在纸上，写下「明天几点再想它」，然后允许自己先放下。',
    bless: '你比自己想象的要稳。'
  },
  '难过': {
    comfort: [
      '难过就难过吧，不用急着好起来。眼泪不是软弱，是心里那块地方在认真地疼，也在认真地愈合。',
      '你愿意把这些写下来，已经很勇敢了。月亮读过很多伤心的事，但每一封都值得被好好珍惜。',
      '今天的难过是真的，但明天的阳光也是真的。它们会轮流出现，而你会一点点变强。'
    ],
    advice: '如果可以，找一件很小的事犒劳自己——一杯热饮、一首喜欢的歌，或者只是早点钻进被窝。',
    bless: '你值得被温柔地对待，包括被你自己。'
  },
  '孤独': {
    comfort: [
      '你说你孤独，但你看，你把心事说给月亮听了——这本身就是一种连接。你从来不是一个人在硬扛。',
      '有些人天生就带着一片安静的宇宙，那不是缺陷，是depth。孤独的人往往拥有最丰盈的内心。',
      '今晚，整片星空都是你的听众。我在这里，认真地读完你写的每一个字。'
    ],
    advice: '明天试着和一个熟人打个招呼，哪怕只是「早上好」。小小的连接，会慢慢汇成温暖的光。',
    bless: '你并不孤单，月亮每晚都在。'
  },
  '疲惫': {
    comfort: [
      '你累了。累了就停下来，这不是偷懒，是身体在跟你说话。你已经撑了很久，值得好好歇一歇。',
      '不是每一段路都要冲刺。有时候慢慢走、甚至原地坐一会儿，也是在向前。',
      '把肩上的东西放下来吧，哪怕只放下五分钟。你不需要一直那么紧绷。'
    ],
    advice: '今晚请一定要早点睡。关掉屏幕，让大脑也下班。明天的事，留给精神饱满的你去面对。',
    bless: '好好休息，是对自己最大的温柔。'
  },
  '迷茫': {
    comfort: [
      '迷茫说明你站在了选择的路口，这恰恰意味着你在往前走。看不清远方时，先看清脚下的这一步就好。',
      '不是所有人一开始就知道自己要去哪里。很多人都是边走边找，在试错里慢慢认清方向。',
      '你不需要现在就有答案。给自己一点时间，答案常常在安静中自己浮现。'
    ],
    advice: '不妨列出眼前能做的三件小事，从最容易的一件开始。行动，是驱散迷茫最好的光。',
    bless: '你的路，会在脚下慢慢清晰。'
  },
  '开心': {
    comfort: [
      '读你的信，月亮也跟着亮了几分。快乐是可以传染的，你这份开心已经传到了星空。',
      '太好了！你值得这些美好的时刻。请把它好好记住，以后想起时，嘴角还会不自觉上扬。',
      '你眼里的光，隔着文字都能感受到。真高兴今天有好事发生在你身上。'
    ],
    advice: '把这份快乐也分享给身边的人吧，或者写进日记里。让好心情停留得久一点。',
    bless: '愿你今天的好心情，一直延续到梦里。'
  },
  '平静': {
    comfort: [
      '你的信里有一种安静的力量。能在忙碌的日子里感到平静，是很难得的礼物。',
      '这样淡淡的、稳稳的状态，其实是很多人寻寻觅觅想要抵达的地方。你正在其中。',
      '月亮喜欢这样的来信，像湖面上温柔的月光。不必总是波澜壮阔，平静也是一种富足。'
    ],
    advice: '珍惜此刻的心境，做一件让你觉得「刚刚好」的小事，让这份平静在心里多待一会儿。',
    bless: '愿这份安稳，常伴你左右。'
  },
  'default': {
    comfort: [
      '谢谢你把心事交给月亮。我认真地读完了，能感受到字里行间的情绪。',
      '生活总有起起伏伏，你愿意停下来写下这些，本身就说明你在认真地经营自己的内心。',
      '无论今天发生了什么，你都已经很好地度过了它。这一点，值得被肯定。'
    ],
    advice: '给自己一点独处的时间，听听心里真正的声音。你想要答案，其实一直都在那里。',
    bless: '往后的日子，请对自己好一点。'
  }
};

const HIT_WORDS = {
  '考试': '成绩和考试只是人生的一小段路，它定义不了你是谁。',
  '工作': '工作里的委屈和成就，都是成长的一部分，别让它偷走你的价值感。',
  '加班': '别忘了，休息和热爱一样重要。',
  '朋友': '真正的朋友，会让你在做自己时感到轻松。',
  '家人': '家人的牵挂，有时笨拙，但从来都是真心。',
  '恋爱': '喜欢一个人时的小心翼翼，是青春里最珍贵的模样。',
  '失败': '失败只是「还没成功」，不是「永远不行」。',
  '毕业': '毕业不是结束，是带着回忆走向更辽阔的地方。',
  '钱': '生活的压力很真实，但你努力的样子也很了不起。',
  '身体': '照顾好身体，它陪你走的路还很长。'
};

/* 依据来信内容，挑一句贴合的定制关怀 */
function pickTailwind(text) {
  for (const [word, line] of Object.entries(HIT_WORDS)) {
    if (text.includes(word)) return line;
  }
  return null;
}

/* 生成回信 */
function generateReply(text, mood) {
  const pool = REPLY_DATA[mood] || REPLY_DATA['default'];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const wind = pickTailwind(text);
  let body = pick(pool.comfort) + '\n\n';
  if (wind) body += wind + '\n\n';
  body += pool.advice + '\n\n' + pool.bless;
  return body;
}

/* ---------- 状态 ---------- */
let selectedMood = '';
let currentReply = null;   // {text, mood, letter, time}

function loadLetters() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
  catch { return []; }
}
function saveLetters(list) { localStorage.setItem(LS_KEY, JSON.stringify(list)); }
function fmtDate(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}
function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ---------- 写信 ---------- */
$$('#moodRow .mood').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('#moodRow .mood').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedMood = btn.dataset.mood;
  });
});
$('#letterInput').addEventListener('input', e => {
  $('#charCount').textContent = e.target.value.length;
});

$('#sendBtn').addEventListener('click', () => {
  const text = $('#letterInput').value.trim();
  if (!text) { toast('先写下你的心事吧 ☾'); $('#letterInput').focus(); return; }
  const mood = selectedMood || 'default';
  const body = $('#replyBody');
  body.innerHTML = `<div class="reply-letter"><div class="letter-salut">亲爱的你：</div>
    <div class="letter-text"><span class="typing"><i></i><i></i><i></i></span><br>月亮正在读你的信……</div></div>`;
  $('#replyFoot').hidden = true;
  $('#sendBtn').disabled = true;

  setTimeout(() => {
    const reply = generateReply(text, mood);
    currentReply = { text: reply, letter: text, mood, time: Date.now() };
    body.innerHTML = `<div class="reply-letter">
      <div class="letter-salut">亲爱的你：</div>
      <div class="letter-text">${escapeHtml(reply)}</div>
      <div class="letter-sign">—— 月亮 ☾</div></div>`;
    $('#replyFoot').hidden = false;
    $('#sendBtn').disabled = false;
  }, 1100);
});

$('#saveBtn').addEventListener('click', () => {
  if (!currentReply) return;
  const list = loadLetters();
  list.unshift(currentReply);
  saveLetters(list);
  renderGallery();
  updateStats();
  toast('已收进星光信廊 ✦');
});
$('#againBtn').addEventListener('click', () => {
  $('#letterInput').value = ''; $('#charCount').textContent = '0';
  selectedMood = ''; $$('#moodRow .mood').forEach(b => b.classList.remove('active'));
  currentReply = null;
  $('#replyBody').innerHTML = `<div class="reply-empty"><div class="empty-moon">☾</div>
    <p>你的信还在路上……</p><span>写完左侧的心事，月亮就会回信</span></div>`;
  $('#replyFoot').hidden = true;
  $('#letterInput').focus();
});

/* ---------- 信廊 ---------- */
function renderGallery() {
  const list = loadLetters();
  const g = $('#gallery');
  $('#galleryCount').textContent = `共 ${list.length} 封信`;
  $('#clearAllBtn').hidden = list.length === 0;
  if (!list.length) {
    g.innerHTML = `<div class="gallery-empty"><div class="empty-moon">☾</div>
      <p>信廊还空着</p><span>写下第一封心事，让它成为这里的第一颗星</span></div>`;
    return;
  }
  g.innerHTML = list.map((it, i) => `
    <div class="gallery-card" data-i="${i}">
      <div class="g-mood">${it.mood && it.mood !== 'default' ? '☾ ' + it.mood : '☾ 心事'}</div>
      <div class="g-text">${escapeHtml(it.letter)}</div>
      <div class="g-date">${fmtDate(it.time)} · 点击查看回信 →</div>
    </div>`).join('');
  $$('.gallery-card').forEach(c => c.addEventListener('click', () => openModal(list[+c.dataset.i])));
}
function openModal(it) {
  $('#modalContent').innerHTML = `
    <div class="modal-mood">☾ ${it.mood && it.mood !== 'default' ? it.mood : '心事'}</div>
    <div class="modal-letter-title">你的来信</div>
    <div class="modal-block"><div class="val">${escapeHtml(it.letter)}</div></div>
    <div class="modal-block reply"><div class="lbl">MOON'S REPLY · 月亮的回信</div><div class="val">${escapeHtml(it.text)}</div></div>
    <div class="modal-date">${fmtDate(it.time)}</div>`;
  $('#letterModal').hidden = false;
}
$$('[data-close]').forEach(el => el.addEventListener('click', () => { $('#letterModal').hidden = true; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#letterModal').hidden = true; });

$('#clearAllBtn').addEventListener('click', () => {
  if (confirm('确定要清空星光信廊吗？此操作不可撤销。')) {
    saveLetters([]); renderGallery(); updateStats(); toast('信廊已清空');
  }
});

function updateStats() { $('#statLetters').textContent = loadLetters().length; }

/* ---------- 视图导航 ---------- */
function switchView(name) {
  $$('.app-view').forEach(v => v.classList.toggle('active', v.id === 'view-' + name));
  $$('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.nav === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$$('[data-nav]').forEach(el => el.addEventListener('click', e => {
  e.preventDefault();
  switchView(el.dataset.nav);
}));

/* ============================================================
   作品2：文字体温计
   ============================================================ */
const POS_WORDS = ['开心','快乐','喜欢','爱','美好','幸福','感谢','谢谢','棒','厉害','成功','惊喜','温柔','希望','加油','太好了','完美','兴奋','满足','顺利','发光','不错'];
const NEG_WORDS = ['烦','累','难过','崩溃','失败','讨厌','痛苦','焦虑','压力','累死','不想','糟糕','失望','生气','愤怒','孤独','没用','后悔','难受','绝望','压抑','委屈'];
const NEG_ADVICE = '这段话负面情绪偏浓。试着把「我不行」换成「我还在努力」，把「总是」换成「这次」——语言一松，心也会跟着松开。';
const POS_ADVICE = '字里行间都是亮色。把这份好心情记下来，也在回复别人时多传递一点，让温暖流动起来。';
const NEU_ADVICE = '表达平和客观。适当加入「谢谢」「辛苦了」这样的词，能让文字更有温度，也更容易被善意接住。';

$('#thermoInput').addEventListener('input', e => { $('#thermoCount').textContent = e.target.value.length; });
$$('.chip[data-sample]').forEach(chip => chip.addEventListener('click', () => {
  $('#thermoInput').value = chip.dataset.sample;
  $('#thermoCount').textContent = chip.dataset.sample.length;
}));

$('#thermoBtn').addEventListener('click', () => {
  const text = $('#thermoInput').value.trim();
  const box = $('#thermoResult');
  if (!text) { toast('先写点文字来测量吧 🌡️'); return; }
  const pos = POS_WORDS.filter(w => text.includes(w));
  const neg = NEG_WORDS.filter(w => text.includes(w));
  const score = Math.max(10, Math.min(96, Math.round(50 + (pos.length - neg.length) * 13)));
  let label, desc, advice, color;
  if (score >= 65) { label = '暖阳 · 积极'; desc = '情绪明亮，充满正向能量'; advice = POS_ADVICE; color = '#ffd98a'; }
  else if (score <= 38) { label = '低温 · 低落'; desc = '情绪偏冷，透着一些疲惫或失落'; advice = NEG_ADVICE; color = '#7aa7ff'; }
  else { label = '舒适 · 平和'; desc = '情绪平稳，表达克制而理性'; advice = NEU_ADVICE; color = '#7ce0d0'; }
  const ARC = 282.7; // π * r(90)
  const dash = (score / 100) * ARC;
  const kwHtml = [...pos.map(w => `<span class="kw pos">+ ${w}</span>`), ...neg.map(w => `<span class="kw neg">− ${w}</span>`)].join('') || '<span class="kw">未检测到明显情绪词</span>';
  box.innerHTML = `<div class="thermo-gauge" style="--gc:${color}">
    <div class="gauge">
      <svg viewBox="0 0 220 130" width="220" height="130" style="overflow:visible">
        <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="16" stroke-linecap="round"/>
        <path d="M 20 110 A 90 90 0 0 1 200 110" fill="none" stroke="${color}" stroke-width="16" stroke-linecap="round"
          stroke-dasharray="${dash} ${ARC}" style="transition:stroke-dasharray 1s ease"/>
      </svg>
      <div class="gauge-val" style="bottom:2px">${score}<small>°</small></div></div>
    <div class="thermo-label">${label}</div><div class="thermo-desc">${desc}</div>
    <div class="kw-row">${kwHtml}</div>
    <div class="thermo-tip" style="--gc:${color}"><b>💡 给文字的一点建议</b>${advice}</div>
  </div>`;
  toast('测量完成 🌡️');
});

/* ============================================================
   作品3：时间邮差
   ============================================================ */
const CAP_KEY = 'moonpost_capsules_v1';
let selectedDays = 30;
const loadCaps = () => { try { return JSON.parse(localStorage.getItem(CAP_KEY)) || []; } catch { return []; } };
const saveCaps = l => localStorage.setItem(CAP_KEY, JSON.stringify(l));

$$('#delayRow .delay-opt').forEach(b => b.addEventListener('click', () => {
  $$('#delayRow .delay-opt').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); selectedDays = +b.dataset.days;
}));
$('#capBody').addEventListener('input', e => { $('#capCount').textContent = e.target.value.length; });

$('#sealBtn').addEventListener('click', () => {
  const title = $('#capTitle').value.trim();
  const body = $('#capBody').value.trim();
  if (!title || !body) { toast('把标题和想说的话都填满吧 ⏳'); return; }
  const caps = loadCaps();
  caps.unshift({ title, body, created: Date.now(), openAt: Date.now() + selectedDays * 86400000, opened: false });
  saveCaps(caps); renderCaps();
  $('#capTitle').value = ''; $('#capBody').value = ''; $('#capCount').textContent = '0';
  toast('胶囊已封存，交给时间吧 ⏳');
});

function renderCaps() {
  const caps = loadCaps();
  const box = $('#capsuleList');
  if (!caps.length) { box.innerHTML = '<div class="capsule-empty">还没有胶囊。<br>写下第一封信，寄给未来的自己。</div>'; return; }
  box.innerHTML = caps.map((c, i) => {
    const ready = Date.now() >= c.openAt;
    const d = new Date(c.openAt);
    const dateStr = `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')}`;
    let reveal = '';
    if (ready && c.opened) reveal = `<div class="capsule-reveal">${escapeHtml(c.body)}</div>`;
    const btn = ready ? `<button class="btn btn-small btn-ghost capsule-open" data-open="${i}">${c.opened ? '再读一遍' : '✦ 拆开胶囊'}</button>` : '';
    return `<div class="capsule-item">
      <div class="ct">⏳ ${escapeHtml(c.title)}</div>
      <div class="cm">${escapeHtml(c.body)}</div>
      <div class="capsule-meta"><span>封存于 ${fmtDate(c.created)}</span>
        <span class="capsule-status ${ready ? 'ready' : ''}">${ready ? '可以拆开啦' : `${dateStr} 开启`}</span></div>
      ${btn}${reveal}</div>`;
  }).join('');
  $$('[data-open]').forEach(b => b.addEventListener('click', () => {
    const caps2 = loadCaps(); const idx = +b.dataset.open;
    caps2[idx].opened = true; saveCaps(caps2); renderCaps();
  }));
}

/* ============================================================
   作品4：故事种子
   ============================================================ */
let selectedStyle = '童话';
$$('#styleRow .style-opt').forEach(b => b.addEventListener('click', () => {
  $$('#styleRow .style-opt').forEach(x => x.classList.remove('active'));
  b.classList.add('active'); selectedStyle = b.dataset.style;
}));
const STORY_SCENES = {
  '童话': ['🏰','🌲','✨'], '科幻': ['🚀','🪐','🤖'], '治愈': ['🌿','☕','🌤️'], '悬疑': ['🔮','🌫️','🗝️']
};
const STORY_TPL = {
  '童话': s => `在森林的尽头，住着一颗会做梦的${s}。\n\n一天清晨，它发现自己长出了翅膀，轻轻一扇，就飞过了蘑菇屋的屋顶。小动物们仰头惊呼，跟着它一路奔跑。\n\n它们飞过彩虹，摘下一片晚霞，把它铺成了回家的小路。从那以后，这片森林的每一个夜晚，都亮着温柔的光。`,
  '科幻': s => `公元 3026 年，人类在一颗遥远星球上发现了会思考的${s}。\n\n它没有语言，却能读懂每一个靠近它的人的心事。科学家们围在它身边，第一次感到了某种说不出的宁静。\n\n后来人们才明白：它一直在等一个问题——「我们该如何与彼此温柔相处？」而答案，就写在它缓慢旋转的光芒里。`,
  '治愈': s => `巷口新开了一家小店，橱窗里只摆着一样东西：一只${s}。\n\n每个疲惫路过的人，都会忍不住停下脚步。店主从不说话，只是把它轻轻推到你面前。\n\n有人说，摸过它之后，那天的烦恼就变轻了。其实啊，治愈你的从来不是它，而是你终于愿意为自己停下来的一小会儿。`,
  '悬疑': s => `那封没有署名的信里，只画了一只${s}。\n\n林深盯着它看了很久，忽然发现画作的角落藏着一行极小的字：「别回头。」\n\n她屏住呼吸，缓慢地转过身——窗外的月光下，那只${s}，正安静地站在那里，和她手里的一模一样。`
};
$('#storyBtn').addEventListener('click', () => {
  const seed = $('#seedInput').value.trim();
  const box = $('#storyResult');
  if (!seed) { toast('先种下一颗故事种子吧 📖'); return; }
  const scene = STORY_SCENES[selectedStyle];
  const text = STORY_TPL[selectedStyle](seed);
  box.innerHTML = `<div class="story-book" style="--sc1:${selectedStyle==='科幻'?'#7aa7ff':selectedStyle==='治愈'?'#7ce0d0':selectedStyle==='悬疑'?'#a99bff':'#ff9ec4'};--sc2:${selectedStyle==='治愈'?'#3aa8c8':'#f06a9c'}">
    <div class="story-scene">${scene[Math.floor(Math.random()*scene.length)]}</div>
    <div class="story-title">《${escapeHtml(seed)}的故事》 · ${selectedStyle}</div>
    <div class="story-text">${escapeHtml(text)}</div>
    <div class="story-actions"><button class="btn btn-small btn-ghost" id="regenStory">↻ 再生成一个</button></div>
  </div>`;
  $('#regenStory').addEventListener('click', () => $('#storyBtn').click());
  toast('故事长出来啦 📖');
});

/* ---------- 初始化 ---------- */
renderGallery();
updateStats();
renderCaps();
