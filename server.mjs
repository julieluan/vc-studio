// VC 盘问台 server(独立可分发版)。
//
// LLM 基座二选一,自动探测:
//   ① ANTHROPIC_API_KEY 在环境里 → 走 Anthropic Messages API(node 原生 fetch,零 npm 依赖)
//   ② 否则回退本机 `claude` CLI(你装了 Claude Code 并登录过)
// 检索:本地 embedder(transformers.js,首次自动下载模型);失败退词面兜底。
// 档案:扫 ./personas/*.json(都是去名的公众人物分身;非真人,只复述公开立场)。
//
// 隐私:本地 embedder 不外传;LLM 若用 API 则 prompt 发往 Anthropic,若用 CLI 则纯本机。

import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PERSONAS = join(HERE, 'personas');
const PUB = join(HERE, 'public');
const REPORTS = join(HERE, 'reports');
const PORT = Number(process.env.PORT ?? 5876);
const API_KEY = process.env.ANTHROPIC_API_KEY || '';
const MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-4-6';

const persona = await import(join(HERE, 'vendor/persona/index.js'));
const {
  PersonaRecord, buildRoleplaySystemPrompt,
  buildMemoryChunks, retrieveMemory, buildTurnContext, lintAiTells, detectProbeHits,
  detectRepetitionTells, voiceFidelity, precomputeChunkEmbeddings,
} = persona;

// —— 检索 embedder:本地(transformers.js)→ 词面兜底 ——
let EMBED = null, EMBED_BATCH = null;
try {
  const local = await import('./local-embedder.mjs');
  const dim = await local.warmup(); // 首次会下模型(~118MB)
  EMBED = local.localEmbedOne; EMBED_BATCH = local.localEmbedBatch;
  console.log(`[embed] 本地语义检索已启用(${dim} 维)`);
} catch (e) {
  console.log('[embed] 退词面兜底(本地模型加载失败:' + String(e.message ?? e).slice(0, 80) + ')');
}
const chunkCache = new Map();

console.log(`[base] LLM 基座 = ${API_KEY ? `Anthropic API（${MODEL}）` : '本机 claude CLI'}`);

// ---------- 档案名册 ----------
function listPersonas() {
  if (!existsSync(PERSONAS)) return [];
  return readdirSync(PERSONAS)
    .filter((f) => /\.json$/.test(f))
    .flatMap((f) => {
      try {
        const rec = PersonaRecord.parse(JSON.parse(readFileSync(join(PERSONAS, f), 'utf8')));
        const registers = [...new Set(rec.voice_samples.map((s) => s.register))];
        return [{
          file: f, id: rec.id, name: rec.display_name,
          provenance: rec.provenance, grounding: rec.grounding_policy,
          tagline: rec.causal_spine?.[0]?.root ?? rec.identity.role.split(/[;；,，]/)[0],
          role: rec.identity.role.split(/[;；:：]/)[0].slice(0, 28),
          stance: rec.stance.length, voice: rec.voice_samples.length,
          spine: (rec.causal_spine ?? []).length,
          traits: Object.keys(rec.latent_traits ?? {}).length,
          gaps: rec.coverage_gaps.length, registers,
        }];
      } catch { return []; }
    });
}

function loadRecord(file) {
  if (!/^[\w.-]+\.json$/.test(file)) throw new Error('bad file');
  return PersonaRecord.parse(JSON.parse(readFileSync(join(PERSONAS, file), 'utf8')));
}

// ---------- LLM 基座 ----------
async function askViaApi(prompt) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 1024, messages: [{ role: 'user', content: prompt }] }),
  });
  if (!r.ok) throw new Error(`API ${r.status}`);
  const j = await r.json();
  const text = (j.content ?? []).filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
  if (!text) throw new Error('API 空回复');
  return text;
}

function askViaCli(prompt) {
  return new Promise((resolve, reject) => {
    const child = spawn('claude', ['-p', '--max-turns', '1'], { cwd: '/tmp', timeout: 150_000 });
    let out = '', errOut = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (errOut += d));
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0 && out.trim()) return resolve(out.trim());
      console.error(`[base] cli exit=${code} ${errOut.slice(0, 200)}`);
      reject(new Error('基座调用失败'));
    });
    child.stdin.write(prompt); child.stdin.end();
  });
}

async function askLLMOnce(prompt) { return API_KEY ? askViaApi(prompt) : askViaCli(prompt); }
async function askLLM(prompt) {
  try { return await askLLMOnce(prompt); }
  catch { return await askLLMOnce(prompt); } // 瞬时失败重试一次
}

