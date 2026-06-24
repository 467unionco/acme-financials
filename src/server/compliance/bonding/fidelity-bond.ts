/**
 * Fidelity-bond coverage schedule — 10 CCR §1790.
 *
 * Minimum fidelity-bond coverage scales with the licensee's average monthly
 * liability. Acme must hold at least the scheduled coverage per covered
 * employee who handles customer funds.
 */

export interface FidelityBond {
  coveragePerPersonUsd: number;
  insurerCaLicensed: boolean;
  riderExtendsToAllPersonnel: boolean;
  filedWithCommissioner: boolean;
  inEffect: boolean;
}

export function requiredFidelityCoverageUsd(monthlyAverageLiabilityUsd: number): number {
  if (monthlyAverageLiabilityUsd <= 50_000) return 25_000;
  if (monthlyAverageLiabilityUsd <= 100_000) return 50_000;
  return 100_000;
}

export function bondMeetsSchedule(bond: FidelityBond, monthlyAverageLiabilityUsd: number): boolean {
  return (
    bond.inEffect &&
    bond.filedWithCommissioner &&
    bond.insurerCaLicensed &&
    bond.riderExtendsToAllPersonnel &&
    bond.coveragePerPersonUsd >= requiredFidelityCoverageUsd(monthlyAverageLiabilityUsd)
  );
}
