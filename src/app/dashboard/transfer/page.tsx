"use client";

import { useState } from "react";
import { useApp } from "@/lib/context";
import { formatCurrency } from "@/lib/format";
import { INSTANT_FEE, MIN_TRANSFER, TRANSFER_STEP } from "@/lib/constants";
import type { TransferSpeed } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Zap, Clock } from "lucide-react";
import { toast } from "sonner";

export default function TransferPage() {
  const { availableBalance, paymentMethods, transferWages } = useApp();
  const maxTransfer = Math.floor(availableBalance / TRANSFER_STEP) * TRANSFER_STEP;

  const [amount, setAmount] = useState(Math.min(100, maxTransfer));
  const [speed, setSpeed] = useState<TransferSpeed>("instant");
  const [destinationId, setDestinationId] = useState(paymentMethods[0]?.id ?? "");
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const fee = speed === "instant" ? INSTANT_FEE : 0;
  const youReceive = amount - fee;
  const destination = paymentMethods.find((m) => m.id === destinationId);

  function handleAmountInput(value: string) {
    const num = parseInt(value, 10);
    if (isNaN(num)) {
      setAmount(0);
    } else {
      setAmount(Math.min(num, maxTransfer));
    }
  }

  function handleConfirm() {
    transferWages(amount, speed, destinationId);
    setShowConfirm(false);
    setShowSuccess(true);
    toast.success("Transfer initiated!");
  }

  function handleReset() {
    setShowSuccess(false);
    setAmount(Math.min(100, maxTransfer));
    setSpeed("instant");
  }

  if (showSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="rounded-full bg-emerald/10 p-4 mb-4">
          <CheckCircle2 className="h-12 w-12 text-emerald" />
        </div>
        <h2 className="text-2xl font-bold">Transfer Initiated!</h2>
        <p className="text-muted-foreground mt-2">
          {formatCurrency(amount)} is on its way to {destination?.name}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          {speed === "instant" ? "Arrives in minutes" : "Arrives next business day"}
        </p>
        <Button onClick={handleReset} className="mt-6">
          Make Another Transfer
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-sm text-muted-foreground">Available Balance</p>
          <p className="text-3xl font-bold">{formatCurrency(availableBalance)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Transfer Amount</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="relative inline-block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-2xl text-muted-foreground">$</span>
              <Input
                type="number"
                value={amount || ""}
                onChange={(e) => handleAmountInput(e.target.value)}
                className="text-center text-3xl font-bold h-16 pl-8 pr-4 w-48"
                min={MIN_TRANSFER}
                max={maxTransfer}
                step={TRANSFER_STEP}
              />
            </div>
          </div>
          <Slider
            value={[amount]}
            onValueChange={([v]) => setAmount(v)}
            min={MIN_TRANSFER}
            max={Math.max(MIN_TRANSFER, maxTransfer)}
            step={TRANSFER_STEP}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatCurrency(MIN_TRANSFER)}</span>
            <span>{formatCurrency(maxTransfer)}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Transfer Speed</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSpeed("instant")}
              className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                speed === "instant" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <Zap className="h-5 w-5 text-amber" />
              <span className="text-sm font-medium">Instant</span>
              <span className="text-xs text-muted-foreground">{formatCurrency(INSTANT_FEE)} fee</span>
            </button>
            <button
              onClick={() => setSpeed("next_day")}
              className={`flex flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                speed === "next_day" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
              }`}
            >
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Next Day</span>
              <span className="text-xs text-emerald font-medium">Free</span>
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Destination</CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={destinationId} onValueChange={setDestinationId}>
            <SelectTrigger>
              <SelectValue placeholder="Select destination" />
            </SelectTrigger>
            <SelectContent>
              {paymentMethods.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.name} ****{m.last4}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Transfer Amount</span>
            <span>{formatCurrency(amount)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Fee</span>
            <span className={fee === 0 ? "text-emerald font-medium" : ""}>
              {fee === 0 ? "Free" : `-${formatCurrency(fee)}`}
            </span>
          </div>
          <Separator />
          <div className="flex justify-between font-medium">
            <span>You Receive</span>
            <span>{formatCurrency(youReceive)}</span>
          </div>
        </CardContent>
      </Card>

      <Button
        className="w-full"
        size="lg"
        disabled={amount < MIN_TRANSFER || amount > availableBalance}
        onClick={() => setShowConfirm(true)}
      >
        Confirm Transfer
      </Button>

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Transfer</DialogTitle>
            <DialogDescription>Review your transfer details</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-medium">{formatCurrency(amount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Speed</span>
              <span className="font-medium">{speed === "instant" ? "Instant" : "Next Day"}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Fee</span>
              <span className="font-medium">{fee === 0 ? "Free" : formatCurrency(fee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">To</span>
              <span className="font-medium">{destination?.name} ****{destination?.last4}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-medium">
              <span>You Receive</span>
              <span>{formatCurrency(youReceive)}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirm(false)}>Cancel</Button>
            <Button onClick={handleConfirm}>Transfer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
