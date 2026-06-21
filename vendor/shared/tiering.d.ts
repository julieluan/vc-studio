export type Tier = 'T0' | 'T1' | 'T2' | 'T3' | 'T4';
/** §8.4 revenue-share schedule (indicative, per tier). */
export declare const SHARE_PCT: Record<Tier, number>;
export interface TierInput {
    composite: number;
    score_b: number;
    has_third_party_verified: boolean;
    rubric_version: string;
    algo_version: string;
    model_id: string;
    l2_stub?: unknown;
}
export interface TierOutput {
    tier: Tier;
    share_pct: number;
    rubric_version: string;
    algo_version: string;
    model_id: string;
}
/** Deterministic tiering. l2_stub is ignored by construction (asserted in tests). */
export declare function tier(input: TierInput): TierOutput;
//# sourceMappingURL=tiering.d.ts.map