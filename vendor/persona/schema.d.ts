import { z } from 'zod';
export declare const Provenance: z.ZodEnum<["real_twin", "synthetic_grounded", "public_figure_grounded"]>;
export declare const Emotion: z.ZodEnum<["calm", "annoyed", "guarded", "excited", "dismissive", "bored", "sad"]>;
export declare const Occasion: z.ZodEnum<["smalltalk", "pushed", "money_stakes", "reluctant", "identity_challenge", "expertise"]>;
export declare const LengthClass: z.ZodEnum<["quip", "short", "long"]>;
/** A verbatim line in the person's own voice, tagged so the runtime can retrieve
 *  the sample matching the current emotional/occasional context. Keep typos & slang. */
/** Who the sample was spoken to. Register is NOT constant across interlocutors —
 *  人对 AI 是冷档(指令/极简/无寒暄)，对真人是暖档。Distilling only from AI-chat
 *  logs yields the cold register, which reads as MORE AI-like to a human — fatal
 *  for an interrogation agent that must pass as human talking to a human. */
export declare const Register: z.ZodEnum<["to_ai", "to_human", "to_leader", "to_stranger", "to_public"]>;
export declare const VoiceSample: z.ZodObject<{
    text: z.ZodString;
    emotion: z.ZodEnum<["calm", "annoyed", "guarded", "excited", "dismissive", "bored", "sad"]>;
    occasion: z.ZodEnum<["smalltalk", "pushed", "money_stakes", "reluctant", "identity_challenge", "expertise"]>;
    length_class: z.ZodEnum<["quip", "short", "long"]>;
    register: z.ZodDefault<z.ZodEnum<["to_ai", "to_human", "to_leader", "to_stranger", "to_public"]>>;
    /** A real-person reply to "are you an AI / a real person?" — the interrogation命门. */
    is_identity_challenge: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    text: string;
    emotion: "calm" | "annoyed" | "guarded" | "excited" | "dismissive" | "bored" | "sad";
    occasion: "smalltalk" | "pushed" | "money_stakes" | "reluctant" | "identity_challenge" | "expertise";
    length_class: "quip" | "short" | "long";
    register: "to_ai" | "to_human" | "to_leader" | "to_stranger" | "to_public";
    is_identity_challenge: boolean;
}, {
    text: string;
    emotion: "calm" | "annoyed" | "guarded" | "excited" | "dismissive" | "bored" | "sad";
    occasion: "smalltalk" | "pushed" | "money_stakes" | "reluctant" | "identity_challenge" | "expertise";
    length_class: "quip" | "short" | "long";
    register?: "to_ai" | "to_human" | "to_leader" | "to_stranger" | "to_public" | undefined;
    is_identity_challenge?: boolean | undefined;
}>;
export type VoiceSample = z.infer<typeof VoiceSample>;
/** A stance with reasons in the person's OWN words. `invariant` stances are
 *  re-injected every turn and must survive adversarial pushback. */
export declare const Stance: z.ZodObject<{
    topic: z.ZodString;
    position: z.ZodEnum<["love", "like", "neutral", "dislike", "reject"]>;
    reasons: z.ZodArray<z.ZodString, "many">;
    invariant: z.ZodDefault<z.ZodBoolean>;
    /** position and warmth are ORTHOGONAL: a cold to_ai sample only proves cold delivery,
     *  it must NOT be read as dislike/reject. Guards against register polluting stance. */
    warmth_register_dependent: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    topic: string;
    position: "love" | "like" | "neutral" | "dislike" | "reject";
    reasons: string[];
    invariant: boolean;
    warmth_register_dependent: boolean;
}, {
    topic: string;
    position: "love" | "like" | "neutral" | "dislike" | "reject";
    reasons: string[];
    invariant?: boolean | undefined;
    warmth_register_dependent?: boolean | undefined;
}>;
export type Stance = z.infer<typeof Stance>;
/** A fact that must never be contradicted; `disclosure` prevents the persona from
 *  dumping background it would only reveal if asked (over-sharing is itself an AI-tell). */
