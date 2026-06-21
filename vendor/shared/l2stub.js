/** deterministic LCG so the curve is seedable and reproducible (no Math.random). */
function lcg(seed) {
    let s = seed >>> 0;
    return () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 0xffffffff;
    };
}
/** Bass-diffusion mapping table -> deterministic cumulative adoption curve. NOT predictive. */
export function runStubDiffusion(input) {
    const rng = lcg(input.seed);
    // seed-perturbed Bass coefficients (innovation p, imitation q)
    const p = 0.02 + rng() * 0.02; // 0.02..0.04
    const q = 0.30 + rng() * 0.10; // 0.30..0.40
    const curve = [];
    let cumulative = 0;
    for (let t = 1; t <= input.horizon; t++) {
        // Bass closed-form cumulative fraction F(t)
        const e = Math.exp(-(p + q) * t);
        const F = (1 - e) / (1 + (q / p) * e);
        const newAdopters = Math.max(0, (F - cumulative) * input.target_population.size);
        cumulative = F;
        curve.push({
            t,
            cumulative_adoption_fraction: Number(F.toFixed(6)),
            new_adopters: Math.round(newAdopters),
        });
    }
    const last = curve[curve.length - 1];
    const peak = curve.reduce((a, b) => (b.new_adopters > a.new_adopters ? b : a), curve[0]);
    const segments = input.target_population.segments.map((name) => ({
        name,
        weight: Number((1 / input.target_population.segments.length).toFixed(4)),
        est_adoption: Number((last.cumulative_adoption_fraction * (0.6 + 0.3 * rng())).toFixed(4)),
        affinity_score: Number((0.4 + 0.4 * rng()).toFixed(4)),
    }));
    return {
        schema_version: 'l2.v1',
        request_id: input.request_id,
        status: 'done',
        engine: 'stub',
        provenance: 'stub_v0',
        is_predictive: false,
        confidence: 0.1, // fixed low confidence
        diffusion_curve: curve,
        headline: {
            peak_adoption_fraction: last.cumulative_adoption_fraction,
            time_to_peak: peak.t,
            est_addressable_users: Math.round(last.cumulative_adoption_fraction * input.target_population.size),
        },
        segments,
        resistance_points: [
            { label: 'switching_cost', severity: 0.5, derived_from: 'idea_spec.alternative', suggested_mitigation: 'migration tooling' },
        ],
    };
}
//# sourceMappingURL=l2stub.js.map