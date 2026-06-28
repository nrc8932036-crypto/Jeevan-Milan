import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useVerifyEmail } from "@workspace/api-client-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function VerifyEmailPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const verifyMutation = useVerifyEmail();
  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      setStatus("error");
      setErrorMessage("Verification token is missing.");
      return;
    }

    verifyMutation.mutate({ data: { token } }, {
      onSuccess: () => {
        setStatus("success");
      },
      onError: (error) => {
        setStatus("error");
        setErrorMessage(error?.data?.error || "Email verification failed.");
      }
    });
  }, []); // Run once on mount

  return (
    <MainLayout>
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="max-w-md w-full bg-card border border-border p-8 rounded-2xl shadow-sm text-center">
          {status === "verifying" && (
            <div className="flex flex-col items-center">
              <Loader2 className="h-12 w-12 text-primary animate-spin mb-4" />
              <h1 className="text-2xl font-serif font-bold text-foreground mb-2">Verifying Email</h1>
              <p className="text-muted-foreground">Please wait while we verify your email address...</p>
            </div>
          )}
          
          {status === "success" && (
            <div className="flex flex-col items-center">
              <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
              <h1 className="text-2xl font-serif font-bold text-foreground mb-2">Email Verified!</h1>
              <p className="text-muted-foreground mb-8">Your email has been successfully verified. You now have full access to your account.</p>
              <Link href="/dashboard" className="w-full">
                <Button className="w-full h-12 text-base">Go to Dashboard</Button>
              </Link>
            </div>
          )}
          
          {status === "error" && (
            <div className="flex flex-col items-center">
              <XCircle className="h-16 w-16 text-destructive mb-4" />
              <h1 className="text-2xl font-serif font-bold text-foreground mb-2">Verification Failed</h1>
              <p className="text-muted-foreground mb-8">{errorMessage}</p>
              <Link href="/dashboard" className="w-full">
                <Button className="w-full h-12 text-base">Return to Dashboard</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
