"use client";

import { useState } from "react";
import { useApp } from "@/lib/context";
import { formatCurrency } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Plus, PiggyBank, Minus, Trash2, Target } from "lucide-react";
import { toast } from "sonner";

const GOAL_ICONS = [
  { value: "palm-tree", label: "Vacation" },
  { value: "shield", label: "Safety" },
  { value: "laptop", label: "Tech" },
  { value: "home", label: "Home" },
  { value: "car", label: "Car" },
  { value: "gift", label: "Gift" },
];

export default function SavingsPage() {
  const { savingsGoals, availableBalance, createSavingsGoal, contributeToGoal, withdrawFromGoal, deleteSavingsGoal } = useApp();
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newIcon, setNewIcon] = useState("palm-tree");
  const [fundGoalId, setFundGoalId] = useState<string | null>(null);
  const [fundAmount, setFundAmount] = useState("");
  const [withdrawGoalId, setWithdrawGoalId] = useState<string | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [deleteGoalId, setDeleteGoalId] = useState<string | null>(null);

  const totalSaved = savingsGoals.reduce((s, g) => s + g.currentAmount, 0);

  function handleCreate() {
    const target = parseFloat(newTarget);
    if (!newName.trim() || isNaN(target) || target <= 0) return;
    createSavingsGoal(newName.trim(), target, newIcon);
    setCreateOpen(false);
    setNewName("");
    setNewTarget("");
    setNewIcon("palm-tree");
    toast.success("Savings goal created!");
  }

  function handleFund() {
    const amt = parseFloat(fundAmount);
    if (!fundGoalId || isNaN(amt) || amt <= 0 || amt > availableBalance) return;
    contributeToGoal(fundGoalId, amt);
    setFundGoalId(null);
    setFundAmount("");
    toast.success("Funds added to goal!");
  }

  function handleWithdraw() {
    const amt = parseFloat(withdrawAmount);
    const goal = savingsGoals.find((g) => g.id === withdrawGoalId);
    if (!withdrawGoalId || !goal || isNaN(amt) || amt <= 0 || amt > goal.currentAmount) return;
    withdrawFromGoal(withdrawGoalId, amt);
    setWithdrawGoalId(null);
    setWithdrawAmount("");
    toast.success("Funds withdrawn from goal!");
  }

  function handleDelete() {
    if (!deleteGoalId) return;
    deleteSavingsGoal(deleteGoalId);
    setDeleteGoalId(null);
    toast.success("Goal deleted.");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Total Saved</p>
          <p className="text-3xl font-bold">{formatCurrency(totalSaved)}</p>
        </div>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" /> New Goal</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Savings Goal</DialogTitle>
              <DialogDescription>Set a target and start saving.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <Label>Goal Name</Label>
                <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Vacation Fund" />
              </div>
              <div className="space-y-2">
                <Label>Target Amount ($)</Label>
                <Input type="number" value={newTarget} onChange={(e) => setNewTarget(e.target.value)} placeholder="1000" min="1" />
              </div>
              <div className="space-y-2">
                <Label>Icon</Label>
                <div className="flex gap-2 flex-wrap">
                  {GOAL_ICONS.map((icon) => (
                    <button
                      key={icon.value}
                      onClick={() => setNewIcon(icon.value)}
                      className={`rounded-lg border-2 px-3 py-1.5 text-xs transition-colors ${
                        newIcon === icon.value ? "border-primary bg-primary/5" : "border-border"
                      }`}
                    >
                      {icon.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate} disabled={!newName.trim() || !newTarget}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {savingsGoals.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center py-12">
            <PiggyBank className="h-12 w-12 text-muted-foreground/40 mb-4" />
            <p className="text-lg font-medium">No savings goals yet</p>
            <p className="text-sm text-muted-foreground mt-1">Create your first goal to start saving!</p>
            <Button className="mt-4" onClick={() => setCreateOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> Create Goal
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {savingsGoals.map((goal) => {
            const pct = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
            return (
              <Card key={goal.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Target className="h-4 w-4 text-primary" />
                      {goal.name}
                    </CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setDeleteGoalId(goal.id)}>
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Progress value={Math.min(pct, 100)} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span>{formatCurrency(goal.currentAmount)} of {formatCurrency(goal.targetAmount)}</span>
                    <span className="font-medium">{Math.round(pct)}%</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => { setFundGoalId(goal.id); setFundAmount(""); }}>
                      <Plus className="mr-1 h-3 w-3" /> Add
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => { setWithdrawGoalId(goal.id); setWithdrawAmount(""); }}>
                      <Minus className="mr-1 h-3 w-3" /> Withdraw
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Funds Dialog */}
      <Dialog open={!!fundGoalId} onOpenChange={(o) => { if (!o) setFundGoalId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Funds</DialogTitle>
            <DialogDescription>
              Available balance: {formatCurrency(availableBalance)}
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Label>Amount ($)</Label>
            <Input type="number" value={fundAmount} onChange={(e) => setFundAmount(e.target.value)} placeholder="50" min="1" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFundGoalId(null)}>Cancel</Button>
            <Button onClick={handleFund}>Add Funds</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={!!withdrawGoalId} onOpenChange={(o) => { if (!o) setWithdrawGoalId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Withdraw Funds</DialogTitle>
            <DialogDescription>
              Goal balance: {formatCurrency(savingsGoals.find((g) => g.id === withdrawGoalId)?.currentAmount ?? 0)}
            </DialogDescription>
          </DialogHeader>
          <div className="py-2">
            <Label>Amount ($)</Label>
            <Input type="number" value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)} placeholder="25" min="1" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setWithdrawGoalId(null)}>Cancel</Button>
            <Button onClick={handleWithdraw}>Withdraw</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteGoalId} onOpenChange={(o) => { if (!o) setDeleteGoalId(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Goal</DialogTitle>
            <DialogDescription>
              Are you sure? Any saved funds will be returned to your available balance.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteGoalId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
