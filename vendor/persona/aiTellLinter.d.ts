export type AiTellCategory = 'as_an_ai' | 'bullet_list' | 'numbered_list' | 'markdown_heading' | 'bold_markup' | 'helpful_offer' | 'great_question' | 'happy_to' | 'symmetric_hedge' | 'disclaimer' | 'summarize_back' | 'helpful_closer';
export interface AiTellHit {
    category: AiTellCategory;
    match: string;
}
export interface AiTellResult {
    hits: AiTellHit[];
    score: number;
}
export declare function lintAiTells(text: string): AiTellResult;
/** Average AI-tells per reply across a transcript of agent turns. */
export declare function aiTellRate(replies: string[]): number;
export interface RepetitionResult {
    opener: string | null;
    count: number;
    total: number;
    score: number;
}
/** Flag when one opening phrase dominates the replies (≥minRepeat times AND
 *  ≥40% of turns). Needs ≥3 replies to mean anything. */
export declare function detectRepetitionTells(replies: string[], opts?: {
    minRepeat?: number;
    share?: number;
}): RepetitionResult;
/** Convenience gate: does this reply pass (<= maxHits assistant-isms)? */
export declare function passesAiTellGate(text: string, maxHits?: number): boolean;
//# sourceMappingURL=aiTellLinter.d.ts.map