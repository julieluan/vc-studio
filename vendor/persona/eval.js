// Realness eval — THREE distinct axes the research insists on separating. Scoring
// is deterministic and tested here; generating the answers (the LLM calls) is the
// caller's job, fed in as AnswerSets.
//
//  A. anti-genericness  — persona answers vs a GENERIC AI's answers. LOWER = better
//     (the persona is individuated, not AI-slop). This is the "17% vs 50%" metric.
//  B. fidelity          — persona answers vs the REAL person's answers. HIGHER = better,
//     normalized by the person's own test-retest consistency (~81% = the ceiling).
//  C. discrimination    — can a human tell it's AI? accuracy <= 0.65 passes (Turing).
//
// A is cheap and always available (you always have a generic baseline). B needs the
// real person's ground-truth (you have it for consented distill; NOT for VC public
// figures). C is the trust-facing north star. A persona can ace A yet fail B — being
// "not generic AI" is not the same as being THIS person. Report all three.
const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
/** default: normalized exact match (good for mcp; strict for fill). */
export const exactSimilarity = (a, b) => (norm(a) === norm(b) ? 1 : 0);
/** token Jaccard — a softer default for fill-in answers. */
export const jaccardSimilarity = (a, b) => {
    const ta = new Set(norm(a).split(' ').filter(Boolean));
    const tb = new Set(norm(b).split(' ').filter(Boolean));
    if (ta.size === 0 && tb.size === 0)
        return 1;
    let inter = 0;
    for (const t of ta)
        if (tb.has(t))
            inter++;
    return inter / (ta.size + tb.size - inter);
};
function answerSim(item, a, b, simFn) {
    // mcq is always exact (a choice equals a choice or it doesn't)
    return item.type === 'mcq' ? exactSimilarity(a, b) : simFn(a, b);
}
function meanOverItems(items, x, y, simFn) {
    if (items.length === 0)
        return { mean: 0, perItem: {} };
    const perItem = {};
    let sum = 0;
    for (const it of items) {
        const s = answerSim(it, x[it.id] ?? '', y[it.id] ?? '', simFn);
        perItem[it.id] = s;
        sum += s;
    }
    return { mean: sum / items.length, perItem };
}
export function scoreAntiGeneric(persona, generic, items, simFn = exactSimilarity) {
    const { mean, perItem } = meanOverItems(items, persona, generic, simFn);
    return { genericOverlap: mean, perItem };
}
export function scoreFidelity(persona, realPerson, items, opts = {}) {
    const simFn = opts.simFn ?? exactSimilarity;
    const { mean, perItem } = meanOverItems(items, persona, realPerson, simFn);
    const normalized = opts.testRetest && opts.testRetest > 0 ? Math.min(1, mean / opts.testRetest) : undefined;
    return { match: mean, normalized, perItem };
}
/** the person's own two-sitting consistency — the ceiling for axis B (~0.81 typical). */
export function testRetestConsistency(sitting1, sitting2, items, simFn = exactSimilarity) {
    return meanOverItems(items, sitting1, sitting2, simFn).mean;
}
export function scoreRealness(trials, threshold = 0.65) {
    if (trials.length === 0)
        return { accuracy: 0, n: 0, passes: false };
    const correct = trials.filter((t) => t.guessedAI === t.wasAI).length;
    const accuracy = correct / trials.length;
    return { accuracy, n: trials.length, passes: accuracy <= threshold };
}
export function score2AFC(trials, threshold = 0.65) {
    if (trials.length === 0)
        return { accuracy: 0, n: 0, passes: false };
    const correct = trials.filter((t) => t.pickedReal).length;
    const accuracy = correct / trials.length; // 0.5 = chance = fooled
    return { accuracy, n: trials.length, passes: accuracy <= threshold };
}
//# sourceMappingURL=eval.js.map