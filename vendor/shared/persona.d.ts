import { z } from 'zod';
export declare const PublicPersona: z.ZodObject<{
    id: z.ZodString;
    display_name: z.ZodString;
    avatar_style: z.ZodString;
    specialty: z.ZodString;
    backed_by_real_human: z.ZodLiteral<true>;
}, "strip", z.ZodTypeAny, {
    id: string;
    display_name: string;
    avatar_style: string;
    specialty: string;
    backed_by_real_human: true;
}, {
    id: string;
    display_name: string;
    avatar_style: string;
    specialty: string;
    backed_by_real_human: true;
}>;
export type PublicPersona = z.infer<typeof PublicPersona>;
export declare const PersonaRow: z.ZodObject<{
    id: z.ZodString;
    display_name: z.ZodString;
    avatar_style: z.ZodString;
    specialty: z.ZodString;
    backed_by_real_human: z.ZodBoolean;
    real_operator_id: z.ZodNullable<z.ZodString>;
    created_at: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    display_name: string;
    avatar_style: string;
    specialty: string;
    backed_by_real_human: boolean;
    created_at: string;
    real_operator_id: string | null;
}, {
    id: string;
    display_name: string;
    avatar_style: string;
    specialty: string;
    backed_by_real_human: boolean;
    created_at: string;
    real_operator_id: string | null;
}>;
export type PersonaRow = z.infer<typeof PersonaRow>;
/**
 * 把完整 persona 行投影成对创始人安全的身份卡。
 * 显式 allow-list 字段 — 绝不通过 spread 泄漏 real_operator_id / created_at。
 */
export declare function toPublicPersona(row: PersonaRow): PublicPersona;
export interface PersonaCandidate {
    id: string;
    specialty: string;
    active_venture_count: number;
    backed_by_real_human: boolean;
}
export interface MatchInput {
    tier: 'T0' | 'T1' | 'T2' | 'T3' | 'T4';
    category: string;
}
/**
 * T3/T4 成交后匹配专属高手 persona。确定性:
 *   1. 仅 T3/T4 触发 (T0/T1/T2 → null, 无专属高手)。
 *   2. 只考虑 backed_by_real_human=true 的候选 (铁律)。
 *   3. 优先 specialty === category 的子集; 子集非空则只在其中选。
 *   4. 该子集内按 active_venture_count 升序、id 升序 取第一个 (负载均衡 + 稳定 tie-break)。
 *   5. 无 specialty 命中 → 在全部真人候选里同样按 (load, id) 取第一个。
 */
export declare function matchPersonaForDeal(input: MatchInput, candidates: PersonaCandidate[]): PersonaCandidate | null;
//# sourceMappingURL=persona.d.ts.map