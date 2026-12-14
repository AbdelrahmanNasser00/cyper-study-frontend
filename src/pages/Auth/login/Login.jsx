import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { yupResolver } from "@hookform/resolvers/yup";
import { ArrowLeft, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { loginSchema } from "@/utils/validationSchemas/loginSchema";
import { useLoginMutation } from "@/services/authApi";
import { handleApiError } from "@/utils/errorHandler";
import { IconField } from "@/components/common/IconField";
import { SocialLoginButtons } from "@/components/common/SocialLoginButtons";
import { loginSuccess } from "@/store/Slices/authSlice";
import BrandLogo from "@/components/common/BrandLogo";
import ThemeToggle from "@/components/common/ThemeToggle";

const Login = () => {
  const [rememberMe, setRememberMe] = useState(true);
  const [generalError, setGeneralError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [loginMutation, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const redirectTo = location.state?.from?.pathname || "/";

  const onSubmit = useCallback(
    async (formData) => {
      try {
        setGeneralError("");
        const loginResponse = await loginMutation(formData).unwrap();
        dispatch(loginSuccess({ token: loginResponse.token, rememberMe }));
        toast.success("Welcome back to Cyber Study!");
        navigate(redirectTo, { replace: true });
      } catch (error) {
        const message = handleApiError(error, setError, loginSchema);
        if (message) setGeneralError(message);
      }
    },
    [loginMutation, setError, dispatch, navigate, rememberMe, redirectTo]
  );

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-12 bg-background">
      {/* Left Brand Showcase (Desktop) */}
      <div className="hidden lg:flex lg:col-span-5 bg-hero-mesh text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="relative z-10">
          <BrandLogo lightText size="lg" />
        </div>

        <div className="relative z-10 space-y-5 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-cyan-200">
            <Sparkles className="size-3.5 text-amber-400" />
            Learn Without Limits
          </span>
          <h1 className="font-display font-extrabold text-3xl xl:text-4xl leading-tight">
            Pick Up Right Where You Left Off
          </h1>
          <p className="text-slate-200/85 text-sm xl:text-base leading-relaxed">
            Access your enrolled courses, track lesson completions, earn
            verified certificates, or manage your Instructor Studio.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-2.5 text-xs text-slate-300">
          <ShieldCheck className="size-4 text-cyan-400" />
          <span>Encrypted session authentication &amp; synced progress</span>
        </div>
      </div>

      {/* Right Auth Card */}
      <div className="lg:col-span-7 flex flex-col min-h-dvh">
        <div className="flex items-center justify-between p-4 sm:p-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <BrandLogo />
            </div>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <Card className="w-full max-w-md rounded-3xl border border-border/80 shadow-lg">
            <CardHeader className="space-y-1.5 text-center pb-2">
              <CardTitle className="font-display text-2xl sm:text-3xl font-extrabold">
                Welcome back
              </CardTitle>
              <CardDescription>
                Sign in with your email and password to continue
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-4">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {generalError && (
                  <Alert variant="destructive">
                    <AlertDescription>{generalError}</AlertDescription>
                  </Alert>
                )}

                <IconField
                  icon={Mail}
                  type="email"
                  id="email"
                  label="Email"
                  placeholder="you@example.com"
                  register={register}
                  error={errors.email}
                />

                <IconField
                  icon={Lock}
                  type="password"
                  id="password"
                  label="Password"
                  placeholder="Enter your password"
                  register={register}
                  error={errors.password}
                />

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember-me"
                      checked={rememberMe}
                      onCheckedChange={(checked) =>
                        setRememberMe(Boolean(checked))
                      }
                    />
                    <label
                      htmlFor="remember-me"
                      className="text-sm font-medium leading-none cursor-pointer select-none"
                    >
                      Remember me
                    </label>
                  </div>

                  <Link
                    to="/contact"
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Need help signing in?
                  </Link>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl mt-2"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>

              <SocialLoginButtons isLoading={isLoading} />
            </CardContent>

            <CardFooter className="justify-center border-t pt-5">
              <p className="text-sm text-muted-foreground">
                Don&apos;t have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-primary hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
