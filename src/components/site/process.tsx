"use client";

import { motion } from "framer-motion";
import { MessageCircle, ClipboardCheck, ListChecks, FileText, Send, Plane } from "lucide-react";
import { useI18n } from "@/stores/i18n-store";
import { TiltCard } from "@/components/site/tilt-card";

const iconMap = [MessageCircle, ClipboardCheck, ListChecks, FileText, Send, Plane];

export function Process() {
  const { t } = useI18n();
  const steps = t.process.steps;

  return (
    <section id="process" className="py-20 lg:py-32 bg-mesh-premium relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand/5 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-wider mb-4">
            {t.process.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
            {t.process.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
            {t.process.subtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line for desktop */}
          <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-brand/30 to-transparent" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, i) => {
              const Icon = iconMap[i] || MessageCircle;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center ${
                    isEven ? "" : "lg:[&>*:first-child]:order-2"
                  }`}
                >
                  {/* Card side */}
                  <div className={`${isEven ? "lg:text-right" : "lg:text-left"} lg:py-8 group`}>
                    <TiltCard maxTilt={5} depth={8}>
                      <div className="glass rounded-2xl p-6 shadow-premium border border-brand/10 hover:shadow-premium-lg transition-shadow relative overflow-hidden">
                        <div className={`flex items-start gap-4 ${isEven ? "lg:flex-row-reverse" : ""}`}>
                          <div className="h-12 w-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand-glow flex-shrink-0">
                            <Icon className="h-6 w-6 text-white" />
                          </div>
                          <div className={isEven ? "lg:text-right" : ""}>
                            <div className="text-[11px] font-bold text-brand uppercase tracking-wider">
                              Step {String(i + 1).padStart(2, "0")}
                            </div>
                            <h3 className="font-display text-lg font-bold text-foreground mt-1">
                              {step.title}
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    </TiltCard>
                  </div>

                  {/* Center dot for desktop */}
                  <div className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10">
                    <div className="relative">
                      <div className="h-4 w-4 rounded-full bg-gradient-brand shadow-brand-glow" />
                      <div className="absolute inset-0 h-4 w-4 rounded-full bg-brand animate-ping opacity-30" />
                    </div>
                  </div>

                  {/* Empty space on the other side (for alternating) */}
                  <div className="hidden lg:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
