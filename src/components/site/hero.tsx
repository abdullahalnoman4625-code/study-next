"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Plane, FileText, Award, BookOpen, Trophy, ArrowRight, Sparkles, ShieldCheck, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/stores/i18n-store";
import { cn } from "@/lib/utils";

export function Hero({ onCtaPrimary, onCtaSecondary }: { onCtaPrimary: () => void; onCtaSecondary: () => void }) {
  const { t } = useI18n();

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-mesh-premium"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pattern-grid opacity-40" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand/20 text-sm font-medium"
            >
              <Sparkles className="h-4 w-4 text-brand" />
              <span className="text-foreground/80">{t.hero.badge}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight">
                <span className="block text-foreground">{t.hero.title}</span>
                <span className="block text-gradient-brand">{t.hero.titleHighlight}</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                {t.hero.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button
                size="lg"
                onClick={onCtaPrimary}
                className="bg-gradient-brand hover:shadow-brand-glow text-white font-semibold text-base h-12 px-8"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onCtaSecondary}
                className="border-brand/30 text-brand hover:bg-brand/5 font-semibold text-base h-12 px-8"
              >
                {t.hero.ctaSecondary}
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-brand" />
                <span>PDPA Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4 text-brand" />
                <span>24h Response</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4 text-brand" />
                <span>500+ Students</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Main card */}
              <Card className="absolute inset-0 glass border-brand/20 shadow-premium-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-gold/5" />
                <div className="relative p-8 h-full flex flex-col justify-between">
                  {/* Top: Logo & Title */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="h-16 w-16 rounded-2xl overflow-hidden ring-2 ring-brand/20 shadow-premium">
                        <img src="/logo.png" alt="Logo" className="h-full w-full object-cover" />
                      </div>
                      <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-bold">
                        <Trophy className="h-3 w-3" />
                        PREMIUM
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-foreground">Study in Malaysia</h3>
                      <p className="text-sm text-muted-foreground mt-1">Top-ranked universities await you</p>
                    </div>
                  </div>

                  {/* Middle: Stats grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Visa Success", value: "96%", icon: ShieldCheck },
                      { label: "Partner Unis", value: "50+", icon: GraduationCap },
                      { label: "Avg. Rating", value: "4.9★", icon: Award },
                      { label: "Students", value: "500+", icon: Users },
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="glass rounded-xl p-3 border border-brand/10"
                      >
                        <stat.icon className="h-4 w-4 text-brand mb-1.5" />
                        <div className="text-xl font-bold text-foreground">{stat.value}</div>
                        <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom: Featured unis */}
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Featured Universities
                    </div>
                    <div className="space-y-1.5">
                      {["University of Malaya", "Taylor's University", "UTM"].map((uni) => (
                        <div key={uni} className="flex items-center gap-2 text-xs">
                          <div className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
                          <span className="text-foreground/80">{uni}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>

              {/* Floating accent */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-premium-lg border border-gold/20"
              >
                <Plane className="h-6 w-6 text-brand" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-premium-lg border border-brand/20"
              >
                <GraduationCap className="h-6 w-6 text-gold" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: t.hero.stats.students, value: "500+" },
            { label: t.hero.stats.rating, value: "4.9★" },
            { label: t.hero.stats.universities, value: "50+" },
            { label: t.hero.stats.visaSuccess, value: "96%" },
          ].map((stat, i) => (
            <div key={i} className="text-center lg:text-left">
              <div className="text-3xl lg:text-4xl font-display font-bold text-gradient-brand">
                {stat.value}
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
