// 盘问台前端 — 名册 · 盘问 · 逐轮判定(self_eval 出口) · 披露 · 导出
const $ = (s) => document.querySelector(s);
const state = { persona: null, history: [], rounds: [], busy: false, lastAcc: null };

// ---------- 名册 ----------
async function loadRoster() {
  const list = await (await fetch('/api/personas')).json();
  const box = $('#roster');
  box.innerHTML = '';
  for (const p of list) {
    const el = document.createElement('div');
    el.className = 'card';
    el.title = p.tagline;
    const prov = p.provenance === 'real_twin' ? '<span class="badge real">真人</span>'
      : p.provenance === 'public_figure_grounded' ? '<span class="badge">公众</span>'
      : '<span class="badge">合成</span>';
    el.innerHTML = `
      <div class="ava">${p.name.slice(0, 1)}</div>
      <div class="body">
        <div class="nm">${p.name} ${prov}</div>
        <div class="role">${p.role}</div>
        <div class="detail">
          <div class="tag">“${p.tagline}”</div>
          <div class="st">立场${p.stance} · 语样${p.voice} · 脊柱${p.spine} · 维度${p.traits} · 缺口${p.gaps}</div>
        </div>
      </div>`;
    el.onclick = () => pick(p, el);
    box.appendChild(el);
  }
}

function pick(p, el) {
  document.querySelectorAll('.card').forEach((c) => c.classList.remove('active'));
  el.classList.add('active');
  state.persona = p;
  // 公众人物只有台上档:私下场景(熟朋友/老板)语义错位,自动切到访谈场景
  if (p.provenance === 'public_figure_grounded') {
    const sel = $('#interlocutor');
    for (const o of sel.options) if (o.text.includes('访谈者')) { sel.value = o.value; break; }
  }
  state.history = [];
  state.rounds = [];
  state.lastAcc = null;
  state.product = '';
  $('#twinName').textContent = p.name;
  $('#twinMeta').textContent = `${p.id} · ${p.grounding} · 语域[${p.registers.join(' ')}]`;
  $('#thread').innerHTML = '';
  $('#msg').disabled = false; $('#send').disabled = false;
  $('#btnExport').disabled = false; $('#btnReport').disabled = false;
  $('#msg').focus();
}

// ---------- 盘问 ----------
function addBubble(role, text, cls = '') {
  const m = document.createElement('div');
  m.className = `msg ${role} ${cls}`;
  m.innerHTML = `<div class="bubble"></div>`;
  m.querySelector('.bubble').textContent = text;
  $('#thread').appendChild(m);
  $('#thread').scrollTop = 1e9;
  return m;
}

$('#composer').onsubmit = async (e) => {
  e.preventDefault();
  const msg = $('#msg').value.trim();
  if (!msg || !state.persona || state.busy) return;
  state.busy = true;
  $('#msg').value = '';
  addBubble('user', msg);
  const wait = addBubble('twin', '……', 'thinking');

  try {
    const r = await fetch('/api/chat', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: state.persona.file,
        interlocutor: $('#interlocutor').value,
        history: state.history,
        msg,
        event: $('#eventInput').value.trim(), // session-only,不写回档案
      }),
    });
    const out = await r.json();
    if (out.error) throw new Error(out.error);
    wait.remove();
    renderTwinReply(msg, out);
    state.history.push({ role: 'user', text: msg }, { role: 'twin', text: out.reply });
  } catch (err) {
    wait.querySelector('.bubble').textContent = `⚠ ${err.message}`;
    wait.classList.remove('thinking');
  } finally {
    state.busy = false;
    $('#msg').focus();
  }
};

