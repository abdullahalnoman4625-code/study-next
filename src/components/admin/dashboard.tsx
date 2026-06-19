"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Users, GraduationCap, Building2, CreditCard, Clock, TrendingUp,
  CheckCircle2, ArrowUpRight, ArrowDownRight, Activity
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export function AdminDashboard() {
  const [data, setData] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetch("/api/admin/stats", {
      headers: { Authorization: `Bearer ${getAuthToken()}` },
    })
      .then((r) => r.json())
      .then((d) => setData(d))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-32 rounded-2xl animate-shimmer bg-muted/40" />
        <div className="grid lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 rounded-xl animate-shimmer bg-muted/40" />
          ))}
        </div>
      </div>
    );
  }

  const stats = data?.stats || {};
  const recentApps = data?.recentApplications || [];
  const monthly = data?.monthlyApplications || [];
  const maxMonthly = Math.max(...monthly.map((m: any) => m.count), 1);

  const cards = [
    {
      label: "Total Students",
      value: stats.totalStudents || 0,
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "bg-gradient-brand",
    },
    {
      label: "Total Applications",
      value: stats.totalApplications || 0,
      change: "+8%",
      trend: "up",
      icon: GraduationCap,
      color: "bg-gradient-gold",
    },
    {
      label: "Pending Review",
      value: stats.pendingApplications || 0,
      change: "-3%",
      trend: "down",
      icon: Clock,
      color: "bg-amber-500",
    },
    {
      label: "Visa Approved",
      value: stats.approvedVisas || 0,
      change: "+15%",
      trend: "up",
      icon: CheckCircle2,
      color: "bg-green-500",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">Monitor your consultancy's performance</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="p-5 hover:shadow-premium transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`h-10 w-10 rounded-lg ${card.color} flex items-center justify-center shadow-md`}>
                  <card.icon className="h-5 w-5 text-white" />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${
                  card.trend === "up" ? "text-green-600" : "text-red-600"
                }`}>
                  {card.trend === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {card.change}
                </span>
              </div>
              <div className="text-3xl font-display font-bold">{card.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{card.label}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart: Applications over time */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display font-bold">Applications Trend</h2>
              <p className="text-xs text-muted-foreground">Last 6 months</p>
            </div>
            <Badge className="bg-brand/10 text-brand hover:bg-brand/10">
              <TrendingUp className="h-3 w-3 mr-1" />
              Growing
            </Badge>
          </div>
          <div className="h-64 flex items-end justify-between gap-2 lg:gap-4 pt-4">
            {monthly.map((m: any, i: number) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs font-bold text-foreground">{m.count}</div>
                <div className="w-full bg-muted rounded-t-lg overflow-hidden flex-1 flex items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(m.count / maxMonthly) * 100}%` }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="w-full bg-gradient-brand rounded-t-lg"
                    style={{ minHeight: "4px" }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">{m.month}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Revenue & Status */}
        <div className="space-y-4">
          {/* Revenue */}
          <Card className="p-6 bg-gradient-brand text-white overflow-hidden relative">
            <div className="absolute inset-0 pattern-grid opacity-20" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider opacity-90">Total Revenue</span>
              </div>
              <div className="text-3xl font-display font-bold">
                BDT {((stats.totalRevenue || 0) / 100000).toFixed(1)}L
              </div>
              <div className="mt-2 text-xs opacity-80">
                From {stats.totalPayments || 0} payments
              </div>
            </div>
          </Card>

          {/* Application Status breakdown */}
          <Card className="p-6">
            <h3 className="font-display font-bold text-sm mb-4">Application Status</h3>
            <div className="space-y-3">
              {(data?.applicationsByStatus || []).slice(0, 5).map((s: any) => (
                <div key={s.status}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-foreground/80">{s.status.replace(/_/g, " ")}</span>
                    <span className="font-semibold">{s._count.status}</span>
                  </div>
                  <Progress
                    value={(s._count.status / (stats.totalApplications || 1)) * 100}
                    className="h-1.5"
                  />
                </div>
              ))}
              {(data?.applicationsByStatus || []).length === 0 && (
                <p className="text-xs text-muted-foreground">No data yet</p>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Applications */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display font-bold">Recent Applications</h2>
            <p className="text-xs text-muted-foreground">Latest student submissions</p>
          </div>
        </div>
        <div className="space-y-2">
          {recentApps.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-8">No applications yet</p>
          ) : (
            recentApps.map((app: any) => (
              <div
                key={app.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-brand/5 transition-colors"
              >
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-gradient-brand text-white text-xs">
                    {app.student?.firstName?.charAt(0) || "S"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">
                    {app.student?.firstName} {app.student?.lastName}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {app.programName} • {app.university?.name}
                  </div>
                </div>
                <Badge variant="outline" className="text-[10px]">{app.applicationCode}</Badge>
                <Badge
                  className={
                    app.status === "REJECTED" ? "bg-destructive hover:bg-destructive text-white" : "bg-brand hover:bg-brand text-white"
                  }
                >
                  {app.status.replace(/_/g, " ")}
                </Badge>
                <div className="text-xs text-muted-foreground hidden sm:block">
                  {new Date(app.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
