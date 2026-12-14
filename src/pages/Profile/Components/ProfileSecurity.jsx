import { useState } from "react";
import { toast } from "sonner";
import { KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdatePasswordMutation } from "@/services/profileApi";

function ProfileSecurity() {
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [updatePassword, { isLoading }] = useUpdatePasswordMutation();

  function validateForm() {
    const newErrors = {};

    if (!password) {
      newErrors.password = "Current password is required.";
    }
    if (!newPassword) {
      newErrors.newPassword = "New password is required.";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "New password must be at least 6 characters.";
    } else if (newPassword === password) {
      newErrors.newPassword =
        "New password must be different from your current password.";
    }
    if (!confirmNewPassword) {
      newErrors.confirmNewPassword = "Please confirm your new password.";
    } else if (newPassword !== confirmNewPassword) {
      newErrors.confirmNewPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await updatePassword({
        currentPassword: password,
        newPassword,
      }).unwrap();
      toast.success("Password updated successfully");
      setPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setErrors({});
    } catch (error) {
      toast.error(
        error?.data?.message ||
          "Failed to update password. Please verify your current password."
      );
    }
  }

  return (
    <div className="rounded-3xl border bg-card p-6 sm:p-8 shadow-2xs space-y-6">
      <div className="pb-5 border-b flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl sm:text-2xl">
            Password &amp; Security
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Keep your account protected with a strong, unique password.
          </p>
        </div>
        <span className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <ShieldCheck className="size-5" />
        </span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 max-w-lg">
        <div className="space-y-2">
          <Label htmlFor="current-password">Current Password</Label>
          <Input
            id="current-password"
            type="password"
            placeholder="Enter your current password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-11 rounded-xl bg-background"
          />
          {errors.password && (
            <p className="text-xs font-medium text-destructive">
              {errors.password}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="new-password">New Password</Label>
          <Input
            id="new-password"
            type="password"
            placeholder="At least 6 characters"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="h-11 rounded-xl bg-background"
          />
          {errors.newPassword && (
            <p className="text-xs font-medium text-destructive">
              {errors.newPassword}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm-password">Confirm New Password</Label>
          <Input
            id="confirm-password"
            type="password"
            placeholder="Repeat your new password"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            className="h-11 rounded-xl bg-background"
          />
          {errors.confirmNewPassword && (
            <p className="text-xs font-medium text-destructive">
              {errors.confirmNewPassword}
            </p>
          )}
        </div>

        <Button type="submit" disabled={isLoading} className="rounded-xl">
          <KeyRound className="size-4" />
          {isLoading ? "Updating Password..." : "Update Password"}
        </Button>
      </form>
    </div>
  );
}

export default ProfileSecurity;
