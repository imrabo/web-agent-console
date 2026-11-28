import * as React from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { authService } from "@/features/auth/services/authService";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name, setName] = React.useState("");
  const [registerEmail, setRegisterEmail] = React.useState("");
  const [registerPassword, setRegisterPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [verificationEmail, setVerificationEmail] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [verificationPending, setVerificationPending] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault(); setBusy(true);
    try { await login(email, password); toast.success("Signed in"); navigate("/chat", { replace: true }); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Login failed"); }
    finally { setBusy(false); }
  }

  async function handleRegister(event: React.FormEvent) {
    event.preventDefault();
    if (registerPassword !== confirmPassword) { toast.error("Passwords do not match"); return; }
    setBusy(true);
    try {
      await authService.register({ fullName: name, email: registerEmail, mobileNo: "", password: registerPassword, confirmPassword });
      setVerificationEmail(registerEmail); setVerificationPending(true);
      toast.success("Account created. Check your email for the verification code.");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Registration failed"); }
    finally { setBusy(false); }
  }

  async function handleVerify(event: React.FormEvent) {
    event.preventDefault(); setBusy(true);
    try {
      await authService.verifyEmail(verificationEmail, otp);
      setEmail(verificationEmail);
      setVerificationPending(false);
      setOtp("");
      toast.success("Email verified. Sign in to continue.");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Verification failed"); }
    finally { setBusy(false); }
  }

  async function handleResend() {
    setBusy(true);
    try { await authService.resendVerification(verificationEmail); toast.success("If verification is required, a new code has been sent."); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not resend code"); }
    finally { setBusy(false); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to Imrabo</CardTitle>
          <CardDescription>{verificationPending ? "Verify your email address" : "Sign in or create an account"}</CardDescription>
        </CardHeader>
        <CardContent>
          {verificationPending ? (
            <form onSubmit={handleVerify} className="mt-5 flex flex-col gap-4">
              <p className="text-sm text-muted-foreground">Enter the six-digit code sent to {verificationEmail}.</p>
              <Label htmlFor="verification-otp">Email verification code</Label>
              <Input id="verification-otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))} required />
              <Button disabled={busy || otp.length !== 6}>{busy ? "Verifying…" : "Verify email"}</Button>
              <Button type="button" variant="outline" disabled={busy} onClick={handleResend}>Resend code</Button>
              <Button type="button" variant="ghost" disabled={busy} onClick={() => setVerificationPending(false)}>Back</Button>
            </form>
          ) : (
            <Tabs defaultValue={searchParams.get("mode") === "register" ? "register" : "login"}>
              <TabsList className="grid w-full grid-cols-2"><TabsTrigger value="login">Login</TabsTrigger><TabsTrigger value="register">Register</TabsTrigger></TabsList>
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="mt-5 flex flex-col gap-4">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" value={email} onChange={event => setEmail(event.target.value)} required />
                  <Label htmlFor="login-password">Password</Label>
                  <Input id="login-password" type="password" value={password} onChange={event => setPassword(event.target.value)} minLength={8} required />
                  <div className="flex justify-end"><Link to="/forgot-password" className="text-sm underline">Forgot password?</Link></div>
                  <Button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
                </form>
              </TabsContent>
              <TabsContent value="register">
                <form onSubmit={handleRegister} className="mt-5 flex flex-col gap-4">
                  <Label htmlFor="register-name">Name</Label>
                  <Input id="register-name" value={name} onChange={event => setName(event.target.value)} minLength={3} required />
                  <Label htmlFor="register-email">Email</Label>
                  <Input id="register-email" type="email" value={registerEmail} onChange={event => setRegisterEmail(event.target.value)} required />
                  <Label htmlFor="register-password">Password</Label>
                  <Input id="register-password" type="password" minLength={8} value={registerPassword} onChange={event => setRegisterPassword(event.target.value)} required />
                  <Label htmlFor="confirm-password">Confirm password</Label>
                  <Input id="confirm-password" type="password" minLength={8} value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required />
                  <Button disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
                </form>
              </TabsContent>
            </Tabs>
          )}
          <div className="mt-4 text-center"><Link to="/chat" className="text-sm text-muted-foreground underline">Continue to workspace</Link></div>
        </CardContent>
      </Card>
    </div>
  );
}
