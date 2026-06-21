/** Deterministic JSON: sorted keys, so the hash is key-order independent. */
export declare function canonicalStringify(value: unknown): string;
/**
 * Row hash = sha256( (prev_hash ?? '') || '\n' || canonical(body) ).
 * `body` is the business payload only — the row_hash itself never participates.
 */
export declare function computeRowHash(body: {
    prev_hash: string | null;
} & Record<string, unknown>): string;
export interface ChainRow {
    prev_hash: string | null;
    row_hash: string;
    [k: string]: unknown;
}
export type ChainVerdict = {
    ok: true;
} | {
    ok: false;
    brokenAt: number;
    reason: string;
};
/**
 * Verify a contiguous, ordered chain: each row's prev_hash must link the prior
 * row's row_hash, and each row_hash must be reproducible from its own content.
 * Returns the first broken index + reason on failure.
 */
export declare function verifyChain(rows: ChainRow[]): ChainVerdict;
//# sourceMappingURL=hashchain.d.ts.map