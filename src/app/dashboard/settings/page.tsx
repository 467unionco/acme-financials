"use client";

import { useState } from "react";
import { useApp } from "@/lib/context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export default function SettingsPage() {
  const { user, paymentMethods, notificationPreferences, updateProfile, updateNotificationPreferences, acmeProtect } = useApp();
  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [phone, setPhone] = useState(user.phone);
  const [addMethodOpen, setAddMethodOpen] = useState(false);
  const [protectEnabled, setProtectEnabled] = useState(acmeProtect);
  const [showCancelProtect, setShowCancelProtect] = useState(false);

  function handleSaveProfile() {
    updateProfile({ firstName, lastName, phone });
    setEditing(false);
    toast.success("Profile updated.");
  }

  function handleCancelEdit() {
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setPhone(user.phone);
    setEditing(false);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Profile */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Profile</CardTitle>
            {!editing && (
              <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                Edit
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>First Name</Label>
              {editing ? (
                <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              ) : (
                <p className="text-sm py-2">{user.firstName}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Last Name</Label>
              {editing ? (
                <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
              ) : (
                <p className="text-sm py-2">{user.lastName}</p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <p className="text-sm py-2 text-muted-foreground">{user.email}</p>
          </div>
          <div className="space-y-2">
            <Label>Phone</Label>
            {editing ? (
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            ) : (
              <p className="text-sm py-2">{user.phone}</p>
            )}
          </div>
          {editing && (
            <div className="flex gap-2">
              <Button onClick={handleSaveProfile}>Save</Button>
              <Button variant="outline" onClick={handleCancelEdit}>Cancel</Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Payment Methods</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setAddMethodOpen(true)}>
              Add Method
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <div key={method.id} className="flex items-center justify-between rounded-lg border p-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-md bg-muted p-2 text-xs font-mono">
                    {method.type === "bank" ? "BANK" : "CARD"}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{method.name}</p>
                    <p className="text-xs text-muted-foreground">****{method.last4}</p>
                  </div>
                </div>
                {method.isDefault && <Badge variant="secondary">Default</Badge>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {([
              { label: "Transfers", keys: ["emailTransfers", "pushTransfers", "smsTransfers"] as const },
              { label: "Payday Reminders", keys: ["emailPayday", "pushPayday", "smsPayday"] as const },
              { label: "Savings Milestones", keys: ["emailSavings", "pushSavings", "smsSavings"] as const },
            ]).map((group) => (
              <div key={group.label}>
                <p className="text-sm font-medium mb-3">{group.label}</p>
                <div className="grid grid-cols-3 gap-4">
                  {group.keys.map((key) => {
                    const channel = key.replace(/^(email|push|sms).*/, "$1");
                    return (
                      <div key={key} className="flex items-center justify-between">
                        <Label className="text-xs capitalize">{channel}</Label>
                        <Switch
                          checked={notificationPreferences[key]}
                          onCheckedChange={(checked) => updateNotificationPreferences({ [key]: checked })}
                        />
                      </div>
                    );
                  })}
                </div>
                <Separator className="mt-4" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Acme Protect — Overdraft Protection */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Acme Protect</CardTitle>
            <Badge variant="default">Active</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Overdraft protection keeps your account safe from negative balances.
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Overdraft Protection</p>
              <p className="text-[10px] text-muted-foreground/50">Included with your account — $4.99/mo</p>
            </div>
            <Switch
              checked={protectEnabled}
              onCheckedChange={(checked) => {
                if (!checked) {
                  setShowCancelProtect(true);
                } else {
                  setProtectEnabled(true);
                }
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Cancel Protection Confirmation */}
      <Dialog open={showCancelProtect} onOpenChange={setShowCancelProtect}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Overdraft Protection?</DialogTitle>
            <DialogDescription>
              Without Acme Protect, your account could go negative and you may incur overdraft fees up to $35 per transaction. Are you sure you want to remove this protection?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-col gap-2">
            <Button onClick={() => setShowCancelProtect(false)}>Keep Protection</Button>
            <button
              onClick={() => { setProtectEnabled(false); setShowCancelProtect(false); toast.info("Protection removed."); }}
              className="text-[11px] text-muted-foreground/40 underline hover:text-muted-foreground/60"
            >
              Cancel anyway
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Password</p>
              <p className="text-xs text-muted-foreground">Last changed 30 days ago</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast.info("Password change not available in demo.")}>
              Change
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add extra security to your account</p>
            </div>
            <Switch onCheckedChange={() => toast.info("2FA not available in demo.")} />
          </div>
        </CardContent>
      </Card>

      {/* Add Payment Method Dialog */}
      <Dialog open={addMethodOpen} onOpenChange={setAddMethodOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Payment Method</DialogTitle>
            <DialogDescription>Connect a new bank account or debit card.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Account Name</Label>
              <Input placeholder="e.g. My Bank Account" />
            </div>
            <div className="space-y-2">
              <Label>Routing Number</Label>
              <Input placeholder="123456789" />
            </div>
            <div className="space-y-2">
              <Label>Account Number</Label>
              <Input placeholder="9876543210" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddMethodOpen(false)}>Cancel</Button>
            <Button onClick={() => { setAddMethodOpen(false); toast.info("Payment method feature not available in demo."); }}>
              Connect
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
