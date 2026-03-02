"use client";

import { useApp } from "@/lib/context";
import { formatCurrency, formatDate, formatDateShort } from "@/lib/format";
import { FINANCIAL_TIPS } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowRightLeft,
  PiggyBank,
  TrendingUp,
  CreditCard,
  Calendar,
  Lightbulb,
} from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

export default function DashboardPage() {
  const { availableBalance, payPeriods, transactions, savingsGoals } = useApp();
  const period = payPeriods[0];

  const daysPassed = useMemo(() => {
    const start = new Date(period.startDate);
    const now = new Date();
    return Math.max(0, Math.ceil((now.getTime() - start.getTime()) / 86400000));
  }, [period.startDate]);

  const totalDays = useMemo(() => {
    const start = new Date(period.startDate);
    const end = new Date(period.endDate);
    return Math.ceil((end.getTime() - start.getTime()) / 86400000);
  }, [period.startDate, period.endDate]);

  const daysToPayday = useMemo(() => {
    const pay = new Date(period.payDate);
    const now = new Date();
    return Math.max(0, Math.ceil((pay.getTime() - now.getTime()) / 86400000));
  }, [period.payDate]);

  const tip = FINANCIAL_TIPS[Math.floor(Date.now() / 86400000) % FINANCIAL_TIPS.length];
  const recentTx = transactions.slice(0, 5);
  const topGoals = savingsGoals.slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Balance + Pay Period */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Available Balance</p>
            <p className="text-4xl font-bold tracking-tight">{formatCurrency(availableBalance)}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {formatCurrency(period.grossEarned)} earned this period
            </p>
            <Button asChild className="mt-4">
              <Link href="/dashboard/transfer">
                <ArrowRightLeft className="mr-2 h-4 w-4" /> Transfer
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" /> Pay Period Progress
            </div>
            <Progress value={(daysPassed / totalDays) * 100} className="mt-3" />
            <div className="mt-2 flex justify-between text-sm">
              <span className="text-muted-foreground">Day {daysPassed} of {totalDays}</span>
              <span className="font-medium">{daysToPayday} days to payday</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Next payday: {formatDate(period.payDate)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Transfer", href: "/dashboard/transfer", icon: ArrowRightLeft, color: "bg-primary/10 text-primary" },
          { label: "Savings", href: "/dashboard/savings", icon: PiggyBank, color: "bg-emerald/10 text-emerald" },
          { label: "Earnings", href: "/dashboard/earnings", icon: TrendingUp, color: "bg-amber/10 text-amber" },
          { label: "Card", href: "/dashboard/card", icon: CreditCard, color: "bg-purple-500/10 text-purple-500" },
        ].map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
              <CardContent className="flex flex-col items-center gap-2 py-4 px-2">
                <div className={`rounded-lg p-2 ${action.color}`}>
                  <action.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium">{action.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Activity</CardTitle>
              <Link href="/dashboard/history" className="text-xs text-primary hover:underline">View All</Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTx.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{tx.description}</p>
                    <p className="text-xs text-muted-foreground">{formatDateShort(tx.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">-{formatCurrency(tx.amount)}</p>
                    <Badge variant={tx.status === "completed" ? "default" : "outline"} className="text-[10px]">
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Savings Snapshot + Tip */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Savings Goals</CardTitle>
                <Link href="/dashboard/savings" className="text-xs text-primary hover:underline">View All</Link>
              </div>
            </CardHeader>
            <CardContent>
              {topGoals.length === 0 ? (
                <p className="text-sm text-muted-foreground">No savings goals yet.</p>
              ) : (
                <div className="space-y-4">
                  {topGoals.map((goal) => {
                    const pct = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
                    return (
                      <div key={goal.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium">{goal.name}</span>
                          <span className="text-muted-foreground">
                            {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                          </span>
                        </div>
                        <Progress value={pct} className="h-2" />
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="flex items-start gap-3 pt-4">
              <Lightbulb className="h-5 w-5 text-amber shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Financial Tip</p>
                <p className="text-sm text-muted-foreground mt-1">{tip}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
