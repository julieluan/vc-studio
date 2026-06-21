import { z } from 'zod';
export declare const Tier: z.ZodEnum<["T0", "T1", "T2", "T3", "T4"]>;
export declare const ConsentPurpose: z.ZodEnum<["evaluation", "simulation_dataset", "reviewer_raw_access", "build_memory_use", "acting_as_founder_delegation", "end_user_data_processor"]>;
export declare const TrustTier: z.ZodEnum<["third_party_verified", "uploaded", "self_attested"]>;
export declare const CapabilityKey: z.ZodEnum<["twitter", "instagram", "meta_ads", "company_email", "gmail", "slack", "stripe", "stripe_connect", "github", "render", "vercel", "coolify", "neon_postgres", "sentry", "appstore_connect", "web_search", "browser_automation", "linkedin_lookup", "email_verification", "flux_image", "landing_page", "website_analytics"]>;
export declare const AutonomyClass: z.ZodEnum<["auto", "human_gated", "founder_authorized"]>;
export declare const ConnectionClass: z.ZodEnum<["oauth_nango", "pooled", "founder_authorized", "manual_only"]>;
export declare const EvaluationStatus: z.ZodEnum<["submitted", "prescreen_rejected", "l1_interview", "interview_expired", "ingest_failed", "awaiting_memory", "l1_scored", "gate", "l2_sim_stub", "tiered", "human_review", "decided", "decided_rejected", "argue_requested", "await_memory", "reevaluation", "procedural_appeal", "evaluation_abandoned", "interview_completed", "audited"]>;
export declare const VentureLifecycle: z.ZodEnum<["deal_signed", "brief_assembled", "scoping", "build_plan_approved", "building", "qa", "prelaunch_review", "launched", "operating", "terminating", "exited"]>;
export declare const DealStatus: z.ZodEnum<["indicative", "signed", "active", "amended", "terminated", "exited"]>;
export declare const IdeaSpec: z.ZodObject<{
    need: z.ZodString;
    wedge: z.ZodString;
    alternative: z.ZodString;
    category: z.ZodString;
    differentiators: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    need: string;
    wedge: string;
    alternative: string;
    category: string;
    differentiators: string[];
}, {
    need: string;
    wedge: string;
    alternative: string;
    category: string;
    differentiators: string[];
}>;
export declare const TurnObject: z.ZodObject<{
    next: z.ZodEnum<["question", "follow_up", "done"]>;
    probe_rationale: z.ZodString;
    evidence_refs: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    next: "question" | "follow_up" | "done";
    probe_rationale: string;
    evidence_refs: string[];
}, {
    next: "question" | "follow_up" | "done";
    probe_rationale: string;
    evidence_refs: string[];
}>;
export declare const ConfrontationLabel: z.ZodEnum<["supported", "unsupported", "contradicted"]>;
export declare const ConfrontationResult: z.ZodObject<{
    claim: z.ZodString;
    label: z.ZodEnum<["supported", "unsupported", "contradicted"]>;
    confidence: z.ZodNumber;
    evidence_ids: z.ZodArray<z.ZodString, "many">;
    trust_tier_of_evidence: z.ZodOptional<z.ZodEnum<["third_party_verified", "uploaded", "self_attested"]>>;
}, "strip", z.ZodTypeAny, {
    claim: string;
    label: "supported" | "unsupported" | "contradicted";
    confidence: number;
    evidence_ids: string[];
    trust_tier_of_evidence?: "third_party_verified" | "uploaded" | "self_attested" | undefined;
}, {
    claim: string;
    label: "supported" | "unsupported" | "contradicted";
    confidence: number;
    evidence_ids: string[];
    trust_tier_of_evidence?: "third_party_verified" | "uploaded" | "self_attested" | undefined;
}>;
export declare const AuditBundle: z.ZodObject<{
    model_id: z.ZodString;
    prompt_hash: z.ZodString;
    rubric_hash: z.ZodString;
    seed: z.ZodOptional<z.ZodNumber>;
    retrieved_evidence_ids: z.ZodArray<z.ZodString, "many">;
    samples: z.ZodArray<z.ZodNumber, "many">;
}, "strip", z.ZodTypeAny, {
    model_id: string;
    prompt_hash: string;
    rubric_hash: string;
    retrieved_evidence_ids: string[];
    samples: number[];
    seed?: number | undefined;
}, {
    model_id: string;
    prompt_hash: string;
    rubric_hash: string;
    retrieved_evidence_ids: string[];
    samples: number[];
    seed?: number | undefined;
}>;
export declare const ScoreResult: z.ZodObject<{
    score_a: z.ZodNumber;
    score_b: z.ZodNumber;
    composite: z.ZodNumber;
    per_dimension: z.ZodRecord<z.ZodString, z.ZodObject<{
        multiplier: z.ZodNumber;
        evidence_ids: z.ZodArray<z.ZodString, "many">;
        raw_score: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        evidence_ids: string[];
        multiplier: number;
        raw_score: number;
    }, {
        evidence_ids: string[];
        multiplier: number;
        raw_score: number;
    }>>;
    audit_bundle: z.ZodObject<{
        model_id: z.ZodString;
        prompt_hash: z.ZodString;
        rubric_hash: z.ZodString;
        seed: z.ZodOptional<z.ZodNumber>;
        retrieved_evidence_ids: z.ZodArray<z.ZodString, "many">;
        samples: z.ZodArray<z.ZodNumber, "many">;
    }, "strip", z.ZodTypeAny, {
        model_id: string;
        prompt_hash: string;
        rubric_hash: string;
        retrieved_evidence_ids: string[];
        samples: number[];
        seed?: number | undefined;
    }, {
        model_id: string;
        prompt_hash: string;
        rubric_hash: string;
        retrieved_evidence_ids: string[];
        samples: number[];
        seed?: number | undefined;
    }>;
    spread: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    score_a: number;
    score_b: number;
    composite: number;
    per_dimension: Record<string, {
        evidence_ids: string[];
        multiplier: number;
        raw_score: number;
    }>;
    audit_bundle: {
        model_id: string;
        prompt_hash: string;
        rubric_hash: string;
        retrieved_evidence_ids: string[];
        samples: number[];
        seed?: number | undefined;
    };
    spread?: number | undefined;
}, {
    score_a: number;
    score_b: number;
    composite: number;
    per_dimension: Record<string, {
        evidence_ids: string[];
        multiplier: number;
        raw_score: number;
    }>;
    audit_bundle: {
        model_id: string;
        prompt_hash: string;
        rubric_hash: string;
        retrieved_evidence_ids: string[];
        samples: number[];
        seed?: number | undefined;
    };
    spread?: number | undefined;
}>;
export declare const TierResult: z.ZodObject<{
    tier: z.ZodEnum<["T0", "T1", "T2", "T3", "T4"]>;
    share_pct: z.ZodNumber;
    rubric_version: z.ZodString;
    algo_version: z.ZodString;
    model_id: z.ZodString;
}, "strip", z.ZodTypeAny, {
    model_id: string;
    tier: "T0" | "T1" | "T2" | "T3" | "T4";
    share_pct: number;
    rubric_version: string;
    algo_version: string;
}, {
    model_id: string;
    tier: "T0" | "T1" | "T2" | "T3" | "T4";
    share_pct: number;
    rubric_version: string;
    algo_version: string;
}>;
export declare const L2Request: z.ZodObject<{
    schema_version: z.ZodLiteral<"l2.v1">;
    request_id: z.ZodString;
    idea_spec: z.ZodObject<{
        need: z.ZodString;
        wedge: z.ZodString;
        alternative: z.ZodString;
        category: z.ZodString;
        differentiators: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        need: string;
        wedge: string;
        alternative: string;
        category: string;
        differentiators: string[];
    }, {
        need: string;
        wedge: string;
        alternative: string;
        category: string;
        differentiators: string[];
    }>;
    target_population: z.ZodObject<{
        size: z.ZodNumber;
        segments: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        size: number;
        segments: string[];
    }, {
        size: number;
        segments: string[];
    }>;
    population_prior: z.ZodOptional<z.ZodObject<{
        source: z.ZodEnum<["none", "generic_defaults", "memory_derived"]>;
        prior_strength: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        source: "none" | "generic_defaults" | "memory_derived";
        prior_strength: number;
    }, {
        source: "none" | "generic_defaults" | "memory_derived";
        prior_strength: number;
    }>>;
    horizon: z.ZodNumber;
    time_unit: z.ZodEnum<["tick", "week", "month"]>;
    consent_scope: z.ZodEnum<["evaluator_only", "evaluator_and_dataset"]>;
}, "strip", z.ZodTypeAny, {
    schema_version: "l2.v1";
    request_id: string;
    idea_spec: {
        need: string;
        wedge: string;
        alternative: string;
        category: string;
        differentiators: string[];
    };
    target_population: {
        size: number;
        segments: string[];
    };
    horizon: number;
    time_unit: "tick" | "week" | "month";
    consent_scope: "evaluator_only" | "evaluator_and_dataset";
    population_prior?: {
        source: "none" | "generic_defaults" | "memory_derived";
        prior_strength: number;
    } | undefined;
}, {
    schema_version: "l2.v1";
    request_id: string;
    idea_spec: {
        need: string;
        wedge: string;
        alternative: string;
        category: string;
        differentiators: string[];
    };
    target_population: {
        size: number;
        segments: string[];
    };
    horizon: number;
    time_unit: "tick" | "week" | "month";
    consent_scope: "evaluator_only" | "evaluator_and_dataset";
    population_prior?: {
        source: "none" | "generic_defaults" | "memory_derived";
        prior_strength: number;
    } | undefined;
}>;
export declare const L2Response: z.ZodObject<{
    schema_version: z.ZodLiteral<"l2.v1">;
    request_id: z.ZodString;
    status: z.ZodEnum<["queued", "running", "done"]>;
    engine: z.ZodString;
    provenance: z.ZodString;
    is_predictive: z.ZodBoolean;
    confidence: z.ZodNumber;
    diffusion_curve: z.ZodArray<z.ZodObject<{
        t: z.ZodNumber;
        cumulative_adoption_fraction: z.ZodNumber;
        new_adopters: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        t: number;
        cumulative_adoption_fraction: number;
        new_adopters: number;
    }, {
        t: number;
        cumulative_adoption_fraction: number;
        new_adopters: number;
    }>, "many">;
    headline: z.ZodObject<{
        peak_adoption_fraction: z.ZodNumber;
        time_to_peak: z.ZodNumber;
        est_addressable_users: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        peak_adoption_fraction: number;
        time_to_peak: number;
        est_addressable_users: number;
    }, {
        peak_adoption_fraction: number;
        time_to_peak: number;
        est_addressable_users: number;
    }>;
    confidence_band: z.ZodObject<{
        low: z.ZodArray<z.ZodNumber, "many">;
        expected: z.ZodArray<z.ZodNumber, "many">;
        high: z.ZodArray<z.ZodNumber, "many">;
    }, "strip", z.ZodTypeAny, {
        expected: number[];
        low: number[];
        high: number[];
    }, {
        expected: number[];
        low: number[];
        high: number[];
    }>;
    segments: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        weight: z.ZodNumber;
        est_adoption: z.ZodNumber;
        affinity_score: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        name: string;
        weight: number;
        est_adoption: number;
        affinity_score: number;
    }, {
        name: string;
        weight: number;
        est_adoption: number;
        affinity_score: number;
    }>, "many">;
    resistance_points: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        severity: z.ZodNumber;
        derived_from: z.ZodString;
        suggested_mitigation: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        label: string;
        severity: number;
        derived_from: string;
        suggested_mitigation: string;
    }, {
        label: string;
        severity: number;
        derived_from: string;
        suggested_mitigation: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    status: "done" | "queued" | "running";
    confidence: number;
    schema_version: "l2.v1";
    request_id: string;
    segments: {
        name: string;
        weight: number;
        est_adoption: number;
        affinity_score: number;
    }[];
    engine: string;
    provenance: string;
    is_predictive: boolean;
    diffusion_curve: {
        t: number;
        cumulative_adoption_fraction: number;
        new_adopters: number;
    }[];
    headline: {
        peak_adoption_fraction: number;
        time_to_peak: number;
        est_addressable_users: number;
    };
    confidence_band: {
        expected: number[];
        low: number[];
        high: number[];
    };
    resistance_points: {
        label: string;
        severity: number;
        derived_from: string;
        suggested_mitigation: string;
    }[];
}, {
    status: "done" | "queued" | "running";
    confidence: number;
    schema_version: "l2.v1";
    request_id: string;
    segments: {
        name: string;
        weight: number;
        est_adoption: number;
        affinity_score: number;
    }[];
    engine: string;
    provenance: string;
    is_predictive: boolean;
    diffusion_curve: {
        t: number;
        cumulative_adoption_fraction: number;
        new_adopters: number;
    }[];
    headline: {
        peak_adoption_fraction: number;
        time_to_peak: number;
        est_addressable_users: number;
    };
    confidence_band: {
        expected: number[];
        low: number[];
        high: number[];
    };
    resistance_points: {
        label: string;
        severity: number;
        derived_from: string;
        suggested_mitigation: string;
    }[];
}>;
export declare const ProductManifest: z.ZodObject<{
    vision: z.ZodString;
    target_user: z.ZodString;
    wedge_scope: z.ZodString;
    success_metric: z.ZodString;
    constraints: z.ZodArray<z.ZodString, "many">;
    domain_facts: z.ZodArray<z.ZodString, "many">;
    do_not_build: z.ZodArray<z.ZodString, "many">;
    memory_refs: z.ZodArray<z.ZodString, "many">;
    tech_template: z.ZodString;
    infra_topology: z.ZodString;
    portability_class: z.ZodEnum<["portable", "platform_coupled", "custom"]>;
}, "strip", z.ZodTypeAny, {
    vision: string;
    target_user: string;
    wedge_scope: string;
    success_metric: string;
    constraints: string[];
    domain_facts: string[];
    do_not_build: string[];
    memory_refs: string[];
    tech_template: string;
    infra_topology: string;
    portability_class: "custom" | "portable" | "platform_coupled";
}, {
    vision: string;
    target_user: string;
    wedge_scope: string;
    success_metric: string;
    constraints: string[];
    domain_facts: string[];
    do_not_build: string[];
    memory_refs: string[];
    tech_template: string;
    infra_topology: string;
    portability_class: "custom" | "portable" | "platform_coupled";
}>;
export declare const ActionDraft: z.ZodObject<{
    id: z.ZodString;
    capability: z.ZodEnum<["twitter", "instagram", "meta_ads", "company_email", "gmail", "slack", "stripe", "stripe_connect", "github", "render", "vercel", "coolify", "neon_postgres", "sentry", "appstore_connect", "web_search", "browser_automation", "linkedin_lookup", "email_verification", "flux_image", "landing_page", "website_analytics"]>;
    autonomy_class: z.ZodEnum<["auto", "human_gated", "founder_authorized"]>;
    payload: z.ZodRecord<z.ZodString, z.ZodAny>;
    predicted_effect: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    risk_tags: z.ZodArray<z.ZodString, "many">;
    budget_impact: z.ZodNumber;
    reversibility: z.ZodEnum<["reversible", "irreversible"]>;
}, "strip", z.ZodTypeAny, {
    id: string;
    capability: "twitter" | "instagram" | "meta_ads" | "company_email" | "gmail" | "slack" | "stripe" | "stripe_connect" | "github" | "render" | "vercel" | "coolify" | "neon_postgres" | "sentry" | "appstore_connect" | "web_search" | "browser_automation" | "linkedin_lookup" | "email_verification" | "flux_image" | "landing_page" | "website_analytics";
    autonomy_class: "auto" | "human_gated" | "founder_authorized";
    payload: Record<string, any>;
    risk_tags: string[];
    budget_impact: number;
    reversibility: "reversible" | "irreversible";
    predicted_effect?: Record<string, any> | undefined;
}, {
    id: string;
    capability: "twitter" | "instagram" | "meta_ads" | "company_email" | "gmail" | "slack" | "stripe" | "stripe_connect" | "github" | "render" | "vercel" | "coolify" | "neon_postgres" | "sentry" | "appstore_connect" | "web_search" | "browser_automation" | "linkedin_lookup" | "email_verification" | "flux_image" | "landing_page" | "website_analytics";
    autonomy_class: "auto" | "human_gated" | "founder_authorized";
    payload: Record<string, any>;
    risk_tags: string[];
    budget_impact: number;
    reversibility: "reversible" | "irreversible";
    predicted_effect?: Record<string, any> | undefined;
}>;
export declare const GuardrailVerdict: z.ZodObject<{
    verdict: z.ZodEnum<["allow", "gate", "block"]>;
    reasons: z.ZodArray<z.ZodString, "many">;
    required_approver_class: z.ZodOptional<z.ZodEnum<["auto", "human_gated", "founder_authorized"]>>;
}, "strip", z.ZodTypeAny, {
    verdict: "gate" | "allow" | "block";
    reasons: string[];
    required_approver_class?: "auto" | "human_gated" | "founder_authorized" | undefined;
}, {
    verdict: "gate" | "allow" | "block";
    reasons: string[];
    required_approver_class?: "auto" | "human_gated" | "founder_authorized" | undefined;
}>;
export declare const BuildArtifactBundle: z.ZodObject<{
    venture_id: z.ZodString;
    repo_url: z.ZodString;
    deploy_url: z.ZodString;
    infra_inventory: z.ZodRecord<z.ZodString, z.ZodAny>;
    final_manifest: z.ZodObject<{
        vision: z.ZodString;
        target_user: z.ZodString;
        wedge_scope: z.ZodString;
        success_metric: z.ZodString;
        constraints: z.ZodArray<z.ZodString, "many">;
        domain_facts: z.ZodArray<z.ZodString, "many">;
        do_not_build: z.ZodArray<z.ZodString, "many">;
        memory_refs: z.ZodArray<z.ZodString, "many">;
        tech_template: z.ZodString;
        infra_topology: z.ZodString;
        portability_class: z.ZodEnum<["portable", "platform_coupled", "custom"]>;
    }, "strip", z.ZodTypeAny, {
        vision: string;
        target_user: string;
        wedge_scope: string;
        success_metric: string;
        constraints: string[];
        domain_facts: string[];
        do_not_build: string[];
        memory_refs: string[];
        tech_template: string;
        infra_topology: string;
        portability_class: "custom" | "portable" | "platform_coupled";
    }, {
        vision: string;
        target_user: string;
        wedge_scope: string;
        success_metric: string;
        constraints: string[];
        domain_facts: string[];
        do_not_build: string[];
        memory_refs: string[];
        tech_template: string;
        infra_topology: string;
        portability_class: "custom" | "portable" | "platform_coupled";
    }>;
    credential_scope_handle: z.ZodString;
    gtm_seed: z.ZodObject<{
        positioning: z.ZodString;
        wedge: z.ZodString;
        icp: z.ZodString;
        success_metric: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        wedge: string;
        success_metric: string;
        positioning: string;
        icp: string;
    }, {
        wedge: string;
        success_metric: string;
        positioning: string;
        icp: string;
    }>;
    portability_class: z.ZodString;
}, "strip", z.ZodTypeAny, {
    portability_class: string;
    venture_id: string;
    repo_url: string;
    deploy_url: string;
    infra_inventory: Record<string, any>;
    final_manifest: {
        vision: string;
        target_user: string;
        wedge_scope: string;
        success_metric: string;
        constraints: string[];
        domain_facts: string[];
        do_not_build: string[];
        memory_refs: string[];
        tech_template: string;
        infra_topology: string;
        portability_class: "custom" | "portable" | "platform_coupled";
    };
    credential_scope_handle: string;
    gtm_seed: {
        wedge: string;
        success_metric: string;
        positioning: string;
        icp: string;
    };
}, {
    portability_class: string;
    venture_id: string;
    repo_url: string;
    deploy_url: string;
    infra_inventory: Record<string, any>;
    final_manifest: {
        vision: string;
        target_user: string;
        wedge_scope: string;
        success_metric: string;
        constraints: string[];
        domain_facts: string[];
        do_not_build: string[];
        memory_refs: string[];
        tech_template: string;
        infra_topology: string;
        portability_class: "custom" | "portable" | "platform_coupled";
    };
    credential_scope_handle: string;
    gtm_seed: {
        wedge: string;
        success_metric: string;
        positioning: string;
        icp: string;
    };
}>;
export declare const Persona: z.ZodObject<{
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
export declare const ThreadMessage: z.ZodObject<{
    id: z.ZodString;
    venture_id: z.ZodString;
    sender: z.ZodEnum<["founder", "persona"]>;
    persona_id: z.ZodOptional<z.ZodString>;
    body: z.ZodString;
    attachments: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    created_at: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    venture_id: string;
    sender: "founder" | "persona";
    body: string;
    created_at: string;
    persona_id?: string | undefined;
    attachments?: Record<string, any> | undefined;
}, {
    id: string;
    venture_id: string;
    sender: "founder" | "persona";
    body: string;
    created_at: string;
    persona_id?: string | undefined;
    attachments?: Record<string, any> | undefined;
}>;
export declare const DecisionCardOption: z.ZodObject<{
    label: z.ZodString;
    value: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: string;
    label: string;
}, {
    value: string;
    label: string;
}>;
export declare const DecisionCard: z.ZodObject<{
    id: z.ZodString;
    venture_id: z.ZodString;
    class: z.ZodEnum<["founder", "lead"]>;
    kind: z.ZodEnum<["vision", "domain", "positioning", "naming", "pricing", "scope"]>;
    question: z.ZodString;
    options: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        value: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        label: string;
    }, {
        value: string;
        label: string;
    }>, "many">;
    recommendation: z.ZodObject<{
        value: z.ZodString;
        why: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: string;
        why: string;
    }, {
        value: string;
        why: string;
    }>;
    manifest_delta: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    escalation_paths: z.ZodArray<z.ZodString, "many">;
    status: z.ZodEnum<["open", "decided", "stopped", "expired"]>;
    decided_option: z.ZodOptional<z.ZodString>;
    founder_note: z.ZodOptional<z.ZodString>;
    ttl_at: z.ZodOptional<z.ZodString>;
    founder_veto: z.ZodBoolean;
    created_at: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "decided" | "open" | "stopped" | "expired";
    options: {
        value: string;
        label: string;
    }[];
    question: string;
    id: string;
    venture_id: string;
    class: "founder" | "lead";
    kind: "vision" | "positioning" | "domain" | "naming" | "pricing" | "scope";
    recommendation: {
        value: string;
        why: string;
    };
    escalation_paths: string[];
    founder_veto: boolean;
    created_at?: string | undefined;
    manifest_delta?: Record<string, any> | undefined;
    decided_option?: string | undefined;
    founder_note?: string | undefined;
    ttl_at?: string | undefined;
}, {
    status: "decided" | "open" | "stopped" | "expired";
    options: {
        value: string;
        label: string;
    }[];
    question: string;
    id: string;
    venture_id: string;
    class: "founder" | "lead";
    kind: "vision" | "positioning" | "domain" | "naming" | "pricing" | "scope";
    recommendation: {
        value: string;
        why: string;
    };
    escalation_paths: string[];
    founder_veto: boolean;
    created_at?: string | undefined;
    manifest_delta?: Record<string, any> | undefined;
    decided_option?: string | undefined;
    founder_note?: string | undefined;
    ttl_at?: string | undefined;
}>;
export declare const TimelineEvent: z.ZodObject<{
    id: z.ZodString;
    venture_id: z.ZodString;
    persona_id: z.ZodOptional<z.ZodString>;
    narrative: z.ZodString;
    status: z.ZodOptional<z.ZodEnum<["building", "launched", "running", "blocked", "failed"]>>;
    why_rationale: z.ZodOptional<z.ZodString>;
    created_at: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    venture_id: string;
    created_at: string;
    narrative: string;
    status?: "building" | "launched" | "running" | "blocked" | "failed" | undefined;
    persona_id?: string | undefined;
    why_rationale?: string | undefined;
}, {
    id: string;
    venture_id: string;
    created_at: string;
    narrative: string;
    status?: "building" | "launched" | "running" | "blocked" | "failed" | undefined;
    persona_id?: string | undefined;
    why_rationale?: string | undefined;
}>;
export declare const Digest: z.ZodObject<{
    id: z.ZodString;
    venture_id: z.ZodString;
    period: z.ZodString;
    summary: z.ZodString;
    next_plan: z.ZodRecord<z.ZodString, z.ZodAny>;
    needs_decision_card_ids: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    id: string;
    venture_id: string;
    period: string;
    summary: string;
    next_plan: Record<string, any>;
    needs_decision_card_ids: string[];
}, {
    id: string;
    venture_id: string;
    period: string;
    summary: string;
    next_plan: Record<string, any>;
    needs_decision_card_ids: string[];
}>;
export declare const VentureKpi: z.ZodObject<{
    metric: z.ZodString;
    value: z.ZodNumber;
    observed_at: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: number;
    metric: string;
    observed_at: string;
}, {
    value: number;
    metric: string;
    observed_at: string;
}>;
export type Tier = z.infer<typeof Tier>;
export type ConsentPurpose = z.infer<typeof ConsentPurpose>;
export type TrustTier = z.infer<typeof TrustTier>;
export type CapabilityKey = z.infer<typeof CapabilityKey>;
export type AutonomyClass = z.infer<typeof AutonomyClass>;
export type ConnectionClass = z.infer<typeof ConnectionClass>;
export type EvaluationStatus = z.infer<typeof EvaluationStatus>;
export type VentureLifecycle = z.infer<typeof VentureLifecycle>;
export type DealStatus = z.infer<typeof DealStatus>;
export type IdeaSpec = z.infer<typeof IdeaSpec>;
export type TurnObject = z.infer<typeof TurnObject>;
export type ConfrontationLabel = z.infer<typeof ConfrontationLabel>;
export type ConfrontationResult = z.infer<typeof ConfrontationResult>;
export type AuditBundle = z.infer<typeof AuditBundle>;
export type ScoreResult = z.infer<typeof ScoreResult>;
export type TierResult = z.infer<typeof TierResult>;
export type L2Request = z.infer<typeof L2Request>;
export type L2Response = z.infer<typeof L2Response>;
export type ProductManifest = z.infer<typeof ProductManifest>;
export type ActionDraft = z.infer<typeof ActionDraft>;
export type GuardrailVerdict = z.infer<typeof GuardrailVerdict>;
export type BuildArtifactBundle = z.infer<typeof BuildArtifactBundle>;
export type Persona = z.infer<typeof Persona>;
export type ThreadMessage = z.infer<typeof ThreadMessage>;
export type DecisionCardOption = z.infer<typeof DecisionCardOption>;
export type DecisionCard = z.infer<typeof DecisionCard>;
export type TimelineEvent = z.infer<typeof TimelineEvent>;
export type Digest = z.infer<typeof Digest>;
export type VentureKpi = z.infer<typeof VentureKpi>;
//# sourceMappingURL=types.d.ts.map