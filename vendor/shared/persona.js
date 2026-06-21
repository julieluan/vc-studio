import { z } from 'zod';
import { Persona as PublicPersonaBase } from './types';
// 对创始人暴露的身份卡投影 (复用 contract 里的 Persona schema)
export const PublicPersona = PublicPersonaBase;
// DB 行的完整形状 (含 internal real_operator_id, 永不投影给创始人)
export const PersonaRow = z.object({
    id: z.string(),
    display_name: z.string(),
    avatar_style: z.string(),
    specialty: z.string(),
    backed_by_real_human: z.boolean(),
    real_operator_id: z.string().nullable(),
    created_at: z.string(),
});
/**
 * 把完整 persona 行投影成对创始人安全的身份卡。
 * 显式 allow-list 字段 — 绝不通过 spread 泄漏 real_operator_id / created_at。
 */
export function toPublicPersona(row) {
    return {
        id: row.id,
        display_name: row.display_name,
        avatar_style: row.avatar_style,
        specialty: row.specialty,
        backed_by_real_human: true, // 铁律: 对外永远明示真人
    };
}
/**
 * T3/T4 成交后匹配专属高手 persona。确定性:
 *   1. 仅 T3/T4 触发 (T0/T1/T2 → null, 无专属高手)。
 *   2. 只考虑 backed_by_real_human=true 的候选 (铁律)。
 *   3. 优先 specialty === category 的子集; 子集非空则只在其中选。
 *   4. 该子集内按 active_venture_count 升序、id 升序 取第一个 (负载均衡 + 稳定 tie-break)。
 *   5. 无 specialty 命中 → 在全部真人候选里同样按 (load, id) 取第一个。
 */
export function matchPersonaForDeal(input, candidates) {
    if (input.tier !== 'T3' && input.tier !== 'T4')
        return null;
    const real = candidates.filter((c) => c.backed_by_real_human === true);
    if (real.length === 0)
        return null;
    const byLoadThenId = (a, b) => {
        if (a.active_venture_count !== b.active_venture_count) {
            return a.active_venture_count - b.active_venture_count;
        }
        return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    };
    const specialtyMatches = real.filter((c) => c.specialty === input.category);
    const pool = specialtyMatches.length > 0 ? specialtyMatches : real;
    return [...pool].sort(byLoadThenId)[0] ?? null;
}
//# sourceMappingURL=persona.js.map