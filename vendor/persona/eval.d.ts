export interface QuestionItem {
    id: string;
    type: 'mcq' | 'fill';
    prompt: string;
    options?: string[];
}
/** id -> chosen option (mcq) or free text (fill). */
export type AnswerSet = Record<string, string>;
/** 0..1 similarity between two free-text answers. */
export type SimilarityFn = (a: string, b: string) => number;
/** default: normalized exact match (good for mcp; strict for fill). */
export declare const exactSimilarity: SimilarityFn;
/** token Jaccard — a softer default for fill-in answers. */
export declare const jaccardSimilarity: SimilarityFn;
export interface AntiGenericResult {
    /** fraction of answers matching the generic AI baseline — the "17%" number. */
    genericOverlap: number;
    perItem: Record<string, number>;
}
export declare function scoreAntiGeneric(persona: AnswerSet, generic: AnswerSet, items: QuestionItem[], simFn?: SimilarityFn): AntiGenericResult;
export interface FidelityResult {
    /** raw match rate between persona and the real person. */
    match: number;
    /** match / test-retest ceiling (capped at 1) — the meaningful, comparable number. */
    normalized?: number;
    perItem: Record<string, number>;
}
export declare function scoreFidelity(persona: AnswerSet, realPerson: AnswerSet, items: QuestionItem[], opts?: {
    simFn?: SimilarityFn;
    testRetest?: number;
}): FidelityResult;
/** the person's own two-sitting consistency — the ceiling for axis B (~0.81 typical). */
export declare function testRetestConsistency(sitting1: AnswerSet, sitting2: AnswerSet, items: QuestionItem[], simFn?: SimilarityFn): number;
export interface DiscriminationTrial {
    guessedAI: boolean;
    wasAI: boolean;
}
export interface RealnessResult {
    accuracy: number;
    n: number;
    passes: boolean;
}
export declare function scoreRealness(trials: DiscriminationTrial[], threshold?: number): RealnessResult;
export interface ForcedChoiceTrial {
    pickedReal: boolean;
}
export interface TwoAFCResult {
    accuracy: number;
    n: number;
    passes: boolean;
}
export declare function score2AFC(trials: ForcedChoiceTrial[], threshold?: number): TwoAFCResult;
export interface RealnessReportCard {
    antiGeneric: AntiGenericResult;
    fidelity?: FidelityResult;
    realness?: RealnessResult;
    aiTellRate?: number;
    /** the gate — release only when this passes. */
    twoAFC?: TwoAFCResult;
    /** diagnose-only (dep-injected judges), NOT gates: */
    spineContradictionRate?: number;
    pressureTellRate?: number;
}
//# sourceMappingURL=eval.d.ts.map