import type {
  Employee,
  Transaction,
  SavingsGoal,
  Notification,
  PaymentMethod,
  PayPeriod,
  CardInfo,
  NotificationPreferences,
  AppState,
} from "./types";

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

function daysFromNow(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
}

const user: Employee = {
  id: "emp-001",
  firstName: "Jordan",
  lastName: "Rivera",
  email: "jordan.rivera@email.com",
  phone: "(555) 123-4567",
  avatarUrl: null,
  hourlyRate: 28.5,
  employer: "Riverside Healthcare",
  position: "Registered Nurse",
  hireDate: "2023-03-15",
};

const paymentMethods: PaymentMethod[] = [
  { id: "pm-1", name: "Chase Checking", type: "bank", last4: "4892", isDefault: true },
  { id: "pm-2", name: "Wells Fargo Savings", type: "bank", last4: "7731", isDefault: false },
  { id: "pm-3", name: "Acme Card", type: "card", last4: "3156", isDefault: false },
];

function buildCurrentPayPeriod(): PayPeriod {
  const start = daysAgo(10);
  const end = daysFromNow(3);
  const payDate = daysFromNow(5);
  const dailyHours = [];
  let total = 0;
  let otTotal = 0;

  for (let i = 0; i <= 10; i++) {
    const dayOfWeek = new Date(daysAgo(10 - i)).getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue;
    const hours = 7.5 + Math.random() * 1.5;
    const ot = i === 4 || i === 8 ? 2 : 0;
    const earnings = (hours + ot * 1.5) * user.hourlyRate;
    total += hours;
    otTotal += ot;
    dailyHours.push({
      date: daysAgo(10 - i),
      hours: Math.round(hours * 10) / 10,
      overtime: ot,
      earnings: Math.round(earnings * 100) / 100,
    });
  }

  return {
    id: "pp-current",
    startDate: start,
    endDate: end,
    payDate,
    hoursWorked: Math.round(total * 10) / 10,
    overtimeHours: otTotal,
    grossEarned: Math.round((total * user.hourlyRate + otTotal * user.hourlyRate * 1.5) * 100) / 100,
    dailyHours,
  };
}

function buildPastPeriod(weeksAgo: number, id: string): PayPeriod {
  const start = daysAgo(weeksAgo * 7 + 13);
  const end = daysAgo(weeksAgo * 7);
  const payDate = daysAgo(weeksAgo * 7 - 2);
  const dailyHours = [];
  let total = 0;
  let otTotal = 0;

  for (let i = 0; i < 14; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    const hours = 7.5 + Math.random() * 1.5;
    const ot = Math.random() > 0.8 ? 2 : 0;
    const earnings = (hours + ot * 1.5) * user.hourlyRate;
    total += hours;
    otTotal += ot;
    dailyHours.push({
      date: d.toISOString().split("T")[0],
      hours: Math.round(hours * 10) / 10,
      overtime: ot,
      earnings: Math.round(earnings * 100) / 100,
    });
  }

  return {
    id,
    startDate: start,
    endDate: end,
    payDate,
    hoursWorked: Math.round(total * 10) / 10,
    overtimeHours: otTotal,
    grossEarned: Math.round((total * user.hourlyRate + otTotal * user.hourlyRate * 1.5) * 100) / 100,
    dailyHours,
  };
}

