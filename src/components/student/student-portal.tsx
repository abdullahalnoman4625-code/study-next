"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, FileText, GraduationCap, CreditCard, MessageSquare,
  Settings, LogOut, Menu, X, Bell, User, ChevronRight, Sparkles, ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/stores/auth-store";
import { useI18n } from "@/stores/i18n-store";
import { StudentDashboard } from "@/components/student/dashboard";
import { StudentApplications } from "@/components/student/applications";
import { StudentDocuments } from "@/components/student/documents";
import { StudentMessages } from "@/components/student/messages";
import { StudentProfile } from "@/components/student/profile";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Tab = "dashboard" | "applications" | "documents" | "messages" | "profile";

export function StudentPortal() {
  const { user, logout } = useAuth();
  const { t, locale, toggleLocale } = useI18n();
  const [activeTab, setActiveTab] = React.useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navItems: { id: Tab; label: string; icon: any; badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "applications", label: "My Applications", icon: GraduationCap },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "profile", label: "Profile", icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
  };

  return (
    <div className="min-h-screen bg-mesh-premium flex">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen w-72 bg-white border-r border-border z-40 transition-transform duration-300 flex flex-col",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl overflow-hidden ring-2 ring-brand/10 shadow-premium">
              <img src="/logo.png" alt="Logo" className="h-full w-full object-cover" />
            </div>
            <div>
              <div className="font-display font-bold text-sm">Study Next Malaysia</div>
              <div className="text-[10px] text-muted-foreground">Student Portal</div>
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-brand/5">
            <Avatar className="h-10 w-10 border-2 border-brand/20">
              <AvatarFallback className="bg-gradient-brand text-white font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">{user?.name}</div>
              <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-premium">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                activeTab === item.id
                  ? "bg-gradient-brand text-white shadow-brand-glow"
                  : "text-foreground/70 hover:bg-brand/5 hover:text-brand"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge className="bg-brand text-white text-[10px] px-1.5 py-0">
                  {item.badge}
                </Badge>
              )}
              {activeTab === item.id && <ChevronRight className="h-4 w-4" />}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-border space-y-2">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-gradient-gold/10 text-xs">
            <ShieldCheck className="h-4 w-4 text-gold" />
            <span className="text-foreground/80 font-medium">Secured Session</span>
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-foreground/70 hover:text-destructive"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 glass border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-8 py-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-brand/5 rounded-md"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand" />
              <span className="text-sm font-semibold text-foreground/80">
                Welcome back, {user?.name?.split(" ")[0]}!
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleLocale}
                className="px-3 py-1.5 text-xs font-medium rounded-md hover:bg-brand/5"
              >
                {locale === "en" ? "বাংলা" : "English"}
              </button>
              <button className="relative p-2 hover:bg-brand/5 rounded-md">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-brand rounded-full" />
              </button>
              <Avatar className="h-8 w-8 border-2 border-brand/20">
                <AvatarFallback className="bg-gradient-brand text-white text-xs font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "dashboard" && <StudentDashboard />}
              {activeTab === "applications" && <StudentApplications />}
              {activeTab === "documents" && <StudentDocuments />}
              {activeTab === "messages" && <StudentMessages />}
              {activeTab === "profile" && <StudentProfile />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