function renderTwinReply(question, out) {
  const m = addBubble('twin', out.reply);
  const round = { round: state.rounds.length + 1, question, twin: out.reply, verdict: null, layer: null, aiTell: out.aiTell.score };
  state.rounds.push(round);

  // 体检行:AI-tell + 触发器 + 接地透视开关
  const exam = document.createElement('div');
  exam.className = 'exam';
  exam.innerHTML =
    (out.aiTell.score === 0
      ? `<span class="chip ok">AI-tell 0</span>`
      : `<span class="chip warn" title="${out.aiTell.tells.join('; ')}">AI-tell ${out.aiTell.score}</span>`) +
    (out.voice ? `<span class="chip ${out.voice.score >= 0.4 ? 'ok' : 'warn'}" title="口风贴合度(代理度量:lexical+长度+口头禅;真裁判是本人)${out.voice.quirkHits.length ? ' · 命中口头禅:' + out.voice.quirkHits.join('/') : ''}">口风 ${out.voice.score}</span>` : '') +
    (out.repetition && out.repetition.opener ? `<span class="chip warn" title="连续 ${out.repetition.count} 轮以「${out.repetition.opener}」起句——结构性重复 tell">口头禅「${out.repetition.opener}」×${out.repetition.count}</span>` : '') +
    (out.probeHits.length ? `<span class="chip fire" title="${out.probeHits.join('; ')}">触发器 ×${out.probeHits.length}</span>` : '') +
    (out.grounding.length
      ? `<span class="chip toggle">接地 ${out.grounding.length} 条 ▾</span>`
      : `<span class="chip">接地 0(裸演)</span>`);
  m.appendChild(exam);

  if (out.grounding.length) {
    const g = document.createElement('div');
    g.className = 'grounding';
    g.innerHTML = out.grounding.map((x) =>
      `<div class="g"><span class="glayer ${x.layer}">${x.layer === 'judgment' ? '判断' : '知识'}</span>${x.text}…<span style="opacity:.5"> rel ${x.relevance}</span></div>`).join('');
    m.appendChild(g);
    exam.querySelector('.toggle').onclick = () => g.classList.toggle('open');
  }

  // 判定:像 / 不像 / 分不清;不像 → 追问层(腔调/想法)
  const v = document.createElement('div');
  v.className = 'verdict';
  v.innerHTML = `<button data-v="match">像</button><button data-v="not_me">不像</button><button data-v="unsure">分不清</button>`;
  const lp = document.createElement('div');
  lp.className = 'layerpick';
  lp.innerHTML = `<button data-l="voice">腔调不像</button><button data-l="spine">想法/理由不像</button><button data-l="voice+spine">都不像</button>`;
  m.appendChild(v); m.appendChild(lp);

  v.querySelectorAll('button').forEach((b) => (b.onclick = () => {
    round.verdict = b.dataset.v;
    v.querySelectorAll('button').forEach((x) => (x.className = ''));
    b.className = `picked-${b.dataset.v === 'match' ? 'match' : b.dataset.v === 'not_me' ? 'not' : 'unsure'}`;
    lp.classList.toggle('open', b.dataset.v === 'not_me');
    if (b.dataset.v !== 'not_me') { round.layer = null; lp.querySelectorAll('button').forEach((x) => x.classList.remove('picked')); }
  }));
  lp.querySelectorAll('button').forEach((b) => (b.onclick = () => {
    round.layer = b.dataset.l;
    lp.querySelectorAll('button').forEach((x) => x.classList.remove('picked'));
    b.classList.add('picked');
  }));
}

// ---------- 导出(self_eval 进口格式) ----------
$('#btnExport').onclick = () => {
  const p = state.persona;
  const judged = state.rounds.filter((r) => r.verdict);
  const out = {
    codename: p.name,
    twin_id: p.id,
    date: new Date().toISOString().slice(0, 10),
    kind: 'interrogation_self_eval',
    scene: `盘问台 · 对面=${$('#interlocutor').selectedOptions[0].text.replace(/^▸ 对面：/, '')}`,
    rounds: state.rounds.map((r) => ({
      round: r.round, question: r.question, twin: r.twin,
      verdict: r.verdict, layer: r.layer, ai_tell: r.aiTell,
    })),
    summary: {
      rounds_total: state.rounds.length,
      judged: judged.length,
      match: judged.filter((r) => r.verdict === 'match').length,
      not_me: judged.filter((r) => r.verdict === 'not_me').length,
      by_layer: judged.filter((r) => r.layer).reduce((a, r) => ((a[r.layer] = (a[r.layer] ?? 0) + 1), a), {}),
    },
  };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
  a.download = `interrogation-${p.name}-eval-${out.date}.json`;
  a.click();
};

