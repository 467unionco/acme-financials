"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/lib/context";
import { formatCurrency, formatDate } from "@/lib/format";
import type { TransferSpeed, TransferStatus } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, Hash, TrendingUp, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

export default function HistoryPage() {
  const { transactions } = useApp();
  const [typeFilter, setTypeFilter] = useState<TransferSpeed | "all">("all");
  const [statusFilter, setStatusFilter] = useState<TransferStatus | "all">("all");

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      if (typeFilter !== "all" && tx.type !== typeFilter) return false;
      if (statusFilter !== "all" && tx.status !== statusFilter) return false;
      return true;
    });
  }, [transactions, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    const completed = transactions.filter((t) => t.status === "completed");
    const total = completed.reduce((s, t) => s + t.amount, 0);
    const avg = completed.length > 0 ? total / completed.length : 0;
    return { total, count: completed.length, avg };
  }, [transactions]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="rounded-lg bg-primary/10 p-2">
              <ArrowRightLeft className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Transferred</p>
              <p className="text-lg font-bold">{formatCurrency(stats.total)}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="rounded-lg bg-emerald/10 p-2">
              <Hash className="h-4 w-4 text-emerald" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Transfers</p>
              <p className="text-lg font-bold">{stats.count}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <div className="rounded-lg bg-amber/10 p-2">
              <TrendingUp className="h-4 w-4 text-amber" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Avg Transfer</p>
              <p className="text-lg font-bold">{formatCurrency(stats.avg)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        <Select value={typeFilter} onValueChange={(v) => setTypeFilter(v as TransferSpeed | "all")}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="instant">Instant</SelectItem>
            <SelectItem value="next_day">Next Day</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as TransferStatus | "all")}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">
              No transactions match your filters.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Fee</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden md:table-cell">Destination</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="text-sm">{formatDate(tx.date)}</TableCell>
                    <TableCell className="text-sm font-medium">{tx.description}</TableCell>
                    <TableCell className="text-right text-sm">{formatCurrency(tx.amount)}</TableCell>
                    <TableCell className="text-right text-sm">
                      {tx.fee === 0 ? (
                        <span className="text-emerald">Free</span>
                      ) : (
                        formatCurrency(tx.fee)
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant={tx.type === "instant" ? "default" : "secondary"}>
                        {tx.type === "instant" ? "Instant" : "Next Day"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={tx.status === "completed" ? "default" : "outline"}>
                        {tx.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {tx.destination}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => toast.info("Dispute filing is temporarily unavailable.")}>
                            Report Issue
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
