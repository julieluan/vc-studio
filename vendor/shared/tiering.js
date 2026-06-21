/** §8.4 revenue-share schedule (indicative, per tier). */
export const SHARE_PCT = {
    T0: 0, T1: 5, T2: 10, T3: 20, T4: 30,
};
// composite -> base tier band thresholds (lower bound inclusive). dead-band kept tight.
const BANDS = [
    { tier: 'T4', min: 0.80 },
    { tier: 'T3', min: 0.65 },
    { tier: 'T2', min: 0.45 },
    { tier: 'T1', min: 0.20 },
    { tier: 'T0', min: 0.0 },
];
const TIER_RANK = ['T0', 'T1', 'T2', 'T3', 'T4'];
const HARD_GATE_SCORE_B = 0.5;
function bandTier(composite) {
    for (const b of BANDS)
        if (composite >= b.min)
            return b.tier;
    return 'T0';
}
/** Deterministic tiering. l2_stub is ignored by construction (asserted in tests). */
export function tier(input) {
    let t = bandTier(input.composite);
    // hard gate: T3/T4 require strong score_b AND third-party-verified evidence; else cap at T2.
    const gatePass = input.score_b >= HARD_GATE_SCORE_B && input.has_third_party_verified;
    if (!gatePass && TIER_RANK.indexOf(t) > TIER_RANK.indexOf('T2')) {
        t = 'T2';
    }
    return {
        tier: t,
        share_pct: SHARE_PCT[t],
        rubric_version: input.rubric_version,
        algo_version: input.algo_version,
        model_id: input.model_id,
    };
}
//# sourceMappingURL=tiering.js.map