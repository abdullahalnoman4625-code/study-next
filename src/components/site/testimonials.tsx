"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useI18n } from "@/stores/i18n-store";
import { TiltCard } from "@/components/site/tilt-card";

export function Testimonials() {
  const { t } = useI18n();
  const [testimonials, setTestimonials] = React.useState<any[]>([]);

  React.useEffect(() => {
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((data) => setTestimonials(data.testimonials || []))
      .catch(() => setTestimonials([]));
  }, []);

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-20 lg:py-32 relative">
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
            {t.testimonials.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
            {t.testimonials.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
            {t.testimonials.subtitle}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((tst, i) => (
            <motion.div
              key={tst.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <TiltCard maxTilt={6} depth={10} className="h-full">
                <Card className="p-7 h-full hover:shadow-premium-lg transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute -top-6 -right-6 text-brand/5">
                    <Quote className="h-24 w-24" />
                  </div>
                  <div className="relative space-y-4">
                    {/* Stars */}
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${
                            s <= tst.rating ? "text-gold fill-gold" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-foreground/90 text-sm leading-relaxed italic">
                      "{tst.testimonial}"
                    </p>

                    {/* Author */}
                    <div className="pt-4 border-t border-border">
                      <div className="font-display font-bold text-foreground">{tst.studentName}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {tst.program}
                      </div>
                      <div className="text-xs text-brand font-semibold mt-1">
                        {tst.university}
                      </div>
                    </div>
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
