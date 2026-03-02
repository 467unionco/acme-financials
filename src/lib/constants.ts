import {
  LayoutDashboard,
  ArrowRightLeft,
  History,
  PiggyBank,
  TrendingUp,
  CreditCard,
  Settings,
} from "lucide-react";

export const COMPANY_NAME = "Acme Financials";
export const COMPANY_TAGLINE = "Your earnings, on your schedule.";

export const INSTANT_FEE = 3.49;
export const MIN_TRANSFER = 5;
export const TRANSFER_STEP = 5;

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Transfer", href: "/dashboard/transfer", icon: ArrowRightLeft },
  { label: "History", href: "/dashboard/history", icon: History },
  { label: "Savings", href: "/dashboard/savings", icon: PiggyBank },
  { label: "Earnings", href: "/dashboard/earnings", icon: TrendingUp },
  { label: "Card", href: "/dashboard/card", icon: CreditCard },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
] as const;

export const MOBILE_TAB_ITEMS = NAV_ITEMS.slice(0, 4);

export const FINANCIAL_TIPS = [
  "Saving $5/day adds up to $1,825/year.",
  "Using next-day transfers instead of instant saves you $3.49 each time.",
  "Setting up savings goals helps you stay on track financially.",
  "The 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Emergency funds should cover 3-6 months of expenses.",
  "Paying yourself first means saving before spending.",
];
