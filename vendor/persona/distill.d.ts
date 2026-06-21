/** American Voices Project–style coverage (life history / values / social views /
 *  decision patterns). The interviewer must get texture, not abstractions. */
export declare const INTERVIEW_DIMENSIONS: readonly [{
    readonly key: "life_history";
    readonly intent: "成长、转折点、当下的日常——具体的事件和场景，不是概括。";
}, {
    readonly key: "values";
    readonly intent: "什么对 ta 真正重要、为什么；钱、时间、关系上的取舍。";
}, {
    readonly key: "social_views";
    readonly intent: "对所在领域/社会议题的真实看法 + 有生活质地的理由。";
}, {
    readonly key: "decision_patterns";
    readonly intent: "ta 实际怎么做决定、怎么花钱、相信谁——尤其\"说的\"和\"做的\"之间的差。";
}];
export interface DistillInterviewOptions {
    /** rough target transcript length to aim for (atypica/Stanford: 5k–20k 字). */
    targetWords?: number;
}
/** System prompt for the AI that conducts the distillation interview.
 *
 *  Research-hardened against the perfunctory respondent ("没有/还好/懒得想"):
 *  satisficing = ability×motivation×difficulty (Krosnick), so the interviewer owns
 *  the difficulty. Key evidence baked in: people disclose MORE to an AI when told
 *  no human judges them (Lucas 2014); normalization framing defuses shame (AVP);
 *  never repeat a question after "不知道" — reformulate smaller or offer candidate
 *  answers (Jager 2016); behavioural/episodic questions beat abstract self-report
 *  (Mom Test / CIT / alexithymia practice); reciprocal self-disclosure deepens
 *  user disclosure; probes must anchor the subject's own words (Stanford 2024). */
export declare function buildDistillInterviewerPrompt(opts?: DistillInterviewOptions): string;
/** Build the prompt that mines ANCHORED questions from a subject's existing corpus
 *  (chat logs / questionnaire answers). The anchored route beats open questions for
 *  low-introspection subjects: a question pinned to something they actually said/did
 *  cannot be deflected with "没有" — the event already happened. Pairs with value-
 *  collision questions to extract the TRUE ordering of their stated principles. */
export declare function buildAnchoredQuestionsPrompt(corpusDescription: string): string;
export interface ExtractionOptions {
    /** 'public_figure_grounded' forces restate_only + public_corpus grounding. */
    provenance?: 'real_twin' | 'synthetic_grounded' | 'public_figure_grounded';
}
/** System prompt that extracts a PersonaRecord from raw source material. */
export declare function buildExtractionPrompt(opts?: ExtractionOptions): string;
//# sourceMappingURL=distill.d.ts.map