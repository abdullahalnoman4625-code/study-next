"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap, FileText, Clock, TrendingUp, CheckCircle2,
  AlertCircle, Calendar, ArrowRight, Sparkles
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/stores/auth-store";

export function StudentDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [student, setStudent] = React.useState<any>(null);

  React.useEffect(() => {
    Promise.all([
      fetch("/api/applications", {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      }).then((r) => r.json()),
      fetch("/api/me", {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      }).then((r) => r.json()),
    ])
      .then(([appsData, meData]) => {
        setApplications(appsData.applications || []);
        setStudent(meData.user?.student || null);
      })
      .finally(() => setLoading(false));
  }, []);

  const stats = [
    {
      label: "Total Applications",
      value: applications.length,
      icon: GraduationCap,
      color: "bg-gradient-brand",
      change: "+2 this month",
    },
    {
      label: "Documents Uploaded",
      value: applications.reduce((acc, app) => acc + (app.documents?.length || 0), 0),
      icon: FileText,
      color: "bg-gradient-gold",
      change: "All verified",
    },
    {
      label: "Pending Review",
      value: applications.filter((a) => a.status === "SUBMITTED" || a.status === "UNDER_REVIEW").length,
      icon: Clock,
      color: "bg-blue-500",
      change: "Avg. 3-5 days",
    },
    {
      label: "Offers Received",
      value: applications.filter((a) => a.status === "OFFER_RECEIVED" || a.status === "OFFER_ACCEPTED").length,
      icon: CheckCircle2,
      color: "bg-green-500",
      change: "Great progress!",
    },
  ];

  // Application stage progress
  const stageProgress = (status: string) => {
    const stages = ["DRAFT", "SUBMITTED", "UNDER_REVIEW", "OFFER_RECEIVED", "OFFER_ACCEPTED", "VISA_FILED", "VISA_APPROVED", "ENROLLED"];
    const idx = stages.indexOf(status);
    return idx >= 0 ? ((idx + 1) / stages.length) * 100 : 5;
  };

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-brand p-6 lg:p-8 text-white"
      >
        <div className="absolute inset-0 pattern-grid opacity-20" />
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider opacity-90">Your Journey</span>
          </div>
          <h1 className="font-display text-2xl lg:text-3xl font-bold">
            Welcome back, {user?.name?.split(" ")[0]}! 👋
          </h1>
          <p className="mt-2 text-white/80 max-w-2xl">
            Track your applications, upload documents, and stay updated on your path to studying in Malaysia.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur text-xs">
              <span className="opacity-80">Stage:</span>{" "}
              <span className="font-bold">{student?.stage || "NEW LEAD"}</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur text-xs">
              <span className="opacity-80">Preferred:</span>{" "}
              <span className="font-bold">{student?.preferredProgram || "Not set"}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-5 hover:shadow-premium transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-lg ${stat.color} flex items-center justify-center shadow-md`}>
                  <stat.icon className="h-5 w-5 text-white" />
                </div>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              <div className="text-[10px] text-brand font-semibold mt-1.5">{stat.change}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent applications */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-lg font-bold">Recent Applications</h2>
            <p className="text-xs text-muted-foreground">Your latest university applications</p>
          </div>
          <Button size="sm" variant="outline" className="border-brand/30 text-brand">
            View All
            <ArrowRight className="ml-1 h-3 w-3" />
          </Button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-lg animate-shimmer bg-muted/40" />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-12">
            <div className="h-16 w-16 mx-auto rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
              <GraduationCap className="h-8 w-8 text-brand" />
            </div>
            <h3 className="font-display font-bold text-foreground">No applications yet</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-4">
              Start your journey by applying to a Malaysian university
            </p>
            <a href="#universities">
              <Button className="bg-gradient-brand hover:shadow-brand-glow text-white">
                Explore Universities
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.slice(0, 5).map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-lg border border-border hover:border-brand/30 hover:bg-brand/5 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="h-10 w-10 rounded-lg bg-gradient-brand flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display font-bold text-sm text-foreground truncate">
                          {app.university?.name}
                        </span>
                        <Badge variant="outline" className="text-[10px]">{app.applicationCode}</Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {app.programName} • {app.university?.city}
                      </div>
                      <div className="mt-2">
                        <Progress value={stageProgress(app.status)} className="h-1.5" />
                      </div>
                    </div>
                  </div>
                  <Badge
                    className={
                      app.status === "OFFER_RECEIVED" || app.status === "OFFER_ACCEPTED"
                        ? "bg-green-500 hover:bg-green-500 text-white"
                        : app.status === "REJECTED"
                        ? "bg-destructive hover:bg-destructive text-white"
                        : "bg-brand hover:bg-brand text-white"
                    }
                  >
                    {app.status.replace(/_/g, " ")}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-6 hover:shadow-premium-lg transition-shadow cursor-pointer group">
          <div className="flex items-start justify-between">
            <div>
              <div className="h-10 w-10 rounded-lg bg-gradient-brand flex items-center justify-center mb-3">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display font-bold">Upload Documents</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Submit your passport, transcripts, and certificates
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-brand group-hover:translate-x-1 transition-transform" />
          </div>
        </Card>

        <Card className="p-6 hover:shadow-premium-lg transition-shadow cursor-pointer group">
          <div className="flex items-start justify-between">
            <div>
              <div className="h-10 w-10 rounded-lg bg-gradient-gold flex items-center justify-center mb-3">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display font-bold">Book Consultation</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Schedule a meeting with your assigned counselor
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-brand group-hover:translate-x-1 transition-transform" />
          </div>
        </Card>
      </div>
    </div>
  );
}
