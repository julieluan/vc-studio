import { DealStatus } from './types';
import { z } from 'zod';
export type DealStatusValue = z.infer<typeof DealStatus>;
export declare function canTransition(from: DealStatusValue, to: DealStatusValue): boolean;
export declare function requiresHumanApprover(from: DealStatusValue, to: DealStatusValue): boolean;
/**
 * Validate + return the next status. Throws on illegal transitions, and on
 * human-approver transitions that lack an approverId.
 */
export declare function applyTransition(from: DealStatusValue, to: DealStatusValue, ctx: {
    approverId: string | undefined;
}): DealStatusValue;
//# sourceMappingURL=dealMachine.d.ts.map