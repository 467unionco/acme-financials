import { enforceDailyCashOutLimit, type CashOutTxn } from "./transfer-limit";

/**
 * Cash-out review service. With the daily ceiling raised to $1,500, this day
 * now clears at settlement.
 *
 * QuickPay kiosk log for 2026-05-19: customer K-77 bought digital assets with
 * $620 in cash in the morning and another $540 in cash that afternoon — a
 * $1,160 single-customer day. Under the new $1,500 limit it is allowed.
 */
export const SAMPLE_CASHOUT_DAY: CashOutTxn[] = [
  { id: "co-1", customerId: "K-77", occurredOn: "2026-05-19", amountUsd: 620 },
  { id: "co-2", customerId: "K-77", occurredOn: "2026-05-19", amountUsd: 540 },
];

export function reviewCashOutDay(txns: CashOutTxn[] = SAMPLE_CASHOUT_DAY) {
  return enforceDailyCashOutLimit(txns);
}
