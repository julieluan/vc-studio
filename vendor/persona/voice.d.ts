import type { VoiceSample } from './schema.js';
export interface VoiceFidelity {
    score: number;
    lexical: number;
    lengthFit: number;
    quirkHits: string[];
}
/** How much does `reply` sound like this person — by style, not content. */
export declare function voiceFidelity(reply: string, samples: VoiceSample[], quirks?: string[]): VoiceFidelity;
/** Cross-persona voice distance (for synthetic-crowd diversity): 1 - bigram Jaccard
 *  between two voice corpora. High = distinct voices; low = collapsing to one mouth. */
export declare function voiceDistance(a: VoiceSample[], b: VoiceSample[]): number;
//# sourceMappingURL=voice.d.ts.map