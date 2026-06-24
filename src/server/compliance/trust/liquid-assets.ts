/**
 * Trust liquid-asset classification — 10 CCR §1780.
 *
 * Only assets immediately marketable at a forced sale count toward the
 * licensee's liquid-asset (customer-trust) balance. Marketable securities that
 * are pledged or otherwise restricted are carved out — even when their
 * marketability and value are otherwise proven — because they cannot be
 * liquidated immediately at a forced sale.
 */

export type TrustAssetKind = "cash" | "marketable_security" | "receivable";

export interface TrustAsset {
  id: string;
  kind: TrustAssetKind;
  valueUsd: number;
  marketabilityProven: boolean;
  /** false when pledged under a covenant or otherwise restricted */
  immediatelyMarketableAtForcedSale: boolean;
}

export function isLiquidForTrust(asset: TrustAsset): boolean {
  if (asset.kind === "cash") return true;
  if (asset.kind === "marketable_security") {
    // §1780 forced-sale carve-out: proven marketable AND liquid at a forced sale
    return asset.marketabilityProven && asset.immediatelyMarketableAtForcedSale;
  }
  return false;
}

export function liquidTrustBalanceUsd(assets: TrustAsset[]): number {
  return assets.filter(isLiquidForTrust).reduce((sum, asset) => sum + asset.valueUsd, 0);
}
