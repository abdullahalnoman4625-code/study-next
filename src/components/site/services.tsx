"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, Plane, FileText, Trophy, ArrowRight, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/stores/i18n-store";
import { TiltCard } from "@/components/site/tilt-card";

const iconMap: Record<string, any> = {
  GraduationCap,
  Award,
  BookOpen,
  Plane,
  FileText,
  Trophy,
};

export function Services() {
  const { t } = useI18n();
  const [services, setServices] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((data) => setServices(data.services || []))
      .catch(() => {
        // fallback
        setServices([]);
      });
  }, []);

  const items = services.length > 0
    ? services.map((s) => ({
        icon: iconMap[s.icon] || GraduationCap,
        title: s.name,
        desc: s.description,
        features: s.features ? JSON.parse(s.features) : [],
        isPopular: s.isPopular,
      }))
    : Object.entries(t.services.items).map(([key, val]: [string, any]) => ({
        icon: iconMap[
          key === "undergraduate"
            ? "GraduationCap"
            : key === "masters"
            ? "Award"
            : key === "phd"
            ? "BookOpen"
            : key === "visa"
            ? "Plane"
            : key === "documents"
            ? "FileText"
            : "Trophy"
        ],
        title: val.title,
        desc: val.desc,
        features: [],
        isPopular: false,
      }));

  return (
    <section id="services" className="py-20 lg:py-32 bg-mesh-premium relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-wider mb-4">
            {t.services.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            <span className="text-foreground">{t.services.title}</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group"
            >
              <TiltCard maxTilt={6} depth={12} className="h-full">
                <Card
                  className={`p-7 h-full hover:shadow-premium-lg transition-all duration-300 relative overflow-hidden group ${
                    service.isPopular ? "gradient-border-top border-brand/20" : ""
                  }`}
                >
                  {service.isPopular && (
                    <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-gradient-brand text-white text-[10px] font-bold uppercase tracking-wider z-10">
                      Popular
                    </div>
                  )}
                  <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-brand/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative space-y-4">
                    <div className="h-14 w-14 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-brand-glow">
                      <service.icon className="h-7 w-7 text-white" />
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    {service.features.length > 0 && (
                      <ul className="space-y-2 pt-2">
                        {service.features.slice(0, 4).map((f: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-foreground/70">
                            <Check className="h-3.5 w-3.5 text-brand mt-0.5 flex-shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:gap-2 transition-all"
                    >
                      {t.services.learnMore}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </Card>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
