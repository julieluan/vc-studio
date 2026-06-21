import type { ProductManifest, TrustTier } from './types.js';
export interface BriefMemoryChunk {
    chunkId: string;
    text: string;
    trustTier: TrustTier;
}
export interface BuildBriefInput {
    ventureId: string;
    ideaSpec: {
        need: string;
        wedge: string;
        alternative: string;
        category: string;
        differentiators: string[];
    };
    memoryRefs: BriefMemoryChunk[];
    techTemplate: string;
}
/**
 * 从 L1 IdeaSpec + (经 build_memory_use consent 取出的) memory chunk 装配 ProductManifest。
 * 确定性、纯函数。绝不读取/引用任何 L2 stub 输出。
 */
export declare function assembleBuildBrief(input: BuildBriefInput): ProductManifest;
export interface HonorabilityResult {
    ok: boolean;
    violations: string[];
}
/** 诚信闸：受禁类目 + do_not_build 自冲突。block 即挂起，绝不自动放行。 */
export declare function honorabilityGate(m: ProductManifest): HonorabilityResult;
//# sourceMappingURL=buildBrief.d.ts.map