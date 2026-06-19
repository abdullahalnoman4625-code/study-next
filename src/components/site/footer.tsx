"use client";

import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Globe } from "lucide-react";
import { useI18n } from "@/stores/i18n-store";
import { useAuth } from "@/stores/auth-store";

interface FooterProps {
  onLogin?: () => void;
  onRegister?: () => void;
}

export function Footer({ onLogin, onRegister }: FooterProps) {
  const { t, locale, toggleLocale } = useI18n();

  const quickLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.universities, href: "#universities" },
    { label: t.nav.process, href: "#process" },
    { label: t.nav.contact, href: "#contact" },
  ];

  const serviceLinks = [
    "Undergraduate Admissions",
    "Master's Programs",
    "PhD Programs",
    "Visa Assistance",
    "Document Preparation",
    "Scholarship Guidance",
  ];

  return (
    <footer className="bg-gradient-to-br from-foreground via-foreground to-foreground/95 text-background mt-auto relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Main footer */}
        <div className="py-16 grid lg:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl overflow-hidden ring-2 ring-background/20 shadow-premium">
                <img src="/logo.png" alt="Study Next Malaysia" className="h-full w-full object-cover" />
              </div>
              <div>
                <div className="font-display font-bold text-lg">{t.brandName}</div>
                <div className="text-xs text-background/60">{t.tagline}</div>
              </div>
            </div>

            <p className="text-sm text-background/70 leading-relaxed">
              {t.footer.description}
            </p>

            {/* Social */}
            <div className="flex gap-2">
              {[
                { icon: Facebook, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Youtube, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="h-9 w-9 rounded-lg bg-background/10 hover:bg-brand flex items-center justify-center transition-colors"
                  aria-label="Social media"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4 text-background">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 hover:text-brand transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4 text-background">
              {t.footer.services}
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-background/70 hover:text-brand transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider mb-4 text-background">
              {t.footer.contact}
            </h4>
            <div className="space-y-3 text-sm text-background/70">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-brand flex-shrink-0" />
                <span>Level 8, Plot 12, Gulshan Avenue, Gulshan 1, Dhaka 1212, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand flex-shrink-0" />
                <a href="tel:+8801700000000" className="hover:text-brand transition-colors">
                  +880 1700-000000
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand flex-shrink-0" />
                <a href="mailto:info@studynextmalaysia.com" className="hover:text-brand transition-colors">
                  info@studynextmalaysia.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand flex-shrink-0" />
                <button onClick={toggleLocale} className="hover:text-brand transition-colors">
                  {locale === "en" ? "বাংলা ভার্সন" : "English version"}
                </button>
              </div>
            </div>

            {/* Login link */}
            {onLogin && (
              <div className="pt-3">
                <button
                  onClick={onLogin}
                  className="text-xs text-background/50 hover:text-brand transition-colors"
                >
                  {t.nav.login} →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-background/50">
            © {new Date().getFullYear()} {t.brandName}. {t.footer.rights}
          </div>
          <div className="flex items-center gap-6 text-xs text-background/50">
            <a href="#" className="hover:text-brand transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-brand transition-colors">{t.footer.terms}</a>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
