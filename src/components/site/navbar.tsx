"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/stores/i18n-store";
import { useSmoothScrollTo, useActiveSection } from "@/hooks/use-smooth-scroll";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onLogin: () => void;
  onRegister: () => void;
}

const SECTION_IDS = [
  "home",
  "about",
  "services",
  "universities",
  "process",
  "contact",
] as const;

export function Navbar({ onLogin, onRegister }: NavbarProps) {
  const { t, locale, toggleLocale } = useI18n();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const scrollTo = useSmoothScrollTo();
  const active = useActiveSection([...SECTION_IDS]);

  const navItems = [
    { label: t.nav.home, id: "home" },
    { label: t.nav.about, id: "about" },
    { label: t.nav.services, id: "services" },
    { label: t.nav.universities, id: "universities" },
    { label: t.nav.process, id: "process" },
    { label: t.nav.contact, id: "contact" },
  ];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // initial
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape
  React.useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "glass shadow-premium py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 group"
            aria-label="Go to top"
          >
            <motion.div
              whileHover={{ rotate: -6, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
              className="relative h-11 w-11 rounded-xl overflow-hidden shadow-premium ring-1 ring-brand/10"
            >
              <img
                src="/logo.png"
                alt="Study Next Malaysia"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="flex flex-col leading-tight text-left">
              <span className="font-display font-bold text-base sm:text-lg text-foreground">
                {t.brandName}
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                {t.tagline}
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-brand"
                      : "text-foreground/80 hover:text-brand"
                  )}
                >
                  {item.label}
                  {/* Animated underline */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-brand to-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLocale}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-md hover:bg-brand/5 transition-colors text-sm font-medium text-foreground/80"
              title="Switch language"
            >
              <Globe className="h-4 w-4" />
              {locale === "en" ? "EN" : "বাংলা"}
            </button>

            <Button
              variant="ghost"
              onClick={onLogin}
              className="hidden sm:inline-flex"
            >
              {t.nav.login}
            </Button>

            <Button
              onClick={onRegister}
              className="bg-gradient-brand hover:shadow-brand-glow text-white font-semibold"
            >
              {t.nav.register}
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 hover:bg-brand/5 rounded-md"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden mt-4"
            >
              <div className="glass rounded-xl p-2 flex flex-col gap-1 shadow-premium">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                    onClick={() => {
                      scrollTo(item.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "px-3 py-2.5 text-sm font-medium text-left rounded-md transition-colors",
                      active === item.id
                        ? "text-brand bg-brand/5"
                        : "text-foreground/80 hover:text-brand hover:bg-brand/5"
                    )}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <div className="h-px bg-border my-1" />
                <button
                  onClick={() => toggleLocale()}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-foreground/80 hover:text-brand hover:bg-brand/5 rounded-md transition-all"
                >
                  <Globe className="h-4 w-4" />
                  {locale === "en" ? "বাংলা" : "English"}
                </button>
                <button
                  onClick={() => {
                    onLogin();
                    setMobileOpen(false);
                  }}
                  className="px-3 py-2.5 text-sm font-medium text-foreground/80 hover:text-brand hover:bg-brand/5 rounded-md transition-all text-left"
                >
                  {t.nav.login}
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
