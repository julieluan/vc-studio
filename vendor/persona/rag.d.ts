import type { PersonaRecord, DataSource } from './schema.js';
import type { SimilarityFn } from './eval.js';
/** Character-bigram Jaccard — works for CJK (no word boundaries) and spaced text
 *  alike. The default lexical fallback when no embedder is supplied. */
export declare const lexicalSimilarity: SimilarityFn;
/** judgment = 话题→本人判断(stance/belief/spine/reflections — 验真真正吃的层);
 *  knowledge = 事实(语料/资料)。judgment 在注入时排前。 */
export type ChunkLayer = 'judgment' | 'knowledge';
export interface MemoryChunk {
    id: string;
    text: string;
    source: DataSource;
    /** judgment | knowledge; absent = knowledge (兼容旧 chunk). */
    layer?: ChunkLayer;
    /** 1..10 salience (Stanford importance); defaults to mid if absent. */
    importance?: number;
    /** optional precomputed embedding (else the embedder is called on demand). */
    embedding?: number[];
}
/** Turn a persona's grounding data into retrievable chunks (works for anyone).
 *  Knowledge layer from data.*; judgment layer from stance / belief / causal_spine /
 *  reflections / why_chains — "这个人会怎么判断" 必须可被检索命中, 不能只躺在
 *  system prompt 顶部的低权重区。 */
export declare function buildMemoryChunks(p: PersonaRecord): MemoryChunk[];
export type Embedder = (text: string) => Promise<number[]> | number[];
/** Bulk embedder seam (e.g. @dreamer/shared embedBatch partial-applied). */
export type BatchEmbedder = (texts: string[]) => Promise<number[][]>;
/** Embed every chunk ONCE up front (大语料必做 — per-query re-embedding of a
 *  几十万字 corpus is unaffordable). Returns new chunks with `embedding` set;
 *  chunks that already carry one are kept as-is. */
export declare function precomputeChunkEmbeddings(chunks: MemoryChunk[], embed: BatchEmbedder): Promise<MemoryChunk[]>;
export interface RetrieveOptions {
    k?: number;
    weights?: {
        relevance?: number;
        importance?: number;
    };
    embedder?: Embedder;
    /** lexical fallback when no embedder; default token Jaccard. */
    textSimilarity?: SimilarityFn;
    /** RAW relevance floor — chunks below it are dropped BEFORE minmax, and if
     *  nothing clears it we inject NOTHING (弱检索注入噪音 = 实测 5.11 档, 比不
     *  注入还差)。default: 0.45 with an embedder (cosine); 0.02 lexical — char-bigram
     *  Jaccard 被 query/chunk 长度差稀释(相关对≈0.05~0.15, 无关对≈0.000), 词面地板
     *  只负责拒纯零噪音, 质量主力在 embedding 档。 */
    threshold?: number;
}
export interface RetrievedChunk {
    chunk: MemoryChunk;
    score: number;
    relevance: number;
}
export declare function cosineSimilarity(a: number[], b: number[]): number;
/** Top-k retrieval over a persona's memory chunks for the given query. */
export declare function retrieveMemory(query: string, chunks: MemoryChunk[], opts?: RetrieveOptions): Promise<RetrievedChunk[]>;
/** Render retrieved chunks as a grounding block; authoritative under restate_only.
 *  v2.4.5 (夜骑 day2 实弹): 检索语料是"素材"不是"台词"。本人当场识破分身把旧句
 *  ("一干到退休太吓人")从 996 语境整句平移到泛规划题——「不要硬搬我之前的话，
 *  语境不同，问题也不同」。所以接地块明确禁止整句搬运，只准当原料按当前问题重述。 */
export declare function renderGroundingBlock(retrieved: RetrievedChunk[], groundingPolicy: PersonaRecord['grounding_policy']): string;
/** Which of the persona's annoy-triggers / wound the user's message touched. Content
 *  trigger, NOT a turn-counter — a real person reacts to the specific jab, not to a
 *  "anger bar". Lexical proxy; swap in a semantic judge for production. */
export declare function detectProbeHits(userMsg: string, p: PersonaRecord, threshold?: number): string[];
export interface TurnOptions {
    /** the user's latest message — used to detect probe hits (content trigger). */
    userMsg?: string;
    /** 1-based turn index — drives a single capped fatigue note (no escalating bar). */
    turnIndex?: number;
    /** turns after which a flat fatigue note is added. default 12. */
    fatigueAfter?: number;
    /** prior twin replies this conversation — drives the DYNAMIC anti-echo: if an
     *  opening phrase is over-used, this turn is told to drop it. The static
     *  prohibition in roleplay.ts isn't enough under strong dialog-history echo
     *  (丽丽「没必要」连用 4+ 轮),so we name-and-ban the offending opener per turn. */
    priorReplies?: string[];
}
/** The full per-turn prepend: anti-drift re-injection + retrieved grounding +
 *  pressure cues (content-triggered defence + a single capped fatigue note). */
export declare function buildTurnContext(p: PersonaRecord, retrieved: RetrievedChunk[], opts?: TurnOptions): string;
/** Lexical traceability proxy: fraction of the reply's sentences supported by some
 *  retrieved chunk. A cheap gate for restate_only / the grounding-rate metric;
 *  production should swap in an embedding/NLI judge via `sim`. */
export declare function groundingRate(reply: string, retrieved: RetrievedChunk[], opts?: {
    sim?: SimilarityFn;
    threshold?: number;
}): number;
//# sourceMappingURL=rag.d.ts.map