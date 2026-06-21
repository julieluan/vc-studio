// packages/shared/src/types.ts — 一次定死，所有任务引用。Zod schema + 推导 type。
import { z } from 'zod';
// ===== 枚举 =====
export const Tier = z.enum(['T0', 'T1', 'T2', 'T3', 'T4']);
export const ConsentPurpose = z.enum([
    'evaluation', 'simulation_dataset', 'reviewer_raw_access',
    'build_memory_use', 'acting_as_founder_delegation', 'end_user_data_processor',
]);
export const TrustTier = z.enum(['third_party_verified', 'uploaded', 'self_attested']);
export const CapabilityKey = z.enum([
    'twitter', 'instagram', 'meta_ads', 'company_email', 'gmail', 'slack',
    'stripe', 'stripe_connect', 'github', 'render', 'vercel', 'coolify', 'neon_postgres',
    'sentry', 'appstore_connect', 'web_search', 'browser_automation',
    'linkedin_lookup', 'email_verification', 'flux_image', 'landing_page',
    'website_analytics',
]);
export const AutonomyClass = z.enum(['auto', 'human_gated', 'founder_authorized']);
export const ConnectionClass = z.enum(['oauth_nango', 'pooled', 'founder_authorized', 'manual_only']);
export const EvaluationStatus = z.enum([
    'submitted', 'prescreen_rejected', 'l1_interview', 'interview_expired', 'ingest_failed',
    'awaiting_memory', 'l1_scored', 'gate', 'l2_sim_stub', 'tiered', 'human_review',
    'decided', 'decided_rejected', 'argue_requested', 'await_memory', 'reevaluation',
    'procedural_appeal', 'evaluation_abandoned', 'interview_completed', 'audited',
]);
export const VentureLifecycle = z.enum([
    'deal_signed', 'brief_assembled', 'scoping', 'build_plan_approved', 'building',
    'qa', 'prelaunch_review', 'launched', 'operating', 'terminating', 'exited',
]);
export const DealStatus = z.enum(['indicative', 'signed', 'active', 'amended', 'terminated', 'exited']);
// ===== ① 评估 =====
export const IdeaSpec = z.object({
    need: z.string(), wedge: z.string(), alternative: z.string(),
    category: z.string(), differentiators: z.array(z.string()),
});
export const TurnObject = z.object({
    next: z.enum(['question', 'follow_up', 'done']),
    probe_rationale: z.string(), evidence_refs: z.array(z.string()),
});
export const ConfrontationLabel = z.enum(['supported', 'unsupported', 'contradicted']);
export const ConfrontationResult = z.object({
    claim: z.string(), label: ConfrontationLabel, confidence: z.number(),
    evidence_ids: z.array(z.string()), trust_tier_of_evidence: TrustTier.optional(),
});
export const AuditBundle = z.object({
    model_id: z.string(), prompt_hash: z.string(), rubric_hash: z.string(),
    seed: z.number().optional(), retrieved_evidence_ids: z.array(z.string()),
    samples: z.array(z.number()),
});
export const ScoreResult = z.object({
    score_a: z.number(), score_b: z.number(), composite: z.number(),
    per_dimension: z.record(z.object({
        multiplier: z.number(), evidence_ids: z.array(z.string()), raw_score: z.number(),
    })),
    audit_bundle: AuditBundle, spread: z.number().optional(),
});
export const TierResult = z.object({
    tier: Tier, share_pct: z.number(), rubric_version: z.string(),
    algo_version: z.string(), model_id: z.string(),
});
// ===== L2 stub 契约(对定档影响=0) =====
export const L2Request = z.object({
    schema_version: z.literal('l2.v1'), request_id: z.string(), idea_spec: IdeaSpec,
    target_population: z.object({ size: z.number(), segments: z.array(z.string()) }),
    population_prior: z.object({
        source: z.enum(['none', 'generic_defaults', 'memory_derived']),
        prior_strength: z.number(),
    }).optional(),
    horizon: z.number(), time_unit: z.enum(['tick', 'week', 'month']),
    consent_scope: z.enum(['evaluator_only', 'evaluator_and_dataset']),
});
export const L2Response = z.object({
    schema_version: z.literal('l2.v1'), request_id: z.string(),
    status: z.enum(['queued', 'running', 'done']), engine: z.string(),
    provenance: z.string(), is_predictive: z.boolean(), confidence: z.number(),
    diffusion_curve: z.array(z.object({
        t: z.number(), cumulative_adoption_fraction: z.number(), new_adopters: z.number(),
    })),
    headline: z.object({
        peak_adoption_fraction: z.number(), time_to_peak: z.number(), est_addressable_users: z.number(),
    }),
    confidence_band: z.object({
        low: z.array(z.number()), expected: z.array(z.number()), high: z.array(z.number()),
    }),
    segments: z.array(z.object({
        name: z.string(), weight: z.number(), est_adoption: z.number(), affinity_score: z.number(),
    })),
    resistance_points: z.array(z.object({
        label: z.string(), severity: z.number(), derived_from: z.string(), suggested_mitigation: z.string(),
    })),
});
// ===== ③ 自动化 =====
export const ProductManifest = z.object({
    vision: z.string(), target_user: z.string(), wedge_scope: z.string(),
    success_metric: z.string(), constraints: z.array(z.string()),
    domain_facts: z.array(z.string()), do_not_build: z.array(z.string()),
    memory_refs: z.array(z.string()), tech_template: z.string(),
    infra_topology: z.string(),
    portability_class: z.enum(['portable', 'platform_coupled', 'custom']),
});
export const ActionDraft = z.object({
    id: z.string(), capability: CapabilityKey, autonomy_class: AutonomyClass,
    payload: z.record(z.any()), predicted_effect: z.record(z.any()).optional(),
    risk_tags: z.array(z.string()), budget_impact: z.number(),
    reversibility: z.enum(['reversible', 'irreversible']),
});
export const GuardrailVerdict = z.object({
    verdict: z.enum(['allow', 'gate', 'block']), reasons: z.array(z.string()),
    required_approver_class: AutonomyClass.optional(),
});
export const BuildArtifactBundle = z.object({
    venture_id: z.string(), repo_url: z.string(), deploy_url: z.string(),
    infra_inventory: z.record(z.any()), final_manifest: ProductManifest,
    credential_scope_handle: z.string(),
    gtm_seed: z.object({
        positioning: z.string(), wedge: z.string(), icp: z.string(), success_metric: z.string(),
    }),
    portability_class: z.string(),
});
// ===== ④ 体验层 =====
export const Persona = z.object({
    id: z.string(), display_name: z.string(), avatar_style: z.string(),
    specialty: z.string(), backed_by_real_human: z.literal(true),
}).strip();
export const ThreadMessage = z.object({
    id: z.string(), venture_id: z.string(), sender: z.enum(['founder', 'persona']),
    persona_id: z.string().optional(), body: z.string(),
    attachments: z.record(z.any()).optional(), created_at: z.string(),
});
export const DecisionCardOption = z.object({ label: z.string(), value: z.string() });
export const DecisionCard = z.object({
    id: z.string(), venture_id: z.string(), class: z.enum(['founder', 'lead']),
    kind: z.enum(['vision', 'domain', 'positioning', 'naming', 'pricing', 'scope']),
    question: z.string(), options: z.array(DecisionCardOption),
    recommendation: z.object({ value: z.string(), why: z.string() }), // 推荐 + 一键过
    manifest_delta: z.record(z.any()).optional(), escalation_paths: z.array(z.string()),
    status: z.enum(['open', 'decided', 'stopped', 'expired']), // 可叫停 = 'stopped'
    decided_option: z.string().optional(), founder_note: z.string().optional(),
    ttl_at: z.string().optional(), founder_veto: z.boolean(),
    created_at: z.string().optional(), // DB row carries it; used to order the founder's pending cards
});
export const TimelineEvent = z.object({
    id: z.string(), venture_id: z.string(), persona_id: z.string().optional(),
    narrative: z.string(),
    status: z.enum(['building', 'launched', 'running', 'blocked', 'failed']).optional(),
    why_rationale: z.string().optional(), created_at: z.string(),
});
export const Digest = z.object({
    id: z.string(), venture_id: z.string(), period: z.string(),
    summary: z.string(), next_plan: z.record(z.any()),
    needs_decision_card_ids: z.array(z.string()),
});
export const VentureKpi = z.object({
    metric: z.string(), value: z.number(), observed_at: z.string(),
});
//# sourceMappingURL=types.js.map