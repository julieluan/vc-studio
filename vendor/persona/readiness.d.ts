import type { PersonaRecord } from './schema.js';
export interface ReadinessReport {
    ok: boolean;
    issues: string[];
    warnings: string[];
}
export declare function assessRealnessReadiness(p: PersonaRecord): ReadinessReport;
/** fraction of causal-spine roots grounded in >=2 real verbatim texts (1 = all).
 *  Evidence may live in voice_samples OR transcript_chunks — both are verbatim
 *  (real-world day-1 submissions legitimately cite interview quotes from chunks). */
export declare function spineGroundedness(p: PersonaRecord): number;
//# sourceMappingURL=readiness.d.ts.map