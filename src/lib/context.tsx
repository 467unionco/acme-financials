"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { AppState, AppStateWithDerived, AppActions, TransferSpeed } from "./types";
import { createInitialState } from "./mock-data";
import { generateId } from "./format";
import { INSTANT_FEE } from "./constants";

type AppContextValue = AppStateWithDerived & AppActions;

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(createInitialState);

  const currentPeriod = state.payPeriods[0];
  const totalTransferred = state.transactions
    .filter((t) => t.status !== "failed" && t.date >= currentPeriod.startDate)
    .reduce((sum, t) => sum + t.amount, 0);
  const availableBalance = Math.max(0, currentPeriod.grossEarned - totalTransferred);

  const login = useCallback((_email: string, _password: string) => {
    setState((s) => ({ ...s, isAuthenticated: true }));
  }, []);

  const logout = useCallback(() => {
    setState((s) => ({ ...s, isAuthenticated: false }));
  }, []);

  const transferWages = useCallback(
    (amount: number, speed: TransferSpeed, destinationId: string) => {
      setState((s) => {
        const method = s.paymentMethods.find((m) => m.id === destinationId);
        const dest = method ? `${method.name} ****${method.last4}` : "Unknown";
        const fee = speed === "instant" ? INSTANT_FEE : 0;
        const tx = {
          id: generateId(),
          date: new Date().toISOString().split("T")[0],
          description: speed === "instant" ? "Instant Transfer" : "Next-Day Transfer",
          amount,
          fee,
          type: speed,
          status: speed === "instant" ? "completed" : "pending",
          destination: dest,
        } satisfies AppState["transactions"][number];

        const notification = {
          id: generateId(),
          title: "Transfer Initiated",
          message: `Your $${amount.toFixed(2)} ${speed === "instant" ? "instant" : "next-day"} transfer to ${dest} has been initiated.`,
          date: new Date().toISOString().split("T")[0],
          read: false,
          type: "transfer" as const,
        };

        return {
          ...s,
          transactions: [tx, ...s.transactions],
          notifications: [notification, ...s.notifications],
        };
      });
    },
    []
  );

  const createSavingsGoal = useCallback((name: string, target: number, icon: string) => {
    setState((s) => ({
      ...s,
      savingsGoals: [
        ...s.savingsGoals,
        {
          id: generateId(),
          name,
          icon,
          targetAmount: target,
          currentAmount: 0,
          createdAt: new Date().toISOString().split("T")[0],
        },
      ],
    }));
  }, []);

  const contributeToGoal = useCallback((goalId: string, amount: number) => {
    setState((s) => ({
      ...s,
      savingsGoals: s.savingsGoals.map((g) =>
        g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g
      ),
    }));
  }, []);

  const withdrawFromGoal = useCallback((goalId: string, amount: number) => {
    setState((s) => ({
      ...s,
      savingsGoals: s.savingsGoals.map((g) =>
        g.id === goalId ? { ...g, currentAmount: Math.max(0, g.currentAmount - amount) } : g
      ),
    }));
  }, []);

  const deleteSavingsGoal = useCallback((goalId: string) => {
    setState((s) => ({
      ...s,
      savingsGoals: s.savingsGoals.filter((g) => g.id !== goalId),
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const addFundsToCard = useCallback((amount: number) => {
    setState((s) => ({
      ...s,
      card: { ...s.card, balance: s.card.balance + amount },
    }));
  }, []);

  const toggleCardFreeze = useCallback(() => {
    setState((s) => ({
      ...s,
      card: { ...s.card, frozen: !s.card.frozen },
    }));
  }, []);

  const setSpendingLimit = useCallback((limit: number) => {
    setState((s) => ({
      ...s,
      card: { ...s.card, spendingLimit: limit },
    }));
  }, []);

  const updateProfile = useCallback(
    (updates: Partial<Pick<AppState["user"], "firstName" | "lastName" | "phone">>) => {
      setState((s) => ({ ...s, user: { ...s.user, ...updates } }));
    },
    []
  );

  const updateNotificationPreferences = useCallback(
    (prefs: Partial<AppState["notificationPreferences"]>) => {
      setState((s) => ({
        ...s,
        notificationPreferences: { ...s.notificationPreferences, ...prefs },
      }));
    },
    []
  );

  const value: AppContextValue = {
    ...state,
    availableBalance,
    login,
    logout,
    transferWages,
    createSavingsGoal,
    contributeToGoal,
    withdrawFromGoal,
    deleteSavingsGoal,
    markNotificationRead,
    addFundsToCard,
    toggleCardFreeze,
    setSpendingLimit,
    updateProfile,
    updateNotificationPreferences,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