// ---------- 盘问一轮 ----------
async function chatTurn({ file, interlocutor, history, msg, event }) {
  const rec = loadRecord(file);
  const sys = buildRoleplaySystemPrompt(rec, { interlocutor: interlocutor || undefined });
  const eventBlock = (event ?? '').trim()
    ? `# 此刻你刚得知的外部信息(刚听说/刷到的,不是你原本就信的)\n${event.trim()}\n（这是真实背景,就发生在此刻。只要它和你们正聊的话题沾边,你就会像真人一样把它纳入反应——在意、吐槽、算账、不屑、警惕都行,按你的三观来;真不相关才不必硬提。别照单全收,也别因此变成另一个人。）`
    : '';
  let chunks = chunkCache.get(file);
  if (!chunks) {
    chunks = buildMemoryChunks(rec);
    if (EMBED_BATCH) chunks = await precomputeChunkEmbeddings(chunks, EMBED_BATCH);
    chunkCache.set(file, chunks);
  }
  const retrieved = await retrieveMemory(msg, chunks, EMBED ? { k: 4, embedder: EMBED } : { k: 4 });
  const turnIndex = history.filter((h) => h.role === 'user').length + 1;
  const priorReplies = history.filter((h) => h.role === 'twin').map((h) => h.text);
  const turnCtx = buildTurnContext(rec, retrieved, { userMsg: msg, turnIndex, priorReplies });
  const echoRep = detectRepetitionTells(priorReplies, { minRepeat: 2, share: 0.5 });
  const echoBan = echoRep.opener
    ? `\n\n【硬约束】你前面已经连着用「${echoRep.opener}」开头了——这条回复的第一个字绝对不能是「${echoRep.opener}」。换种方式开口。其余照旧。`
    : '';
  const dialog = history.slice(-16).map((h) => (h.role === 'user' ? `对方:「${h.text}」` : `你:「${h.text}」`)).join('\n');
  const prompt = [
    sys,
    dialog ? `# 对话至今\n${dialog}` : '',
    turnCtx, eventBlock,
    `对方刚发来:「${msg}」`,
    '以这个人的身份回一条消息。只输出消息本身——不要旁白、不要引号、不要解释。' + echoBan,
  ].filter(Boolean).join('\n\n');
  const reply = await askLLM(prompt);
  const tell = lintAiTells(reply);
  const probeHits = detectProbeHits(msg, rec);
  const vf = voiceFidelity(reply, rec.voice_samples, rec.conversational.quirks ?? []);
  const twinReplies = [...priorReplies, reply];
  const rep = detectRepetitionTells(twinReplies);
  return {
    reply,
    aiTell: { score: tell.score, tells: tell.tells ?? [] },
    voice: { score: vf.score, quirkHits: vf.quirkHits },
    repetition: { opener: rep.opener, count: rep.count },
    probeHits,
    grounding: retrieved.map((r) => ({ layer: r.chunk.layer ?? 'knowledge', text: r.chunk.text.slice(0, 120), relevance: Number(r.relevance.toFixed(3)) })),
  };
}

// ---------- 八层透视 ----------
function layers(file) {
  const p = loadRecord(file);
  return {
    name: p.display_name, provenance: p.provenance, identity: p.identity,
    L1_语言: { voice_rules: p.conversational.voice_rules, quirks: p.conversational.quirks,
      samples: p.voice_samples.map((s) => ({ text: s.text, register: s.register, emotion: s.emotion })) },
    L2_行为: p.behavioralAnchors,
    L3_认知: p.reflections.map((r) => r.insight),
    L4_目标: p.goal ?? null, L5_信念: p.belief ?? null, L6_身份: p.identity_layer ?? null,
    L7_情绪核: p.emotion_core ?? null, L8_关系: p.relational ?? null,
    立场: p.stance.map((s) => ({ topic: s.topic, position: s.position, invariant: s.invariant })),
    因果脊柱: (p.causal_spine ?? []).map((s) => ({ root: s.root, generates: s.generates, evidence: s.evidence_refs })),
    追问链: p.why_chains.map((w) => ({ decision: w.decision, chain: w.chain, root: w.root })),
    底层倾向: p.latent_traits ?? {}, 缺口: p.coverage_gaps,
  };
}

function disclosure(file) {
  const rec = loadRecord(file);
  return {
    name: rec.display_name,
    statement: rec.disclaimer || '这是基于公开发言蒸馏的风格化数字分身,不是真人,绝不点名,只复述其公开立场。',
    provenance: rec.provenance, grounding: rec.grounding_policy, gaps: rec.coverage_gaps,
    privacy: API_KEY ? '检索在本机;盘问 prompt 经 Anthropic API 处理。' : '全程本机:检索与基座(claude CLI)都在本地。',
  };
}

