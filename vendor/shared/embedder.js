// Provider-agnostic embeddings adapter (v2.4 → VC-pilot step 1).
//
// WHY: @dreamer/persona's RAG takes an injected `Embedder` seam; without one it
// falls back to lexical retrieval — the tier the 安子岩 replication measured at
// 5.11, the only setting BELOW doing nothing. Wiring a real embedder is what
// reaches the 5.87 tier (semantic judgment-layer RAG). 公众人物语料几十万字,
// 词面兜底在那个量级必翻车 — embedding 是 VC 蒸馏的前置条件。
//
// SHAPE: OpenAI-compatible `POST {baseURL}/embeddings` `{model, input[]} →
// {data:[{index, embedding}]}` — MiniMax native / OpenAI / Voyage 都说这个方言,
// 换供应商只动 env, 不动代码。Anthropic 协议没有 embeddings 端点, 所以这条线
// 不走 MINIMAX_BASE_URL 的 Anthropic 兼容面。
//
// SECURITY: the key never appears in errors or logs (CLAUDE.md §4).
export function loadEmbeddingsConfig(env = process.env) {
    const baseURL = env.EMBEDDINGS_BASE_URL?.trim();
    const apiKey = env.EMBEDDINGS_API_KEY?.trim();
    const model = env.EMBEDDINGS_MODEL?.trim();
    if (!baseURL)
        throw new Error('EMBEDDINGS_BASE_URL is not set');
    if (!apiKey)
        throw new Error('EMBEDDINGS_API_KEY is not set');
    if (!model)
        throw new Error('EMBEDDINGS_MODEL is not set');
    return { baseURL, apiKey, model };
}
/** Batch-embed texts. Order-preserving (responses re-sorted by index). */
export async function embedBatch(cfg, texts, fetchImpl = fetch) {
    if (texts.length === 0)
        return [];
    const batchSize = cfg.batchSize ?? 64;
    const out = [];
    for (let at = 0; at < texts.length; at += batchSize) {
        const slice = texts.slice(at, at + batchSize);
        const res = await fetchImpl(`${cfg.baseURL.replace(/\/$/, '')}/embeddings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${cfg.apiKey}`,
            },
            body: JSON.stringify({ model: cfg.model, input: slice }),
        });
        if (!res.ok) {
            // never echo the request (it carries no key, but keep errors terse anyway)
            throw new Error(`embeddings request failed: HTTP ${res.status}`);
        }
        const json = (await res.json());
        if (!json.data || json.data.length !== slice.length) {
            throw new Error(`embeddings response malformed: expected ${slice.length} vectors`);
        }
        const sorted = [...json.data].sort((a, b) => a.index - b.index);
        for (const d of sorted)
            out.push(d.embedding);
    }
    return out;
}
/** Single-text Embedder matching @dreamer/persona's seam `(text) => number[]`.
 *  For bulk chunk precompute use embedBatch — one text per request is wasteful. */
export function createHttpEmbedder(cfg, fetchImpl = fetch) {
    return async (text) => {
        const [v] = await embedBatch(cfg, [text], fetchImpl);
        return v;
    };
}
//# sourceMappingURL=embedder.js.map