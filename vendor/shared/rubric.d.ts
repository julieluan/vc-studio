export interface QuestionSpec {
    id: string;
    index: number;
    axis: 'A' | 'B';
    prompt: string;
    topic_key: string;
}
/** YC office-hours 6 forcing questions, frozen for rubric_version 'r1'. */
export declare const QUESTION_SPECS: readonly QuestionSpec[];
export declare const RUBRIC_VERSION = "r1";
/** Maximum follow-up probes per question before forcing advance. */
export declare function maxProbeDepth(): number;
export declare function questionByIndex(index: number): QuestionSpec | undefined;
export interface ForcingTopic {
    topic_key: string;
    axis: 'A' | 'B';
    /** What this topic must surface. */
    intent: string;
    /** What a satisfying, advance-worthy answer contains. */
    pushUntil: string;
    /** Non-answers that must be pushed, never accepted. */
    redFlags: string;
}
/** The six forcing topics — coverage target for the dynamic interviewer. */
export declare const FORCING_TOPICS: readonly ForcingTopic[];
/** Smart routing: which topics matter most by product stage (others are smart-skipped). */
export declare const STAGE_ROUTING: Record<string, readonly string[]>;
/** Hard cap on interviewer turns, to bound LLM cost regardless of coverage. */
export declare function maxInterviewTurns(): number;
/** Decision shape the interviewer LLM must return each turn. */
export interface InterviewDecision {
    action: 'ask' | 'done';
    /** Next question in 简体中文 (present when action==='ask'). */
    question: string;
    /** Which forcing topic this question targets (one of FORCING_TOPICS topic_key). */
    topic_key: string;
    /** True when probing/pushing the previous answer rather than opening a new topic. */
    is_followup: boolean;
    /** Updated coverage assessment per topic_key. */
    coverage: Record<string, 'covered' | 'partial' | 'gap'>;
    /** Internal rationale (not shown to the founder). */
    rationale: string;
    /** One concrete next action for the founder (present when action==='done'). */
    assignment: string;
}
/**
 * System prompt for the dynamic office-hours interviewer (de-YC'd gstack
 * methodology). The model receives the idea, the conversation so far, retrieved
 * memory evidence, and current coverage, and returns ONE InterviewDecision.
 */
export declare const INTERVIEW_SYSTEM: string;
//# sourceMappingURL=rubric.d.ts.map