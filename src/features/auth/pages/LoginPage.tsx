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
  const [busy, setBusy] = React.useState(false);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    try {
      await login(email, password);
      toast.success("Signed in");
      navigate("/chat", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed");
    } finally { setBusy(false); }
  }

  async function handleRegister(event: React.FormEvent) {
    event.preventDefault();
    if (registerPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setBusy(true);
    try {
      await authService.register({
        fullName: name,
        email: registerEmail,
        mobileNo: "",
        password: registerPassword,
        confirmPassword,
      });
      await login(registerEmail, registerPassword);
      toast.success("Account created");
      navigate("/chat", { replace: true });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed");
    } finally { setBusy(false); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to Imrabo</CardTitle>
          <CardDescription>Sign in or create an account</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue={searchParams.get("mode") === "register" ? "register" : "login"}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="mt-5 flex flex-col gap-4">
                <Label htmlFor="login-email">Email</Label>
                <Input id="login-email" type="email" value={email} onChange={event => setEmail(event.target.value)} required />
                <Label htmlFor="login-password">Password</Label>
                <Input id="login-password" type="password" value={password} onChange={event => setPassword(event.target.value)} minLength={8} required />
                <Button disabled={busy}>{busy ? "Signing in…" : "Sign in"}</Button>
                <p className="text-xs text-muted-foreground">Password recovery is not currently exposed by the connected backend API.</p>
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
          <div className="mt-4 text-center">
            <Link to="/login" className="text-sm text-muted-foreground underline">Back to sign in</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