// ---------- 收场报告:投资接受度合成 ----------
function personaBrief(rec) {
  const soul = rec.causal_spine?.[0]?.root ?? rec.identity.role.split(/[;；,，]/)[0];
  return [`名:${rec.display_name}`, `身份:${rec.identity.role.split(/[;；:：]/)[0].slice(0, 28)}`, `一句话:${soul}`].join('\n');
}
function extractJson(text) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const body = fenced ? fenced[1] : text;
  const i = body.indexOf('{'), j = body.lastIndexOf('}');
  if (i < 0 || j <= i) throw new Error('报告解析失败');
  return JSON.parse(body.slice(i, j + 1));
}
async function synthesizeAcceptance({ file, product, history, credibility }) {
  const rec = loadRecord(file);
  const transcript = (history ?? []).map((h) => (h.role === 'user' ? `盘问者:「${h.text}」` : `${rec.display_name}:「${h.text}」`)).join('\n');
  if (!transcript.trim()) throw new Error('本场还没盘');
  const prod = (product ?? '').trim();
  const cr = credibility ?? {};
  const rate = typeof cr.rate === 'number' ? Math.round(cr.rate * 100) : null;
  const shaky = (cr.judged ?? 0) < 2 || (rate != null && rate < 50);
  const credBlock = ['# 这个分身在本场的可信度(盘问者人工判定)',
    `判过 ${cr.judged ?? 0}/${cr.total ?? 0} 轮${rate != null ? `,像率 ${rate}%` : '(还没逐轮判)'}。`,
    shaky ? '⚠ 被判不像/没判够——回答不可信,confidence 必须 ≤0.3,并在 one_line 点明仅供方向性参考。' : '基本可信,可照常下判。'].join('\n');
  const prompt = [
    '你是一名冷静的早期投资/产品研究分析师。下面是一场针对单个 VC 分身的盘问逐字记录。',
    '任务:只依据这个 VC 在本场**真说过的话**,判定他/她对这个产品会不会感兴趣、会不会投资。',
    '', '# 分身档案(只这三行,别脑补更多)', personaBrief(rec), '', credBlock, '',
    prod ? `# 本场盘问的产品\n${prod}` : '# 本场盘问的产品\n(没显式给。从逐字记录推断,写进 product_inferred,并压低 confidence。)',
    '', '# 逐字记录', transcript, '',
    '# 铁律', '- 证据只能来自逐字记录。每个拉力点/卡点配一句他**原话引语**(verbatim,可截断)。',
    '- 他没聊到的诚实写进 unknowns,不许脑补。', '- 你判的是**这一个 VC 的公开判断口味**,不是真实投资决策(台上≠私下)。',
    '- confidence 绑证据量:盘得浅/话说得软/被判不像,一律给低分。', '',
    '# 只输出下面这个 JSON,不要任何旁白:',
    '{',
    '  "verdict": "interested | pass | wait | split",',
    '  "one_line": "一句话:他会不会感兴趣/投资,为什么",',
    '  "confidence": 0.0,',
    '  "product_inferred": "",',
    '  "pull": [{ "point": "他真心动的点", "quote": "他原话" }],',
    '  "friction": [{ "point": "他犹豫/拒绝的真实理由", "quote": "他原话" }],',
    '  "what_he_would_ask_next": ["他这个框架下接下来一定会追问的"],',
    '  "unknowns": ["这一场没盘到、但影响判断的空白"]',
    '}',
  ].filter(Boolean).join('\n');
  return extractJson(await askLLM(prompt));
}
function saveReport({ report }) {
  if (!report || typeof report !== 'object') throw new Error('报告为空');
  mkdirSync(REPORTS, { recursive: true });
  const slug = String(report.codename ?? report.name ?? 'unknown').replace(/[^\p{L}\p{N}_-]/gu, '') || 'unknown';
  const stamp = Date.now();
  const name = `report-${slug}-${stamp}.json`;
  writeFileSync(join(REPORTS, name), JSON.stringify(report, null, 2), 'utf8');
  return { ok: true, file: name };
}

// ---------- http ----------
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };
const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const send = (code, body, type = 'application/json') => {
    res.writeHead(code, { 'Content-Type': `${type}; charset=utf-8` });
    res.end(type === 'application/json' ? JSON.stringify(body) : body);
  };
  try {
    if (url.pathname === '/api/personas') return send(200, listPersonas());
    if (url.pathname === '/api/layers') return send(200, layers(url.searchParams.get('file')));
    if (url.pathname === '/api/disclosure') return send(200, disclosure(url.searchParams.get('file')));
    if (url.pathname === '/api/chat' && req.method === 'POST') {
      let raw = ''; for await (const c of req) raw += c;
      return send(200, await chatTurn(JSON.parse(raw)));
    }
    if (url.pathname === '/api/report' && req.method === 'POST') {
      let raw = ''; for await (const c of req) raw += c;
      return send(200, await synthesizeAcceptance(JSON.parse(raw)));
    }
    if (url.pathname === '/api/save-report' && req.method === 'POST') {
      let raw = ''; for await (const c of req) raw += c;
      return send(200, saveReport(JSON.parse(raw)));
    }
    const p = url.pathname === '/' ? '/index.html' : url.pathname;
    const fp = join(PUB, p);
    if (fp.startsWith(PUB) && existsSync(fp)) return send(200, readFileSync(fp, 'utf8'), MIME[extname(fp)] ?? 'text/plain');
    return send(404, { error: 'not found' });
  } catch (e) {
    const msg = String(e.message ?? e);
    console.error('[api]', url.pathname, msg.slice(0, 200));
    const friendly = msg === '基座调用失败' || msg.startsWith('API ') ? '基座调用失败,稍等几秒再发一次'
      : msg === '报告解析失败' ? '报告没解析出来,再点一次生成'
      : msg === '本场还没盘' ? '本场还没盘,先聊几轮再出报告' : '服务器内部错误';
    return send(500, { error: friendly });
  }
});
server.listen(PORT, () => console.log(`VC 盘问台 → http://localhost:${PORT}`));
