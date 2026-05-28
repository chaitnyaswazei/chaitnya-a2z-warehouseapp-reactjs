import { useState, useEffect } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Eye, EyeOff, Lock, Mail, ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import Logo from "../../imports/Logo";
import { AsyncDataContainer } from "../ui/async-data-container";
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/api';
import { USE_MOCK_DATA } from '../../config/api';

interface LoginPageProps {
  onLoginSuccess: (role: "fulfillment-staff" | "warehouse-manager" | "super-admin") => void;
}

type LoginStep = "credentials" | "2fa" | "forgot-password";

// Mock user credentials for demo mode
const mockUsers = [
  { email: "staff@a2zpos.com", password: "staff123", role: "fulfillment-staff" as const, name: "Fulfillment Staff" },
  { email: "manager@a2zpos.com", password: "manager123", role: "warehouse-manager" as const, name: "Warehouse Manager" },
  { email: "admin@a2zpos.com", password: "admin123", role: "super-admin" as const, name: "Warehouse Admin" }
];

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [pageIsLoading, setPageIsLoading] = useState(true);
  const [pageError, setPageError] = useState<Error | null>(null);
  const { login, verify2FA, isLoading: authLoading, getAppRole } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => setPageIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [step, setStep] = useState<LoginStep>("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [pendingUserEmail, setPendingUserEmail] = useState<string>("");

  const handleCredentialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Missing Information", {
        description: "Please enter both email and password."
      });
      return;
    }

    setIsLoading(true);

    try {
      if (USE_MOCK_DATA) {
        // Use mock authentication
        const user = mockUsers.find(u => u.email === email && u.password === password);

        if (user) {
          toast.success("Credentials Verified", {
            description: "Please enter the verification code sent to your device."
          });
          setPendingUserEmail(email);
          setStep("2fa");
        } else {
          toast.error("Invalid Credentials", {
            description: "The email or password you entered is incorrect."
          });
        }
      } else {
        // Use real API authentication
        const result = await login({ username: email, password });

        if (result.requires2FA) {
          toast.success("Credentials Verified", {
            description: "Please enter the verification code sent to your device."
          });
          setPendingUserEmail(email);
          setStep("2fa");
        } else {
          // Login successful without 2FA
          toast.success("Login Successful", {
            description: "Welcome back!"
          });
          onLoginSuccess(getAppRole());
        }
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "An error occurred during login.";
      toast.error("Login Failed", {
        description: message
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handle2FASubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (otp.length !== 6) {
      toast.error("Invalid Code", {
        description: "Please enter the complete 6-digit verification code."
      });
      return;
    }

    setIsLoading(true);

    try {
      if (USE_MOCK_DATA) {
        // Mock 2FA validation
        if (otp === "123456") {
          const user = mockUsers.find(u => u.email === pendingUserEmail);

          if (user) {
            toast.success("Login Successful", {
              description: `Welcome back! Logging in as ${user.name}.`
            });
            onLoginSuccess(user.role);
          }
        } else {
          toast.error("Invalid Code", {
            description: "The verification code you entered is incorrect."
          });
        }
      } else {
        // Use real API 2FA verification
        await verify2FA(otp);

        toast.success("Login Successful", {
          description: "Welcome back!"
        });
        onLoginSuccess(getAppRole());
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Invalid verification code.";
      toast.error("Verification Failed", {
        description: message
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!resetEmail) {
      toast.error("Email Required", {
        description: "Please enter your email address."
      });
      return;
    }

    setIsLoading(true);

    try {
      if (!USE_MOCK_DATA) {
        await authService.requestPasswordReset(resetEmail);
      }

      setResetSent(true);
      toast.success("Reset Link Sent", {
        description: "Check your email for password reset instructions."
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to send reset email.";
      toast.error("Request Failed", {
        description: message
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    setStep("credentials");
    setResetSent(false);
    setResetEmail("");
    setOtp("");
    setPendingUserEmail("");
  };

  const resend2FA = () => {
    toast.success("Code Resent", {
      description: "A new verification code has been sent to your device."
    });
  };

  return (
    <AsyncDataContainer isLoading={pageIsLoading} error={pageError}>
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="w-32 h-12">
              <Logo />
            </div>
          </div>
          <h1 className="text-foreground mb-2">A2Z POS Warehouse Management</h1>
          <p className="text-sm text-muted-foreground">
            {step === "credentials" && "Sign in to your account"}
            {step === "2fa" && "Two-Factor Authentication"}
            {step === "forgot-password" && "Reset Your Password"}
          </p>
        </div>

        <Card className="shadow-lg border-gray-200">
          {/* Credentials Step */}
          {step === "credentials" && (
            <>
              <CardContent className="pt-8">
                <form onSubmit={handleCredentialSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10"
                        autoComplete="email"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 pr-10"
                        autoComplete="current-password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-muted-foreground"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => setStep("forgot-password")}
                      className="text-sm text-[#747ED1] hover:text-[#4B36BF] transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                    disabled={isLoading || authLoading}
                  >
                    {isLoading || authLoading ? "Signing In..." : "Sign In"}
                  </Button>

                  {/* Demo Credentials - Only show in mock mode */}
                  {USE_MOCK_DATA && (
                    <div className="mt-6 p-4 bg-transparent dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <p className="text-xs text-blue-800 dark:text-blue-400 mb-2">Demo Credentials:</p>
                      <div className="space-y-1 text-xs text-blue-700">
                        <p>• staff@a2zpos.com / staff123</p>
                        <p>• manager@a2zpos.com / manager123</p>
                        <p>• admin@a2zpos.com / admin123</p>
                        <p className="mt-2 text-blue-600">2FA Code: 123456</p>
                      </div>
                    </div>
                  )}
                </form>
              </CardContent>
            </>
          )}

          {/* Two-Factor Authentication Step */}
          {step === "2fa" && (
            <>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <button
                    onClick={handleBackToLogin}
                    className="text-muted-foreground hover:text-muted-foreground transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <CardTitle>Verify Your Identity</CardTitle>
                </div>
                <CardDescription>
                  Enter the 6-digit code sent to your registered device
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handle2FASubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-center block">Verification Code</Label>
                    <div className="flex justify-center">
                      <InputOTP
                        maxLength={6}
                        value={otp}
                        onChange={setOtp}
                      >
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                    disabled={isLoading || authLoading || otp.length !== 6}
                  >
                    {isLoading || authLoading ? "Verifying..." : "Verify & Sign In"}
                  </Button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={resend2FA}
                      className="text-sm text-[#747ED1] hover:text-[#4B36BF] transition-colors"
                    >
                      Didn't receive code? Resend
                    </button>
                  </div>

                  {/* Demo hint in mock mode */}
                  {USE_MOCK_DATA && (
                    <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <p className="text-xs text-blue-600 dark:text-blue-400 text-center">
                        Demo 2FA Code: 123456
                      </p>
                    </div>
                  )}
                </form>
              </CardContent>
            </>
          )}

          {/* Forgot Password Step */}
          {step === "forgot-password" && (
            <>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <button
                    onClick={handleBackToLogin}
                    className="text-muted-foreground hover:text-muted-foreground transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <CardTitle>Reset Password</CardTitle>
                </div>
                <CardDescription>
                  {resetSent
                    ? "Check your email for reset instructions"
                    : "Enter your email to receive a password reset link"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!resetSent ? (
                  <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="reset-email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="reset-email"
                          type="email"
                          placeholder="you@company.com"
                          value={resetEmail}
                          onChange={(e) => setResetEmail(e.target.value)}
                          className="pl-10"
                          autoComplete="email"
                          autoFocus
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-[#568EF5] to-[#4B36BF] text-white hover:opacity-90"
                      disabled={isLoading}
                    >
                      {isLoading ? "Sending..." : "Send Reset Link"}
                    </Button>
                  </form>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="flex items-center justify-center">
                      <div className="w-16 h-16 bg-transparent dark:bg-green-950/30 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                    </div>
                    <div>
                      <p className="text-foreground mb-2">Email Sent!</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        We've sent password reset instructions to {resetEmail}
                      </p>
                    </div>
                    <Button
                      onClick={handleBackToLogin}
                      variant="outline"
                      className="w-full"
                    >
                      Back to Sign In
                    </Button>
                  </div>
                )}
              </CardContent>
            </>
          )}
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-muted-foreground">
          <p>© 2025 A2Z POS. All rights reserved.</p>
        </div>
      </div>
    </div>
    </AsyncDataContainer>
  );
}
