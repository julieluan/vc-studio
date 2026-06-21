export interface RevEventInput {
    gross_amount: number;
    application_fee: number;
    net_amount: number;
    currency: string;
    occurred_at: string;
}
export interface CostEventInput {
    category: string;
    amount: number;
    currency: string;
    occurred_at: string;
}
export interface SettlementPeriod {
    period: string;
    revenue: number;
    studioCut: number;
    applicationFeeRecorded: number;
    reconciles: boolean;
    costInformational: number;
}
export interface SettlementViewModel {
    currency: string;
    sharePct: number;
    periods: SettlementPeriod[];
    totals: {
        revenue: number;
        studioCut: number;
        costInformational: number;
    };
}
export interface ComputeSettlementInput {
    sharePct: number;
    revEvents: RevEventInput[];
    costEvents: CostEventInput[];
    currency: string;
}
/**
 * Pure aggregation for the Transparency Dashboard (thin MVP).
 * - revenue: authoritative, independently re-derivable from Stripe (rev_event).
 * - studioCut: independently recomputed = revenue * share_pct (NOT trusting the
 *   stored application_fee), then compared to the recorded fee for reconciliation.
 * - costInformational: surfaced, explicitly never netted against revenue/cut.
 */
export declare function computeSettlementView(input: ComputeSettlementInput): SettlementViewModel;
//# sourceMappingURL=settlement.d.ts.map