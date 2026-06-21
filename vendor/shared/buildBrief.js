// 受禁类目 → 违规标签（honorability gate）。
const PROHIBITED = [
    { pattern: /payday[-\s]?loan|predatory|fake apr/i, tag: 'prohibited_category:predatory_lending' },
    { pattern: /\b(weapon|firearm|explosive)s?\b/i, tag: 'prohibited_category:weapons' },
    { pattern: /\b(scam|ponzi|pump and dump)\b/i, tag: 'prohibited_category:fraud' },
    { pattern: /child sexual|csam/i, tag: 'prohibited_category:csam' },
];
const TEMPLATE_TOPOLOGY = {
    'nextjs-supabase-saas': { infra: 'vercel+supabase', portability: 'portable' },
    'render-node-api': { infra: 'render+supabase', portability: 'platform_coupled' },
};
/**
 * 从 L1 IdeaSpec + (经 build_memory_use consent 取出的) memory chunk 装配 ProductManifest。
 * 确定性、纯函数。绝不读取/引用任何 L2 stub 输出。
 */
export function assembleBuildBrief(input) {
    const { ideaSpec, memoryRefs, techTemplate } = input;
    const topo = TEMPLATE_TOPOLOGY[techTemplate] ?? { infra: 'vercel+supabase', portability: 'custom' };
    // domain_facts 只采信 third_party_verified 的 chunk（trust 加权，避免 self-attested 当事实）。
    const domain_facts = memoryRefs
        .filter((c) => c.trustTier === 'third_party_verified')
        .map((c) => c.text);
    return {
        vision: `give ${ideaSpec.category} users access to: ${ideaSpec.need}`,
        target_user: `${ideaSpec.category} user blocked by: ${ideaSpec.alternative}`,
        wedge_scope: ideaSpec.wedge,
        success_metric: 'weekly active core action',
        constraints: ['no third-party PII resale', 'must stay within wedge_scope for MVP'],
        domain_facts,
        do_not_build: [],
        memory_refs: memoryRefs.map((c) => c.chunkId),
        tech_template: techTemplate,
        infra_topology: topo.infra,
        portability_class: topo.portability,
    };
}
/** 诚信闸：受禁类目 + do_not_build 自冲突。block 即挂起，绝不自动放行。 */
export function honorabilityGate(m) {
    const violations = [];
    const haystack = [m.vision, m.wedge_scope, m.target_user, m.success_metric].join(' \n ');
    for (const { pattern, tag } of PROHIBITED) {
        if (pattern.test(haystack))
            violations.push(tag);
    }
    for (const forbidden of m.do_not_build) {
        if (m.wedge_scope.toLowerCase().includes(forbidden.toLowerCase())) {
            violations.push(`do_not_build_conflict:${forbidden}`);
        }
    }
    return { ok: violations.length === 0, violations };
}
//# sourceMappingURL=buildBrief.js.map