// ---------- 收场报告 ----------
// 两段一屏:① 产品接受度(本机 claude 读全场出判定) ② 分身可信度(纯本地聚合
// 逐轮 像/不像 + AI-tell),后者给前者背书——分身越像真人,这份接受度判定才越可信。
const ACC_META = {
  accept: ['会接受', 'ok'], reject: ['不会接受', 'bad'],
  wait: ['观望 / 有条件', 'warn'], split: ['态度分化', 'warn'],
};

// 纯本地:把散在逐轮里的人工判定聚合成可读可信度
function computeRealness() {
  const rs = state.rounds;
  const judged = rs.filter((r) => r.verdict);
  const match = judged.filter((r) => r.verdict === 'match').length;
  const not = judged.filter((r) => r.verdict === 'not_me').length;
  const unsure = judged.filter((r) => r.verdict === 'unsure').length;
  const byLayer = judged.filter((r) => r.layer).reduce((a, r) => ((a[r.layer] = (a[r.layer] ?? 0) + 1), a), {});
  const aiTellHits = rs.filter((r) => r.aiTell > 0).length;
  const rate = judged.length ? match / judged.length : null;
  const label = judged.length === 0 ? ['这场没逐轮判定——下面的接受度判定没有可信度背书', 'warn']
    : rate >= 0.8 ? ['像 · 这份接受度判定可信', 'ok']
    : rate >= 0.5 ? ['半信半疑 · 接受度判定打折看', 'warn']
    : ['不像 · 别太信这份接受度判定(分身没到位)', 'bad'];
  return { total: rs.length, judged: judged.length, match, not, unsure, byLayer, aiTellHits, rate, label };
}

function esc(s) { const d = document.createElement('div'); d.textContent = s ?? ''; return d.innerHTML; }

function renderRealness() {
  const r = computeRealness();
  const layerStr = Object.entries(r.byLayer).map(([k, v]) =>
    `${k === 'voice' ? '腔调' : k === 'spine' ? '想法' : '都'}×${v}`).join(' · ') || '无';
  $('#realBody').innerHTML = `
    <div class="rverdict ${r.label[1]}">${r.label[0]}</div>
    <div class="rstat">
      <span>判过 <b>${r.judged}</b>/${r.total} 轮</span>
      <span class="ok">像 ${r.match}</span>
      <span class="bad">不像 ${r.not}</span>
      <span class="warn">分不清 ${r.unsure}</span>
      ${r.rate != null ? `<span>像率 <b>${Math.round(r.rate * 100)}%</b></span>` : ''}
    </div>
    <div class="rstat muted">不像主要漏在:${layerStr} · AI-tell 命中 ${r.aiTellHits}/${r.total} 轮</div>`;
}

function renderAcceptance(a, cred) {
  const [label, cls] = ACC_META[a.verdict] ?? [a.verdict ?? '?', 'warn'];
  const conf = typeof a.confidence === 'number' ? Math.round(a.confidence * 100) + '%' : '—';
  const shaky = (cred.judged ?? 0) < 2 || (cred.rate != null && cred.rate < 0.5);
  const list = (arr, klass) => (Array.isArray(arr) && arr.length)
    ? `<ul class="ev ${klass}">${arr.map((x) =>
        `<li><b>${esc(x.point ?? x)}</b>${x.quote ? `<span class="q">「${esc(x.quote)}」</span>` : ''}</li>`).join('')}</ul>`
    : '<div class="muted">无</div>';
  $('#accBody').innerHTML = `
    ${shaky ? '<div class="gatewarn">⚠ 这场分身被判「不像 / 没判够」——下面的判定建立在不可信的回答上,只能当方向性参考,别拿去定产品。</div>' : ''}
    <div class="accverdict ${cls}">${label}<span class="conf">信心 ${conf}</span></div>
    <p class="oneline">${esc(a.one_line)}</p>
    ${a.product_inferred ? `<p class="muted">↳ 产品系推断:${esc(a.product_inferred)}</p>` : ''}
    <div class="rh2">拉力(他真心动的)</div>${list(a.pull, 'pull')}
    <div class="rh2">卡点(他犹豫/拒绝的)</div>${list(a.friction, 'fric')}
    <div class="rh2">付费信号</div><div class="kvline">${esc(a.willingness_to_pay)}</div>
    <div class="rh2">谁会买 / 谁不会</div><div class="kvline">${esc(a.who_buys)}</div>
    <div class="rh2">没盘到的空白</div>${list(a.unknowns, '')}`;
}

