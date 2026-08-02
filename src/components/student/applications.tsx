"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Plus, FileText, Clock, CheckCircle2, X, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function StudentApplications() {
  const [applications, setApplications] = React.useState<any[]>([]);
  const [universities, setUniversities] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showNew, setShowNew] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const fetchApps = React.useCallback(async () => {
    try {
      const res = await fetch("/api/applications", {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      });
      const data = await res.json();
      setApplications(data.applications || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const [appRes, uniRes] = await Promise.all([
          fetch("/api/applications", {
            headers: { Authorization: `Bearer ${getAuthToken()}` },
          }),
          fetch("/api/universities"),
        ]);
        const appData = await appRes.json();
        const uniData = await uniRes.json();
        if (!ignore) {
          setApplications(appData.applications || []);
          setUniversities(uniData.universities || []);
        }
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
  }, []);

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData);
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (res.ok) {
        toast.success("Application created!", {
          description: "Your draft has been saved. Add documents next.",
        });
        setShowNew(false);
        fetchApps();
      } else {
        toast.error(result.error || "Failed to create application");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const stageProgress = (status: string) => {
    const stages = ["DRAFT", "SUBMITTED", "UNDER_REVIEW", "OFFER_RECEIVED", "OFFER_ACCEPTED", "VISA_FILED", "VISA_APPROVED", "ENROLLED"];
    const idx = stages.indexOf(status);
    return idx >= 0 ? ((idx + 1) / stages.length) * 100 : 5;
  };

  const getStatusColor = (status: string) => {
    if (status === "OFFER_RECEIVED" || status === "OFFER_ACCEPTED" || status === "VISA_APPROVED" || status === "ENROLLED")
      return "bg-green-500 hover:bg-green-500 text-white";
    if (status === "REJECTED" || status === "WITHDRAWN")
      return "bg-destructive hover:bg-destructive text-white";
    if (status === "DRAFT") return "bg-muted hover:bg-muted text-foreground";
    return "bg-brand hover:bg-brand text-white";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">My Applications</h1>
          <p className="text-sm text-muted-foreground">Track your university applications</p>
        </div>
        <Dialog open={showNew} onOpenChange={setShowNew}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-brand hover:shadow-brand-glow text-white">
              <Plus className="mr-2 h-4 w-4" />
              New Application
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Application</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label>University</Label>
                <select
                  name="universityId"
                  required
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="">Select a university...</option>
                  {universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.city})
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="programName">Program Name</Label>
                <Input id="programName" name="programName" required placeholder="e.g., Master of Computer Science" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="programLevel">Level</Label>
                  <select name="programLevel" className="w-full h-10 px-3 rounded-md border border-input bg-background">
                    <option value="BACHELOR">Bachelor</option>
                    <option value="MASTER">Master</option>
                    <option value="PHD">PhD</option>
                    <option value="DIPLOMA">Diploma</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intake">Intake</Label>
                  <Input id="intake" name="intake" placeholder="e.g., Fall 2026" />
                </div>
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-brand hover:shadow-brand-glow text-white"
              >
                {submitting ? "Creating..." : "Create Application"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Applications list */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-xl animate-shimmer bg-muted/40" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
            <GraduationCap className="h-8 w-8 text-brand" />
          </div>
          <h3 className="font-display font-bold text-lg">No applications yet</h3>
          <p className="text-sm text-muted-foreground mt-1 mb-4">
            Create your first application to get started
          </p>
          <Button onClick={() => setShowNew(true)} className="bg-gradient-brand text-white">
            <Plus className="mr-2 h-4 w-4" />
            Create Application
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((app, i) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="p-6 hover:shadow-premium-lg transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  {/* University icon */}
                  <div className="h-14 w-14 rounded-xl bg-gradient-brand flex items-center justify-center flex-shrink-0 shadow-brand-glow">
                    <GraduationCap className="h-7 w-7 text-white" />
                  </div>

                  {/* Main content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-foreground">
                        {app.university?.name}
                      </h3>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {app.applicationCode}
                      </Badge>
                      <Badge className={getStatusColor(app.status)}>
                        {app.status.replace(/_/g, " ")}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {app.programName} • {app.programLevel} • {app.university?.city}
                    </p>

                    {/* Timeline progress */}
                    <div className="mt-4">
                      <div className="flex justify-between text-[10px] text-muted-foreground mb-1.5">
                        <span>Application Progress</span>
                        <span>{Math.round(stageProgress(app.status))}%</span>
                      </div>
                      <Progress value={stageProgress(app.status)} className="h-2" />
                    </div>

                    {/* Stats row */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="flex items-center gap-1.5 text-xs">
                        <FileText className="h-3.5 w-3.5 text-brand" />
                        <span className="text-muted-foreground">Docs:</span>
                        <span className="font-semibold">{app.documents?.length || 0}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <Clock className="h-3.5 w-3.5 text-brand" />
                        <span className="text-muted-foreground">Applied:</span>
                        <span className="font-semibold">
                          {app.submittedAt ? new Date(app.submittedAt).toLocaleDateString() : "Not yet"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <Calendar className="h-3.5 w-3.5 text-brand" />
                        <span className="text-muted-foreground">Intake:</span>
                        <span className="font-semibold">{app.intake || "TBD"}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <CheckCircle2 className="h-3.5 w-3.5 text-brand" />
                        <span className="text-muted-foreground">Tuition:</span>
                        <span className="font-semibold">
                          {app.tuitionFee ? `MYR ${app.tuitionFee.toLocaleString()}` : "TBD"}
                        </span>
                      </div>
                    </div>

                    {/* Timeline events */}
                    {app.timeline && app.timeline.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Recent Activity
                        </div>
                        <div className="space-y-1.5">
                          {app.timeline.slice(0, 3).map((event: any) => (
                            <div key={event.id} className="flex items-start gap-2 text-xs">
                              <div className="h-1.5 w-1.5 rounded-full bg-brand mt-1.5 flex-shrink-0" />
                              <div className="flex-1">
                                <span className="text-foreground/80">{event.description}</span>
                                <span className="text-muted-foreground ml-2">
                                  {new Date(event.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
