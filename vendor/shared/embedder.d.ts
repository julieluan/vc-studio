export interface EmbeddingsConfig {
    baseURL: string;
    apiKey: string;
    model: string;
    /** max texts per request; default 64 (providers cap between 96 and 2048). */
    batchSize?: number;
}
export declare function loadEmbeddingsConfig(env?: NodeJS.ProcessEnv): EmbeddingsConfig;
type FetchLike = (url: string, init: RequestInit) => Promise<Response>;
/** Batch-embed texts. Order-preserving (responses re-sorted by index). */
export declare function embedBatch(cfg: EmbeddingsConfig, texts: string[], fetchImpl?: FetchLike): Promise<number[][]>;
/** Single-text Embedder matching @dreamer/persona's seam `(text) => number[]`.
 *  For bulk chunk precompute use embedBatch — one text per request is wasteful. */
export declare function createHttpEmbedder(cfg: EmbeddingsConfig, fetchImpl?: FetchLike): (text: string) => Promise<number[]>;
export {};
//# sourceMappingURL=embedder.d.ts.map