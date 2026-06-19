"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/stores/i18n-store";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onLogin: () => void;
  onRegister: () => void;
}

export function Navbar({ onLogin, onRegister }: NavbarProps) {
  const { t, locale, toggleLocale } = useI18n();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.universities, href: "#universities" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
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
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative h-11 w-11 rounded-xl overflow-hidden shadow-premium ring-1 ring-brand/10">
              <img
                src="/logo.png"
                alt="Study Next Malaysia"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-base sm:text-lg text-foreground">
                {t.brandName}
              </span>
              <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
                {t.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-brand hover:bg-brand/5 rounded-md transition-all"
              >
                {item.label}
              </a>
            ))}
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
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden mt-4"
            >
              <div className="glass rounded-xl p-2 flex flex-col gap-1 shadow-premium">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium text-foreground/80 hover:text-brand hover:bg-brand/5 rounded-md transition-all"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="h-px bg-border my-1" />
                <button
                  onClick={() => {
                    toggleLocale();
                  }}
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
