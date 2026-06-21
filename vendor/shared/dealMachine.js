/** Adjacency list of legal deal status transitions. */
const TRANSITIONS = {
    indicative: ['signed'],
    signed: ['active'],
    active: ['amended', 'terminated', 'exited'],
    amended: ['active', 'terminated', 'exited'],
    terminated: [],
    exited: [],
};
/** Transitions that legally require a recorded human approver (signature/kill). */
const HUMAN_APPROVER_TRANSITIONS = new Set([
    'indicative->signed',
    'active->terminated',
    'amended->terminated',
    'active->exited',
    'amended->exited',
]);
function key(from, to) {
    return `${from}->${to}`;
}
export function canTransition(from, to) {
    return TRANSITIONS[from]?.includes(to) ?? false;
}
export function requiresHumanApprover(from, to) {
    return HUMAN_APPROVER_TRANSITIONS.has(key(from, to));
}
/**
 * Validate + return the next status. Throws on illegal transitions, and on
 * human-approver transitions that lack an approverId.
 */
export function applyTransition(from, to, ctx) {
    if (!canTransition(from, to)) {
        throw new Error(`illegal deal transition: ${key(from, to)}`);
    }
    if (requiresHumanApprover(from, to) && !ctx.approverId) {
        throw new Error(`human approver required for transition ${key(from, to)}`);
    }
    return to;
}
//# sourceMappingURL=dealMachine.js.map