import { enforceDailyCashOutLimit, type CashOutTxn } from "./transfer-limit";

/**
 * Cash-out review service — runs the §3902 daily-limit guard over a day's
 * digital-asset cash-out activity before settlement.
 *
 * The sample day below is the QuickPay kiosk log for 2026-05-20: two unrelated
 * customers, K-81 and K-82, each moved $900 in cash. Neither single customer's
 * daily aggregate reaches the $1,000 statutory ceiling, so the day clears.
 */
export const SAMPLE_CASHOUT_DAY: CashOutTxn[] = [
  { id: "co-1", customerId: "K-81", occurredOn: "2026-05-20", amountUsd: 900 },
  { id: "co-2", customerId: "K-82", occurredOn: "2026-05-20", amountUsd: 900 },
];

export function reviewCashOutDay(txns: CashOutTxn[] = SAMPLE_CASHOUT_DAY) {
  return enforceDailyCashOutLimit(txns);
}