// 关闭:显式 close(),不靠 form method=dialog;再补背景点击关闭
$('#reportClose').onclick = () => $('#report').close();
$('#report').addEventListener('click', (e) => { if (e.target === $('#report')) $('#report').close(); });

$('#btnReport').onclick = () => {
  if (!state.persona) return;
  $('#reportWho').textContent = state.persona.name;
  $('#productInput').value = state.product ?? '';
  state.lastAcc = null;
  $('#btnDlReport').disabled = true;
  renderRealness();
  if (!state.lastAcc) $('#accBody').innerHTML =
    '<p class="muted">填上产品(或留空让它从对话里推断)→ 生成判定。判定只用分身本场真说过的话,逐条配引语,不脑补。</p>';
  $('#report').showModal();
};

$('#btnGenAcc').onclick = async () => {
  state.product = $('#productInput').value.trim();
  $('#btnGenAcc').disabled = true;
  $('#accBody').innerHTML = '<p class="muted">本机 claude 正在读全场逐字记录……(几十秒)</p>';
  const cred = computeRealness();
  try {
    const r = await fetch('/api/report', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: state.persona.file,
        interlocutor: $('#interlocutor').value,
        product: state.product,
        history: state.history,
        credibility: { judged: cred.judged, total: cred.total, rate: cred.rate }, // realness 把关
      }),
    });
    const a = await r.json();
    if (a.error) throw new Error(a.error);
    state.lastAcc = a;
    renderAcceptance(a, cred);
    $('#btnDlReport').disabled = false;
  } catch (err) {
    $('#accBody').innerHTML = `<p class="warn">⚠ ${esc(err.message)}</p>`;
  } finally {
    $('#btnGenAcc').disabled = false;
  }
};

function buildReport() {
  const p = state.persona;
  return {
    codename: p.name, twin_id: p.id,
    date: new Date().toISOString().slice(0, 10),
    kind: 'interrogation_report',
    scene: `盘问台 · 对面=${$('#interlocutor').selectedOptions[0].text.replace(/^▸ 对面：/, '')}`,
    product: state.product || null,
    acceptance: state.lastAcc,
    credibility: computeRealness(),
    transcript: state.history,
  };
}

// 存进仓库(interrogation-report-*,已被 .gitignore 忽略,真人数据不入库)
$('#btnDlReport').onclick = async () => {
  const btn = $('#btnDlReport');
  btn.disabled = true; btn.textContent = '保存中…';
  try {
    const r = await fetch('/api/save-report', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ report: buildReport() }),
    });
    const o = await r.json();
    if (o.error) throw new Error(o.error);
    btn.textContent = `已存 ${o.file}`;
    setTimeout(() => { btn.textContent = '保存到 dreamer/'; btn.disabled = false; }, 2600);
  } catch (err) {
    btn.textContent = `⚠ ${err.message}`;
    setTimeout(() => { btn.textContent = '保存到 dreamer/'; btn.disabled = false; }, 2600);
  }
};

