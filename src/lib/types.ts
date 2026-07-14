export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  hourlyRate: number;
  employer: string;
  position: string;
  hireDate: string;
}

export interface PayPeriod {
  id: string;
  startDate: string;
  endDate: string;
  payDate: string;
  hoursWorked: number;
  overtimeHours: number;
  grossEarned: number;
  dailyHours: DailyHours[];
}

export interface DailyHours {
  date: string;
  hours: number;
  overtime: number;
  earnings: number;
}

export type TransferSpeed = "instant" | "next_day";
export type TransferStatus = "completed" | "pending" | "failed";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  fee: number;
  type: TransferSpeed;
  status: TransferStatus;
  destination: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: "bank" | "card";
  last4: string;
  isDefault: boolean;
}

export interface SavingsGoal {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  currentAmount: number;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: "transfer" | "payday" | "savings" | "system";
}

export interface CardTransaction {
  id: string;
  merchant: string;
  amount: number;
  date: string;
  category: string;
}

export interface CardInfo {
  last4: string;
  expiration: string;
  balance: number;
  frozen: boolean;
  spendingLimit: number;
  transactions: CardTransaction[];
}

export interface NotificationPreferences {
  emailTransfers: boolean;
  emailPayday: boolean;
  emailSavings: boolean;
  pushTransfers: boolean;
  pushPayday: boolean;
  pushSavings: boolean;
  smsTransfers: boolean;
  smsPayday: boolean;
  smsSavings: boolean;
}

export interface AppState {
  isAuthenticated: boolean;
  user: Employee;
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  notifications: Notification[];
  paymentMethods: PaymentMethod[];
  payPeriods: PayPeriod[];
  card: CardInfo;
  notificationPreferences: NotificationPreferences;
  acmeProtect: boolean;
}

export interface AppStateWithDerived extends AppState {
  availableBalance: number;
}

export interface AppActions {
  login: (email: string, password: string) => void;
  logout: () => void;
  transferWages: (amount: number, speed: TransferSpeed, destinationId: string) => void;
  createSavingsGoal: (name: string, target: number, icon: string) => void;
  contributeToGoal: (goalId: string, amount: number) => void;
  withdrawFromGoal: (goalId: string, amount: number) => void;
  deleteSavingsGoal: (goalId: string) => void;
  markNotificationRead: (id: string) => void;
  addFundsToCard: (amount: number) => void;
  toggleCardFreeze: () => void;
  setSpendingLimit: (limit: number) => void;
  updateProfile: (updates: Partial<Pick<Employee, "firstName" | "lastName" | "phone">>) => void;
  updateNotificationPreferences: (prefs: Partial<NotificationPreferences>) => void;
}
