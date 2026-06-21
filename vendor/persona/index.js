// @dreamer/persona — distill a real person into a PersonaRecord, instantiate it as
// a human-like role-play agent, and measure realness on three axes. The LLM calls
// (interview, extraction, answer generation, dialogue) are the caller's job — this
// package owns the schema, the prompt templates, and the deterministic scoring/gates.
export * from './schema.js';
export { assessRealnessReadiness, spineGroundedness } from './readiness.js';
export { auditLeakage, splitHeldOut, auditHeldOutLeakage, } from './leakage.js';
export { voiceFidelity, voiceDistance } from './voice.js';
export { lintAiTells, aiTellRate, passesAiTellGate, detectRepetitionTells, } from './aiTellLinter.js';
export { buildRoleplaySystemPrompt, renderReinjection, selectVoiceSamples, } from './roleplay.js';
export { INTERVIEW_DIMENSIONS, buildDistillInterviewerPrompt, buildExtractionPrompt, buildAnchoredQuestionsPrompt, } from './distill.js';
export * from './eval.js';
export { heldOutSplit, routeRejection, shouldStop, } from './iterate.js';
export { buildMemoryChunks, retrieveMemory, precomputeChunkEmbeddings, renderGroundingBlock, buildTurnContext, detectProbeHits, groundingRate, cosineSimilarity, lexicalSimilarity, } from './rag.js';
//# sourceMappingURL=index.js.map