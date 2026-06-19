"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Users, GraduationCap, Building2, CreditCard,
  FileText, Shield, Settings, LogOut, Menu, X, Bell, Search,
  ChevronRight, Globe, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/stores/auth-store";
import { useI18n } from "@/stores/i18n-store";
import { AdminDashboard } from "@/components/admin/dashboard";
import { AdminStudents } from "@/components/admin/students";
import { AdminApplications } from "@/components/admin/applications";
import { AdminUniversities } from "@/components/admin/universities";
import { AdminAuditLog } from "@/components/admin/audit-log";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Tab = "dashboard" | "students" | "applications" | "universities" | "audit";

export function AdminPanel() {
  const { user, logout } = useAuth();
  const { locale, toggleLocale } = useI18n();
  const [activeTab, setActiveTab] = React.useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navItems: { id: Tab; label: string; icon: any }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "students", label: "Students", icon: Users },
    { id: "applications", label: "Applications", icon: GraduationCap },
    { id: "universities", label: "Universities", icon: Building2 },
    { id: "audit", label: "Audit Logs", icon: Shield },
  ];

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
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
          "fixed lg:sticky top-0 left-0 h-screen w-72 bg-foreground text-background z-40 transition-transform duration-300 flex flex-col",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo */}
        <div className="p-6 border-b border-background/10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl overflow-hidden ring-2 ring-background/20">
              <img src="/logo.png" alt="Logo" className="h-full w-full object-cover" />
            </div>
            <div>
              <div className="font-display font-bold text-sm">Study Next Malaysia</div>
              <div className="text-[10px] text-background/60">Admin Panel</div>
            </div>
          </div>
        </div>

        {/* Admin info */}
        <div className="p-4 border-b border-background/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-background/10">
            <Avatar className="h-10 w-10 border-2 border-brand/40">
              <AvatarFallback className="bg-gradient-brand text-white font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">{user?.name}</div>
              <div className="text-xs text-background/60 truncate">
                {user?.role === "ADMIN" ? "Super Admin" : user?.role}
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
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
                  : "text-background/70 hover:bg-background/10 hover:text-background"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
              {activeTab === item.id && <ChevronRight className="h-4 w-4" />}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-background/10 space-y-2">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-gradient-gold/20 text-xs">
            <Shield className="h-4 w-4 text-gold" />
            <span className="text-background/90 font-medium">Admin Access</span>
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-background/70 hover:text-white hover:bg-background/10"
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

            {/* Search */}
            <div className="hidden md:flex relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students, applications..."
                className="pl-10 h-9 bg-muted/50"
              />
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={toggleLocale}
                className="px-3 py-1.5 text-xs font-medium rounded-md hover:bg-brand/5 flex items-center gap-1"
              >
                <Globe className="h-3.5 w-3.5" />
                {locale === "en" ? "বাংলা" : "English"}
              </button>
              <button className="relative p-2 hover:bg-brand/5 rounded-md">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-brand rounded-full" />
              </button>
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-green-500/10 text-green-600">
                <Activity className="h-3 w-3" />
                <span className="text-xs font-semibold">Online</span>
              </div>
              <Avatar className="h-8 w-8 border-2 border-brand/20">
                <AvatarFallback className="bg-gradient-brand text-white text-xs font-semibold">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "dashboard" && <AdminDashboard />}
              {activeTab === "students" && <AdminStudents />}
              {activeTab === "applications" && <AdminApplications />}
              {activeTab === "universities" && <AdminUniversities />}
              {activeTab === "audit" && <AdminAuditLog />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
