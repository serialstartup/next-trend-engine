import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";

function LoginSkeleton() {
  return (
    <div className="w-full max-w-sm mx-auto space-y-4 animate-pulse">
      <div className="h-8 bg-muted rounded w-2/3 mx-auto" />
      <div className="h-4 bg-muted rounded w-1/2 mx-auto" />
      <div className="h-10 bg-muted rounded" />
      <div className="h-10 bg-muted rounded" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginSkeleton />}>
      <LoginForm />
    </Suspense>
  );
}