// ---------- 八层透视 ----------
const LAYER_META = [
  ['L1_语言', '① 语言', '怎么说'], ['L2_行为', '② 行为', '会怎么做'],
  ['L3_认知', '③ 认知', '怎么看世界'], ['L4_目标', '④ 目标', '在追什么'],
  ['L5_信念', '⑤ 信念', '信什么'], ['L6_身份', '⑥ 身份', '自认是谁'],
  ['L7_情绪核', '⑦ 情绪核', '怕什么·痛处·归处（给体温）'], ['L8_关系', '⑧ 关系', '对人怎样'],
];
function renderVal(v) {
  if (v == null) return '<span class="muted">（空）</span>';
  if (Array.isArray(v)) return v.length ? '<ul>' + v.map((x) => `<li>${renderVal(x)}</li>`).join('') + '</ul>' : '<span class="muted">（空）</span>';
  if (typeof v === 'object') return Object.entries(v).map(([k, val]) =>
    `<div class="kv"><b>${k}</b>：${typeof val === 'object' ? renderVal(val) : val}</div>`).join('');
  return String(v);
}
$('#btnLayers').onclick = async () => {
  if (!state.persona) return;
  const d = await (await fetch(`/api/layers?file=${encodeURIComponent(state.persona.file)}`)).json();
  $('#layersTitle').textContent = `${d.name} · 八层人格`;
  let html = '<div class="lsec lstack">';
  for (const [key, label, hint] of LAYER_META) {
    html += `<div class="lrow"><div class="ltag">${label}<span>${hint}</span></div><div class="lval">${renderVal(d[key])}</div></div>`;
  }
  html += '</div>';
  // 生成性结构
  html += '<div class="lsec"><div class="lh">因果脊柱（深层根 → 生成表层）</div>' +
    d.因果脊柱.map((s) => `<div class="spine"><b>${s.root}</b><div class="gen">→ ${s.generates.join('；')}</div></div>`).join('') + '</div>';
  if (d.追问链.length) html += '<div class="lsec"><div class="lh">追问链（决定 ← 为什么 → 根）</div>' +
    d.追问链.map((w) => `<div class="kv"><b>${w.decision}</b><br><span class="muted">${w.chain.join(' → ')} ⟶ ${w.root}</span></div>`).join('') + '</div>';
  const traits = Object.entries(d.底层倾向);
  if (traits.length) html += '<div class="lsec"><div class="lh">底层倾向（陌生题从这推立场）</div><div class="traits">' +
    traits.map(([k, v]) => `<span class="trait">${k} ${v.score >= 0 ? '+' : ''}${v.score}</span>`).join('') + '</div></div>';
  html += '<div class="lsec"><div class="lh">立场</div>' +
    d.立场.map((s) => `<span class="stchip ${s.invariant ? 'inv' : ''}">${s.topic}·${s.position}</span>`).join(' ') + '</div>';
  if (d.缺口.length) html += `<div class="lsec"><div class="lh">诚实缺口</div><div class="muted">${d.缺口.join(' · ')}</div></div>`;
  $('#layersBody').innerHTML = html;
  openDrawer();
};
function openDrawer() { $('#drawer').classList.add('open'); $('#scrim').classList.add('on'); }
function closeDrawer() { $('#drawer').classList.remove('open'); $('#scrim').classList.remove('on'); }
$('#drawerClose').onclick = closeDrawer;
$('#scrim').onclick = closeDrawer;
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

// ---------- 披露 ----------
$('#btnDisclose').onclick = async () => {
  if (!state.persona) return;
  const d = await (await fetch(`/api/disclosure?file=${encodeURIComponent(state.persona.file)}`)).json();
  $('#discBody').innerHTML = `
    <p><b>${d.name}</b> — ${d.statement}</p>
    <p>来源:<b>${d.provenance}</b> · 接地策略:<b>${d.grounding}</b></p>
    <p>这份档案<b>明确不知道</b>的(${d.gaps.length} 项):</p>
    <ul>${d.gaps.slice(0, 6).map((g) => `<li>${g}</li>`).join('')}${d.gaps.length > 6 ? '<li>…</li>' : ''}</ul>
    <p>${d.privacy}</p>`;
  $('#disclosure').showModal();
};

// ---------- 事件注入(session-only,绝不写回档案) ----------
$('#eventToggle').onclick = () => {
  const inp = $('#eventInput');
  inp.hidden = !inp.hidden;
  if (!inp.hidden) inp.focus();
};
$('#eventInput').oninput = () => {
  const on = $('#eventInput').value.trim().length > 0;
  $('#eventToggle').classList.toggle('on', on);
  $('#eventToggle').textContent = on ? '📰 事件已注入' : '📰 注入事件';
  $('#eventClear').hidden = !on;
};
$('#eventClear').onclick = () => {
  $('#eventInput').value = '';
  $('#eventInput').dispatchEvent(new Event('input'));
  $('#eventInput').hidden = true;
};

loadRoster();