export declare const PinnedFact: z.ZodObject<{
    fact: z.ZodString;
    disclosure: z.ZodDefault<z.ZodEnum<["proactive", "if_asked", "guarded"]>>;
}, "strip", z.ZodTypeAny, {
    fact: string;
    disclosure: "guarded" | "proactive" | "if_asked";
}, {
    fact: string;
    disclosure?: "guarded" | "proactive" | "if_asked" | undefined;
}>;
export type PinnedFact = z.infer<typeof PinnedFact>;
/** A high-level self-insight synthesized from raw memories, with evidence refs
 *  (Stanford reflection: `insight (because of 1, 5, 3)`). Drives stable self-concept. */
export declare const Reflection: z.ZodObject<{
    insight: z.ZodString;
    because_of: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    insight: string;
    because_of: string[];
}, {
    insight: string;
    because_of: string[];
}>;
export type Reflection = z.infer<typeof Reflection>;
export declare const Ocean: z.ZodObject<{
    openness: z.ZodOptional<z.ZodNumber>;
    conscientiousness: z.ZodOptional<z.ZodNumber>;
    extraversion: z.ZodOptional<z.ZodNumber>;
    agreeableness: z.ZodOptional<z.ZodNumber>;
    neuroticism: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    openness?: number | undefined;
    conscientiousness?: number | undefined;
    extraversion?: number | undefined;
    agreeableness?: number | undefined;
    neuroticism?: number | undefined;
}, {
    openness?: number | undefined;
    conscientiousness?: number | undefined;
    extraversion?: number | undefined;
    agreeableness?: number | undefined;
    neuroticism?: number | undefined;
}>;
export declare const DataSource: z.ZodEnum<["deep_interview", "self_dialogue", "social", "cdp", "personality_test", "public_corpus"]>;
export type DataSource = z.infer<typeof DataSource>;
/** Per-source confidence weight — how much we trust data of this provenance. */
export declare const SourceConfidence: z.ZodObject<{
    source: z.ZodEnum<["deep_interview", "self_dialogue", "social", "cdp", "personality_test", "public_corpus"]>;
    weight: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    source: "deep_interview" | "self_dialogue" | "social" | "cdp" | "personality_test" | "public_corpus";
    weight: number;
}, {
    source: "deep_interview" | "self_dialogue" | "social" | "cdp" | "personality_test" | "public_corpus";
    weight: number;
}>;
/** ④ goal — what they're actually chasing; work is usually a means to it. */
export declare const GoalLayer: z.ZodObject<{
    drivers: z.ZodArray<z.ZodString, "many">;
    end_state: z.ZodString;
    work_is_means: z.ZodBoolean;
    red_lines: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    drivers: string[];
    end_state: string;
    work_is_means: boolean;
    red_lines: string[];
}, {
    drivers: string[];
    end_state: string;
    work_is_means: boolean;
    red_lines: string[];
}>;
/** ⑤ belief / value — what they hold true; generates behaviour. */
export declare const BeliefLayer: z.ZodObject<{
    core_beliefs: z.ZodArray<z.ZodString, "many">;
    despises: z.ZodArray<z.ZodString, "many">;
    success_def: z.ZodString;
    causal_priorities: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    core_beliefs: string[];
    despises: string[];
    success_def: string;
    causal_priorities: string[];
}, {
    core_beliefs: string[];
    despises: string[];
    success_def: string;
    causal_priorities: string[];
}>;
/** ⑦ emotion core — the fear/wound/sanctuary that gives the twin 体温. Without it
 *  a goal+belief persona reads as a rational robot and fails interrogation. */