const transactions: Transaction[] = [
  { id: "tx-01", date: daysAgo(0), description: "Instant Transfer", amount: 150, fee: 3.49, type: "instant", status: "pending", destination: "Chase Checking ****4892" },
  { id: "tx-02", date: daysAgo(1), description: "Next-Day Transfer", amount: 200, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-03", date: daysAgo(3), description: "Instant Transfer", amount: 75, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-04", date: daysAgo(5), description: "Next-Day Transfer", amount: 300, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
  { id: "tx-05", date: daysAgo(7), description: "Instant Transfer", amount: 50, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-06", date: daysAgo(8), description: "Next-Day Transfer", amount: 250, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-07", date: daysAgo(10), description: "Instant Transfer", amount: 100, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-08", date: daysAgo(12), description: "Next-Day Transfer", amount: 175, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-09", date: daysAgo(14), description: "Instant Transfer", amount: 80, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-10", date: daysAgo(15), description: "Next-Day Transfer", amount: 400, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
  { id: "tx-11", date: daysAgo(17), description: "Instant Transfer", amount: 60, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-12", date: daysAgo(18), description: "Next-Day Transfer", amount: 225, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-13", date: daysAgo(20), description: "Instant Transfer", amount: 120, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-14", date: daysAgo(21), description: "Next-Day Transfer", amount: 350, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
  { id: "tx-15", date: daysAgo(23), description: "Instant Transfer", amount: 90, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-16", date: daysAgo(25), description: "Next-Day Transfer", amount: 180, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-17", date: daysAgo(26), description: "Instant Transfer", amount: 45, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-18", date: daysAgo(28), description: "Next-Day Transfer", amount: 275, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
  { id: "tx-19", date: daysAgo(30), description: "Instant Transfer", amount: 110, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-20", date: daysAgo(32), description: "Next-Day Transfer", amount: 200, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-21", date: daysAgo(33), description: "Instant Transfer", amount: 65, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-22", date: daysAgo(35), description: "Next-Day Transfer", amount: 310, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
  { id: "tx-23", date: daysAgo(37), description: "Instant Transfer", amount: 55, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-24", date: daysAgo(38), description: "Next-Day Transfer", amount: 190, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-25", date: daysAgo(40), description: "Instant Transfer", amount: 130, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-26", date: daysAgo(42), description: "Next-Day Transfer", amount: 220, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
  { id: "tx-27", date: daysAgo(44), description: "Instant Transfer", amount: 85, fee: 3.49, type: "instant", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-28", date: daysAgo(45), description: "Next-Day Transfer", amount: 160, fee: 0, type: "next_day", status: "completed", destination: "Chase Checking ****4892" },
  { id: "tx-29", date: daysAgo(47), description: "Instant Transfer", amount: 95, fee: 3.49, type: "instant", status: "completed", destination: "Acme Card ****3156" },
  { id: "tx-30", date: daysAgo(49), description: "Next-Day Transfer", amount: 240, fee: 0, type: "next_day", status: "completed", destination: "Wells Fargo Savings ****7731" },
];

const savingsGoals: SavingsGoal[] = [
  { id: "sg-1", name: "Vacation Fund", icon: "palm-tree", targetAmount: 2000, currentAmount: 850, createdAt: daysAgo(60) },
  { id: "sg-2", name: "Emergency Fund", icon: "shield", targetAmount: 5000, currentAmount: 2200, createdAt: daysAgo(90) },
  { id: "sg-3", name: "New Laptop", icon: "laptop", targetAmount: 1500, currentAmount: 375, createdAt: daysAgo(30) },
];

const notifications: Notification[] = [
  { id: "n-1", title: "Transfer Complete", message: "Your $200 next-day transfer to Chase Checking is complete.", date: daysAgo(1), read: false, type: "transfer" },
  { id: "n-2", title: "Payday Coming Up", message: "Your next payday is in 5 days. Current earnings: $1,847.25", date: daysAgo(1), read: false, type: "payday" },
  { id: "n-3", title: "Savings Milestone!", message: "Your Emergency Fund has reached 44% of its goal!", date: daysAgo(3), read: true, type: "savings" },
  { id: "n-4", title: "Transfer Complete", message: "Your $75 instant transfer to Acme Card is complete.", date: daysAgo(3), read: true, type: "transfer" },
  { id: "n-5", title: "Welcome to Acme!", message: "Your account is set up and ready to go.", date: daysAgo(60), read: true, type: "system" },
];

const card: CardInfo = {
  last4: "3156",
  expiration: "09/27",
  balance: 342.5,
  frozen: false,
  spendingLimit: 1000,
  transactions: [
    { id: "ct-1", merchant: "Whole Foods Market", amount: 67.32, date: daysAgo(0), category: "Groceries" },
    { id: "ct-2", merchant: "Shell Gas Station", amount: 45.0, date: daysAgo(1), category: "Gas" },
    { id: "ct-3", merchant: "Netflix", amount: 15.99, date: daysAgo(2), category: "Entertainment" },
    { id: "ct-4", merchant: "Starbucks", amount: 6.75, date: daysAgo(2), category: "Food & Drink" },
    { id: "ct-5", merchant: "Amazon", amount: 34.99, date: daysAgo(4), category: "Shopping" },
    { id: "ct-6", merchant: "CVS Pharmacy", amount: 22.47, date: daysAgo(5), category: "Health" },
    { id: "ct-7", merchant: "Uber", amount: 18.5, date: daysAgo(6), category: "Transportation" },
    { id: "ct-8", merchant: "Target", amount: 89.23, date: daysAgo(7), category: "Shopping" },
  ],
};

const notificationPreferences: NotificationPreferences = {
  emailTransfers: true,
  emailPayday: true,
  emailSavings: false,
  pushTransfers: true,
  pushPayday: true,
  pushSavings: true,
  smsTransfers: false,
  smsPayday: true,
  smsSavings: false,
};

export function createInitialState(): AppState {
  return {
    isAuthenticated: false,
    user,
    transactions,
    savingsGoals,
    notifications,
    paymentMethods,
    payPeriods: [buildCurrentPayPeriod(), buildPastPeriod(2, "pp-2"), buildPastPeriod(4, "pp-3")],
    card,
    notificationPreferences,
    acmeProtect: true,
  };
}
