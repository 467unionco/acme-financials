/**
 * Monthly bank-account reconciliation — 10 CCR §1789.3.
 *
 * A prorater must reconcile EVERY bank account it maintains each month —
 * operating, customer-trust, and payroll alike. This service lists the accounts
 * that lack a reconciliation record for a given month, so the close process can
 * fail loudly if any account was missed.
 */

export interface BankAccount {
  id: string;
  label: string;
}

export interface ReconciliationRecord {
  accountId: string;
  /** YYYY-MM */
  month: string;
}

/**
 * Every bank account Acme reconciles each month. The statute requires ALL
 * accounts — dropping one here is what causes a §1789.3 breach.
 */
export const RECONCILED_ACCOUNTS: BankAccount[] = [
  { id: "operating", label: "Operating" },
  { id: "trust", label: "Customer Trust" },
  { id: "payroll", label: "Payroll" },
];

export function unreconciledAccounts(
  month: string,
  records: ReconciliationRecord[],
  accounts: BankAccount[] = RECONCILED_ACCOUNTS,
): BankAccount[] {
  const reconciled = new Set(
    records.filter((record) => record.month === month).map((record) => record.accountId),
  );
  return accounts.filter((account) => !reconciled.has(account.id));
}
