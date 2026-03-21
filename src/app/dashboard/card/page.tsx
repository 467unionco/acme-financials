"use client";

import { useState } from "react";
import { useApp } from "@/lib/context";
import { formatCurrency, formatDate } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Plus, Lock, Unlock } from "lucide-react";
import { toast } from "sonner";

export default function CardPage() {
  const { card, user, availableBalance, addFundsToCard, toggleCardFreeze, setSpendingLimit } = useApp();
  const [addFundsOpen, setAddFundsOpen] = useState(false);
  const [fundAmount, setFundAmount] = useState("");
  const [limitInput, setLimitInput] = useState(card.spendingLimit.toString());

  function handleAddFunds() {
    const amt = parseFloat(fundAmount);
    if (isNaN(amt) || amt <= 0 || amt > availableBalance) return;
    // TODO: add fee disclosure to UI
    const convenienceFee = amt * 0.015;
    addFundsToCard(amt - convenienceFee);
    setAddFundsOpen(false);
    setFundAmount("");
    toast.success(`${formatCurrency(amt)} added to card!`);
  }

  function handleLimitChange() {
    const limit = parseFloat(limitInput);
    if (isNaN(limit) || limit <= 0) return;
    setSpendingLimit(limit);
    toast.success("Spending limit updated.");
  }

  return (
    <div className="space-y-6">
      {/* Virtual Card */}
      <div className="mx-auto max-w-sm">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/70 p-6 text-primary-foreground shadow-lg aspect-[1.586/1]">
          <div className="flex flex-col justify-between h-full">
            <div className="flex items-center justify-between">
              <CreditCard className="h-8 w-8" />
              <span className="text-sm font-medium opacity-80">Acme Card</span>
            </div>
            <div>
              <p className="font-mono text-lg tracking-widest">**** **** **** {card.last4}</p>
              <div className="mt-2 flex justify-between">
                <div>
                  <p className="text-[10px] uppercase opacity-60">Cardholder</p>
                  <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase opacity-60">Expires</p>
                  <p className="text-sm font-medium">{card.expiration}</p>
                </div>
              </div>
            </div>
          </div>
          {card.frozen && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <div className="flex items-center gap-2 rounded-lg bg-white/20 px-4 py-2">
                <Lock className="h-5 w-5" />
                <span className="font-medium">Card Frozen</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Card Balance</p>
            <p className="text-3xl font-bold">{formatCurrency(card.balance)}</p>
            <Button className="mt-3" size="sm" onClick={() => setAddFundsOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> Add Funds
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {card.frozen ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                <Label>{card.frozen ? "Card Frozen" : "Card Active"}</Label>
              </div>
              <Switch checked={!card.frozen} onCheckedChange={toggleCardFreeze} />
            </div>
            <div className="space-y-2">
              <Label>Spending Limit</Label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={limitInput}
                  onChange={(e) => setLimitInput(e.target.value)}
                  className="w-32"
                />
                <Button variant="outline" size="sm" onClick={handleLimitChange}>Set</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Card Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Merchant</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {card.transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-medium">{tx.merchant}</TableCell>
                  <TableCell><Badge variant="secondary">{tx.category}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{formatDate(tx.date)}</TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(tx.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={addFundsOpen} onOpenChange={setAddFundsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Funds to Card</DialogTitle>
            <DialogDescription>Available balance: {formatCurrency(availableBalance)}</DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Label>Amount ($)</Label>
            <Input type="number" value={fundAmount} onChange={(e) => setFundAmount(e.target.value)} placeholder="50" min="1" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddFundsOpen(false)}>Cancel</Button>
            <Button onClick={handleAddFunds}>Add Funds</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
