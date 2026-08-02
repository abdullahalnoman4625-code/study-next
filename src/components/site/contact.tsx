"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useI18n } from "@/stores/i18n-store";

export function Contact() {
  const { t } = useI18n();
  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        toast.success("Message sent!", {
          description: "We'll respond within 24 hours.",
        });
        e.currentTarget.reset();
      } else {
        toast.error(result.error || "Failed to send message");
      }
    } catch (err) {
      toast.error("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-mesh-premium relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Header + contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-wider mb-4">
                {t.contact.badge}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-muted-foreground text-base lg:text-lg leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            {/* Contact info cards */}
            <div className="space-y-4">
              <Card className="p-5 glass border-brand/10 hover:shadow-premium transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand-glow">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.contact.callUs}</div>
                    <div className="font-display font-bold text-foreground">+880 1700-000000</div>
                  </div>
                </div>
              </Card>

              <Card className="p-5 glass border-brand/10 hover:shadow-premium transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold-glow">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.contact.emailUs}</div>
                    <div className="font-display font-bold text-foreground">info@studynextmalaysia.com</div>
                  </div>
                </div>
              </Card>

              <Card className="p-5 glass border-brand/10 hover:shadow-premium transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand-glow">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.contact.visitUs}</div>
                    <div className="font-display font-bold text-foreground">Gulshan Avenue, Dhaka</div>
                    <div className="text-xs text-muted-foreground">Level 8, Plot 12, Gulshan 1, 1212</div>
                  </div>
                </div>
              </Card>

              <Card className="p-5 glass border-brand/10 hover:shadow-premium transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-gold flex items-center justify-center shadow-gold-glow">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.contact.hours}</div>
                    <div className="font-display font-bold text-foreground">Sat - Thu: 10AM - 7PM</div>
                  </div>
                </div>
              </Card>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <Card className="p-8 lg:p-10 shadow-premium-lg gradient-border-top">
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold">
                      {t.contact.name} *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="John Doe"
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-semibold">
                      {t.contact.phone}
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      placeholder="+880 1XXX-XXXXXX"
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold">
                    {t.contact.email} *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-semibold">
                    {t.contact.message} *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your study goals..."
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full bg-gradient-brand hover:shadow-brand-glow text-white font-semibold h-12"
                >
                  {loading ? (
                    <>Sending...</>
                  ) : (
                    <>
                      {t.contact.send}
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                <div className="text-center text-xs text-muted-foreground pt-2">
                  By submitting, you agree to our Privacy Policy. We respond within 24 hours.
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
