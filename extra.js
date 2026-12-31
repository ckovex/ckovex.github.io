// 零点开场 · 扩展玩法：数字炸弹 / 谁是卧底 / 两真一假 / 猜价格。纯状态机，服务端权威。
'use strict';
function mcRanking(points) {
  const sorted = points.map((score, player) => ({ player, score })).sort((a, b) => b.score - a.score || a.player - b.player);
  return sorted.map(e => ({ ...e, place: sorted.findIndex(x => x.score === e.score) + 1 }));
}
function mcPlayers(names, min, max, label) {
  if (names.length < min || names.length > max) throw new RangeError(`${label}需要 ${min}–${max} 位玩家。`);
  const players = names.map((s, i) => s.trim() || `玩家 ${i + 1}`);
  if (players.some(n => [...n].length > 12)) throw new RangeError('昵称最多 12 个字。');
  if (new Set(players.map(n => n.normalize('NFKC').toLowerCase())).size !== players.length) throw new RangeError('有重复昵称，改一下就能开赛。');
  return players;
}
function mcText(s, max) {
  const t = String(s == null ? '' : s).trim();
  if (!t || [...t].length > max) return null;
  return t;
}

// —— 数字炸弹：1–100 藏一个数，轮流猜并收窄范围，踩中者扣分。——
(() => {
  const ROUNDS = 5, RANGE = 100;
  function dealRound(state, random) {
    state.bomb = 1 + Math.floor(random() * RANGE);
    state.lo = 1; state.hi = RANGE;
    state.lastGuess = null; state.history = []; state.revealResult = null;
    state.roundStarter = state.round % state.players.length;
    state.currentPlayer = state.roundStarter;
    state.phase = 'handoff';
  }
  function create(names, random = Math.random) {
    const players = mcPlayers(names, 2, 10, '数字炸弹');
    const state = { game: 'bomb', players, points: players.map(() => 0), round: 0, totalRounds: ROUNDS, phase: 'handoff', bomb: 0, lo: 1, hi: RANGE, currentPlayer: 0, roundStarter: 0, lastGuess: null, history: [], revealResult: null };
    dealRound(state, random);
    return state;
  }
  function begin(state) { if (state.phase === 'handoff') state.phase = 'play'; }
  function guess(state, value) {
    if (state.phase !== 'play') return;
    const v = Math.round(Number(value));
    if (!Number.isFinite(v) || v < state.lo || v > state.hi) return;
    const cur = state.currentPlayer;
    if (v === state.bomb) {
      state.points[cur] -= 2;
      state.revealResult = { type: 'boom', player: cur, value: v, bomb: state.bomb };
      state.phase = 'reveal';
      return;
    }
    if (v < state.bomb) state.lo = v + 1; else state.hi = v - 1;
    state.lastGuess = { player: cur, value: v };
    state.history.push({ player: cur, value: v, lo: state.lo, hi: state.hi });
    state.currentPlayer = (cur + 1) % state.players.length;
    state.phase = 'handoff';
  }
  function nextRound(state, random = Math.random) {
    if (state.phase !== 'reveal') return;
    state.round++;
    if (state.round >= state.totalRounds) { state.phase = 'final'; return; }
    dealRound(state, random);
  }
  globalThis.BombGame = { ROUNDS, RANGE, create, begin, guess, nextRound, ranking: mcRanking };
})();

