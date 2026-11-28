import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authService } from "@/features/auth/services/authService";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [codeSent, setCodeSent] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  async function requestCode(event?: React.SyntheticEvent) {
    event?.preventDefault(); setBusy(true);
    try { await authService.forgotPassword(email); setCodeSent(true); toast.success("If an account exists, a reset code has been sent."); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not request password reset"); }
    finally { setBusy(false); }
  }

  async function reset(event: React.FormEvent) {
    event.preventDefault();
    if (password !== confirmPassword) { toast.error("Passwords do not match"); return; }
    setBusy(true);
    try {
      await authService.resetPassword(email, otp, password);
      toast.success("Password reset. You can now sign in.");
      navigate("/login", { replace: true });
    } catch (error) { toast.error(error instanceof Error ? error.message : "Password reset failed"); }
    finally { setBusy(false); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Password recovery</CardTitle>
          <CardDescription>{codeSent ? "Enter the code sent to your email and choose a new password." : "We will email you a time-limited password reset code."}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!codeSent ? (
            <form onSubmit={requestCode} className="flex flex-col gap-4">
              <Label htmlFor="recovery-email">Email</Label>
              <Input id="recovery-email" type="email" value={email} onChange={event => setEmail(event.target.value)} required />
              <Button disabled={busy}>{busy ? "Sending…" : "Send reset code"}</Button>
            </form>
          ) : (
            <form onSubmit={reset} className="flex flex-col gap-4">
              <Label htmlFor="recovery-otp">Six-digit code</Label>
              <Input id="recovery-otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} required />
              <Label htmlFor="new-password">New password</Label>
              <Input id="new-password" type="password" minLength={8} value={password} onChange={event => setPassword(event.target.value)} required />
              <Label htmlFor="confirm-new-password">Confirm new password</Label>
              <Input id="confirm-new-password" type="password" minLength={8} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required />
              <Button disabled={busy || otp.length !== 6}>{busy ? "Resetting…" : "Reset password"}</Button>
              <Button type="button" variant="outline" disabled={busy} onClick={requestCode}>Send a new code</Button>
            </form>
          )}
          <Link to="/login" className="block text-sm underline">Return to sign in</Link>
        </CardContent>
      </Card>
    </div>
  );
}
