import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { authService } from "@/features/auth/services/authService";
import { passwordValidator } from "@/lib/validation";

function validateEmail(value: string): string | null {
  const email = value.trim();
  if (!email) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  return null;
}

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [codeSent, setCodeSent] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  async function requestCode(event?: React.SyntheticEvent) {
    event?.preventDefault();
    const emailError = validateEmail(email);
    setErrors(emailError ? { email: emailError } : {});
    if (emailError) {
      toast.error(emailError);
      return;
    }
    setBusy(true);
    try {
      await authService.forgotPassword(email.trim());
      setCodeSent(true);
      toast.success("If an account exists, a reset code has been sent.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not request password reset.");
    } finally {
      setBusy(false);
    }
  }

  async function reset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!/^\d{6}$/.test(otp)) next.otp = "Enter the six-digit code.";
    const result = passwordValidator.safeParse(password);
    if (!result.success) next.password = result.error.issues[0]?.message ?? "Enter a valid password.";
    if (!confirmPassword) next.confirmPassword = "Confirm your password.";
    else if (password !== confirmPassword) next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) {
      toast.error("Check the highlighted fields.");
      return;
    }

    setBusy(true);
    try {
      await authService.resetPassword(email.trim(), otp, password);
      toast.success("Password reset. You can now sign in.");
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Password reset failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Password recovery</CardTitle>
          <CardDescription>
            {codeSent
              ? "Enter the code sent to your email and choose a new password."
              : "We will email you a time-limited password reset code."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!codeSent ? (
            <form noValidate onSubmit={requestCode} className="flex flex-col gap-3">
              <Label htmlFor="recovery-email">Email</Label>
              <Input id="recovery-email" type="email" value={email} aria-invalid={Boolean(errors.email)} onChange={event => { setEmail(event.target.value); setErrors({}); }} />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Send reset code"}</Button>
            </form>
          ) : (
            <form noValidate onSubmit={reset} className="flex flex-col gap-3">
              <Label htmlFor="recovery-otp">Six-digit code</Label>
              <Input id="recovery-otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} aria-invalid={Boolean(errors.otp)} onChange={event => { setOtp(event.target.value.replace(/\D/g, "").slice(0, 6)); setErrors(current => ({ ...current, otp: "" })); }} />
              {errors.otp && <p className="text-sm text-destructive">{errors.otp}</p>}
              <Label htmlFor="new-password">New password</Label>
              <Input id="new-password" type="password" value={password} aria-invalid={Boolean(errors.password)} onChange={event => { setPassword(event.target.value); setErrors(current => ({ ...current, password: "" })); }} />
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
              <p className="text-xs text-muted-foreground">At least 8 characters with uppercase, lowercase, number and special character.</p>
              <Label htmlFor="confirm-new-password">Confirm new password</Label>
              <Input id="confirm-new-password" type="password" value={confirmPassword} aria-invalid={Boolean(errors.confirmPassword)} onChange={event => { setConfirmPassword(event.target.value); setErrors(current => ({ ...current, confirmPassword: "" })); }} />
              {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
              <Button type="submit" disabled={busy}>{busy ? "Resetting…" : "Reset password"}</Button>
              <Button type="button" variant="outline" disabled={busy} onClick={() => requestCode()}>Send a new code</Button>
            </form>
          )}
          <Link to="/login" className="block text-sm underline">Return to sign in</Link>
        </CardContent>
      </Card>
    </div>
  );
}
