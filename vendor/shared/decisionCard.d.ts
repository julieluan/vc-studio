import { z } from 'zod';
import { DecisionCardOption } from './types';
export interface DecisionCardState {
    id: string;
    venture_id: string;
    status: 'open' | 'decided' | 'stopped' | 'expired';
    options: {
        label: string;
        value: string;
    }[];
    recommendation: {
        value: string;
        why: string;
    };
    founder_veto: boolean;
    linked_approval_id?: string;
}
export declare const ResolveAction: z.ZodUnion<[z.ZodObject<{
    action: z.ZodLiteral<"accept_recommendation">;
}, "strip", z.ZodTypeAny, {
    action: "accept_recommendation";
}, {
    action: "accept_recommendation";
}>, z.ZodObject<{
    action: z.ZodLiteral<"decide">;
    option: z.ZodString;
}, "strip", z.ZodTypeAny, {
    action: "decide";
    option: string;
}, {
    action: "decide";
    option: string;
}>, z.ZodObject<{
    action: z.ZodLiteral<"stop">;
    note: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    action: "stop";
    note?: string | undefined;
}, {
    action: "stop";
    note?: string | undefined;
}>]>;
export type ResolveAction = z.infer<typeof ResolveAction>;
export interface DecisionResolution {
    next_status: 'decided' | 'stopped';
    decided_option?: string;
    founder_note?: string;
    /** 联动的 ApprovalGate 决议 — 由 API 写 approval_request, worker 据此 resume。 */
    resolve_approval?: {
        approval_id: string;
        verdict: 'approved' | 'rejected';
    };
}
/**
 * 纯函数: 校验转移合法性 + 计算拍板结果。
 * - 只能 resolve status==='open' 的卡 (非法转移抛错)。
 * - accept_recommendation = 一键过, 取 recommendation.value。
 * - decide 必须命中 options 之一。
 * - stop = 自由叫停出口 → status='stopped' + 拒绝联动 approval。
 * - 有 linked_approval_id 时返回 resolve_approval (decided→approved / stopped→rejected)。
 */
export declare function resolveDecisionCard(card: DecisionCardState, action: ResolveAction): DecisionResolution;
export { DecisionCardOption };
//# sourceMappingURL=decisionCard.d.ts.map