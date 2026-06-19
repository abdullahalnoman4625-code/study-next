"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import { Shield, Activity, AlertTriangle, Info, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const severityColors: Record<string, string> = {
  INFO: "bg-blue-500 hover:bg-blue-500 text-white",
  WARNING: "bg-amber-500 hover:bg-amber-500 text-white",
  CRITICAL: "bg-destructive hover:bg-destructive text-white",
};

const severityIcons: Record<string, any> = {
  INFO: Info,
  WARNING: AlertTriangle,
  CRITICAL: Shield,
};

const actionIcons: Record<string, string> = {
  LOGIN: "→",
  LOGOUT: "←",
  CREATE: "+",
  UPDATE: "✎",
  DELETE: "×",
  REGISTER: "★",
  DOWNLOAD: "↓",
  EXPORT: "↗",
};

export function AdminAuditLog() {
  const [logs, setLogs] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    fetch("/api/admin/audit-logs?limit=100", {
      headers: { Authorization: `Bearer ${getAuthToken()}` },
    })
      .then((r) => r.json())
      .then((d) => setLogs(d.logs || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = logs.filter((l) =>
    !search ||
    l.action?.toLowerCase().includes(search.toLowerCase()) ||
    l.resource?.toLowerCase().includes(search.toLowerCase()) ||
    l.user?.email?.toLowerCase().includes(search.toLowerCase()) ||
    l.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Audit Logs</h1>
        <p className="text-sm text-muted-foreground">
          Track all system activities for security and compliance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Events", value: logs.length, color: "bg-gradient-brand" },
          { label: "Critical", value: logs.filter((l) => l.severity === "CRITICAL").length, color: "bg-destructive" },
          { label: "Warnings", value: logs.filter((l) => l.severity === "WARNING").length, color: "bg-amber-500" },
          { label: "Info", value: logs.filter((l) => l.severity === "INFO").length, color: "bg-blue-500" },
        ].map((stat, i) => (
          <Card key={i} className="p-4">
            <div className={`h-8 w-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
              <Activity className="h-4 w-4 text-white" />
            </div>
            <div className="text-xl font-display font-bold">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by action, resource, user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Logs list */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto scrollbar-premium">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3 hidden md:table-cell">Resource</th>
                <th className="px-4 py-3 hidden lg:table-cell">IP Address</th>
                <th className="px-4 py-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-4 py-4">
                      <div className="h-10 rounded animate-shimmer bg-muted/40" />
                    </td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <Shield className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No audit logs found</p>
                  </td>
                </tr>
              ) : (
                filtered.map((log, i) => {
                  const SeverityIcon = severityIcons[log.severity] || Info;
                  return (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.02 }}
                      className="hover:bg-brand/5"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`h-7 w-7 rounded-md ${
                            log.severity === "CRITICAL" ? "bg-destructive/10" :
                            log.severity === "WARNING" ? "bg-amber-500/10" : "bg-blue-500/10"
                          } flex items-center justify-center`}>
                            <SeverityIcon className={`h-3.5 w-3.5 ${
                              log.severity === "CRITICAL" ? "text-destructive" :
                              log.severity === "WARNING" ? "text-amber-600" : "text-blue-600"
                            }`} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-brand">
                            {actionIcons[log.action] || "•"}
                          </span>
                          <span className="font-semibold text-sm">{log.action}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-7 w-7">
                            <AvatarFallback className="bg-gradient-brand text-white text-[10px]">
                              {log.user?.name?.charAt(0) || "?"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <div className="text-xs font-medium truncate">
                              {log.user?.name || "System"}
                            </div>
                            <div className="text-[10px] text-muted-foreground truncate">
                              {log.user?.email || "—"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <Badge variant="outline" className="text-[10px]">
                          {log.resource || "—"}
                        </Badge>
                        {log.resourceId && (
                          <div className="text-[10px] text-muted-foreground mt-1 font-mono">
                            {log.resourceId.substring(0, 12)}...
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-xs font-mono text-muted-foreground">
                          {log.ipAddress || "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs">
                          {new Date(log.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {new Date(log.createdAt).toLocaleTimeString()}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
