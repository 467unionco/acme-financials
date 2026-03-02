"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/lib/context";
import { formatCurrency, formatDate, formatDateShort } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Line, LineChart, XAxis, YAxis, CartesianGrid } from "recharts";
import { Clock, DollarSign, TrendingUp } from "lucide-react";

const chartConfig = {
  cumulative: { label: "Cumulative Earnings", color: "var(--color-chart-1)" },
} satisfies ChartConfig;

export default function EarningsPage() {
  const { payPeriods, user } = useApp();
  const [selectedPeriodId, setSelectedPeriodId] = useState(payPeriods[0].id);
  const period = payPeriods.find((p) => p.id === selectedPeriodId) ?? payPeriods[0];

  const chartData = useMemo(() => {
    let cumulative = 0;
    return period.dailyHours.map((d) => {
      cumulative += d.earnings;
      return {
        date: formatDateShort(d.date),
        cumulative: Math.round(cumulative * 100) / 100,
      };
    });
  }, [period]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Pay Period</h2>
        <Select value={selectedPeriodId} onValueChange={setSelectedPeriodId}>
          <SelectTrigger className="w-60">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {payPeriods.map((p, i) => (
              <SelectItem key={p.id} value={p.id}>
                {i === 0 ? "Current: " : ""}{formatDateShort(p.startDate)} - {formatDateShort(p.endDate)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <DollarSign className="h-4 w-4" /> Gross Earned
            </div>
            <p className="text-2xl font-bold mt-1">{formatCurrency(period.grossEarned)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Clock className="h-4 w-4" /> Hours Worked
            </div>
            <p className="text-2xl font-bold mt-1">{period.hoursWorked}h</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <TrendingUp className="h-4 w-4" /> Overtime
            </div>
            <p className="text-2xl font-bold mt-1">{period.overtimeHours}h</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <DollarSign className="h-4 w-4" /> Hourly Rate
            </div>
            <p className="text-2xl font-bold mt-1">{formatCurrency(user.hourlyRate)}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Earnings Accrual</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <LineChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="date" className="text-xs" tick={{ fontSize: 12 }} />
              <YAxis className="text-xs" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="cumulative"
                stroke="var(--color-cumulative)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Hours Log</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Hours</TableHead>
                <TableHead className="text-right">Overtime</TableHead>
                <TableHead className="text-right">Earnings</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {period.dailyHours.map((d) => (
                <TableRow key={d.date}>
                  <TableCell>{formatDate(d.date)}</TableCell>
                  <TableCell className="text-right">{d.hours}</TableCell>
                  <TableCell className="text-right">
                    {d.overtime > 0 ? <span className="text-amber font-medium">{d.overtime}h</span> : "—"}
                  </TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(d.earnings)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
