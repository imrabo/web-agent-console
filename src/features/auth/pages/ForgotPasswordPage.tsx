import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Password recovery unavailable</CardTitle>
          <CardDescription>The connected backend OpenAPI contract does not currently provide forgot-password or reset-password endpoints.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">Use the registered account password to sign in. Password recovery can be enabled after the backend publishes its recovery endpoints.</p>
          <Link to="/login" className="text-sm underline">Return to sign in</Link>
        </CardContent>
      </Card>
    </div>
  );
}
