"use client";

import { motion } from "framer-motion";
import { Target, Eye, Heart, CheckCircle2, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/stores/i18n-store";
import { TiltCard } from "@/components/site/tilt-card";

const EASE = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-wider">
                <Sparkles className="h-3 w-3" />
                {t.about.badge}
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="block text-foreground">{t.about.title}</span>
                <span className="block text-gradient-brand">{t.about.titleHighlight}</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed text-base lg:text-lg">
                {t.about.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {Object.entries(t.about.features).map(([key, label]) => (
                  <div key={key} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-brand flex-shrink-0" />
                    <span className="text-foreground/80">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Mission & Vision cards */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="group"
            >
              <TiltCard maxTilt={5} depth={10}>
                <Card className="p-8 hover:shadow-premium-lg transition-shadow gradient-border-top overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-brand/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                  <div className="relative space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand-glow">
                        <Target className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-foreground">{t.about.mission}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {t.about.missionText}
                    </p>
                  </div>
                </Card>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
              className="group"
            >
              <TiltCard maxTilt={5} depth={10}>
                <Card className="p-8 hover:shadow-premium-lg transition-shadow gradient-border-top overflow-hidden relative group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gold/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                  <div className="relative space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold-glow">
                        <Eye className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-foreground">{t.about.vision}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {t.about.visionText}
                    </p>
                  </div>
                </Card>
              </TiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
              className="group"
            >
              <TiltCard maxTilt={4} depth={8}>
                <Card className="p-6 bg-gradient-brand text-white overflow-hidden relative">
                  <div className="absolute inset-0 pattern-grid opacity-10" />
                  <div className="relative flex items-start gap-4">
                    <Heart className="h-8 w-8 flex-shrink-0" />
                    <div>
                      <h4 className="font-display text-lg font-bold mb-1">Personalized Approach</h4>
                      <p className="text-white/90 text-sm leading-relaxed">
                        Every student receives dedicated one-on-one mentorship from a personally assigned counselor who has walked the same path. No templates. No shortcuts. Just genuine, expert guidance.
                      </p>
                    </div>
                  </div>
                </Card>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
