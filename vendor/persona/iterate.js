// The distill → instantiate → SUBJECT-judges → refine loop (debate decision C).
// Distillation is NOT one-shot extraction; we only got a faithful twin via ~8 rounds
// of "imitate → subject says not-me → fix". This module is the pure-logic skeleton of
// that loop (the LLM calls — generate reply, regenerate root — are the caller's job).
//
// Three load-bearing rules from the debate:
//  - held-out: judge fidelity on samples NOT used to distill (testing on the training
//    set is self-deception).
//  - by-layer routing + anti-sample double-sign: the subject supplies RECALL ("not me"),
//    precision comes from a 3rd party. A voice "not-me" only becomes an anti-sample if a
//    blind 2AFC ALSO flags it — else the subject just deletes their own guarded texture.
//  - stopping rule: freeze when the subject can no longer tell — hard brake on fiddling.
/** Reserve a held-out slice of voice_samples used ONLY for forced-choice judging.
 *  Deterministic (every `holdEvery`-th item) so it's reproducible. */
export function heldOutSplit(samples, holdEvery = 4) {
    const distill = [];
    const heldOut = [];
    samples.forEach((s, i) => ((i + 1) % holdEvery === 0 ? heldOut : distill).push(s));
    return { distill, heldOut };
}
/** Route a "not me" verdict by layer — never dump it straight into PROHIBITIONS
 *  (per-turn injection == permanent pollution). */
export function routeRejection(r) {
    if (r.layer === 'spine') {
        return { action: 'regenerate_root', reason: '动机/深层打脸 → 回 causal_spine 改 root，不进 prohibitions' };
    }
    if (r.layer === 'voice') {
        return r.thirdPartyConfirms
            ? { action: 'anti_sample', reason: '语气层 + 第三方盲评也判假 → 升级为 anti-sample' }
            : { action: 'hold', reason: '仅本人说不像、第三方分不出 → 进 iteration_log 待验证，不污染 prohibitions' };
    }
    return { action: 'log_self_image_suspect', reason: '判不出差异 → 记日志，疑似 self-image bias（本人想删自己的防备体温）' };
}
/** Stopping rule: freeze when the subject's discrimination has flattened at/below the
 *  plateau for two rounds running (or stopped falling) — a hard brake on infinite fiddling. */
export function shouldStop(rounds, plateau = 0.55) {
    if (rounds.length < 2)
        return false;
    const a = rounds[rounds.length - 2];
    const b = rounds[rounds.length - 1];
    return a.twoAFCAccuracy <= plateau && b.twoAFCAccuracy <= plateau;
}
//# sourceMappingURL=iterate.js.map