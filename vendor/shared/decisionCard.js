import { z } from 'zod';
import { DecisionCardOption } from './types';
export const ResolveAction = z.union([
    z.object({ action: z.literal('accept_recommendation') }),
    z.object({ action: z.literal('decide'), option: z.string() }),
    z.object({ action: z.literal('stop'), note: z.string().optional() }),
]);
/**
 * 纯函数: 校验转移合法性 + 计算拍板结果。
 * - 只能 resolve status==='open' 的卡 (非法转移抛错)。
 * - accept_recommendation = 一键过, 取 recommendation.value。
 * - decide 必须命中 options 之一。
 * - stop = 自由叫停出口 → status='stopped' + 拒绝联动 approval。
 * - 有 linked_approval_id 时返回 resolve_approval (decided→approved / stopped→rejected)。
 */
export function resolveDecisionCard(card, action) {
    if (card.status !== 'open') {
        throw new Error(`decision card ${card.id} is not open (status=${card.status})`);
    }
    const approvalOf = (verdict) => card.linked_approval_id ? { approval_id: card.linked_approval_id, verdict } : undefined;
    if (action.action === 'stop') {
        return {
            next_status: 'stopped',
            founder_note: action.note,
            resolve_approval: approvalOf('rejected'),
        };
    }
    const decidedValue = action.action === 'accept_recommendation' ? card.recommendation.value : action.option;
    if (!card.options.some((o) => o.value === decidedValue)) {
        throw new Error(`decided option "${decidedValue}" is not a valid card option`);
    }
    return {
        next_status: 'decided',
        decided_option: decidedValue,
        resolve_approval: approvalOf('approved'),
    };
}
export { DecisionCardOption };
//# sourceMappingURL=decisionCard.js.map