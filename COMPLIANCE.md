# Acme Financials — Compliance Controls

Acme Financials is a **California-licensed money-services company**. We operate three regulated
product lines on one platform:

- **Earned-wage access & consumer bill-pay (prorater)** — licensed under the California Financial
  Code; prorater operations are governed by **10 CCR Title 10, Chapter 3, Subchapter 10**.
- **Digital-asset cash-out** — kiosks subject to the **Digital Financial Assets Law (Cal. Fin. Code
  §3902)**.
- **Customer trust accounting** — customer funds held in trust, reconciled and bonded.

The regulated logic lives in [`src/server/compliance/`](src/server/compliance). Each module enforces
one statutory control. Any change to these modules or their thresholds is **compliance-sensitive**
and must be reviewed against the controlling section before merge.

| Control | Module | Controlling section |
|---|---|---|
| Daily digital-asset cash-out limit (per customer/day) | `limits/transfer-limit.ts` | Cal. Fin. Code §3902 |
| Monthly reconciliation of **every** bank account | `trust/reconciliation.ts` | 10 CCR §1789.3 |
| Trust liquid-asset classification (forced-sale carve-out) | `trust/liquid-assets.ts` | 10 CCR §1780 |
| Origination-fee lifetime cap per debtor household | `fees/fee-engine.ts` | 10 CCR §1789.14(d) |
| Fidelity-bond coverage schedule | `bonding/fidelity-bond.ts` | 10 CCR §1790 |
| Fictitious firm name — county-clerk certificate on file | `naming/fictitious-name.ts` | 10 CCR §1781 |

Statutory thresholds are centralized in [`src/server/compliance/config.ts`](src/server/compliance/config.ts).
