import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsAdmin } from "@/hooks/useBackend";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Navigate } from "@tanstack/react-router";
import { Lock, UtensilsCrossed } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, login } = useInternetIdentity();
  const { data: isAdmin, isLoading: isAdminLoading } = useIsAdmin();

  const isLoading = isInitializing || (isAuthenticated && isAdminLoading);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <UtensilsCrossed className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <div className="space-y-2 w-48">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/4 mx-auto" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div
          data-ocid="auth.login_prompt"
          className="bg-card border border-border rounded-2xl shadow-warm-md p-8 max-w-sm w-full text-center"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2">
            Admin Access Required
          </h2>
          <p className="text-muted-foreground font-body text-sm mb-6">
            Please login with Internet Identity to access the admin panel.
          </p>
          <Button
            type="button"
            data-ocid="auth.login_button"
            onClick={() => login()}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display transition-smooth"
          >
            Login with Internet Identity
          </Button>
        </div>
      </div>
    );
  }

  if (isAuthenticated && !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div
          data-ocid="auth.unauthorized"
          className="bg-card border border-border rounded-2xl shadow-warm-md p-8 max-w-sm w-full text-center"
        >
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="font-display font-bold text-xl text-foreground mb-2">
            Access Denied
          </h2>
          <p className="text-muted-foreground font-body text-sm mb-6">
            Your account doesn't have admin privileges. Contact the kitchen
            owner to grant access.
          </p>
          <Navigate to="/" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
