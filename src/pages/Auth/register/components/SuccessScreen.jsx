import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import BrandLogo from "@/components/common/BrandLogo";

export const RegistrationSuccess = ({ onNavigate }) => (
  <div className="min-h-dvh flex items-center justify-center bg-background p-4">
    <Card className="w-full max-w-md rounded-3xl border shadow-lg text-center p-4">
      <CardHeader className="space-y-3">
        <div className="flex justify-center mb-2">
          <BrandLogo />
        </div>
        <div className="mx-auto size-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <CheckCircle2 className="size-8" />
        </div>
        <CardTitle className="font-display text-2xl font-extrabold">
          Account Created!
        </CardTitle>
        <CardDescription className="text-sm">
          Your Cyber Study account is ready. Sign in now to start exploring
          courses and tracking your progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onNavigate} size="lg" className="w-full rounded-xl">
          Continue to Sign In
          <ArrowRight className="size-4" />
        </Button>
      </CardContent>
    </Card>
  </div>
);