// —— 谁是卧底：每人一个词，卧底词不同；轮流描述后投票揪卧底。——
(() => {
  const ROUNDS = 3;
  const PAIRS = [
    ['饺子', '馄饨'], ['奶茶', '咖啡'], ['手机', '平板'], ['月亮', '太阳'],
    ['医生', '护士'], ['火锅', '麻辣烫'], ['猫', '狗'], ['篮球', '足球'],
    ['微信', 'QQ'], ['面包', '蛋糕'], ['雨伞', '雨衣'], ['老师', '教授'],
  ];
  function dealRound(state, random) {
    const pair = PAIRS[Math.floor(random() * PAIRS.length)];
    const n = state.players.length;
    state.undercoverIdx = Math.floor(random() * n);
    state.words = state.players.map((_, i) => i === state.undercoverIdx ? pair[1] : pair[0]);
    state.descriptions = []; state.votes = []; state.revealResult = null;
    state.roundStarter = state.round % n;
    state.currentPlayer = state.roundStarter;
    state.phase = 'describe';
  }
  function create(names, random = Math.random) {
    const players = mcPlayers(names, 3, 8, '谁是卧底');
    const state = { game: 'undercover', players, points: players.map(() => 0), round: 0, totalRounds: ROUNDS, phase: 'describe', words: [], undercoverIdx: -1, descriptions: [], votes: [], currentPlayer: 0, roundStarter: 0, revealResult: null };
    dealRound(state, random);
    return state;
  }
  function describe(state, text) {
    if (state.phase !== 'describe') return;
    const t = mcText(text, 40); if (!t) return;
    const cur = state.currentPlayer;
    if (state.descriptions.some(d => d.player === cur)) return;
    state.descriptions.push({ player: cur, text: t });
    if (state.descriptions.length >= state.players.length) state.phase = 'vote';
    else state.currentPlayer = (cur + 1) % state.players.length;
  }
  function vote(state, self, target) {
    if (state.phase !== 'vote') return;
    const n = state.players.length;
    const t = Math.round(Number(target));
    if (!Number.isFinite(t) || t < 0 || t >= n || t === self) return;
    if (state.votes.some(v => v.player === self)) return;
    state.votes.push({ player: self, target: t });
    if (state.votes.length < n) return;
    const tally = new Array(n).fill(0);
    for (const v of state.votes) tally[v.target]++;
    let eliminated = -1, best = 0, tie = false;
    tally.forEach((c, i) => { if (c > best) { best = c; eliminated = i; tie = false; } else if (c === best && c > 0) tie = true; });
    if (tie || best === 0) eliminated = -1;
    const winner = eliminated === state.undercoverIdx ? 'civilian' : 'undercover';
    if (winner === 'civilian') state.points.forEach((_, i) => { if (i !== state.undercoverIdx) state.points[i] += 2; });
    else state.points[state.undercoverIdx] += 2;
    state.revealResult = { undercoverIdx: state.undercoverIdx, words: [...state.words], votes: state.votes.map(v => ({ ...v })), eliminated, winner };
    state.phase = 'reveal';
  }
  function nextRound(state, random = Math.random) {
    if (state.phase !== 'reveal') return;
    state.round++;
    if (state.round >= state.totalRounds) { state.phase = 'final'; return; }
    dealRound(state, random);
  }
  globalThis.UndercoverGame = { ROUNDS, create, describe, vote, nextRound, ranking: mcRanking };
})();
// —— 两真一假：作者写三条（一假），其他人猜哪条假。——
(() => {
  function reset(state) {
    state.author = state.round % state.players.length;
    state.currentPlayer = state.author;
    state.statements = null; state.lieIdx = null; state.votes = []; state.revealResult = null;
    state.phase = 'submit';
  }
  function create(names) {
    const players = mcPlayers(names, 2, 8, '两真一假');
    const state = { game: 'twotruths', players, points: players.map(() => 0), round: 0, totalRounds: players.length, phase: 'submit', author: 0, currentPlayer: 0, statements: null, lieIdx: null, votes: [], revealResult: null };
    reset(state);
    return state;
  }
  function submit(state, statements, lie) {
    if (state.phase !== 'submit') return;
    if (!Array.isArray(statements) || statements.length !== 3) return;
    const texts = statements.map(s => mcText(s, 40));
    if (texts.some(t => !t)) return;
    if (new Set(texts).size !== 3) return;
    const l = Math.round(Number(lie));
    if (!Number.isFinite(l) || l < 0 || l > 2) return;
    state.statements = texts; state.lieIdx = l; state.votes = [];
    state.phase = 'vote';
  }
  function vote(state, self, target) {
    if (state.phase !== 'vote' || self === state.author) return;
    const t = Math.round(Number(target));
    if (!Number.isFinite(t) || t < 0 || t > 2) return;
    if (state.votes.some(v => v.player === self)) return;
    state.votes.push({ player: self, target: t });
    const voters = state.players.length - 1;
    if (state.votes.length < voters) return;
    const correct = state.votes.filter(v => v.target === state.lieIdx).map(v => v.player);
    for (const p of correct) state.points[p] += 2;
    state.points[state.author] += voters - correct.length;
    state.revealResult = { lieIdx: state.lieIdx, votes: state.votes.map(v => ({ ...v })), correct };
    state.phase = 'reveal';
  }
  function nextRound(state) {
    if (state.phase !== 'reveal') return;
    state.round++;
    if (state.round >= state.totalRounds) { state.phase = 'final'; return; }
    reset(state);
  }
  globalThis.TwoTruthsGame = { create, submit, vote, nextRound, ranking: mcRanking };
})();

