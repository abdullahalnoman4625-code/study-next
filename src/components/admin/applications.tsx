"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, GraduationCap, MoreVertical, Filter, Calendar, CheckCircle2, X, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const STATUSES = [
  "DRAFT", "SUBMITTED", "UNDER_REVIEW", "INTERVIEW_SCHEDULED",
  "OFFER_RECEIVED", "OFFER_ACCEPTED", "VISA_FILED", "VISA_APPROVED",
  "ENROLLED", "REJECTED", "WITHDRAWN",
];

const statusColors: Record<string, string> = {
  DRAFT: "bg-muted hover:bg-muted text-foreground",
  SUBMITTED: "bg-amber-500 hover:bg-amber-500 text-white",
  UNDER_REVIEW: "bg-blue-500 hover:bg-blue-500 text-white",
  INTERVIEW_SCHEDULED: "bg-cyan-500 hover:bg-cyan-500 text-white",
  OFFER_RECEIVED: "bg-green-500 hover:bg-green-500 text-white",
  OFFER_ACCEPTED: "bg-emerald-600 hover:bg-emerald-600 text-white",
  VISA_FILED: "bg-orange-500 hover:bg-orange-500 text-white",
  VISA_APPROVED: "bg-teal-600 hover:bg-teal-600 text-white",
  ENROLLED: "bg-indigo-600 hover:bg-indigo-600 text-white",
  REJECTED: "bg-destructive hover:bg-destructive text-white",
  WITHDRAWN: "bg-gray-500 hover:bg-gray-500 text-white",
};

export function AdminApplications() {
  const [applications, setApplications] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [statusFilter, setStatusFilter] = React.useState("");
  const [selected, setSelected] = React.useState<any>(null);

  const fetchApps = React.useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set("status", statusFilter);
      const res = await fetch(`/api/admin/applications?${params}`, {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      });
      const data = await res.json();
      setApplications(data.applications || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  React.useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const params = new URLSearchParams();
        if (statusFilter) params.set("status", statusFilter);
        const res = await fetch(`/api/admin/applications?${params}`, {
          headers: { Authorization: `Bearer ${getAuthToken()}` },
        });
        const data = await res.json();
        if (!ignore) setApplications(data.applications || []);
      } catch {
        // ignore
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [statusFilter]);

  const updateStatus = async (appId: string, status: string, notes?: string) => {
    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify({
          applicationId: appId,
          status,
          adminNotes: notes,
        }),
      });
      if (res.ok) {
        toast.success("Application updated", {
          description: `Status changed to ${status.replace(/_/g, " ")}`,
        });
        setSelected(null);
        fetchApps();
      } else {
        toast.error("Failed to update");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Applications</h1>
          <p className="text-sm text-muted-foreground">Review and process student applications</p>
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-1" />
          Filter
        </Button>
      </div>

      {/* Status filter pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setStatusFilter("")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
            !statusFilter ? "bg-gradient-brand text-white" : "bg-muted hover:bg-brand/10"
          }`}
        >
          All
        </button>
        {STATUSES.slice(0, 6).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              statusFilter === s ? "bg-gradient-brand text-white" : "bg-muted hover:bg-brand/10"
            }`}
          >
            {s.replace(/_/g, " ")}
          </button>
        ))}
      </div>

      {/* Applications grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-44 rounded-xl animate-shimmer bg-muted/40" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <Card className="p-12 text-center">
          <GraduationCap className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
          <h3 className="font-display font-bold">No applications</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {statusFilter ? `No ${statusFilter.replace(/_/g, " ")} applications` : "No applications yet"}
          </p>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map((app, i) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card
                className="p-5 hover:shadow-premium-lg transition-shadow cursor-pointer group"
                onClick={() => setSelected(app)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-gradient-brand text-white text-xs">
                        {app.student?.firstName?.charAt(0)}
                        {app.student?.lastName?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm">
                        {app.student?.firstName} {app.student?.lastName}
                      </div>
                      <div className="text-[10px] text-muted-foreground">{app.applicationCode}</div>
                    </div>
                  </div>
                  <Badge className={statusColors[app.status] || "bg-muted"}>
                    {app.status.replace(/_/g, " ")}
                  </Badge>
                </div>

                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Building2 className="h-3 w-3 text-brand" />
                    <span className="font-medium truncate">{app.university?.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <GraduationCap className="h-3 w-3" />
                    {app.programName}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    Applied: {app.submittedAt ? new Date(app.submittedAt).toLocaleDateString() : "Not submitted"}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground">
                    {app.payments?.length || 0} payments
                  </div>
                  <div className="text-xs font-semibold text-brand group-hover:translate-x-1 transition-transform">
                    Review →
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Detail dialog */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {selected.applicationCode}
                  </Badge>
                  Application Details
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-5">
                {/* Student info */}
                <div className="flex items-center gap-3 p-4 rounded-lg bg-brand/5">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-gradient-brand text-white">
                      {selected.student?.firstName?.charAt(0)}
                      {selected.student?.lastName?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">
                      {selected.student?.firstName} {selected.student?.lastName}
                    </div>
                    <div className="text-xs text-muted-foreground">{selected.student?.user?.email}</div>
                    <div className="text-xs text-muted-foreground">{selected.student?.user?.phone}</div>
                  </div>
                </div>

                {/* Application details */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <DetailItem label="University" value={selected.university?.name} />
                  <DetailItem label="Program" value={selected.programName} />
                  <DetailItem label="Level" value={selected.programLevel} />
                  <DetailItem label="Intake" value={selected.intake || "Not specified"} />
                  <DetailItem label="Tuition Fee" value={selected.tuitionFee ? `MYR ${selected.tuitionFee.toLocaleString()}` : "Not set"} />
                  <DetailItem label="Current Status" value={selected.status.replace(/_/g, " ")} />
                </div>

                {/* Update status */}
                <div className="space-y-3 p-4 rounded-lg border border-brand/20">
                  <h4 className="font-semibold text-sm">Update Application Status</h4>
                  <div className="flex flex-wrap gap-2">
                    {STATUSES.map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(selected.id, s)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                          selected.status === s
                            ? "bg-gradient-brand text-white"
                            : "bg-muted hover:bg-brand/10"
                        }`}
                      >
                        {s.replace(/_/g, " ")}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="adminNotes">Admin Notes</Label>
                  <Textarea
                    id="adminNotes"
                    placeholder="Add internal notes about this application..."
                    defaultValue={selected.adminNotes || ""}
                    rows={3}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      const notes = (document.getElementById("adminNotes") as HTMLTextAreaElement)?.value;
                      updateStatus(selected.id, selected.status, notes);
                    }}
                    className="bg-gradient-brand hover:shadow-brand-glow text-white flex-1"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Save Notes
                  </Button>
                  <Button variant="outline" onClick={() => setSelected(null)}>
                    <X className="mr-2 h-4 w-4" />
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: any }) {
  return (
    <div className="p-3 rounded-lg bg-muted/30">
      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="font-semibold text-sm mt-0.5">{value || "—"}</div>
    </div>
  );
}
