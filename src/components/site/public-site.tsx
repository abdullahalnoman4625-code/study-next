"use client";

import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Services } from "@/components/site/services";
import { Universities } from "@/components/site/universities";
import { Process } from "@/components/site/process";
import { Testimonials } from "@/components/site/testimonials";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { useAuth } from "@/stores/auth-store";

interface PublicSiteProps {
  onLogin: () => void;
  onRegister: () => void;
}

export function PublicSite({ onLogin, onRegister }: PublicSiteProps) {
  const { isAuthenticated } = useAuth();

  const handleCta = () => {
    if (isAuthenticated) {
      // Already logged in - scroll to contact
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      onRegister();
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onLogin={onLogin} onRegister={onRegister} />
      <main className="flex-1">
        <Hero
          onCtaPrimary={handleCta}
          onCtaSecondary={() =>
            document.getElementById("universities")?.scrollIntoView({ behavior: "smooth" })
          }
        />
        <About />
        <Services />
        <Universities />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer onLogin={onLogin} />
    </div>
  );
}
