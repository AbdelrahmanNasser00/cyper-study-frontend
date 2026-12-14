import { useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Info,
  Lock,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import { registerSchema } from "@/utils/validationSchemas/registerSchema";
import { useRegisterMutation } from "@/services/authApi";
import { handleApiError } from "@/utils/errorHandler";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { SocialLoginButtons } from "@/components/common/SocialLoginButtons";
import { IconField } from "@/components/common/IconField";
import BrandLogo from "@/components/common/BrandLogo";
import ThemeToggle from "@/components/common/ThemeToggle";
import { PasswordRequirements } from "./components/PasswordRequirments";
import { RegistrationSuccess } from "./components/SuccessScreen";

const Register = () => {
  const navigate = useNavigate();
  const [registerMutation, { isLoading }] = useRegisterMutation();
  const [generalError, setGeneralError] = useState("");
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [showPasswordRequirements, setShowPasswordRequirements] =
    useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "student",
    },
  });

  const onSubmit = useCallback(
    async (data) => {
      try {
        setGeneralError("");
        setRegistrationSuccess(false);

        await registerMutation(data).unwrap();
        setRegistrationSuccess(true);
        reset();
      } catch (error) {
        const message = handleApiError(error, setError, registerSchema);
        setGeneralError(message);
      }
    },
    [registerMutation, reset, setError]
  );

  const handleNavigateToLogin = useCallback(() => {
    navigate("/login");
  }, [navigate]);

  if (registrationSuccess) {
    return <RegistrationSuccess onNavigate={handleNavigateToLogin} />;
  }

  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-12 bg-background">
      {/* Left Brand Showcase */}
      <div className="hidden lg:flex lg:col-span-5 bg-hero-mesh text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none" />
        <div className="relative z-10">
          <BrandLogo lightText size="lg" />
        </div>

        <div className="relative z-10 space-y-5 max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-cyan-200">
            <Sparkles className="size-3.5 text-amber-400" />
            Join 250,000+ Learners &amp; Mentors
          </span>
          <h1 className="font-display font-extrabold text-3xl xl:text-4xl leading-tight">
            Start Your Learning or Teaching Journey Today
          </h1>
          <p className="text-slate-200/85 text-sm xl:text-base leading-relaxed">
            Enroll in industry-grade courses and earn verified certificates as a
            Student, or launch and monetize your own curriculum as an
            Instructor.
          </p>
        </div>

        <p className="relative z-10 text-xs text-slate-300">
          Free account creation · Instant access across all devices
        </p>
      </div>

      {/* Right Registration Form */}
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

        <div className="flex-1 flex items-center justify-center px-4 py-6">
          <Card className="w-full max-w-lg rounded-3xl border border-border/80 shadow-lg">
            <CardHeader className="space-y-1.5 text-center pb-2">
              <CardTitle className="font-display text-2xl sm:text-3xl font-extrabold">
                Create your account
              </CardTitle>
              <CardDescription>
                Choose your account type and enter your details below
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-3">
              <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                {/* Role Selector */}
                <Controller
                  name="role"
                  control={control}
                  render={({ field }) => (
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => field.onChange("student")}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          field.value === "student"
                            ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <BookOpen className="size-4 shrink-0" />
                        <div>
                          <p className="text-xs font-bold leading-tight">
                            Student
                          </p>
                          <p className="text-[11px] opacity-80">
                            Learn &amp; earn certificates
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => field.onChange("instructor")}
                        className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          field.value === "instructor"
                            ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <GraduationCap className="size-4 shrink-0" />
                        <div>
                          <p className="text-xs font-bold leading-tight">
                            Instructor
                          </p>
                          <p className="text-[11px] opacity-80">
                            Create &amp; sell courses
                          </p>
                        </div>
                      </button>
                    </div>
                  )}
                />

                {generalError && (
                  <Alert variant="destructive">
                    <AlertDescription>{generalError}</AlertDescription>
                  </Alert>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <IconField
                    icon={User}
                    type="text"
                    id="firstname"
                    label="First Name"
                    placeholder="First name"
                    register={register}
                    error={errors.firstname}
                  />
                  <IconField
                    icon={User}
                    type="text"
                    id="lastname"
                    label="Last Name"
                    placeholder="Last name"
                    register={register}
                    error={errors.lastname}
                  />
                </div>

                <IconField
                  icon={Mail}
                  type="email"
                  id="email"
                  label="Email"
                  placeholder="you@example.com"
                  register={register}
                  error={errors.email}
                />

                <div>
                  <IconField
                    icon={Lock}
                    type="password"
                    id="password"
                    label="Password"
                    placeholder="At least 6 characters"
                    register={register}
                    error={errors.password}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswordRequirements((prev) => !prev)
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline mt-1.5 cursor-pointer"
                  >
                    <Info className="size-3.5" />
                    {showPasswordRequirements ? "Hide" : "Show"} password
                    guidelines
                  </button>
                  {showPasswordRequirements && <PasswordRequirements />}
                </div>

                <IconField
                  icon={Lock}
                  type="password"
                  id="confirmPassword"
                  label="Confirm Password"
                  placeholder="Repeat your password"
                  register={register}
                  error={errors.confirmPassword}
                />

                <p className="text-xs text-muted-foreground leading-relaxed">
                  By creating an account, you agree to our{" "}
                  <Link
                    to="/terms"
                    className="font-medium text-primary hover:underline"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="font-medium text-primary hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading}
                  className="w-full rounded-xl"
                >
                  {isLoading ? "Creating account..." : "Create Account"}
                </Button>
              </form>

              <SocialLoginButtons isLoading={isLoading} />
            </CardContent>

            <CardFooter className="justify-center border-t pt-5">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-primary hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;