// —— 猜价格：出示物品，全员秘密出价，最接近者得分。——
(() => {
  const ROUNDS = 5;
  const ITEMS = [
    { emoji: '🧋', name: '一杯奶茶', answer: 18, unit: '元' },
    { emoji: '🎬', name: '一张电影票', answer: 45, unit: '元' },
    { emoji: '🍜', name: '一碗拉面', answer: 28, unit: '元' },
    { emoji: '🚕', name: '打车 10 公里', answer: 35, unit: '元' },
    { emoji: '🎮', name: '一款 3A 游戏', answer: 298, unit: '元' },
    { emoji: '☕', name: '一杯连锁咖啡', answer: 30, unit: '元' },
    { emoji: '🍦', name: '一个冰淇淋', answer: 12, unit: '元' },
    { emoji: '🎤', name: 'KTV 一小时', answer: 88, unit: '元' },
    { emoji: '🍰', name: '一块蛋糕', answer: 32, unit: '元' },
    { emoji: '⛽', name: '一升汽油', answer: 8, unit: '元' },
  ];
  function dealRound(state, random) {
    const item = ITEMS[Math.floor(random() * ITEMS.length)];
    state.item = { emoji: item.emoji, name: item.name, unit: item.unit };
    state.answer = item.answer;
    state.guesses = []; state.revealResult = null;
    state.phase = 'guess';
  }
  function create(names, random = Math.random) {
    const players = mcPlayers(names, 2, 10, '猜价格');
    const state = { game: 'price', players, points: players.map(() => 0), round: 0, totalRounds: ROUNDS, phase: 'guess', item: null, answer: 0, guesses: [], revealResult: null, currentPlayer: 0 };
    dealRound(state, random);
    return state;
  }
  function guess(state, self, value) {
    if (state.phase !== 'guess') return;
    const v = Math.round(Number(value));
    if (!Number.isFinite(v) || v < 0 || v > 100000) return;
    if (state.guesses.some(x => x.player === self)) return;
    state.guesses.push({ player: self, value: v });
    if (state.guesses.length < state.players.length) return;
    const withDiff = state.guesses.map(x => ({ ...x, diff: Math.abs(x.value - state.answer) }));
    const min = Math.min(...withDiff.map(x => x.diff));
    const winners = withDiff.filter(x => x.diff === min).map(x => x.player);
    for (const p of winners) state.points[p] += 2;
    withDiff.sort((a, b) => a.diff - b.diff || a.player - b.player);
    state.revealResult = { answer: state.answer, guesses: withDiff, winners };
    state.phase = 'reveal';
  }
  function nextRound(state, random = Math.random) {
    if (state.phase !== 'reveal') return;
    state.round++;
    if (state.round >= state.totalRounds) { state.phase = 'final'; return; }
    dealRound(state, random);
  }
  globalThis.PriceGame = { ROUNDS, create, guess, nextRound, ranking: mcRanking };
})();