import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLuhStore } from "../store/useLuhStore";
import { Button } from "../components/ui/Button";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";

type AuthStep = "email" | "otp" | "profile" | "success";

export function Login() {
  const navigate = useNavigate();
  const { profile, updateProfile } = useLuhStore();
  const [step, setStep] = useState<AuthStep>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (profile.isAuthenticated) {
      navigate("/");
    }
  }, [profile.isAuthenticated, navigate]);

  const handleSendOtp = async () => {
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate OTP generation and email sending
    // In production, this would call your backend API
    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(mockOtp);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log(`OTP sent to ${email}: ${mockOtp}`); // For demo purposes
    alert(`Demo OTP: ${mockOtp}`); // Remove in production

    setIsLoading(false);
    setStep("otp");
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate OTP verification
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (otp !== generatedOtp) {
      setError("Invalid OTP. Please try again.");
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
    setStep("profile");
  };

  const handleCompleteProfile = async () => {
    if (!name || name.trim().length < 2) {
      setError("Please enter your name");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate profile creation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Update profile with user data
    updateProfile({
      name: name.trim(),
      email,
      isAuthenticated: true,
    });

    setIsLoading(false);
    setStep("success");

    // Redirect after success animation
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  const handleResendOtp = async () => {
    setIsLoading(true);
    setError("");

    const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(mockOtp);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log(`OTP resent to ${email}: ${mockOtp}`);
    alert(`New Demo OTP: ${mockOtp}`); // Remove in production

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pearl via-ivory to-champagne/20 px-4 pb-12 pt-28">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute top-1/2 -left-40 w-80 h-80 bg-champagne/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute -bottom-40 right-1/4 w-80 h-80 bg-gold/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark text-white mb-4 shadow-lg shadow-gold/30">
            <span className="font-serif text-3xl font-bold">L</span>
          </div>
          <h1 className="font-serif text-4xl text-ink mb-2">Luh Style</h1>
          <p className="text-charcoal/70 text-sm">See. Find. Stitch.</p>
        </div>

        {/* Auth Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-gold/10 border border-line p-8 animate-scale-in">
          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {["email", "otp", "profile"].map((s, idx) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    step === s
                      ? "bg-gold text-white scale-110"
                      : ["email", "otp", "profile"].indexOf(step) > idx
                        ? "bg-gold/20 text-gold"
                        : "bg-champagne/30 text-charcoal/50"
                  }`}
                >
                  {["email", "otp", "profile"].indexOf(step) > idx ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    idx + 1
                  )}
                </div>
                {idx < 2 && (
                  <div
                    className={`w-12 h-1 rounded-full transition-all duration-300 ${
                      ["email", "otp", "profile"].indexOf(step) > idx
                        ? "bg-gold"
                        : "bg-champagne/30"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm animate-fade-in">
              {error}
            </div>
          )}

          {/* Step 1: Email Input */}
          {step === "email" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="font-serif text-2xl text-ink mb-2">
                  Welcome to Luh Style
                </h2>
                <p className="text-charcoal/70 text-sm">
                  Enter your email to get started with your fashion journey
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
                    size={18}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendOtp()}
                    placeholder="Enter your email address"
                    className="input-modern w-full pl-12 pr-4 h-12"
                    disabled={isLoading}
                  />
                </div>

                <Button
                  onClick={handleSendOtp}
                  disabled={isLoading}
                  className="w-full h-12 btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Continue with Email
                      <ArrowRight size={18} />
                    </>
                  )}
                </Button>
              </div>

              <p className="text-center text-xs text-charcoal/60">
                By continuing, you agree to our Terms of Service and Privacy
                Policy
              </p>
            </div>
          )}

          {/* Step 2: OTP Verification */}
          {step === "otp" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="font-serif text-2xl text-ink mb-2">
                  Verify your email
                </h2>
                <p className="text-charcoal/70 text-sm">
                  We've sent a 6-digit code to{" "}
                  <span className="font-semibold text-ink">{email}</span>
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
                    size={18}
                  />
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleVerifyOtp()}
                    placeholder="Enter 6-digit OTP"
                    className="input-modern w-full pl-12 pr-4 h-12 text-center text-lg tracking-widest"
                    maxLength={6}
                    disabled={isLoading}
                  />
                </div>

                <Button
                  onClick={handleVerifyOtp}
                  disabled={isLoading || otp.length !== 6}
                  className="w-full h-12 btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Verify OTP
                      <ArrowRight size={18} />
                    </>
                  )}
                </Button>

                <button
                  onClick={handleResendOtp}
                  disabled={isLoading}
                  className="w-full text-sm text-gold hover:text-gold-dark transition-colors disabled:opacity-50"
                >
                  Resend OTP
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Complete Profile */}
          {step === "profile" && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="font-serif text-2xl text-ink mb-2">
                  Complete your profile
                </h2>
                <p className="text-charcoal/70 text-sm">
                  Tell us a bit about yourself to personalize your experience
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
                    size={18}
                  />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && handleCompleteProfile()
                    }
                    placeholder="Enter your full name"
                    className="input-modern w-full pl-12 pr-4 h-12"
                    disabled={isLoading}
                  />
                </div>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40"
                    size={18}
                  />
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="input-modern w-full pl-12 pr-4 h-12 bg-champagne/10"
                  />
                </div>

                <Button
                  onClick={handleCompleteProfile}
                  disabled={isLoading}
                  className="w-full h-12 btn-primary"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Complete Setup
                      <ArrowRight size={18} />
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === "success" && (
            <div className="space-y-6 text-center animate-fade-in py-8">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                <CheckCircle2 className="text-green-600" size={48} />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-ink mb-2">
                  Welcome to Luh Style!
                </h2>
                <p className="text-charcoal/70 text-sm">
                  Your account has been created successfully. Redirecting you to
                  the app...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <p
          className="text-center text-xs text-charcoal/60 mt-6 animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Protected by enterprise-grade security
        </p>
      </div>
    </div>
  );
}
