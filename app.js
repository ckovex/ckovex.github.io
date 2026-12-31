(() => {
  'use strict';
  const G = globalThis.PartyGame;
  const N = globalThis.NianGame;
  const D = globalThis.DiceGame;
  const BASE = (globalThis.MC_API_BASE || '').replace(/\/$/, '');
  const main = document.querySelector('#main');
  const overlay = document.querySelector('#overlay');
  const icons = {
    brand: '<circle cx="11" cy="13" r="6.5"/><path d="M11 9.5v3.6l2.3 1.4M17.5 2.5v5m-2.5-2.5h5M4.5 4.5 6 6m12.9 13 1.1 1.1M4.5 20l1.2-1.2"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    left: '<path d="M20 12H5m6 6-6-6 6-6"/>',
    'up-right': '<path d="M6 18 18 6M7 6h11v11"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3 1.8"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.1a2.75 2.75 0 0 1 5.3 1.1c0 1.75-2.7 1.8-2.7 3.8m0 2.4v.1"/>',
    people: '<circle cx="9" cy="8" r="3"/><path d="M2.5 20v-2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v2m.5-14.8a3 3 0 0 1 0 5.6m2 3.4a3.8 3.8 0 0 1 3.5 3.8v2"/>',
    bolt: '<path d="m13.5 2-9 12h7L10.5 22l9-12h-7l1-8Z"/>',
    split: '<path d="M4 7h15m-4-4 4 4-4 4m5 6H5m4-4-4 4 4 4"/>',
    chat: '<path d="M20 11.5a7.7 7.7 0 0 1-8 7.5H6l-3 2v-4.4a7.1 7.1 0 0 1-1-3.7A7.8 7.8 0 0 1 10 5h3m3.5 1 2 2 3.5-4M7 12h.1m3.5 0h.1m3.5 0h.1"/>',
    spark: '<path d="M12 2 9.6 9.6 2 12l7.6 2.4L12 22l2.4-7.6L22 12l-7.6-2.4L12 2Z"/>',
    plus: '<path d="M12 5v14m-7-7h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    trophy: '<path d="M8 3h8v8a4 4 0 0 1-8 0V3Zm0 2H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4m-4 3v5m-4 1h8"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6v.1M4 12v.1M4 18v.1"/>',
    rotate: '<path d="M4 11a8 8 0 1 1 2.4 6.5M4 4v7h7"/>',
    mask: '<path d="M12 3c-4.5 0-8 2.5-8 6.5 0 2.5 1.5 4.5 3.5 5.5L9 21l3-2 3 2 1.5-6c2-1 3.5-3 3.5-5.5C20 5.5 16.5 3 12 3Z"/><circle cx="9" cy="10" r="1.2"/><circle cx="15" cy="10" r="1.2"/>',
    flame: '<path d="M12 2c1.2 4-4 5.8-4 9.5a6.5 6.5 0 0 0 13 0c0-2.4-1.4-4.4-3-6.1-.3 1.6-1.3 2.7-2.6 3.2C13.6 7.4 12.9 5 12 2Z"/><path d="M12 22a4 4 0 0 1-4-4c0-2 1.6-3 2.4-4.6.6 1.2 1.6 1.6 1.6 3a2 2 0 1 0 4 0c1.5 1 2 2.4 2 3.6a4 4 0 0 1-4 4Z"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01"/>',
    share: '<path d="M12 3v12m0-12 4 4m-4-4-4 4M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',
    door: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h8m4-9-4-4m4 4-4 4m4-4H9"/>',
    crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5L3 8Z"/>',
  };
  const modes = { mix: { name: '混合派对', icon: 'spark', theme: 'lime', category: '三种轮换' }, ...G.modes, nian: { name: '年兽牌', icon: 'mask', theme: 'red', category: 'bluff 对决', desc: '暗扣牌声称是主题牌，谁在骗人？偷看邻座一张牌，质疑还是跟牌。', rule: '2–7 人，每人 5 张牌。每轮随机一个主题（🧨鞭炮/🥟饺子/🧧红包）。出牌时暗扣 1–3 张声称全是主题牌，下家选择跟牌或质疑。质疑成功（有假牌）出牌者 −2 质疑者 +2；质疑失败（全真）反过来。🎆烟花算任何牌。👻年兽被质疑时不扣分，但除出牌者外全员亮一张手牌。发牌时每人偷看左手边邻座一张牌。5 轮比总分。' }, dice: { name: '大话骰', icon: 'dice', theme: 'blue', category: '骰盅对决', desc: '桌上传说的吹牛骰。每人手机里藏自己的骰子。', rule: '2–8 人，每人 5 颗骰子，1 是癞子算任意点数。轮流叫价「N 个 X 点」，数量或点数必须加码，否则只能质疑。质疑后全桌亮骰：总数够叫价则质疑者 −2 叫价者 +2，不够则反过来。5 轮比总分。' }, bomb: { name: '数字炸弹', icon: 'flame', theme: 'peach', category: '心跳收窄', desc: '1–100 藏一个数，范围越猜越窄，踩中即爆。', rule: '2–10 人，5 轮。系统暗藏 1–100 一个数，轮流猜；猜小则下限抬高、猜大则上限压低。踩中炸弹者 −2 分。' }, undercover: { name: '谁是卧底', icon: 'eye', theme: 'purple', category: '描述博弈', desc: '每人一个词，卧底词不同，描述后投票揪出。', rule: '3–8 人，3 轮。多数人拿平民词、一人拿相近卧底词。轮流一句话描述（不能念词），再全员投票。投出卧底平民胜，否则卧底胜；胜方 +2 分。' }, twotruths: { name: '两真一假', icon: 'chat', theme: 'pink', category: '识破谎言', desc: '作者写三条事一条假，其他人猜哪条假。', rule: '2–8 人，每人当一次作者。作者写三条关于自己的事（一假），其他人猜哪条假。猜中 +2 分；作者每骗到一人 +1 分。' }, price: { name: '猜价格', icon: 'trophy', theme: 'blue', category: '全员出价', desc: '出示日常物品，全员秘密出价最接近者得分。', rule: '2–10 人，5 轮。每轮出示一件日常物品，全员秘密出价，最接近真实价格者 +2 分（可并列）。' } };
  const MODE_MIN = { nian: 2, dice: 2, bomb: 2, undercover: 3, twotruths: 2, price: 2 };
  const MODE_MAX = { nian: 7, dice: 8, bomb: 10, undercover: 8, twotruths: 8, price: 10 };
  const palette = ['lime', 'purple', 'peach', 'blue', 'pink'];
  const SESSION_KEY = 'midnight-club-session-v1';
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const icon = name => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  const pad = n => String(n).padStart(2, '0');
  const button = (label, action, opts = {}) => `<button type="button" class="button ${opts.variant || 'primary'}" data-action="${action}"${opts.data == null ? '' : ` data-value="${escape(opts.data)}"`}${opts.disabled ? ' disabled' : ''}>${label}${opts.icon ? icon(opts.icon) : ''}</button>`;
  const avatar = (player, name, size = '') => `<span class="avatar tint-${palette[player % palette.length]} ${size}" aria-hidden="true">${escape([...name][0])}</span>`;

  // ---------- 网络与会话 ----------
  let session = null;
  try { session = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { /* ignore */ }
  if (!session || typeof session.code !== 'string' || typeof session.pid !== 'string' || typeof session.tok !== 'string') session = null;
  let snap = null;
  let screen = 'home';
  let offset = 0;
  let offline = false;
  let lastSig = '';
  let draft = { mode: 'mix', count: 3 };
  let ttLie = null;
  let restoreFocus = null;
  let wasExpired = false;
  let pollTimer = null;
  let busy = false;

  const ERRORS = {
    invalid_name: '昵称要 1–12 个字。', name_taken: '这个昵称房间里有人用了，换一个。',
    room_not_found: '找不到这个房间，核对一下房间码。', room_expired: '房间已过期，重新创建一个吧。',
    room_full: '房间满员了（最多 10 人）。', game_in_progress: '这局已经开始了，等结束后再加入。',
    not_enough_players: '人数不够，再叫几位朋友。', invalid_setup: '这个玩法的人数或轮数不合适。',
    not_a_player: '你不在这个房间里，重新加入吧。', host_only: '这一步只有房主能操作。',
    not_your_turn: '还没轮到你。', wrong_phase: '当前不能这么操作。', wrong_stage: '当前不能这么操作。',
    too_late: '时间到了。', rate_limited: '操作太频繁，稍等一下。',
  };
  const errText = e => ERRORS[e?.code] || (e?.code === 'network' ? '网络不稳，正在重试…' : '操作没成功，再试一次。');

  async function api(method, path, body) {
    let res;
    try {
      res = await fetch(BASE + path, {
        method, headers: body ? { 'content-type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined, cache: 'no-store',
      });
    } catch { throw { code: 'network' }; }
    let json = null; try { json = await res.json(); } catch { /* ignore */ }
    if (!res.ok) throw { code: json?.error || 'server_failure', status: res.status };
    return json;
  }
  function saveSession() { try { if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session)); else localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ } }
  function applySnap(s) {
    if (!s) return;
    snap = s;
    offset = (s.serverNow || Date.now()) - Date.now();
    offline = false;
  }
  function sigOf(s) { const { serverNow, ...rest } = s; return JSON.stringify(rest); }

  async function poll() {
    if (!session) return;
    try {
      const s = await api('GET', `/api/rooms/${session.code}/state?pid=${session.pid}&tok=${session.tok}`);
      applySnap(s);
      const sig = sigOf(s);
      if (sig !== lastSig) { lastSig = sig; render(false); }
      else paintTimers();
    } catch (e) {
      if (['room_not_found', 'room_expired', 'not_a_player'].includes(e.code)) {
        const msg = errText(e); leaveLocal(); toast(msg); return;
      }
      offline = true; render(false);
    }
  }
  function startPolling() { stopPolling(); poll(); pollTimer = setInterval(poll, 1200); }
  function stopPolling() { if (pollTimer) clearInterval(pollTimer); pollTimer = null; }

  async function send(action, extra = {}) {
    if (!session || busy) return;
    busy = true;
    try {
      const s = await api('POST', `/api/rooms/${session.code}/action`, { pid: session.pid, tok: session.tok, action, ...extra });
      applySnap(s); lastSig = sigOf(s); render(false);
    } catch (e) {
      if (['room_not_found', 'room_expired', 'not_a_player'].includes(e.code)) { leaveLocal(); toast(errText(e)); }
      else toast(errText(e));
    } finally { busy = false; }
  }

  function leaveLocal() { stopPolling(); session = null; snap = null; lastSig = ''; saveSession(); history.replaceState(null, '', location.pathname); render(true); }
  async function leaveRoom() {
    if (!window.confirm('确定离开房间？你的积分会留在房间里。')) return;
    try { if (session) await api('POST', `/api/rooms/${session.code}/action`, { pid: session.pid, tok: session.tok, action: 'leave_room' }); } catch { /* ignore */ }
    leaveLocal();
  }
  function enterRoom(s, code, pid, tok, name) {
    session = { code, pid, tok, name }; saveSession();
    history.replaceState(null, '', `${location.pathname}?room=${code}`);
    applySnap(s); lastSig = sigOf(s); render(true); startPolling();
  }

  // ---------- 通用渲染 ----------
  const me = () => snap?.me;
  const g = () => snap?.g;
  const isHost = () => !!snap?.me?.isHost;
  const myIndex = () => snap?.me?.index ?? -1;
  const curIdx = () => snap.gameKind === 'party' ? g().rounds[g().round].order[g().turn] : g().currentPlayer;
  const myTurn = () => myIndex() === curIdx();
  const nameOf = i => g().players[i];

  function fillIcons(root) { root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); }); }
  function toast(text) {
    let el = document.querySelector('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = text; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function modeCard([id, m], i) {
    return `<div class="mode-card tint-${m.theme}">
      <span class="card-top"><span class="mode-icon">${icon(m.icon)}</span><span class="card-num">/ ${pad(i + 1)}</span></span>
      <span class="mode-info"><span class="mode-category">${m.category}</span><strong>${m.name}</strong><span class="mode-desc">${m.desc}</span></span></div>`;
  }
  function home() {
    main.replaceChildren(document.querySelector('#home-template').content.cloneNode(true));
    document.querySelector('#mode-grid').innerHTML = Object.entries(modes).filter(([id]) => id !== 'mix').map(modeCard).join('');
    const code = new URLSearchParams(location.search).get('room');
    const cf = document.querySelector('#create-form'), jf = document.querySelector('#join-form');
    if (code) {
      const jc = document.querySelector('#join-code'); if (jc) jc.value = code.toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 5);
      if (cf && jf) { cf.hidden = true; jf.hidden = false; }
    } else if (cf && jf) { cf.hidden = false; jf.hidden = true; }
    fillIcons(main);
    drawLanterns(document.querySelector('.hero-art'));
  }
  function loading() {
    main.innerHTML = `<div class="game-card handoff" style="margin-top:8vh"><span class="mode-icon tint-lime spin">${icon('brand')}</span><h1>正在进入房间</h1><p class="muted">房间码 ${escape(session?.code || '')}…</p></div>`;
  }
  function topbar() {
    return `<div class="match-top room-top">
      <div class="room-code-box"><span class="small muted">房间码</span><strong class="room-code">${escape(session.code)}</strong></div>
      <div class="row-actions">
        <button class="icon-button" type="button" data-action="score" aria-label="积分榜">${icon('list')}</button>
        <button class="icon-button" type="button" data-action="share" aria-label="邀请朋友">${icon('share')}</button>
        <button class="icon-button" type="button" data-action="leave" aria-label="离开房间">${icon('door')}</button>
      </div></div>`;
  }
  function offlineBanner() { return offline ? `<div class="banner-offline" role="status">网络不稳，正在重连…显示的可能不是最新状态</div>` : ''; }

  function lobby() {
    const players = snap.players;
    const cap = MODE_MAX[draft.mode] || 10;
    const min = MODE_MIN[draft.mode] || 2;
    const fixedRounds = ['nian', 'dice', 'bomb', 'undercover', 'twotruths', 'price'].includes(draft.mode);
    const enough = players.length >= min;
    main.innerHTML = `<div class="flow lobby">${topbar()}${offlineBanner()}
      <div class="lobby-hero panel">
        <span class="eyebrow accent-text">房间已开 · 把房间码告诉朋友</span>
        <div class="lobby-code">${escape(session.code)}</div>
        <p class="muted">朋友打开同一个网址，点「加入房间」输入这 5 位码即可。${isHost() ? '你是房主，人齐了就开局。' : '等房主开局。'}</p>
        <div class="play-actions">${button('复制邀请链接', 'share', { variant: 'secondary', icon: 'share' })}</div>
      </div>
      <section class="panel"><div class="panel-heading"><h2>今晚的玩家</h2><span class="tiny-tag">${players.length} / ${cap} 人</span></div>
        <ol class="player-list">${players.map((p, i) => `<li class="player-row">${avatar(i, p.name)}<strong>${escape(p.name)}</strong>${p.id === snap.hostId ? `<span class="tiny-tag tint-gold">${icon('crown')} 房主</span>` : ''}${p.id === me().id ? '<span class="tiny-tag tint-lime">我</span>' : ''}</li>`).join('')}</ol>
        ${players.length < min ? `<p class="muted">至少 ${min} 人才能开局，再叫几位朋友。</p>` : ''}
      </section>
      ${isHost() ? `<section class="panel"><div class="panel-heading"><h2>开场设置</h2></div>
        <fieldset><legend>玩法</legend><div class="option-grid">${Object.entries(modes).map(([id, m]) => `<label class="option tint-${m.theme}"><input type="radio" name="mode" value="${id}" ${id === draft.mode ? 'checked' : ''}><span>${icon(m.icon)} ${m.name}</span></label>`).join('')}</div></fieldset>
        ${fixedRounds ? `<fieldset><legend>轮数</legend><div class="option-grid round-options"><label class="option tint-lime"><input type="radio" name="count" value="${draft.mode === 'undercover' ? 3 : draft.mode === 'twotruths' ? players.length : 5}" checked><span>${draft.mode === 'undercover' ? 3 : draft.mode === 'twotruths' ? players.length : 5} 轮</span></label></div></fieldset>` : `<fieldset><legend>轮数 <span>每轮全员都玩</span></legend><div class="option-grid round-options">${G.presets.map(n => `<label class="option tint-lime"><input type="radio" name="count" value="${n}" ${n === draft.count ? 'checked' : ''}><span>${n} 轮</span></label>`).join('')}</div></fieldset>`}
        <p class="form-error" id="lobby-error" role="alert" hidden></p>
        <button class="button primary wide" type="button" data-action="start_game" ${enough && players.length <= cap ? '' : 'disabled'}>开始比赛 ${icon('arrow')}</button>
        ${players.length > cap ? `<p class="muted">当前玩法最多 ${cap} 人，请换玩法或让多余的朋友先离开。</p>` : ''}
      </section>` : `<div class="game-card handoff waiting"><span class="mode-icon tint-purple">${icon('clock')}</span><h1>等房主开局</h1><p>房主选好玩法就会开始，准备好你的手机。</p></div>`}
    </div>`;
    fillIcons(main);
  }

  // ---------- 派对（PartyGame）渲染 ----------
  function matchHeader() {
    const m = modes[g().rounds[g().round].type];
    return `<div class="match-meta"><span class="tiny-tag tint-${m.theme}">${icon(m.icon)} ${m.name}</span><span class="round-count">第 <strong>${pad(g().round + 1)}</strong> / ${pad(g().count)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${g().rounds.map((_, i) => `<i class="${i <= g().round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function turnHeader(player) {
    return `<div class="turn-header">${avatar(player, nameOf(player))}<div><strong>${escape(nameOf(player))}</strong><small>本轮 ${g().turn + 1} / ${g().players.length} 位</small></div></div>`;
  }
  function timer() {
    return `<div class="timer"><span id="timer-label">剩余时间</span><strong id="timer-value"></strong><div class="time-track" aria-hidden="true"><i id="time-progress"></i></div><span class="sr-only" id="timer-alert" role="status"></span></div>`;
  }
  function waiting(title, sub, extra = '') {
    return `<div class="game-card handoff waiting"><span class="mode-icon tint-purple">${icon('clock')}</span><h1>${title}</h1><p>${sub}</p>${extra}</div>`;
  }
  function hostNext(action, label) {
    return isHost() ? button(label, action, { icon: 'arrow' }) : '<p class="muted center-text">等待房主继续…</p>';
  }
  function ranking() {
    return `<ol class="ranking">${G.ranking(g().points).map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number" aria-label="第 ${place} 名">${pad(place)}</span>${avatar(player, nameOf(player))}<strong>${escape(nameOf(player))}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>`;
  }
  function partyHandoff(type, cur) {
    if (myTurn()) {
      const hints = { rush: '题目一出现就开始计时，5 秒内说出三个答案。', vote: '打开题目秘密选边，别说出你的选择。', clue: '只有你能看到目标词，描述给大家猜。', truth: '选真心话还是大冒险，全桌围观。', likely: '你当主持人：念题、数一二三、点被指最多的人。' };
      return `<div class="game-card handoff">${avatar(cur, nameOf(cur), 'large')}<h1>轮到你了</h1><p>${hints[type]}</p><span class="turn-step">本轮 ${g().turn + 1} / ${g().players.length} 位</span>${button('开始', 'begin', { icon: 'arrow' })}</div>`;
    }
    return waiting(`等待 ${escape(nameOf(cur))}`, '轮到对方时，这里会自动变成你的操作界面。', `<span class="turn-step">本轮 ${g().turn + 1} / ${g().players.length} 位</span>`);
  }
  function partyPlay(type, cur) {
    const mine = myTurn();
    if (type === 'vote') {
      const q = g().voteView;
      if (mine) return `<div class="game-card play-card">${turnHeader(cur)}
        <div class="prompt"><span class="eyebrow accent-text">秘密投票</span><h1>${escape(q[0])}</h1><p>选好就提交，别说出你的选择。</p></div>
        <div class="vote-choices">${['A', 'B'].map((L, i) => `<button type="button" class="vote-choice tint-${i ? 'peach' : 'purple'}" data-action="vote" data-value="${L}"><span>${L}</span><strong>${escape(q[i + 1])}</strong>${icon('arrow')}</button>`).join('')}</div>
        <button class="back-link" type="button" data-action="vote" data-value="skip">跳过本次投票</button></div>`;
      return `<div class="game-card play-card">${turnHeader(cur)}
        <div class="prompt"><span class="eyebrow accent-text">秘密投票</span><h1>${escape(q[0])}</h1><p>${escape(nameOf(cur))} 正在秘密投票…</p></div>
        <div class="vote-status">${g().players.map((n, i) => `<span class="tiny-tag ${g().voted.includes(i) ? 'tint-gold' : ''}">${escape(n)} · ${g().voted.includes(i) ? '已投' : '等待'}</span>`).join('')}</div>
        ${g().myVote ? `<p class="muted center-text">你已投：${g().myVote}</p>` : ''}</div>`;
    }
    if (type === 'rush') {
      const q = g().rushView;
      return `<div class="game-card play-card">${turnHeader(cur)}${timer()}
        <div class="prompt"><span class="eyebrow accent-text">说出三个</span><h1>${escape(q)}</h1><p>${mine ? '大声说出答案，其他玩家一起判定。' : `${escape(nameOf(cur))} 正在答题，大家帮忙判定！`}</p></div>
        ${mine ? `<div class="play-actions">${button('没过 / 跳过', 'rush_result', { variant: 'secondary', data: 'no' })}${button('通过 · +2 分', 'rush_result', { icon: 'check', data: 'yes' })}</div>` : ''}</div>`;
    }
    if (type === 'likely') {
      const q = g().likelyView;
      return `<div class="game-card play-card">${turnHeader(cur)}
        <div class="prompt"><span class="eyebrow accent-text">主持人念题</span><h1>${escape(q)}</h1><p>${mine ? '大声念题，数「一、二、三」，全员同时指人。被指最多的，点下面。' : `${escape(nameOf(cur))} 当主持人念题，大家数一二三一起指人！`}</p></div>
        ${mine ? `<div class="guess-list">${g().players.map((name, i) => `<button type="button" class="guess-button" data-action="likely_result" data-value="${i}">${avatar(i, name)}<strong>${escape(name)}</strong>${icon('arrow')}</button>`).join('')}</div>` : ''}</div>`;
    }
    if (type === 'truth') {
      if (g().stage === 'pick') {
        if (mine) return `<div class="game-card play-card">${turnHeader(cur)}
          <div class="prompt"><span class="eyebrow accent-text">轮到你了</span><h1>真心话，还是大冒险？</h1><p>选完别反悔。全桌围观，完成 +2 分。</p></div>
          <div class="vote-choices">
            <button type="button" class="vote-choice tint-peach" data-action="truth_pick" data-value="truth"><span>心</span><strong>真心话</strong>${icon('arrow')}</button>
            <button type="button" class="vote-choice tint-pink" data-action="truth_pick" data-value="dare"><span>险</span><strong>大冒险</strong>${icon('arrow')}</button>
          </div></div>`;
        return waiting(`等待 ${escape(nameOf(cur))} 选择`, '真心话还是大冒险？全桌等着看。');
      }
      const text = g().promptText;
      return `<div class="game-card play-card">${turnHeader(cur)}
        <div class="prompt"><span class="eyebrow accent-text">${g().prompt.type === 'truth' ? '真心话' : '大冒险'}</span><h1>${escape(text)}</h1><p>${mine ? '全桌判定：完成 +2，认怂 0 分。' : `${escape(nameOf(cur))} 正在表演，全桌一起判定！`}</p></div>
        ${mine ? `<div class="play-actions">${button('认怂 · 没完成', 'truth_result', { variant: 'secondary', data: 'no' })}${button('完成 · +2 分', 'truth_result', { icon: 'check', data: 'yes' })}</div>` : ''}</div>`;
    }
    // clue
    if (mine) {
      if (g().claimed) return `<div class="game-card play-card">${turnHeader(cur)}<div class="prompt"><span class="eyebrow accent-text">停止计时</span><h1>第一个猜中的是？</h1><p>猜中者和出题人各得 1 分。</p></div><div class="guess-list">${g().players.map((name, i) => i === cur ? '' : `<button type="button" class="guess-button" data-action="clue_result" data-value="${i}">${avatar(i, name)}<strong>${escape(name)}</strong>${icon('arrow')}</button>`).join('')}</div>${button('改判为没人猜中', 'clue_result', { variant: 'secondary', data: 'none' })}</div>`;
      const q = g().clueView;
      return `<div class="game-card play-card">${turnHeader(cur)}${timer()}<div class="prompt"><span class="eyebrow accent-text">给队友描述这个词</span><h1>${escape(q[0])}</h1><p>不能说目标词里的字，也不能说：</p><div class="forbidden">${q.slice(1).map(w => `<span>${escape(w)}</span>`).join('')}</div></div>
        <div class="play-actions">${button('没人猜中 / 跳过', 'clue_result', { variant: 'secondary', data: 'none' })}${button('有人猜中', 'claim', { icon: 'check' })}</div></div>`;
    }
    return `<div class="game-card play-card">${turnHeader(cur)}${timer()}<div class="prompt"><span class="eyebrow accent-text">认真听，抢答！</span><h1>${g().claimed ? `${escape(nameOf(cur))} 正在判定谁猜中` : `${escape(nameOf(cur))} 正在描述`}</h1><p>目标词只有出题人看得到。猜中了就喊出来！</p></div></div>`;
  }
  function partyReveal() {
    const q = g().voteView;
    const votes = g().votes || [];
    const a = votes.filter(v => v.choice === 'A').length;
    const b = votes.length - a;
    return `<div class="game-card play-card"><div class="prompt reveal-prompt"><span class="eyebrow accent-text">本轮投票结束</span><h1>${!votes.length ? '无人投票' : a === b ? '打成平手' : `${a > b ? 'A' : 'B'} 队胜出`}</h1><p>${!votes.length ? '所有人都跳过，本轮不计分。' : a === b ? '两边票数相同，投过票的人各 +1 分。' : '票多的一队每人 +2 分。'}</p></div>
      <div class="vote-results">${[a, b].map((count, i) => `<div class="vote-result tint-${i ? 'peach' : 'purple'}"><span class="result-letter">${i ? 'B' : 'A'}</span><span><strong>${escape(q[i + 1])}</strong><small>${votes.filter(v => v.choice === (i ? 'B' : 'A')).map(v => escape(nameOf(v.player))).join('、') || '无人选择'}</small></span><b>${count} 票</b></div>`).join('')}</div>
      ${hostNext('reveal_next', '查看积分榜')}</div>`;
  }
  function board() {
    const final = g().phase === 'final';
    const sorted = G.ranking(g().points);
    const winners = sorted.filter(e => e.place === 1).map(e => escape(nameOf(e.player)));
    return `<div class="game-card board-card ${final ? 'final-card' : ''}"><div class="board-intro"><span class="mode-icon tint-lime">${icon(final ? 'trophy' : 'list')}</span><div><h1>${final ? '今晚冠军' : `第 ${g().round + 1} 轮积分榜`}</h1></div></div>
      ${final ? `<p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>` : ''}${ranking()}
      ${!final && g().round + 1 < g().count ? '<p class="score-note">中场歇口气：碰杯、喝水，或直接下一轮。</p>' : ''}
      <div class="play-actions">${final ? (isHost() ? `${button('回到大厅', 'back_lobby', { variant: 'secondary' })}${button('原班人马再来一局', 'replay', { icon: 'rotate' })}` : '<p class="muted center-text">等待房主开启下一局…</p>') : hostNext('next_round', g().round + 1 === g().count ? '公布冠军' : '下一轮')}</div></div>`;
  }
  function partyMatch() {
    const type = g().rounds[g().round].type;
    const cur = curIdx();
    const content = g().phase === 'handoff' ? partyHandoff(type, cur) : g().phase === 'play' ? partyPlay(type, cur) : g().phase === 'reveal' ? partyReveal() : board();
    main.innerHTML = `<div class="flow match tint-${modes[type].theme}">${topbar()}${offlineBanner()}${matchHeader()}${content}</div>`;
    fillIcons(main);
  }

  // ---------- 年兽牌 ----------
  function nianCard(card, opts = {}) {
    const sel = opts.selected ? ' selected' : '';
    const face = opts.faceDown ? ' face-down' : '';
    const action = opts.action ? ` data-action="${opts.action}" data-value="${escape(card.uid)}"` : '';
    const tag = opts.action ? 'button' : 'span';
    return `<${tag} class="nian-card${sel}${face}"${action}${opts.action ? ' type="button"' : ''}>${opts.faceDown ? '<span class="card-back">🎴</span>' : `<span class="card-emoji">${card.emoji}</span><span class="card-name">${card.name}</span>`}</${tag}>`;
  }
  function nianHeader() {
    return `<div class="match-meta"><span class="tiny-tag tint-red">${icon('mask')} 年兽牌</span><span class="round-count">第 <strong>${pad(Math.min(g().round + 1, g().totalRounds))}</strong> / ${pad(g().totalRounds)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${Array.from({ length: g().totalRounds }, (_, i) => `<i class="${i <= g().round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function turnHeaderNian(player) {
    return `<div class="turn-header">${avatar(player, nameOf(player))}<div><strong>${escape(nameOf(player))}</strong><small>手牌 ${g().handCounts[player]} 张</small></div></div>`;
  }
  function nianHandoff() {
    const p = g().currentPlayer;
    if (myTurn()) return `<div class="game-card handoff">${avatar(p, nameOf(p), 'large')}<h1>轮到你了</h1><p>看看你的手牌和偷看到的牌，跟牌或质疑。</p><span class="turn-step">${g().theme.emoji} 本轮声称「${g().theme.name}」${g().pileCount ? ` · 桌面已扣 ${g().pileCount} 张` : ' · 你是第一个出牌的'}</span>${button('看牌', 'nian_begin', { icon: 'arrow' })}</div>`;
    return waiting(`等待 ${escape(nameOf(p))}`, `${g().theme.emoji} 本轮声称「${g().theme.name}」 · 桌面已扣 ${g().pileCount} 张`, '<span class="turn-step">对方看牌后会出牌或质疑</span>');
  }
  function nianPlay() {
    const p = g().currentPlayer;
    if (!myTurn()) {
      return `<div class="game-card play-card nian-play">${turnHeaderNian(p)}
        <div class="prompt"><span class="eyebrow accent-text">本轮主题</span><h1>${g().theme.emoji} ${g().theme.name}</h1><p>${escape(nameOf(p))} 正在暗扣出牌…</p></div>
        <div class="nian-pile-info">桌面暗牌：${g().pileCount} 张${g().lastPlay ? ` · 上家 ${escape(nameOf(g().lastPlay.player))} 扣了 ${g().lastPlay.count} 张` : ''}</div>
        <div class="hand-counts">${g().players.map((n, i) => `<span class="tiny-tag">${escape(n)} · ${g().handCounts[i]} 张</span>`).join('')}</div></div>`;
    }
    const hand = g().myHand, peek = g().myPeek;
    const canChallenge = !!g().lastPlay, selCount = g().selected.length;
    return `<div class="game-card play-card nian-play">${turnHeaderNian(p)}
      <div class="prompt"><span class="eyebrow accent-text">本轮主题</span><h1>${g().theme.emoji} ${g().theme.name}</h1><p>出牌时声称「全是${g().theme.name}」。🎆烟花算任何牌。👻年兽是侦察弹。</p></div>
      <div class="nian-peek"><span class="peek-label">${icon('eye')} 你偷看到 ${escape(nameOf(peek.from))} 的一张牌：</span>${nianCard(peek.card)}</div>
      <div class="nian-hand-label">你的手牌 <small>选 1–3 张暗扣出牌</small></div>
      <div class="nian-hand">${hand.map(c => nianCard(c, { action: 'nian_select', selected: g().selected.includes(c.uid) })).join('')}</div>
      <div class="nian-pile-info">桌面暗牌：${g().pileCount} 张${canChallenge ? ` · 上家 ${escape(nameOf(g().lastPlay.player))} 扣了 ${g().lastPlay.count} 张` : ''}</div>
      <div class="play-actions">${canChallenge ? button('质疑上家！', 'nian_challenge', { variant: 'secondary', icon: 'eye' }) : ''}${button(`出牌 · 声称全是${g().theme.name}${selCount ? ` (${selCount})` : ''}`, 'nian_play', { disabled: !selCount, icon: 'arrow' })}</div></div>`;
  }
  function nianReveal() {
    const r = g().revealResult;
    if (r.type === 'draw') return `<div class="game-card play-card"><div class="nian-result-banner draw"><h1>全员出完，无人质疑</h1><p>所有牌都暗扣完了，本轮不计分。</p></div><div class="play-actions">${hostNext('nian_next', g().round + 1 >= g().totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
    const claimer = escape(nameOf(r.claimer)), challenger = escape(nameOf(r.challenger));
    const isLie = r.type === 'lie';
    const delta = isLie ? `<span class="minus">${claimer} −2</span><span class="plus">${challenger} +2</span>` : `<span class="minus">${challenger} −2</span><span class="plus">${claimer} +2</span>`;
    return `<div class="game-card play-card"><div class="nian-result-banner ${r.type}"><h1>${isLie ? '抓到骗子！' : '全是真的'}</h1><p>${isLie ? `${claimer} 说了谎` : `${challenger} 看走眼了`}</p><div class="nian-score-delta">${delta}</div></div>
      <div class="nian-reveal-cards"><span class="reveal-label">${claimer} 暗扣的牌翻开：</span><div class="nian-hand">${r.cards.map(c => nianCard(c)).join('')}</div></div>
      <div class="play-actions">${hostNext('nian_next', g().round + 1 >= g().totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
  }
  function nianGhost() {
    const r = g().revealResult, claimer = escape(nameOf(r.claimer));
    return `<div class="game-card play-card nian-ghost-card"><div class="nian-result-banner draw" style="border-color:#8a5a2444;background:linear-gradient(160deg,#332013,#241810)"><h1 style="color:var(--gold-bright)">年兽现身！</h1><p>${claimer} 打出了年兽牌。不扣分——但情报泄露了。</p></div>
      <div class="nian-reveal-cards"><span class="reveal-label">翻开的牌：</span><div class="nian-hand">${r.cards.map(c => nianCard(c)).join('')}</div></div>
      <div class="nian-ghost-reveals">${g().ghostReveals.map(({ player, card }) => `<div class="ghost-reveal-row">${avatar(player, nameOf(player))}<strong>${escape(nameOf(player))}</strong>${nianCard(card)}</div>`).join('')}</div>
      <div class="play-actions">${hostNext('nian_next', g().round + 1 >= g().totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
  }
  function nianFinal() {
    const sorted = N.ranking(g().points);
    const winners = sorted.filter(e => e.place === 1).map(e => escape(nameOf(e.player)));
    return `<div class="game-card board-card final-card"><div class="board-intro"><span class="mode-icon tint-red">${icon('trophy')}</span><div><h1>今晚冠军</h1></div></div>
      <p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>
      <ol class="ranking">${sorted.map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number">${pad(place)}</span>${avatar(player, nameOf(player))}<strong>${escape(nameOf(player))}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>
      <div class="play-actions">${isHost() ? `${button('回到大厅', 'back_lobby', { variant: 'secondary' })}${button('原班人马再来一局', 'replay', { icon: 'rotate' })}` : '<p class="muted center-text">等待房主开启下一局…</p>'}</div></div>`;
  }
  function nianMatch() {
    const content = g().phase === 'handoff' ? nianHandoff() : g().phase === 'play' ? nianPlay() : g().phase === 'reveal' ? nianReveal() : g().phase === 'ghost' ? nianGhost() : nianFinal();
    main.innerHTML = `<div class="flow match tint-red">${topbar()}${offlineBanner()}${nianHeader()}${content}</div>`;
    fillIcons(main);
  }

  // ---------- 大话骰 ----------
  const PIP_MAP = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function die(v, cls = '') {
    return `<span class="die${v === 1 ? ' wild' : ''}${cls ? ` ${cls}` : ''}" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => PIP_MAP[v].includes(i) ? '<i class="pip"></i>' : '<i></i>').join('')}</span>`;
  }
  function diceHeader() {
    return `<div class="match-meta"><span class="tiny-tag tint-blue">${icon('dice')} 大话骰</span><span class="round-count">第 <strong>${pad(Math.min(g().round + 1, g().totalRounds))}</strong> / ${pad(g().totalRounds)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${Array.from({ length: g().totalRounds }, (_, i) => `<i class="${i <= g().round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function diceHandoff() {
    const p = g().currentPlayer;
    const bidInfo = g().bid ? `当前叫价：「${g().bid.qty} 个 ${g().bid.face}」` : '第一个叫价';
    if (myTurn()) return `<div class="game-card handoff">${avatar(p, nameOf(p), 'large')}<h1>轮到你了</h1><p>看看自己的骰子，跟价或质疑。</p><span class="turn-step">${bidInfo} · 1 是癞子</span>${button('看骰子', 'dice_begin', { icon: 'arrow' })}</div>`;
    return waiting(`等待 ${escape(nameOf(p))}`, `${bidInfo} · 1 是癞子`, '<span class="turn-step">对方看骰子后会叫价或质疑</span>');
  }
  function dicePlay() {
    const p = g().currentPlayer, bid = g().bid;
    if (!myTurn()) {
      return `<div class="game-card play-card dice-play">${turnHeaderNian(p)}
        ${bid ? `<div class="dice-bid-banner"><span>当前叫价</span><strong>${bid.qty} 个 ${bid.face}</strong><small>叫价人：${escape(nameOf(bid.player))}</small></div>` : `<div class="dice-bid-banner"><span>当前叫价</span><strong>还没有</strong><small>${escape(nameOf(p))} 开价</small></div>`}
        <div class="prompt"><p>${escape(nameOf(p))} 正在看自己的骰子叫价…</p></div>
        <div class="hand-counts">${g().players.map((n, i) => `<span class="tiny-tag">${escape(n)} · ${g().handCounts[i]} 颗</span>`).join('')}</div></div>`;
    }
    const hand = g().myHand;
    const maxQty = g().players.length * D.DICE;
    const myCount = hand.filter(d => bid && (d === bid.face || d === 1)).length;
    const qtyButtons = Array.from({ length: maxQty }, (_, i) => i + 1).map(q => {
      const qtyOk = !bid || q > bid.qty || (q === bid.qty && bid.face < 6);
      return `<button type="button" class="bid-pill${g().selQty === q ? ' selected' : ''}" data-action="dice_sel_qty" data-value="${q}" ${qtyOk ? '' : 'disabled'}>${q}</button>`;
    }).join('');
    const faceButtons = [2, 3, 4, 5, 6].map(f => {
      const faceOk = g().selQty > 0 && D.canRaise(bid, g().selQty, f);
      return `<button type="button" class="bid-pill face${g().selFace === f ? ' selected' : ''}" data-action="dice_sel_face" data-value="${f}" ${faceOk ? '' : 'disabled'}>${f}</button>`;
    }).join('');
    const ready = g().selQty > 0 && g().selFace > 0 && D.canRaise(bid, g().selQty, g().selFace);
    return `<div class="game-card play-card dice-play">${turnHeaderNian(p)}
      ${bid ? `<div class="dice-bid-banner"><span>当前叫价</span><strong>${bid.qty} 个 ${bid.face}</strong><small>叫价人：${escape(nameOf(bid.player))} · 你手里${bid.face === 1 ? '癞子' : `${bid.face} 点和癞子`}共 ${myCount} 个</small></div>` : `<div class="dice-bid-banner"><span>当前叫价</span><strong>还没有</strong><small>你开价，怎么吹都行</small></div>`}
      <div class="nian-hand-label">你的骰子 <small>只有你能看到</small></div>
      <div class="dice-row">${hand.map(v => die(v)).join('')}</div>
      <div class="nian-hand-label">加码叫价 <small>数量或点数必须比现在高</small></div>
      <div class="bid-label">数量（个）</div><div class="bid-row">${qtyButtons}</div>
      <div class="bid-label">点数</div><div class="bid-row">${faceButtons}</div>
      <div class="play-actions">${bid ? button('开盅质疑！', 'dice_challenge', { variant: 'secondary', icon: 'eye' }) : ''}${button(`叫「${g().selQty && g().selFace ? `${g().selQty} 个 ${g().selFace}` : '价'}」`, 'dice_raise', { disabled: !ready, icon: 'arrow' })}</div></div>`;
  }
  function diceReveal() {
    const r = g().revealResult;
    const bidder = escape(nameOf(r.bidder)), challenger = escape(nameOf(r.challenger));
    const met = r.type === 'truth';
    const delta = met ? `<span class="minus">${challenger} −2</span><span class="plus">${bidder} +2</span>` : `<span class="minus">${bidder} −2</span><span class="plus">${challenger} +2</span>`;
    return `<div class="game-card play-card"><div class="nian-result-banner ${r.type}"><h1>${met ? '叫价成立！' : '吹牛被抓！'}</h1><p>叫价「${r.qty} 个 ${r.face}」，全桌实际 ${r.total} 个（癞子算数）</p><div class="nian-score-delta">${delta}</div></div>
      <div class="nian-ghost-reveals">${r.hands.map((hand, i) => `<div class="ghost-reveal-row">${avatar(i, nameOf(i))}<strong>${escape(nameOf(i))}</strong><span class="dice-row small">${hand.map(v => die(v)).join('')}</span></div>`).join('')}</div>
      <div class="play-actions">${hostNext('dice_next', g().round + 1 >= g().totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
  }
  function diceFinal() {
    const sorted = D.ranking(g().points);
    const winners = sorted.filter(e => e.place === 1).map(e => escape(nameOf(e.player)));
    return `<div class="game-card board-card final-card tint-blue"><div class="board-intro"><span class="mode-icon tint-blue">${icon('trophy')}</span><div><h1>今晚冠军</h1></div></div>
      <p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>
      <ol class="ranking">${sorted.map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number">${pad(place)}</span>${avatar(player, nameOf(player))}<strong>${escape(nameOf(player))}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>
      <div class="play-actions">${isHost() ? `${button('回到大厅', 'back_lobby', { variant: 'secondary' })}${button('原班人马再来一局', 'replay', { icon: 'rotate' })}` : '<p class="muted center-text">等待房主开启下一局…</p>'}</div></div>`;
  }
  function diceMatch() {
    const content = g().phase === 'handoff' ? diceHandoff() : g().phase === 'play' ? dicePlay() : g().phase === 'reveal' ? diceReveal() : diceFinal();
    main.innerHTML = `<div class="flow match tint-blue">${topbar()}${offlineBanner()}${diceHeader()}${content}</div>`;
    fillIcons(main);
  }

  // ---------- 扩展玩法通用 ----------
  function extraHeader(theme, iconName, name) {
    return `<div class="match-meta"><span class="tiny-tag tint-${theme}">${icon(iconName)} ${name}</span><span class="round-count">第 <strong>${pad(Math.min(g().round + 1, g().totalRounds))}</strong> / ${pad(g().totalRounds)} 轮</span></div>
      <div class="round-track" aria-hidden="true">${Array.from({ length: g().totalRounds }, (_, i) => `<i class="${i <= g().round ? 'reached' : ''}"></i>`).join('')}</div>`;
  }
  function extraFinal(theme) {
    const sorted = G.ranking(g().points);
    const winners = sorted.filter(e => e.place === 1).map(e => escape(nameOf(e.player)));
    return `<div class="game-card board-card final-card tint-${theme}"><div class="board-intro"><span class="mode-icon tint-${theme}">${icon('trophy')}</span><div><h1>今晚冠军</h1></div></div>
      <p class="champions">${winners.join('、')}${winners.length > 1 ? ' 并列第一' : ''}</p>
      <ol class="ranking">${sorted.map(({ player, score, place }) => `<li class="rank-row ${place === 1 ? 'rank-leader' : ''}"><span class="rank-number">${pad(place)}</span>${avatar(player, nameOf(player))}<strong>${escape(nameOf(player))}</strong><b>${score} <small>分</small></b></li>`).join('')}</ol>
      <div class="play-actions">${isHost() ? `${button('回到大厅', 'back_lobby', { variant: 'secondary' })}${button('原班人马再来一局', 'replay', { icon: 'rotate' })}` : '<p class="muted center-text">等待房主开启下一局…</p>'}</div></div>`;
  }
  function extraMatch(theme, iconName, name, content) {
    main.innerHTML = `<div class="flow match tint-${theme}">${topbar()}${offlineBanner()}${extraHeader(theme, iconName, name)}${content}</div>`;
    fillIcons(main);
  }
  function bombContent() {
    const x = g();
    if (x.phase === 'final') return extraFinal('peach');
    if (x.phase === 'reveal') {
      const r = x.revealResult;
      return `<div class="game-card play-card"><div class="nian-result-banner lose"><h1>💥 炸弹爆了</h1><p>炸弹是 ${r.bomb}，${escape(nameOf(r.player))} 猜了 ${r.value} 踩中</p><div class="nian-score-delta"><span class="minus">${escape(nameOf(r.player))} −2</span></div></div>
        <div class="guess-list static">${x.history.map(hh => `<div class="guess-row"><span>${escape(nameOf(hh.player))} 猜 ${hh.value}</span><em>范围 ${hh.lo}–${hh.hi}</em></div>`).join('')}</div>
        <div class="play-actions">${hostNext('bomb_next', x.round + 1 >= x.totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
    }
    const range = `<div class="bomb-range"><span>${x.lo}</span><i>—</i><span>${x.hi}</span></div><p class="muted center-text">炸弹藏在中间，猜中者 −2 分</p>`;
    const last = x.lastGuess ? `<p class="muted center-text">上家 ${escape(nameOf(x.lastGuess.player))} 猜了 ${x.lastGuess.value}</p>` : '';
    if (x.phase === 'handoff') {
      if (myTurn()) return `<div class="game-card handoff">${avatar(curIdx(), nameOf(curIdx()), 'large')}<h1>轮到你了</h1><p>确认没人偷看，再开始猜。</p><span class="turn-step">范围 ${x.lo}–${x.hi}</span>${button('开始猜', 'bomb_begin', { icon: 'arrow' })}</div>`;
      return waiting(`等待 ${escape(nameOf(curIdx()))}`, `范围 ${x.lo}–${x.hi}`, '<span class="turn-step">对方确认后开始猜</span>');
    }
    if (myTurn()) return `<div class="game-card play-card">${range}<div class="num-row"><input id="bomb-input" class="num-input" type="number" inputmode="numeric" min="${x.lo}" max="${x.hi}" placeholder="${x.lo}–${x.hi}">${button('猜！', 'bomb_guess_submit', { icon: 'flame' })}</div>${last}</div>`;
    return `<div class="game-card play-card">${range}<div class="prompt"><p>${escape(nameOf(curIdx()))} 正在猜…</p></div>${last}</div>`;
  }
  function undercoverContent() {
    const x = g();
    if (x.phase === 'final') return extraFinal('purple');
    if (x.phase === 'reveal') {
      const r = x.revealResult;
      const ucWord = r.words[r.undercoverIdx];
      const civWord = r.words.find((w, i) => i !== r.undercoverIdx);
      return `<div class="game-card play-card"><div class="nian-result-banner ${r.winner === 'civilian' ? 'truth' : 'lie'}"><h1>${r.winner === 'civilian' ? '平民获胜！' : '卧底获胜！'}</h1><p>${r.eliminated >= 0 ? `投出了 ${escape(nameOf(r.eliminated))}` : '平票，无人出局'}</p></div>
        <div class="prompt"><span class="eyebrow accent-text">卧底是 ${escape(nameOf(r.undercoverIdx))}</span><h1>卧底词「${escape(ucWord)}」</h1><p>平民词「${escape(civWord)}」</p></div>
        <div class="play-actions">${hostNext('uc_next', x.round + 1 >= x.totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
    }
    const wordBanner = `<div class="word-banner"><span class="eyebrow accent-text">你的词（别念出来）</span><strong>${escape(x.myWord ?? '')}</strong></div>`;
    const descList = `<div class="desc-list">${x.descriptions.map(d => `<div class="desc-row">${avatar(d.player, nameOf(d.player))}<span><strong>${escape(nameOf(d.player))}</strong>：${escape(d.text)}</span></div>`).join('') || '<p class="muted">还没有描述</p>'}</div>`;
    if (x.phase === 'describe') {
      const input = myTurn() ? `<div class="num-row"><input id="uc-desc" class="num-input text" type="text" maxlength="40" placeholder="一句话描述你的词…">${button('提交', 'uc_describe_submit', { icon: 'chat' })}</div>` : `<div class="prompt"><p>${escape(nameOf(curIdx()))} 正在描述…</p></div>`;
      return `<div class="game-card play-card">${wordBanner}${input}${descList}</div>`;
    }
    const myVoted = x.voted.includes(myIndex());
    const choices = myVoted
      ? `<div class="vote-status">${x.players.map((n, i) => `<span class="tiny-tag ${x.voted.includes(i) ? 'tint-gold' : ''}">${escape(n)} · ${x.voted.includes(i) ? '已投' : '等待'}</span>`).join('')}</div>`
      : `<div class="guess-list">${x.players.map((n, i) => i === myIndex() ? '' : `<button type="button" class="guess-button" data-action="uc_vote" data-value="${i}">${avatar(i, n)}<strong>${escape(n)}</strong>${icon('arrow')}</button>`).join('')}</div>`;
    return `<div class="game-card play-card">${wordBanner}${descList}<div class="prompt"><span class="eyebrow accent-text">投票揪卧底</span><p>谁的描述最不像你的词？</p></div>${choices}</div>`;
  }
  function twotruthsContent() {
    const x = g();
    if (x.phase === 'final') return extraFinal('pink');
    if (x.phase === 'reveal') {
      const r = x.revealResult;
      return `<div class="game-card play-card"><div class="prompt reveal-prompt"><span class="eyebrow accent-text">揭晓</span><h1>假的是第 ${r.lieIdx + 1} 条</h1></div>
        <div class="statement-list">${x.statements.map((s, i) => `<div class="statement-row ${i === r.lieIdx ? 'lie' : ''}"><b>${i + 1}</b><span>${escape(s)}</span><em>${i === r.lieIdx ? '假' : '真'}</em></div>`).join('')}</div>
        <div class="vote-status">${x.players.map((n, i) => i === x.author ? `<span class="tiny-tag">${escape(n)} · 作者</span>` : `<span class="tiny-tag ${r.correct.includes(i) ? 'tint-gold' : ''}">${escape(n)} · ${r.correct.includes(i) ? '猜中 +2' : '被骗'}</span>`).join('')}</div>
        <div class="play-actions">${hostNext('tt_next', x.round + 1 >= x.totalRounds ? '公布冠军' : '下一位作者')}</div></div>`;
    }
    if (x.phase === 'submit') {
      if (myTurn()) return `<div class="game-card play-card"><div class="prompt"><span class="eyebrow accent-text">你是作者</span><h1>写三条关于自己的事</h1><p>其中一条是假的，别让大家猜中。</p></div>
        <div class="tt-form"><input id="tt-0" class="num-input text" type="text" maxlength="40" placeholder="第 1 条…"><input id="tt-1" class="num-input text" type="text" maxlength="40" placeholder="第 2 条…"><input id="tt-2" class="num-input text" type="text" maxlength="40" placeholder="第 3 条…">
        <p class="muted">哪条是假的？点一下标记</p><div class="bid-row">${[0, 1, 2].map(i => `<button type="button" class="bid-pill" data-action="tt_lie_pick" data-value="${i}">第 ${i + 1} 条</button>`).join('')}</div>
        <div class="play-actions">${button('提交三条', 'tt_submit', { icon: 'check', disabled: true })}</div></div></div>`;
      return waiting(`等待 ${escape(nameOf(x.author))}`, '作者正在写三条事', '<span class="turn-step">写完后大家猜哪条假</span>');
    }
    const isAuthor = myIndex() === x.author;
    const myVoted = x.voted.includes(myIndex());
    const list = `<div class="statement-list">${x.statements.map((s, i) => `<div class="statement-row"><b>${i + 1}</b><span>${escape(s)}</span></div>`).join('')}</div>`;
    const body = isAuthor ? '<div class="prompt"><p>你是作者，等大家猜。</p></div>'
      : myVoted ? `<div class="vote-status">${x.players.map((n, i) => i === x.author ? '' : `<span class="tiny-tag ${x.voted.includes(i) ? 'tint-gold' : ''}">${escape(n)} · ${x.voted.includes(i) ? '已猜' : '等待'}</span>`).join('')}</div>`
      : `<div class="bid-row">${[0, 1, 2].map(i => `<button type="button" class="bid-pill face" data-action="tt_vote" data-value="${i}">第 ${i + 1} 条</button>`).join('')}</div>`;
    return `<div class="game-card play-card"><div class="prompt"><span class="eyebrow accent-text">猜哪条是假的</span><h1>作者：${escape(nameOf(x.author))}</h1></div>${list}${body}</div>`;
  }
  function priceContent() {
    const x = g();
    if (x.phase === 'final') return extraFinal('blue');
    const item = `<div class="price-item"><span>${x.item.emoji}</span><div><strong>${escape(x.item.name)}</strong><p>单位：${escape(x.item.unit)}</p></div></div>`;
    if (x.phase === 'reveal') {
      const r = x.revealResult;
      return `<div class="game-card play-card">${item}<div class="prompt reveal-prompt"><span class="eyebrow accent-text">正确答案</span><h1>${r.answer} ${escape(x.item.unit)}</h1></div>
        <div class="guess-list static">${r.guesses.map(gx => `<div class="guess-row ${r.winners.includes(gx.player) ? 'closest' : ''}"><span>${escape(nameOf(gx.player))} · 出价 ${gx.value}</span><em>${r.winners.includes(gx.player) ? '最接近 +2' : '差 ' + gx.diff}</em></div>`).join('')}</div>
        <div class="play-actions">${hostNext('price_next', x.round + 1 >= x.totalRounds ? '公布冠军' : '下一轮')}</div></div>`;
    }
    const guessed = x.guessed.includes(myIndex());
    const body = guessed
      ? `<div class="vote-status">${x.players.map((n, i) => `<span class="tiny-tag ${x.guessed.includes(i) ? 'tint-gold' : ''}">${escape(n)} · ${x.guessed.includes(i) ? '已出价' : '等待'}</span>`).join('')}</div>`
      : `<div class="num-row"><input id="price-input" class="num-input" type="number" inputmode="numeric" min="0" placeholder="你的出价">${button('出价', 'price_guess_submit', { icon: 'check' })}</div>`;
    return `<div class="game-card play-card">${item}<div class="prompt"><span class="eyebrow accent-text">秘密出价</span><p>最接近真实价格的人 +2 分。</p></div>${body}</div>`;
  }
  function match() {
    const game = g().game;
    if (game === 'nian') { nianMatch(); return; }
    if (game === 'dice') { diceMatch(); return; }
    if (game === 'bomb') { extraMatch('peach', 'flame', '数字炸弹', bombContent()); return; }
    if (game === 'undercover') { extraMatch('purple', 'eye', '谁是卧底', undercoverContent()); return; }
    if (game === 'twotruths') { extraMatch('pink', 'chat', '两真一假', twotruthsContent()); return; }
    if (game === 'price') { extraMatch('blue', 'trophy', '猜价格', priceContent()); return; }
    partyMatch();
  }

  function render(focus = true) {
    const y = window.scrollY;
    if (!session) { screen = 'home'; home(); }
    else if (!snap) { screen = 'loading'; loading(); }
    else if (snap.phase === 'lobby') { screen = 'lobby'; lobby(); }
    else { screen = 'match'; match(); }
    wasExpired = false;
    paintTimers();
    if (focus) {
      const heading = main.querySelector('h1');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
    } else window.scrollTo(0, y);
  }

  function paintTimers() {
    const { year, days, hours, minutes, seconds, total } = G.countdown();
    const clockMini = document.querySelector('#clock-mini');
    if (clockMini) {
      const ed = document.querySelector('#edition'); if (ed) ed.textContent = `跨年派对 · ${year}`;
      clockMini.textContent = total ? `${days ? `${days} 天 ` : ''}${pad(hours)}:${pad(minutes)}:${pad(seconds)}` : '新年快乐';
    }
    const clockFull = document.querySelector('#clock-full');
    if (clockFull) {
      clockFull.querySelectorAll('strong').forEach((el, i) => { el.textContent = pad([days, hours, minutes, seconds][i]); });
      document.querySelector('#clock-caption').textContent = total ? `以本机时间为准 · 迎接 ${year} 年` : `${year}，新年快乐！`;
    }
    const timerValue = document.querySelector('#timer-value');
    if (!timerValue || !g() || !g().deadline) return;
    const remaining = Math.max(0, g().deadline - (Date.now() + offset));
    const base = g().rounds[g().round].type === 'rush' ? 5000 : 25000;
    timerValue.textContent = `${pad(Math.ceil(remaining / 1000))} 秒`;
    const prog = document.querySelector('#time-progress'); if (prog) prog.style.transform = `scaleX(${remaining / base})`;
    if (!remaining && !wasExpired) {
      wasExpired = true;
      document.querySelector('#timer-label').textContent = '时间到';
      const alert = document.querySelector('#timer-alert'); if (alert) alert.textContent = '时间到';
      timerValue.closest('.timer').classList.add('expired');
      const claim = document.querySelector('[data-action="claim"]');
      if (claim) { claim.disabled = true; claim.textContent = '时间到 · 未猜中'; }
    }
  }

  function dialog(title, content) {
    if (!overlay.open) restoreFocus = document.activeElement;
    overlay.innerHTML = `<div class="dialog-frame"><div class="dialog-head"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close" type="button" aria-label="关闭" autofocus>${icon('close')}</button></div>${content}</div>`;
    if (!overlay.open) overlay.showModal();
    else overlay.querySelector('[autofocus]').focus();
    fillIcons(overlay);
    paintTimers();
  }

  async function share() {
    const url = `${location.origin}${location.pathname}?room=${session.code}`;
    const text = `来「零点开场」一起玩！房间码 ${session.code}，点开链接直接加入：${url}`;
    if (navigator.share) {
      try { await navigator.share({ title: '零点开场', text, url }); return; }
      catch (e) { if (e?.name === 'AbortError') return; }
    }
    let copied = false;
    try { if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); copied = true; } } catch { /* ignore */ }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.focus(); ta.select();
        copied = document.execCommand('copy'); document.body.removeChild(ta);
      } catch { copied = false; }
    }
    if (copied) toast('邀请链接已复制，发给朋友吧');
    else window.prompt('长按复制下面的邀请内容，发给朋友：', text);
  }

  // ---------- 事件 ----------
  document.addEventListener('input', event => {
    const el = event.target;
    if (el.matches('input[name="mode"]')) { draft.mode = el.value; if (screen === 'lobby') render(false); }
    else if (el.matches('input[name="count"]')) draft.count = Number(el.value);
  });
  main.addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.target;
    if (form.id === 'create-form') {
      const name = form.name.value.trim();
      const errEl = document.querySelector('#create-error');
      try {
        const s = await api('POST', '/api/rooms', { name });
        enterRoom(s, s.code, s.pid, s.tok, name);
      } catch (e) { errEl.textContent = errText(e); errEl.hidden = false; }
    } else if (form.id === 'join-form') {
      const code = form.code.value.toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 5);
      const name = form.name.value.trim();
      const errEl = document.querySelector('#join-error');
      if (code.length !== 5) { errEl.textContent = '房间码是 5 位字母数字。'; errEl.hidden = false; return; }
      try {
        const s = await api('POST', `/api/rooms/${code}/join`, { name });
        enterRoom(s, code, s.pid, s.tok, name);
      } catch (e) { errEl.textContent = errText(e); errEl.hidden = false; }
    }
  });
  overlay.addEventListener('close', () => {
    const target = restoreFocus; restoreFocus = null;
    if (target?.isConnected && document.activeElement === document.body) target.focus({ preventScroll: true });
  });
  overlay.addEventListener('click', event => { if (event.target === overlay) overlay.close(); });
  document.addEventListener('click', event => {
    const el = event.target.closest('button[data-action]');
    if (!el || el.disabled) return;
    const { action, value } = el.dataset;
    switch (action) {
      case 'focus-create': document.querySelector('#create-name')?.focus(); break;
      case 'show_join': { const cf = document.querySelector('#create-form'), jf = document.querySelector('#join-form'); if (cf && jf) { cf.hidden = true; jf.hidden = false; document.querySelector('#join-code')?.focus(); } break; }
      case 'show_create': { const cf = document.querySelector('#create-form'), jf = document.querySelector('#join-form'); if (cf && jf) { jf.hidden = true; cf.hidden = false; document.querySelector('#create-name')?.focus(); } break; }
      case 'close': overlay.close(); break;
      case 'share': share(); break;
      case 'leave': leaveRoom(); break;
      case 'start_game': send('start_game', { mode: draft.mode, count: draft.count }); break;
      case 'back_lobby': send('back_to_lobby'); break;
      case 'replay': send('replay'); break;
      case 'begin': send('begin'); break;
      case 'rush_result': send('rush_result', { ok: value === 'yes' }); break;
      case 'vote': send('vote', { choice: value }); break;
      case 'claim': send('claim'); break;
      case 'clue_result': send('clue_result', { target: value === 'none' ? null : Number(value) }); break;
      case 'truth_pick': send('truth_pick', { pick: value }); break;
      case 'truth_result': send('truth_result', { ok: value === 'yes' }); break;
      case 'likely_result': send('likely_result', { target: Number(value) }); break;
      case 'reveal_next': send('reveal_next'); break;
      case 'next_round': send('next_round'); break;
      case 'nian_begin': send('nian_begin'); break;
      case 'nian_select': send('nian_select', { uid: value }); break;
      case 'nian_play': send('nian_play'); break;
      case 'nian_challenge': send('nian_challenge'); break;
      case 'nian_next': send('nian_next'); break;
      case 'dice_begin': send('dice_begin'); break;
      case 'dice_sel_qty': send('dice_sel_qty', { v: Number(value) }); break;
      case 'dice_sel_face': send('dice_sel_face', { v: Number(value) }); break;
      case 'dice_raise': send('dice_raise'); break;
      case 'dice_challenge': send('dice_challenge'); break;
      case 'dice_next': send('dice_next'); break;
      case 'bomb_begin': send('bomb_begin'); break;
      case 'bomb_guess_submit': { const v = document.querySelector('#bomb-input')?.value; if (v == null || v === '') { toast('先填一个数。'); break; } send('bomb_guess', { v: Number(v) }); break; }
      case 'bomb_next': send('bomb_next'); break;
      case 'uc_describe_submit': { const t = document.querySelector('#uc-desc')?.value.trim(); if (!t) { toast('写一句描述。'); break; } send('uc_describe', { text: t }); break; }
      case 'uc_vote': send('uc_vote', { target: Number(value) }); break;
      case 'uc_next': send('uc_next'); break;
      case 'tt_lie_pick': {
        ttLie = Number(value);
        main.querySelectorAll('[data-action="tt_lie_pick"]').forEach(b => b.classList.toggle('selected', Number(b.dataset.value) === ttLie));
        const sb = main.querySelector('[data-action="tt_submit"]'); if (sb) sb.disabled = false;
        break;
      }
      case 'tt_submit': {
        const texts = [0, 1, 2].map(i => document.querySelector('#tt-' + i)?.value.trim() || '');
        if (texts.some(t => !t)) { toast('三条都要写满。'); break; }
        if (ttLie == null) { toast('先标记哪条是假的。'); break; }
        send('tt_submit', { statements: texts, lie: ttLie });
        break;
      }
      case 'tt_vote': send('tt_vote', { target: Number(value) }); break;
      case 'tt_next': send('tt_next'); break;
      case 'price_guess_submit': { const v = document.querySelector('#price-input')?.value; if (v == null || v === '') { toast('先出价。'); break; } send('price_guess', { v: Number(v) }); break; }
      case 'price_next': send('price_next'); break;
      case 'score': if (g()) dialog('实时积分榜', `${ranking()}<p class="dialog-copy">排名相同表示当前同分。</p>`); break;
      case 'rules': dialog('这桌怎么玩？', `<p class="dialog-copy">创建房间后，朋友各自用手机输房间码加入。每人只控制自己，轮到你时界面会自动变成你的操作。房主负责开局和推进。累计积分最高的人赢，同分并列。</p><div class="rule-list">${Object.values(modes).filter(m => m.rule).map(m => `<div class="rule tint-${m.theme}"><span class="mode-icon">${icon(m.icon)}</span><div><strong>${m.name}</strong><p>${m.rule}</p></div></div>`).join('')}</div><p class="dialog-copy">喝什么自选，不喝也能拿冠军；任何回合都可跳过不强迫。</p>`); break;
      case 'clock': dialog('跨年倒计时', `<div class="clock-full" id="clock-full" role="timer">${['天', '时', '分', '秒'].map(unit => `<div><strong>00</strong><span>${unit}</span></div>`).join('')}</div><p class="dialog-copy" id="clock-caption"></p>`); break;
    }
  });

  fillIcons(document.querySelector('.masthead'));
  if (session) { render(true); startPolling(); }
  else render(false);
  setInterval(paintTimers, 140);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { paintTimers(); if (session) poll(); } });
  if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();