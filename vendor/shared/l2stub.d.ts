export interface StubInput {
    request_id: string;
    seed: number;
    idea_spec: StubIdeaSpec;
    target_population: {
        size: number;
        segments: string[];
    };
    horizon: number;
    time_unit: 'tick' | 'week' | 'month';
}
type StubIdeaSpec = {
    need: string;
    wedge: string;
    alternative: string;
    category: string;
    differentiators: string[];
};
export interface DiffusionPoint {
    t: number;
    cumulative_adoption_fraction: number;
    new_adopters: number;
}
export interface SegmentEntry {
    name: string;
    weight: number;
    est_adoption: number;
    affinity_score: number;
}
export interface StubOutput {
    schema_version: 'l2.v1';
    request_id: string;
    status: 'done';
    engine: 'stub';
    provenance: 'stub_v0';
    is_predictive: false;
    confidence: number;
    diffusion_curve: DiffusionPoint[];
    headline: {
        peak_adoption_fraction: number;
        time_to_peak: number;
        est_addressable_users: number;
    };
    segments: SegmentEntry[];
    resistance_points: {
        label: string;
        severity: number;
        derived_from: string;
        suggested_mitigation: string;
    }[];
}
/** Bass-diffusion mapping table -> deterministic cumulative adoption curve. NOT predictive. */
export declare function runStubDiffusion(input: StubInput): StubOutput;
export {};
//# sourceMappingURL=l2stub.d.ts.map