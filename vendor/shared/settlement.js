function monthOf(iso) {
    return iso.slice(0, 7); // 'YYYY-MM'
}
function round2(n) {
    return Math.round((n + Number.EPSILON) * 100) / 100;
}
/**
 * Pure aggregation for the Transparency Dashboard (thin MVP).
 * - revenue: authoritative, independently re-derivable from Stripe (rev_event).
 * - studioCut: independently recomputed = revenue * share_pct (NOT trusting the
 *   stored application_fee), then compared to the recorded fee for reconciliation.
 * - costInformational: surfaced, explicitly never netted against revenue/cut.
 */
export function computeSettlementView(input) {
    const revByPeriod = new Map();
    for (const e of input.revEvents) {
        const p = monthOf(e.occurred_at);
        const acc = revByPeriod.get(p) ?? { revenue: 0, appFee: 0 };
        acc.revenue += e.gross_amount;
        acc.appFee += e.application_fee;
        revByPeriod.set(p, acc);
    }
    const costByPeriod = new Map();
    for (const c of input.costEvents) {
        const p = monthOf(c.occurred_at);
        costByPeriod.set(p, (costByPeriod.get(p) ?? 0) + c.amount);
    }
    const periods = [...revByPeriod.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([period, { revenue, appFee }]) => {
        const studioCut = round2((revenue * input.sharePct) / 100);
        const recorded = round2(appFee);
        return {
            period,
            revenue: round2(revenue),
            studioCut,
            applicationFeeRecorded: recorded,
            reconciles: Math.abs(studioCut - recorded) < 0.01,
            costInformational: round2(costByPeriod.get(period) ?? 0),
        };
    });
    const totals = {
        revenue: round2(periods.reduce((s, p) => s + p.revenue, 0)),
        studioCut: round2(periods.reduce((s, p) => s + p.studioCut, 0)),
        costInformational: round2([...costByPeriod.values()].reduce((s, v) => s + v, 0)),
    };
    return { currency: input.currency, sharePct: input.sharePct, periods, totals };
}
//# sourceMappingURL=settlement.js.map