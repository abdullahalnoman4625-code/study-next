"use client";

import * as React from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import {
  GraduationCap,
  Plane,
  Award,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  Users,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/stores/i18n-store";
import { AnimatedCounter } from "@/components/site/animated-counter";
import { MagneticButton } from "@/components/site/magnetic-button";

interface HeroProps {
  onCtaPrimary: () => void;
  onCtaSecondary: () => void;
}

// Premium ease curve used across all hero animations
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ onCtaPrimary, onCtaSecondary }: HeroProps) {
  const { t } = useI18n();

  // Whole-page scroll progress (avoids framer-motion target ref warning).
  // We map this to hero parallax effects — when the page scrolls past the
  // hero (approx 800px tall), the blobs and content shift gently.
  const { scrollY } = useScroll();
  const [scrollProgress, setScrollProgress] = React.useState(0);
  useMotionValueEvent(scrollY, "change", (y) => {
    // 0 → 1 as user scrolls the first 800px (hero height)
    setScrollProgress(Math.min(1, Math.max(0, y / 800)));
  });

  const blobY1 = scrollProgress * 120;
  const blobY2 = -scrollProgress * 120;
  // Gentle parallax: content drifts up slightly as you scroll past hero.
  // Opacity fades only in the LAST 30% of hero scroll (keeps content crisp
  // while in view, fades only when leaving viewport). No blur filter —
  // blur caused the "sometimes blurry" issue the user reported.
  const contentY = scrollProgress * 40;
  const contentOpacity = scrollProgress < 0.7 ? 1 : 1 - (scrollProgress - 0.7) / 0.3;

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-mesh-premium"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 pattern-grid opacity-40" />
      <motion.div
        animate={{ y: blobY1 }}
        transition={{ ease: "linear", duration: 0.1 }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-brand/10 rounded-full blur-3xl animate-float"
      />
      <motion.div
        animate={{ y: blobY2 }}
        transition={{ ease: "linear", duration: 0.1 }}
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float"
      />

      <motion.div
        animate={{ y: contentY, opacity: contentOpacity }}
        transition={{ ease: "linear", duration: 0.1 }}
        className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative"
      >
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand/20 text-sm font-medium"
            >
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                className="inline-flex"
              >
                <Sparkles className="h-4 w-4 text-brand" />
              </motion.span>
              <span className="text-foreground/80">{t.hero.badge}</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight"
              >
                <span className="block text-foreground">{t.hero.title}</span>
                <span className="block text-gradient-brand">{t.hero.titleHighlight}</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
                className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed"
              >
                {t.hero.subtitle}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <MagneticButton>
                <Button
                  size="lg"
                  onClick={onCtaPrimary}
                  className="bg-gradient-brand hover:shadow-brand-glow text-white font-semibold text-base h-12 px-8 group"
                >
                  {t.hero.ctaPrimary}
                  <motion.span
                    className="ml-2 inline-flex"
                    initial={false}
                    animate={{ x: 0 }}
                    whileHover={{ x: 4 }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </Button>
              </MagneticButton>
              <MagneticButton strength={0.2}>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={onCtaSecondary}
                  className="border-brand/30 text-brand hover:bg-brand/5 font-semibold text-base h-12 px-8"
                >
                  {t.hero.ctaSecondary}
                </Button>
              </MagneticButton>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              {[
                { icon: ShieldCheck, label: "PDPA Compliant" },
                { icon: Clock, label: "24h Response" },
                { icon: Users, label: "500+ Students" },
              ].map((b, i) => (
                <motion.div
                  key={b.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <b.icon className="h-4 w-4 text-brand" />
                  <span>{b.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            <motion.div
              // gentle 3D tilt on mouse move
              whileHover={{ rotateY: 4, rotateX: -4 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className="relative aspect-square max-w-md mx-auto"
            >
              {/* Main card */}
              <Card className="absolute inset-0 glass border-brand/20 shadow-premium-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-gold/5" />
                <div className="relative p-8 h-full flex flex-col justify-between">
                  {/* Top: Logo & Title */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                        className="h-16 w-16 rounded-2xl overflow-hidden ring-2 ring-brand/20 shadow-premium"
                      >
                        <img src="/logo.png" alt="Logo" className="h-full w-full object-cover" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex items-center gap-1 px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-bold"
                      >
                        <Trophy className="h-3 w-3" />
                        PREMIUM
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.75 }}
                    >
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        Study in Malaysia
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        Top-ranked universities await you
                      </p>
                    </motion.div>
                  </div>

                  {/* Middle: Stats grid with animated counters */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Visa Success", value: 96, suffix: "%", icon: ShieldCheck },
                      { label: "Partner Unis", value: 50, suffix: "+", icon: GraduationCap },
                      { label: "Avg. Rating", value: 4.9, suffix: "★", decimals: 1, icon: Award },
                      { label: "Students", value: 500, suffix: "+", icon: Users },
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        className="glass rounded-xl p-3 border border-brand/10"
                      >
                        <stat.icon className="h-4 w-4 text-brand mb-1.5" />
                        <div className="text-xl font-bold text-foreground">
                          <AnimatedCounter
                            value={stat.value}
                            suffix={stat.suffix}
                            decimals={stat.decimals ?? 0}
                            duration={2}
                          />
                        </div>
                        <div className="text-[10px] text-muted-foreground">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Bottom: Featured unis */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="space-y-2"
                  >
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Featured Universities
                    </div>
                    <div className="space-y-1.5">
                      {["University of Malaya", "Taylor's University", "UTM"].map((uni, i) => (
                        <motion.div
                          key={uni}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 1.3 + i * 0.1 }}
                          className="flex items-center gap-2 text-xs"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
                          <span className="text-foreground/80">{uni}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </Card>

              {/* Floating accent */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-premium-lg border border-gold/20"
              >
                <Plane className="h-6 w-6 text-brand" />
              </motion.div>
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-premium-lg border border-brand/20"
              >
                <GraduationCap className="h-6 w-6 text-gold" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats bar with animated counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
          className="mt-16 lg:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            { label: t.hero.stats.students, value: 500, suffix: "+" },
            { label: t.hero.stats.rating, value: 4.9, suffix: "★", decimals: 1 },
            { label: t.hero.stats.universities, value: 50, suffix: "+" },
            { label: t.hero.stats.visaSuccess, value: 96, suffix: "%" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="text-center lg:text-left"
            >
              <div className="text-3xl lg:text-4xl font-display font-bold text-gradient-brand">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </div>
              <div className="text-xs lg:text-sm text-muted-foreground font-medium mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
