"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { MapPin, Star, Users, ArrowRight, Building2, Calendar, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useI18n } from "@/stores/i18n-store";
import { TiltCard } from "@/components/site/tilt-card";

export function Universities() {
  const { t } = useI18n();
  const [universities, setUniversities] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/universities")
      .then((r) => r.json())
      .then((data) => setUniversities(data.universities || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="universities" className="py-20 lg:py-32 relative">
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
            <Sparkles className="h-3 w-3" />
            {t.universities.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
            {t.universities.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
            {t.universities.subtitle}
          </p>
        </motion.div>

        {/* Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 rounded-xl animate-shimmer bg-muted/50" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {universities.map((uni, i) => (
              <motion.div
                key={uni.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group"
              >
                <TiltCard maxTilt={5} depth={8} className="h-full">
                  <Card className="overflow-hidden hover:shadow-premium-lg transition-all duration-300 h-full flex flex-col relative">
                    {/* Header */}
                    <div className="relative h-32 bg-gradient-brand overflow-hidden">
                      <div className="absolute inset-0 pattern-grid opacity-20" />
                      <div className="absolute -bottom-8 left-6 h-16 w-16 rounded-2xl bg-white shadow-premium-lg flex items-center justify-center ring-2 ring-brand/10">
                        <Building2 className="h-8 w-8 text-brand" />
                      </div>
                      {uni.isFeatured && (
                        <div className="absolute top-3 right-3 z-10">
                          <Badge className="bg-white text-brand hover:bg-white font-semibold text-[10px] uppercase">
                            <Star className="h-3 w-3 mr-1 fill-current" />
                            {t.universities.featured}
                          </Badge>
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 text-white text-xs font-medium opacity-90 z-10">
                        {uni.city || "Malaysia"}
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-6 pt-10 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                          {uni.name}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                          {uni.type || "University"}
                        </Badge>
                        {uni.qsRanking && (
                          <Badge variant="outline" className="text-xs">
                            QS #{uni.qsRanking}
                          </Badge>
                        )}
                        {uni.established && (
                          <Badge variant="outline" className="text-xs">
                            Est. {uni.established}
                          </Badge>
                        )}
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
                        {uni.description}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 pb-4 border-b border-border">
                        <div>
                          <div className="text-[10px] text-muted-foreground uppercase">Students</div>
                          <div className="text-sm font-bold text-foreground">
                            {uni.totalStudents ? `${Math.round(uni.totalStudents / 1000)}k+` : "—"}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-muted-foreground uppercase">Intl.</div>
                          <div className="text-sm font-bold text-foreground">
                            {uni.internationalStudents ? `${uni.internationalStudents}+` : "—"}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-muted-foreground uppercase">IELTS</div>
                          <div className="text-sm font-bold text-foreground">
                            {uni.minIelts || "5.5+"}
                          </div>
                        </div>
                      </div>

                      {/* Tuition */}
                      <div className="pt-4 flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-muted-foreground uppercase">{t.universities.tuitionFrom}</div>
                          <div className="font-display text-lg font-bold text-gradient-brand">
                            {uni.tuitionFrom ? `MYR ${uni.tuitionFrom.toLocaleString()}` : "—"}
                            <span className="text-xs text-muted-foreground font-normal">{t.universities.perYear}</span>
                          </div>
                        </div>
                        <a href="#contact">
                          <Button
                            size="sm"
                            className="bg-gradient-brand hover:shadow-brand-glow text-white"
                          >
                            {t.universities.apply}
                            <ArrowRight className="ml-1.5 h-3 w-3" />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        )}

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <a href="#contact">
            <Button
              size="lg"
              variant="outline"
              className="border-brand/30 text-brand hover:bg-brand/5 font-semibold"
            >
              {t.universities.viewAll}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
