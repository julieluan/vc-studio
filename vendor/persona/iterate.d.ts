import type { VoiceSample } from './schema.js';
/** Reserve a held-out slice of voice_samples used ONLY for forced-choice judging.
 *  Deterministic (every `holdEvery`-th item) so it's reproducible. */
export declare function heldOutSplit(samples: VoiceSample[], holdEvery?: number): {
    distill: VoiceSample[];
    heldOut: VoiceSample[];
};
export type RejectionLayer = 'voice' | 'spine' | 'unknown';
export interface Rejection {
    /** which layer the subject's "not me" hit. */
    layer: RejectionLayer;
    /** for a voice rejection: did a blind 3rd-party 2AFC ALSO flag the agent line as fake? */
    thirdPartyConfirms?: boolean;
    note?: string;
}
export type RouteAction = 'anti_sample' | 'regenerate_root' | 'log_self_image_suspect' | 'hold';
export interface RouteResult {
    action: RouteAction;
    reason: string;
}
/** Route a "not me" verdict by layer — never dump it straight into PROHIBITIONS
 *  (per-turn injection == permanent pollution). */
export declare function routeRejection(r: Rejection): RouteResult;
/** one judging round: the subject's forced-choice accuracy on held-out items. */
export interface Round {
    twoAFCAccuracy: number;
}
/** Stopping rule: freeze when the subject's discrimination has flattened at/below the
 *  plateau for two rounds running (or stopped falling) — a hard brake on infinite fiddling. */
export declare function shouldStop(rounds: Round[], plateau?: number): boolean;
//# sourceMappingURL=iterate.d.ts.map