export declare const EmotionCore: z.ZodObject<{
    core_fear: z.ZodString;
    wound: z.ZodString;
    restoration: z.ZodString;
    triggers: z.ZodObject<{
        delight: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        annoy: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    }, {
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    core_fear: string;
    wound: string;
    restoration: string;
    triggers: {
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    };
}, {
    core_fear: string;
    wound: string;
    restoration: string;
    triggers: {
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    };
}>;
/** ⑥ identity / self-narrative — who they think they are + formative roots. */
export declare const IdentityLayer: z.ZodObject<{
    self_concept: z.ZodArray<z.ZodString, "many">;
    roots: z.ZodArray<z.ZodString, "many">;
    drive: z.ZodString;
    self_aware_blindspots: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    self_concept: string[];
    roots: string[];
    drive: string;
    self_aware_blindspots: string[];
}, {
    self_concept: string[];
    roots: string[];
    drive: string;
    self_aware_blindspots: string[];
}>;
/** ⑧ relational — circle, trust stance, and per-interlocutor register notes. */
export declare const RelationalLayer: z.ZodObject<{
    circle_size: z.ZodString;
    trust_stance: z.ZodString;
    register_notes: z.ZodRecord<z.ZodString, z.ZodString>;
}, "strip", z.ZodTypeAny, {
    circle_size: string;
    trust_stance: string;
    register_notes: Record<string, string>;
}, {
    circle_size: string;
    trust_stance: string;
    register_notes: Record<string, string>;
}>;
/** ⑨ latent traits — Subjective-World-Model dims (v2.4, 借鉴 interview-trust-layer
 *  的 SWM/deriveStance 思路): "建模这个人, 不是建模 ta 对某题的答案"。陌生问题的
 *  立场从这些维度推导, 而不是查固定 stance 表 — 这是 stance 域隔离的另一半:
 *  固定立场管"答过的域", 维度推导管"没答过的域"。
 *  Dreamer 纪律: score ∈ [-1,1] 且每维 ≥1 条 verbatim 证据, 无证据就别写这一维
 *  (进 coverage_gaps) — 八个标准维见 SWM_DIMENSIONS, 蒸馏者可加自定义维。 */
export declare const SWM_DIMENSIONS: readonly ["economicIdeology", "institutionalTrust", "antiElite", "selfReliance", "riskPreference", "riskAversion", "fairnessVsLiberty", "inGroupLoyalty"];
export declare const LatentTrait: z.ZodObject<{
    score: z.ZodNumber;
    evidence: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    score: number;
    evidence: string[];
}, {
    score: number;
    evidence: string[];
}>;
export declare const LatentTraits: z.ZodRecord<z.ZodString, z.ZodObject<{
    score: z.ZodNumber;
    evidence: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    score: number;
    evidence: string[];
}, {
    score: number;
    evidence: string[];
}>>;
export type LatentTraits = z.infer<typeof LatentTraits>;
/** A fully-laddered reasoning chain for ONE real decision: 决定 → 为什么 → 为什么
 *  → root. Captures the thinking PATH, not just the choice — two people can pick the
 *  same option via entirely different chains. Science note (Nisbett & Wilson 1977):
 *  mid-level reasons are partly post-hoc and drift across retellings, so the twin is
 *  judged on "terminal root converges + mid levels semantically同向", never verbatim. */
export declare const WhyChain: z.ZodObject<{
    decision: z.ZodString;
    chain: z.ZodArray<z.ZodString, "many">;
    root: z.ZodString;
}, "strip", z.ZodTypeAny, {
    decision: string;
    chain: string[];
    root: string;
}, {
    decision: string;
    chain: string[];
    root: string;
}>;
/** the generative spine: which belief generates which surface behaviours/voice.
 *  This is what keeps the twin self-consistent under interrogation — deep beliefs
 *  auto-produce coherent surface answers instead of memorised flat settings. */
export declare const CausalSpine: z.ZodArray<z.ZodObject<{
    root: z.ZodString;
    generates: z.ZodArray<z.ZodString, "many">;
    /** ≥2 verbatim voice_sample texts that ground this root. A deep root errs more
     *  expensively than a surface one (the subject half-nods at almost any "fear"),
     *  so writing a root requires evidence — the spine validator enforces this. */
    evidence_refs: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    root: string;
    generates: string[];
    evidence_refs: string[];
}, {
    root: string;
    generates: string[];
    evidence_refs?: string[] | undefined;
}>, "many">;
export declare const PersonaRecord: z.ZodObject<{
    id: z.ZodString;
    provenance: z.ZodEnum<["real_twin", "synthetic_grounded", "public_figure_grounded"]>;
    /** ALWAYS anonymized at the output layer (real names = infringement risk). */
    display_name: z.ZodString;
    /** true for the VC public-figure case: recognizable by style, never named. */
    recognizable_identity: z.ZodDefault<z.ZodBoolean>;
    /** 'restate_only' = may only say things traceable to public_corpus (grounding gate). */
    grounding_policy: z.ZodDefault<z.ZodEnum<["open", "restate_only"]>>;
    disclaimer: z.ZodOptional<z.ZodString>;
    identity: z.ZodObject<{
        age_band: z.ZodString;
        role: z.ZodString;
        locale: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        age_band: string;
        role: string;
        locale: string;
    }, {
        age_band: string;
        role: string;
        locale: string;
    }>;
    data: z.ZodObject<{
        /** deep-interview + the person's own dialogue logs (e.g. the ~2000-line corpus). */
        transcript_chunks: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        /** public figures only: podcasts / posts / essays the agent may restate from. */
        public_corpus_refs: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        artifacts: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        transcript_chunks: string[];
        public_corpus_refs: string[];
        artifacts: string[];
    }, {
        transcript_chunks?: string[] | undefined;
        public_corpus_refs?: string[] | undefined;
        artifacts?: string[] | undefined;
    }>;
    stance: z.ZodArray<z.ZodObject<{
        topic: z.ZodString;
        position: z.ZodEnum<["love", "like", "neutral", "dislike", "reject"]>;
        reasons: z.ZodArray<z.ZodString, "many">;
        invariant: z.ZodDefault<z.ZodBoolean>;
        /** position and warmth are ORTHOGONAL: a cold to_ai sample only proves cold delivery,
         *  it must NOT be read as dislike/reject. Guards against register polluting stance. */
        warmth_register_dependent: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        topic: string;
        position: "love" | "like" | "neutral" | "dislike" | "reject";
        reasons: string[];
        invariant: boolean;
        warmth_register_dependent: boolean;
    }, {
        topic: string;
        position: "love" | "like" | "neutral" | "dislike" | "reject";
        reasons: string[];
        invariant?: boolean | undefined;
        warmth_register_dependent?: boolean | undefined;
    }>, "many">;
    behavioralAnchors: z.ZodArray<z.ZodString, "many">;
    pinnedFacts: z.ZodArray<z.ZodObject<{
        fact: z.ZodString;
        disclosure: z.ZodDefault<z.ZodEnum<["proactive", "if_asked", "guarded"]>>;
    }, "strip", z.ZodTypeAny, {
        fact: string;
        disclosure: "guarded" | "proactive" | "if_asked";
    }, {
        fact: string;
        disclosure?: "guarded" | "proactive" | "if_asked" | undefined;
    }>, "many">;
    conversational: z.ZodObject<{
        /** executable micro-rules (sentence length, punctuation tics, no bullet lists…),
         *  each ideally anchored by a voice_sample — not adjectives. */
        voice_rules: z.ZodArray<z.ZodString, "many">;
        quirks: z.ZodArray<z.ZodString, "many">;
        /** hard boundaries: topics this person genuinely does NOT know / care about. */
        knowledge_gaps: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        voice_rules: string[];
        quirks: string[];
        knowledge_gaps: string[];
    }, {
        voice_rules: string[];
        quirks: string[];
        knowledge_gaps: string[];
    }>;
    voice_samples: z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        emotion: z.ZodEnum<["calm", "annoyed", "guarded", "excited", "dismissive", "bored", "sad"]>;
        occasion: z.ZodEnum<["smalltalk", "pushed", "money_stakes", "reluctant", "identity_challenge", "expertise"]>;
        length_class: z.ZodEnum<["quip", "short", "long"]>;
        register: z.ZodDefault<z.ZodEnum<["to_ai", "to_human", "to_leader", "to_stranger", "to_public"]>>;
        /** A real-person reply to "are you an AI / a real person?" — the interrogation命门. */
        is_identity_challenge: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        text: string;
        emotion: "calm" | "annoyed" | "guarded" | "excited" | "dismissive" | "bored" | "sad";
        occasion: "smalltalk" | "pushed" | "money_stakes" | "reluctant" | "identity_challenge" | "expertise";
        length_class: "quip" | "short" | "long";
        register: "to_ai" | "to_human" | "to_leader" | "to_stranger" | "to_public";
        is_identity_challenge: boolean;
    }, {
        text: string;
        emotion: "calm" | "annoyed" | "guarded" | "excited" | "dismissive" | "bored" | "sad";
        occasion: "smalltalk" | "pushed" | "money_stakes" | "reluctant" | "identity_challenge" | "expertise";
        length_class: "quip" | "short" | "long";
        register?: "to_ai" | "to_human" | "to_leader" | "to_stranger" | "to_public" | undefined;
        is_identity_challenge?: boolean | undefined;
    }>, "many">;
    emotional_triggers: z.ZodObject<{
        delight: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        annoy: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        bored: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        bored?: string[] | undefined;
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    }, {
        bored?: string[] | undefined;
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    }>;
    reflections: z.ZodDefault<z.ZodArray<z.ZodObject<{
        insight: z.ZodString;
        because_of: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        insight: string;
        because_of: string[];
    }, {
        insight: string;
        because_of: string[];
    }>, "many">>;
    ocean: z.ZodOptional<z.ZodObject<{
        openness: z.ZodOptional<z.ZodNumber>;
        conscientiousness: z.ZodOptional<z.ZodNumber>;
        extraversion: z.ZodOptional<z.ZodNumber>;
        agreeableness: z.ZodOptional<z.ZodNumber>;
        neuroticism: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        openness?: number | undefined;
        conscientiousness?: number | undefined;
        extraversion?: number | undefined;
        agreeableness?: number | undefined;
        neuroticism?: number | undefined;
    }, {
        openness?: number | undefined;
        conscientiousness?: number | undefined;
        extraversion?: number | undefined;
        agreeableness?: number | undefined;
        neuroticism?: number | undefined;
    }>>;
    source_confidence: z.ZodDefault<z.ZodArray<z.ZodObject<{
        source: z.ZodEnum<["deep_interview", "self_dialogue", "social", "cdp", "personality_test", "public_corpus"]>;
        weight: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        source: "deep_interview" | "self_dialogue" | "social" | "cdp" | "personality_test" | "public_corpus";
        weight: number;
    }, {
        source: "deep_interview" | "self_dialogue" | "social" | "cdp" | "personality_test" | "public_corpus";
        weight: number;
    }>, "many">>;
    field_confidence: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    coverage_gaps: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    goal: z.ZodOptional<z.ZodObject<{
        drivers: z.ZodArray<z.ZodString, "many">;
        end_state: z.ZodString;
        work_is_means: z.ZodBoolean;
        red_lines: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        drivers: string[];
        end_state: string;
        work_is_means: boolean;
        red_lines: string[];
    }, {
        drivers: string[];
        end_state: string;
        work_is_means: boolean;
        red_lines: string[];
    }>>;
    belief: z.ZodOptional<z.ZodObject<{
        core_beliefs: z.ZodArray<z.ZodString, "many">;
        despises: z.ZodArray<z.ZodString, "many">;
        success_def: z.ZodString;
        causal_priorities: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        core_beliefs: string[];
        despises: string[];
        success_def: string;
        causal_priorities: string[];
    }, {
        core_beliefs: string[];
        despises: string[];
        success_def: string;
        causal_priorities: string[];
    }>>;
    emotion_core: z.ZodOptional<z.ZodObject<{
        core_fear: z.ZodString;
        wound: z.ZodString;
        restoration: z.ZodString;
        triggers: z.ZodObject<{
            delight: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            annoy: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            delight?: string[] | undefined;
            annoy?: string[] | undefined;
        }, {
            delight?: string[] | undefined;
            annoy?: string[] | undefined;
        }>;
    }, "strip", z.ZodTypeAny, {
        core_fear: string;
        wound: string;
        restoration: string;
        triggers: {
            delight?: string[] | undefined;
            annoy?: string[] | undefined;
        };
    }, {
        core_fear: string;
        wound: string;
        restoration: string;
        triggers: {
            delight?: string[] | undefined;
            annoy?: string[] | undefined;
        };
    }>>;
    identity_layer: z.ZodOptional<z.ZodObject<{
        self_concept: z.ZodArray<z.ZodString, "many">;
        roots: z.ZodArray<z.ZodString, "many">;
        drive: z.ZodString;
        self_aware_blindspots: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        self_concept: string[];
        roots: string[];
        drive: string;
        self_aware_blindspots: string[];
    }, {
        self_concept: string[];
        roots: string[];
        drive: string;
        self_aware_blindspots: string[];
    }>>;
    relational: z.ZodOptional<z.ZodObject<{
        circle_size: z.ZodString;
        trust_stance: z.ZodString;
        register_notes: z.ZodRecord<z.ZodString, z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        circle_size: string;
        trust_stance: string;
        register_notes: Record<string, string>;
    }, {
        circle_size: string;
        trust_stance: string;
        register_notes: Record<string, string>;
    }>>;
    causal_spine: z.ZodOptional<z.ZodArray<z.ZodObject<{
        root: z.ZodString;
        generates: z.ZodArray<z.ZodString, "many">;
        /** ≥2 verbatim voice_sample texts that ground this root. A deep root errs more
         *  expensively than a surface one (the subject half-nods at almost any "fear"),
         *  so writing a root requires evidence — the spine validator enforces this. */
        evidence_refs: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        root: string;
        generates: string[];
        evidence_refs: string[];
    }, {
        root: string;
        generates: string[];
        evidence_refs?: string[] | undefined;
    }>, "many">>;
    why_chains: z.ZodDefault<z.ZodArray<z.ZodObject<{
        decision: z.ZodString;
        chain: z.ZodArray<z.ZodString, "many">;
        root: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        decision: string;
        chain: string[];
        root: string;
    }, {
        decision: string;
        chain: string[];
        root: string;
    }>, "many">>;
    /** ⑨ SWM dims — novel-question stance derivation (v2.4); 无证据的维不许写。 */
    latent_traits: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        score: z.ZodNumber;
        evidence: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        score: number;
        evidence: string[];
    }, {
        score: number;
        evidence: string[];
    }>>>;
    stanceCache: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    consistencyChecksum: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    id: string;
    provenance: "real_twin" | "synthetic_grounded" | "public_figure_grounded";
    display_name: string;
    recognizable_identity: boolean;
    grounding_policy: "open" | "restate_only";
    identity: {
        age_band: string;
        role: string;
        locale: string;
    };
    data: {
        transcript_chunks: string[];
        public_corpus_refs: string[];
        artifacts: string[];
    };
    stance: {
        topic: string;
        position: "love" | "like" | "neutral" | "dislike" | "reject";
        reasons: string[];
        invariant: boolean;
        warmth_register_dependent: boolean;
    }[];
    behavioralAnchors: string[];
    pinnedFacts: {
        fact: string;
        disclosure: "guarded" | "proactive" | "if_asked";
    }[];
    conversational: {
        voice_rules: string[];
        quirks: string[];
        knowledge_gaps: string[];
    };
    voice_samples: {
        text: string;
        emotion: "calm" | "annoyed" | "guarded" | "excited" | "dismissive" | "bored" | "sad";
        occasion: "smalltalk" | "pushed" | "money_stakes" | "reluctant" | "identity_challenge" | "expertise";
        length_class: "quip" | "short" | "long";
        register: "to_ai" | "to_human" | "to_leader" | "to_stranger" | "to_public";
        is_identity_challenge: boolean;
    }[];
    emotional_triggers: {
        bored?: string[] | undefined;
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    };
    reflections: {
        insight: string;
        because_of: string[];
    }[];
    source_confidence: {
        source: "deep_interview" | "self_dialogue" | "social" | "cdp" | "personality_test" | "public_corpus";
        weight: number;
    }[];
    field_confidence: Record<string, number>;
    coverage_gaps: string[];
    why_chains: {
        decision: string;
        chain: string[];
        root: string;
    }[];
    disclaimer?: string | undefined;
    ocean?: {
        openness?: number | undefined;
        conscientiousness?: number | undefined;
        extraversion?: number | undefined;
        agreeableness?: number | undefined;
        neuroticism?: number | undefined;
    } | undefined;
    goal?: {
        drivers: string[];
        end_state: string;
        work_is_means: boolean;
        red_lines: string[];
    } | undefined;
    belief?: {
        core_beliefs: string[];
        despises: string[];
        success_def: string;
        causal_priorities: string[];
    } | undefined;
    emotion_core?: {
        core_fear: string;
        wound: string;
        restoration: string;
        triggers: {
            delight?: string[] | undefined;
            annoy?: string[] | undefined;
        };
    } | undefined;
    identity_layer?: {
        self_concept: string[];
        roots: string[];
        drive: string;
        self_aware_blindspots: string[];
    } | undefined;
    relational?: {
        circle_size: string;
        trust_stance: string;
        register_notes: Record<string, string>;
    } | undefined;
    causal_spine?: {
        root: string;
        generates: string[];
        evidence_refs: string[];
    }[] | undefined;
    latent_traits?: Record<string, {
        score: number;
        evidence: string[];
    }> | undefined;
    stanceCache?: Record<string, any> | undefined;
    consistencyChecksum?: string | undefined;
}, {
    id: string;
    provenance: "real_twin" | "synthetic_grounded" | "public_figure_grounded";
    display_name: string;
    identity: {
        age_band: string;
        role: string;
        locale: string;
    };
    data: {
        transcript_chunks?: string[] | undefined;
        public_corpus_refs?: string[] | undefined;
        artifacts?: string[] | undefined;
    };
    stance: {
        topic: string;
        position: "love" | "like" | "neutral" | "dislike" | "reject";
        reasons: string[];
        invariant?: boolean | undefined;
        warmth_register_dependent?: boolean | undefined;
    }[];
    behavioralAnchors: string[];
    pinnedFacts: {
        fact: string;
        disclosure?: "guarded" | "proactive" | "if_asked" | undefined;
    }[];
    conversational: {
        voice_rules: string[];
        quirks: string[];
        knowledge_gaps: string[];
    };
    voice_samples: {
        text: string;
        emotion: "calm" | "annoyed" | "guarded" | "excited" | "dismissive" | "bored" | "sad";
        occasion: "smalltalk" | "pushed" | "money_stakes" | "reluctant" | "identity_challenge" | "expertise";
        length_class: "quip" | "short" | "long";
        register?: "to_ai" | "to_human" | "to_leader" | "to_stranger" | "to_public" | undefined;
        is_identity_challenge?: boolean | undefined;
    }[];
    emotional_triggers: {
        bored?: string[] | undefined;
        delight?: string[] | undefined;
        annoy?: string[] | undefined;
    };
    disclaimer?: string | undefined;
    recognizable_identity?: boolean | undefined;
    grounding_policy?: "open" | "restate_only" | undefined;
    reflections?: {
        insight: string;
        because_of: string[];
    }[] | undefined;
    ocean?: {
        openness?: number | undefined;
        conscientiousness?: number | undefined;
        extraversion?: number | undefined;
        agreeableness?: number | undefined;
        neuroticism?: number | undefined;
    } | undefined;
    source_confidence?: {
        source: "deep_interview" | "self_dialogue" | "social" | "cdp" | "personality_test" | "public_corpus";
        weight: number;
    }[] | undefined;
    field_confidence?: Record<string, number> | undefined;
    coverage_gaps?: string[] | undefined;
    goal?: {
        drivers: string[];
        end_state: string;
        work_is_means: boolean;
        red_lines: string[];
    } | undefined;
    belief?: {
        core_beliefs: string[];
        despises: string[];
        success_def: string;
        causal_priorities: string[];
    } | undefined;
    emotion_core?: {
        core_fear: string;
        wound: string;
        restoration: string;
        triggers: {
            delight?: string[] | undefined;
            annoy?: string[] | undefined;
        };
    } | undefined;
    identity_layer?: {
        self_concept: string[];
        roots: string[];
        drive: string;
        self_aware_blindspots: string[];
    } | undefined;
    relational?: {
        circle_size: string;
        trust_stance: string;
        register_notes: Record<string, string>;
    } | undefined;
    causal_spine?: {
        root: string;
        generates: string[];
        evidence_refs?: string[] | undefined;
    }[] | undefined;
    why_chains?: {
        decision: string;
        chain: string[];
        root: string;
    }[] | undefined;
    latent_traits?: Record<string, {
        score: number;
        evidence: string[];
    }> | undefined;
    stanceCache?: Record<string, any> | undefined;
    consistencyChecksum?: string | undefined;
}>;
export type PersonaRecord = z.infer<typeof PersonaRecord>;
/** Default trust weights by data source (atypica self-reported, normalized 0..1). */
export declare const SOURCE_WEIGHTS: Record<z.infer<typeof DataSource>, number>;
//# sourceMappingURL=schema.d.ts.map