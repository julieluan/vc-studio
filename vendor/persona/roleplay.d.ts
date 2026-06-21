import type { PersonaRecord, VoiceSample } from './schema.js';
export interface RoleplayOptions {
    /** how many voice samples to embed (covering multiple states). default 8. */
    maxSamples?: number;
    /** default in-character handling of "are you an AI?" when no sample exists. */
    identityChallengeFallback?: string;
    /** which register to speak in. An interrogating client is a stranger, so default
     *  to the warm human register, NOT the cold to_ai register the AI-chat corpus skews to. */
    targetRegister?: VoiceSample['register'];
    /** who the other party IS (one phrase, e.g. "一个陌生推销员"). Drives register
     *  routing — without it the actor picks the dominant (= to_ai) register. */
    interlocutor?: string;
}
/** Pick a spread of voice samples across register×emotion×occasion, always including
 *  an identity-challenge sample. Samples in `targetRegister` are preferred — otherwise
 *  an interrogation agent leaks the cold to_ai register and reads MORE like an AI. */
export declare function selectVoiceSamples(p: PersonaRecord, max: number, targetRegister?: VoiceSample['register']): VoiceSample[];
/** The block re-injected before EVERY user message to fight drift / capture. The
 *  emotion root is re-injected too — under 8+ turns of interrogation it's the deepest
 *  thing that must not be "washed out" (Li et al. 2024), not just surface stance. */
export declare function renderReinjection(p: PersonaRecord): string;
/** The full system prompt. Sections ordered background→voice (least→most weight). */
export declare function buildRoleplaySystemPrompt(p: PersonaRecord, opts?: RoleplayOptions): string;
//# sourceMappingURL=roleplay.d.ts.map