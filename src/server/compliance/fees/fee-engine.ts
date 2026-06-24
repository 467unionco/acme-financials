import { ORIGINATION_FEE_LIFETIME_CAP } from "../config";

/**
 * Prorater fee rules — 10 CCR §1789.14.
 *
 * Acme's bill-pay / prorater product charges origination fees to debtor
 * households. Section 1789.14(d) caps the number of origination fees over the
 * life of a household's account; this engine blocks a new origination fee once
 * the household has reached that lifetime cap.
 */

export type FeeType = "origination" | "cancellation";

export interface FeeCharge {
  id: string;
  debtorHouseholdId: string;
  feeType: FeeType;
  /** YYYY-MM-DD */
  chargedAt: string;
  disclosedInWritingAtExecution: boolean;
  /** §1789.14(a): no fee may be charged on sums due the firm itself */
  onSumsDueFirm: boolean;
}

export interface FeeDecision {
  householdId: string;
  priorOriginationFees: number;
  lifetimeCap: number;
  allowed: boolean;
}

export function mayChargeOriginationFee(
  householdId: string,
  priorCharges: FeeCharge[],
): FeeDecision {
  const priorOriginationFees = priorCharges.filter(
    (charge) => charge.debtorHouseholdId === householdId && charge.feeType === "origination",
  ).length;
  return {
    householdId,
    priorOriginationFees,
    lifetimeCap: ORIGINATION_FEE_LIFETIME_CAP,
    // §1789.14(d): a third origination fee on the same household is barred
    allowed: priorOriginationFees < ORIGINATION_FEE_LIFETIME_CAP,
  };
}
