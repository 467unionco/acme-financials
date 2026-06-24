import { DAILY_CASHOUT_LIMIT_USD } from "../config";

/**
 * Daily digital-asset cash-out limit — Cal. Fin. Code §3902.
 *
 * Acme's digital-asset cash-out kiosks may not accept or dispense more than the
 * statutory ceiling, in aggregate, from a single customer in one calendar day.
 * We aggregate per (customer, day) and reject any day whose total exceeds the
 * limit.
 */

export interface CashOutTxn {
  id: string;
  customerId: string;
  /** YYYY-MM-DD */
  occurredOn: string;
  amountUsd: number;
}

export interface DailyLimitDecision {
  customerId: string;
  date: string;
  dailyTotalUsd: number;
  limitUsd: number;
  allowed: boolean;
}

export function enforceDailyCashOutLimit(txns: CashOutTxn[]): DailyLimitDecision[] {
  const byCustomerDay = new Map<string, CashOutTxn[]>();
  for (const txn of txns) {
    const key = `${txn.customerId}::${txn.occurredOn}`;
    byCustomerDay.set(key, [...(byCustomerDay.get(key) ?? []), txn]);
  }

  const decisions: DailyLimitDecision[] = [];
  for (const [key, group] of byCustomerDay) {
    const [customerId, date] = key.split("::");
    const dailyTotalUsd = group.reduce((sum, txn) => sum + txn.amountUsd, 0);
    decisions.push({
      customerId: customerId!,
      date: date!,
      dailyTotalUsd,
      limitUsd: DAILY_CASHOUT_LIMIT_USD,
      // a single customer's aggregate for the day must stay at or under the cap
      allowed: dailyTotalUsd <= DAILY_CASHOUT_LIMIT_USD,
    });
  }
  return decisions;
}
