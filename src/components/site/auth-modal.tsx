"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { X, Mail, Lock, User, Phone, Eye, EyeOff, Shield, Sparkles, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/stores/auth-store";
import { useI18n } from "@/stores/i18n-store";
import { toast } from "sonner";

interface AuthModalProps {
  mode: "login" | "register";
  onToggleMode: () => void;
  onClose: () => void;
}

export function AuthModal({ mode, onToggleMode, onClose }: AuthModalProps) {
  const { t } = useI18n();
  const { login } = useAuth();
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const data: any = Object.fromEntries(formData);

      // Validation
      const newErrors: Record<string, string> = {};
      if (mode === "register") {
        if (!data.name || data.name.length < 2) newErrors.name = "Name is required";
        if (data.password !== data.confirmPassword) {
          newErrors.confirmPassword = "Passwords do not match";
        }
      }
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setLoading(false);
        return;
      }

      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: mode === "login" ? "login" : "register",
          email: data.email,
          password: data.password,
          name: data.name,
          phone: data.phone,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.error || "Authentication failed");
        setLoading(false);
        return;
      }

      login({
        id: result.user.id,
        email: result.user.email,
        name: result.user.name,
        role: result.user.role,
        phone: result.user.phone,
        avatarUrl: result.user.avatarUrl,
        token: result.token,
      });
      toast.success(
        mode === "login" ? "Welcome back!" : "Account created successfully!",
        {
          description: mode === "login" ? undefined : "Please complete your profile next.",
        }
      );
      onClose();
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md"
      >
        <div className="glass rounded-2xl shadow-premium-lg overflow-hidden">
          {/* Header */}
          <div className="relative bg-gradient-brand p-6 text-white overflow-hidden">
            <div className="absolute inset-0 pattern-grid opacity-20" />
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold">
                  {mode === "login" ? t.auth.loginTitle : t.auth.registerTitle}
                </h2>
                <p className="text-xs text-white/80 mt-0.5">
                  {mode === "login" ? t.auth.loginSubtitle : t.auth.registerSubtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 max-h-[60vh] overflow-y-auto scrollbar-premium">
            <form onSubmit={onSubmit} className="space-y-4">
              {mode === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="name">{t.auth.fullName}</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Rahim Ahmed"
                      className="pl-10 h-11"
                      error={!!errors.name}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">{t.auth.email}</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="pl-10 h-11"
                  />
                </div>
              </div>

              {mode === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="phone">{t.auth.phone}</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="+880 1XXX-XXXXXX"
                      className="pl-10 h-11"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">{t.auth.password}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    className="pl-10 pr-10 h-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {mode === "register" && (
                  <p className="text-[10px] text-muted-foreground">
                    Min 8 chars, 1 uppercase, 1 number, 1 special character
                  </p>
                )}
              </div>

              {mode === "register" && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t.auth.confirmPassword}</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      required
                      placeholder="••••••••"
                      className="pl-10 pr-10 h-11"
                      error={!!errors.confirmPassword}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-destructive">{errors.confirmPassword}</p>
                  )}
                </div>
              )}

              {mode === "login" && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-xs text-brand hover:underline"
                  >
                    {t.auth.forgotPassword}
                  </button>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full bg-gradient-brand hover:shadow-brand-glow text-white font-semibold h-12"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Please wait...
                  </span>
                ) : mode === "login" ? (
                  t.auth.signIn
                ) : (
                  t.auth.signUp
                )}
              </Button>

              {/* Security note */}
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                <Shield className="h-3 w-3 text-brand" />
                <span>Secured with 256-bit encryption</span>
              </div>
            </form>

            {/* Toggle mode */}
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">
                {mode === "login" ? t.auth.noAccount : t.auth.haveAccount}
              </span>{" "}
              <button
                onClick={onToggleMode}
                className="font-semibold text-brand hover:underline"
              >
                {mode === "login" ? t.auth.signUp : t.auth.signIn}
              </button>
            </div>

            {/* Demo credentials hint */}
            {mode === "login" && (
              <div className="mt-4 p-3 rounded-lg bg-brand/5 border border-brand/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-brand mb-1.5">
                  <Sparkles className="h-3 w-3" />
                  Demo Credentials
                </div>
                <div className="text-[11px] text-muted-foreground space-y-0.5">
                  <div>Student: student@demo.com / Student@2026</div>
                  <div>Admin: admin@studynextmalaysia.com / Admin@2026</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
