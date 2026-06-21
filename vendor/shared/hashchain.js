// Shared append-only hash-chain primitive — single source of truth used by the
// worker (rev_event / action_ledger / deal hash chains) and by any verifier that
// wants to prove a tamper-evident, contiguous log. Semantics match the worker's
// jobs/hashChain.ts (sha256(prev_hash || '\n' || stable(body))) so chains written
// by the worker verify identically here.
import { createHash } from 'node:crypto';
/** Deterministic JSON: sorted keys, so the hash is key-order independent. */
export function canonicalStringify(value) {
    if (value === null || typeof value !== 'object')
        return JSON.stringify(value);
    if (Array.isArray(value))
        return `[${value.map(canonicalStringify).join(',')}]`;
    const obj = value;
    const keys = Object.keys(obj).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(obj[k])}`).join(',')}}`;
}
/**
 * Row hash = sha256( (prev_hash ?? '') || '\n' || canonical(body) ).
 * `body` is the business payload only — the row_hash itself never participates.
 */
export function computeRowHash(body) {
    const { prev_hash, ...fields } = body;
    return createHash('sha256')
        .update(prev_hash ?? '')
        .update('\n')
        .update(canonicalStringify(fields))
        .digest('hex');
}
/**
 * Verify a contiguous, ordered chain: each row's prev_hash must link the prior
 * row's row_hash, and each row_hash must be reproducible from its own content.
 * Returns the first broken index + reason on failure.
 */
export function verifyChain(rows) {
    let expectedPrev = null;
    for (let i = 0; i < rows.length; i++) {
        const { row_hash, ...body } = rows[i];
        if (body.prev_hash !== expectedPrev) {
            return { ok: false, brokenAt: i, reason: 'prev_hash link mismatch' };
        }
        const recomputed = computeRowHash(body);
        if (recomputed !== row_hash) {
            return { ok: false, brokenAt: i, reason: 'row_hash does not match content (tampered)' };
        }
        expectedPrev = row_hash;
    }
    return { ok: true };
}
//# sourceMappingURL=hashchain.js.map