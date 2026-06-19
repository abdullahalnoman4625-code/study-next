"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/stores/auth-store";
import { useI18n } from "@/stores/i18n-store";
import { PublicSite } from "@/components/site/public-site";
import { AuthModal } from "@/components/site/auth-modal";
import { StudentPortal } from "@/components/student/student-portal";
import { AdminPanel } from "@/components/admin/admin-panel";

export default function Home() {
  const { isAuthenticated, user } = useAuth();
  const { t, locale, toggleLocale } = useI18n();
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [authMode, setAuthMode] = React.useState<"login" | "register">("login");
  const [hasMounted, setHasMounted] = React.useState(false);

  React.useEffect(() => {
    setHasMounted(true);
  }, []);

  // SSR-safe render before mount
  if (!hasMounted) {
    return (
      <div className="min-h-screen bg-mesh-premium flex items-center justify-center">
        <div className="animate-pulse">
          <div className="h-12 w-12 rounded-full border-4 border-brand/30 border-t-brand animate-spin" />
        </div>
      </div>
    );
  }

  // Authenticated: show portal based on role
  if (isAuthenticated && user) {
    if (user.role === "ADMIN" || user.role === "CONSULTANT") {
      return <AdminPanel />;
    }
    return <StudentPortal />;
  }

  // Public site
  return (
    <>
      <PublicSite
        onLogin={() => {
          setAuthMode("login");
          setShowAuthModal(true);
        }}
        onRegister={() => {
          setAuthMode("register");
          setShowAuthModal(true);
        }}
      />
      <AnimatePresence>
        {showAuthModal && (
          <AuthModal
            mode={authMode}
            onToggleMode={() =>
              setAuthMode(authMode === "login" ? "register" : "login")
            }
            onClose={() => setShowAuthModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
