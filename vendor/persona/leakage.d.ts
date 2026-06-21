import type { PersonaRecord } from './schema.js';
export interface Leak {
    /** bank item id, e.g. "q21" / "d06"; "—" for bare 基准题 mentions without an id. */
    item: string;
    kind: 'verbatim' | 'reference';
    /** the matched text (answer verbatim or the citing snippet). */
    evidence: string;
}
export interface LeakageReport {
    clean: boolean;
    leaks: Leak[];
    /** bank item ids safe to score against (answers given minus leaked ones). */
    cleanItems: string[];
}
/** Audit a persona record against the answer sheet it must stay independent of.
 *  `answers` = the subject's bank answers (mcq letters + fill verbatim). */
export declare function auditLeakage(record: PersonaRecord, answers: Record<string, string>): LeakageReport;
/** Deterministic corpus split (seeded hash — NO Math.random, 可复现). The same
 *  (texts, seed) always yields the same split, so the held-out set is stable
 *  across re-runs and machines. */
export declare function splitHeldOut<T>(items: T[], opts?: {
    ratio?: number;
    seed?: number;
}): {
    train: T[];
    heldOut: T[];
};
/** Audit that NO held-out text (whole or ≥12-char fragment) leaked into the
 *  record. Run after distilling a public figure, before any backtest. */
export declare function auditHeldOutLeakage(record: PersonaRecord, heldOutTexts: string[], opts?: {
    minFragment?: number;
}): LeakageReport;
//# sourceMappingURL=leakage.d.ts.map