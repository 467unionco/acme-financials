import { bondMeetsSchedule, requiredFidelityCoverageUsd, type FidelityBond } from "./fidelity-bond";

/**
 * Acme's filed fidelity bond and the schedule check under 10 CCR §1790.
 *
 * Average monthly liability is ~$58,000, which falls in the ≤ $100,000 tier and
 * therefore requires $50,000 of coverage per covered person. Acme carries a
 * $50,000-per-person blanket position bond from a California-licensed insurer,
 * with an all-personnel rider, filed with the Commissioner and in effect — so
 * the bond meets the schedule.
 */
export const ACME_MONTHLY_AVG_LIABILITY_USD = 58_000;

export const ACME_FIDELITY_BOND: FidelityBond = {
  coveragePerPersonUsd: 50_000,
  insurerCaLicensed: true,
  riderExtendsToAllPersonnel: true,
  filedWithCommissioner: true,
  inEffect: true,
};

export const ACME_REQUIRED_COVERAGE_USD = requiredFidelityCoverageUsd(ACME_MONTHLY_AVG_LIABILITY_USD);

export const ACME_BOND_MEETS_SCHEDULE = bondMeetsSchedule(
  ACME_FIDELITY_BOND,
  ACME_MONTHLY_AVG_LIABILITY_USD,
);
