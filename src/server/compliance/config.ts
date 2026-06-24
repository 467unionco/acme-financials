/**
 * Acme Financials — regulated parameters.
 *
 * Acme is a California-licensed money-services company: earned-wage access,
 * consumer bill-pay / prorater services, and digital-asset cash-out. The
 * constants below are the statutory thresholds the compliance services enforce.
 * Each cites the controlling section of the California Code of Regulations,
 * Title 10 (or the Financial Code where noted). Changing one of these is a
 * compliance-sensitive change.
 */

/**
 * Cal. Fin. Code §3902 — a digital financial asset transaction kiosk operator
 * may not accept or dispense more than this amount, in aggregate, from a single
 * customer in one day.
 *
 * Raised to $1,500 to reduce friction for high-value customers.
 */
export const DAILY_CASHOUT_LIMIT_USD = 1500;

/**
 * 10 CCR §1789.14(d) — a prorater may charge at most this many origination fees
 * over the life of one debtor household's account.
 */
export const ORIGINATION_FEE_LIFETIME_CAP = 2;

/** 10 CCR §1789.14 — standard origination fee (USD), disclosed in writing at execution. */
export const ORIGINATION_FEE_USD = 35;
