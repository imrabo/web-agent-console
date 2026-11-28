import * as React from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { authService } from "@/features/auth/services/authService";
import { ApiError } from "@/lib/api/client";
import { passwordValidator } from "@/lib/validation";

type FormErrors = Record<string, string>;

function validateEmail(value: string): string | null {
  const email = value.trim();
  if (!email) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
  return null;
}

function validatePassword(value: string): string | null {
  const result = passwordValidator.safeParse(value);
  return result.success ? null : (result.error.issues[0]?.message ?? "Enter a valid password.");
}

function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return error.message;
  return error instanceof Error ? error.message : fallback;
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = React.useState(searchParams.get("mode") === "register" ? "register" : "login");

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [registerName, setRegisterName] = React.useState("");
  const [registerEmail, setRegisterEmail] = React.useState("");
  const [registerPassword, setRegisterPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [verificationEmail, setVerificationEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");

  const [verificationPending, setVerificationPending] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});

  const clearError = (field: string) => {
    setErrors(current => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const emailError = validateEmail(email);
    if (emailError) nextErrors.email = emailError;
    if (!password) nextErrors.password = "Password is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Check the highlighted fields.");
      return;
    }

    setBusy(true);
    try {
      await login(email.trim(), password);
      toast.success("Signed in.");
      navigate("/chat", { replace: true });
    } catch (error) {
      toast.error(errorMessage(error, "Login failed."));
    } finally {
      setBusy(false);
    }
  }

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (registerName.trim().length < 3) nextErrors.registerName = "Name must be at least 3 characters.";
    const emailError = validateEmail(registerEmail);
    if (emailError) nextErrors.registerEmail = emailError;
    const passwordError = validatePassword(registerPassword);
    if (passwordError) nextErrors.registerPassword = passwordError;
    if (!confirmPassword) nextErrors.confirmPassword = "Confirm your password.";
    else if (registerPassword !== confirmPassword) nextErrors.confirmPassword = "Passwords do not match.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Check the highlighted fields. Passwords require uppercase, lowercase, a number and a special character.");
      return;
    }

    setBusy(true);
    try {
      await authService.register({
        fullName: registerName.trim(),
        email: registerEmail.trim(),
        mobileNo: "",
        password: registerPassword,
        confirmPassword,
      });
      setVerificationEmail(registerEmail.trim());
      setVerificationPending(true);
      setOtp("");
      toast.success("Account created. Check your email for the verification code.");
    } catch (error) {
      toast.error(errorMessage(error, "Registration failed."));
    } finally {
      setBusy(false);
    }
  }

  async function handleVerify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setErrors({ otp: "Enter the six-digit code." });
      toast.error("Enter the six-digit verification code.");
      return;
    }
    setBusy(true);
    try {
      await authService.verifyEmail(verificationEmail, otp);
      setEmail(verificationEmail);
      setPassword("");
      setVerificationPending(false);
      setOtp("");
      setTab("login");
      toast.success("Email verified. Sign in to continue.");
    } catch (error) {
      toast.error(errorMessage(error, "Verification failed."));
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    if (!verificationEmail) {
      toast.error("The verification email is missing. Please register again.");
      return;
    }
    setBusy(true);
    try {
      await authService.resendVerification(verificationEmail);
      toast.success("If verification is required, a new code has been sent.");
    } catch (error) {
      toast.error(errorMessage(error, "Could not resend the code."));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to Imrabo</CardTitle>
          <CardDescription>
            {verificationPending ? "Verify your email address" : "Sign in or create an account"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {verificationPending ? (
            <form noValidate onSubmit={handleVerify} className="mt-5 flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">
                Enter the six-digit code sent to {verificationEmail}.
              </p>
              <Label htmlFor="verification-otp">Email verification code</Label>
              <Input
                id="verification-otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                aria-invalid={Boolean(errors.otp)}
                aria-describedby={errors.otp ? "verification-otp-error" : undefined}
                onChange={event => {
                  setOtp(event.target.value.replace(/\D/g, "").slice(0, 6));
                  clearError("otp");
                }}
              />
              {errors.otp && <p id="verification-otp-error" className="text-sm text-destructive">{errors.otp}</p>}
              <Button type="submit" disabled={busy}>
                {busy ? "Verifying…" : "Verify email"}
              </Button>
              <Button type="button" variant="outline" disabled={busy} onClick={handleResend}>
                Resend code
              </Button>
              <Button type="button" variant="ghost" disabled={busy} onClick={() => setVerificationPending(false)}>
                Back
              </Button>
            </form>
          ) : (
            <Tabs value={tab} onValueChange={value => { setTab(value); setErrors({}); }}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>
              <TabsContent value="login">
                <form noValidate onSubmit={handleLogin} className="mt-5 flex flex-col gap-3">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" value={email} aria-invalid={Boolean(errors.email)} onChange={event => { setEmail(event.target.value); clearError("email"); }} />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                  <Label htmlFor="login-password">Password</Label>
                  <Input id="login-password" type="password" value={password} aria-invalid={Boolean(errors.password)} onChange={event => { setPassword(event.target.value); clearError("password"); }} />
                  {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                  <div className="flex justify-end">
                    <Link to="/forgot-password" className="text-sm underline">Forgot password?</Link>
                  </div>
                  <Button type="submit" disabled={busy}>
                    {busy ? "Signing in…" : "Sign in"}
                  </Button>
                </form>
              </TabsContent>
              <TabsContent value="register">
                <form noValidate onSubmit={handleRegister} className="mt-5 flex flex-col gap-3">
                  <Label htmlFor="register-name">Name</Label>
                  <Input id="register-name" value={registerName} aria-invalid={Boolean(errors.registerName)} onChange={event => { setRegisterName(event.target.value); clearError("registerName"); }} />
                  {errors.registerName && <p className="text-sm text-destructive">{errors.registerName}</p>}
                  <Label htmlFor="register-email">Email</Label>
                  <Input id="register-email" type="email" value={registerEmail} aria-invalid={Boolean(errors.registerEmail)} onChange={event => { setRegisterEmail(event.target.value); clearError("registerEmail"); }} />
                  {errors.registerEmail && <p className="text-sm text-destructive">{errors.registerEmail}</p>}
                  <Label htmlFor="register-password">Password</Label>
                  <Input id="register-password" type="password" value={registerPassword} aria-invalid={Boolean(errors.registerPassword)} onChange={event => { setRegisterPassword(event.target.value); clearError("registerPassword"); }} />
                  {errors.registerPassword && <p className="text-sm text-destructive">{errors.registerPassword}</p>}
                  <p className="text-xs text-muted-foreground">At least 8 characters with uppercase, lowercase, number and special character.</p>
                  <Label htmlFor="confirm-password">Confirm password</Label>
                  <Input id="confirm-password" type="password" value={confirmPassword} aria-invalid={Boolean(errors.confirmPassword)} onChange={event => { setConfirmPassword(event.target.value); clearError("confirmPassword"); }} />
                  {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
                  <Button type="submit" disabled={busy}>
                    {busy ? "Creating account…" : "Create account"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          )}
          <div className="mt-4 text-center">
            <Link to="/chat" className="text-sm text-muted-foreground underline">Continue to workspace</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
