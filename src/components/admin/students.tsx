"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import { Search, Users, Mail, Phone, Calendar, MoreVertical, Filter, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const STAGES = [
  "NEW_LEAD",
  "CONSULTATION_DONE",
  "PROFILE_ASSESSED",
  "UNIVERSITY_SHORTLISTED",
  "APPLICATION_DRAFT",
  "APPLICATION_SUBMITTED",
  "OFFER_RECEIVED",
  "VISA_FILED",
  "VISA_APPROVED",
  "DEPARTED",
  "REJECTED",
];

const stageColors: Record<string, string> = {
  NEW_LEAD: "bg-blue-500 hover:bg-blue-500 text-white",
  CONSULTATION_DONE: "bg-cyan-500 hover:bg-cyan-500 text-white",
  PROFILE_ASSESSED: "bg-indigo-500 hover:bg-indigo-500 text-white",
  UNIVERSITY_SHORTLISTED: "bg-purple-500 hover:bg-purple-500 text-white",
  APPLICATION_DRAFT: "bg-muted hover:bg-muted text-foreground",
  APPLICATION_SUBMITTED: "bg-amber-500 hover:bg-amber-500 text-white",
  OFFER_RECEIVED: "bg-green-500 hover:bg-green-500 text-white",
  VISA_FILED: "bg-orange-500 hover:bg-orange-500 text-white",
  VISA_APPROVED: "bg-emerald-600 hover:bg-emerald-600 text-white",
  DEPARTED: "bg-teal-600 hover:bg-teal-600 text-white",
  REJECTED: "bg-destructive hover:bg-destructive text-white",
};

export function AdminStudents() {
  const [students, setStudents] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [stageFilter, setStageFilter] = React.useState("");

  const fetchStudents = React.useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (stageFilter) params.set("stage", stageFilter);
      const res = await fetch(`/api/admin/students?${params}`, {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      });
      const data = await res.json();
      setStudents(data.students || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [search, stageFilter]);

  React.useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (stageFilter) params.set("stage", stageFilter);
        const res = await fetch(`/api/admin/students?${params}`, {
          headers: { Authorization: `Bearer ${getAuthToken()}` },
        });
        const data = await res.json();
        if (!ignore) setStudents(data.students || []);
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
  }, [search, stageFilter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Students</h1>
          <p className="text-sm text-muted-foreground">Manage all student records</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-1" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, phone, passport..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="h-10 px-3 rounded-md border border-input bg-background"
          >
            <option value="">All Stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>{s.replace(/_/g, " ")}</option>
            ))}
          </select>
        </div>
      </Card>

      {/* Students table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto scrollbar-premium">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3 hidden md:table-cell">Contact</th>
                <th className="px-4 py-3 hidden lg:table-cell">Program</th>
                <th className="px-4 py-3">Stage</th>
                <th className="px-4 py-3 hidden sm:table-cell">Applications</th>
                <th className="px-4 py-3 hidden lg:table-cell">Joined</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i}>
                    <td colSpan={7} className="px-4 py-4">
                      <div className="h-12 rounded animate-shimmer bg-muted/40" />
                    </td>
                  </tr>
                ))
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Users className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No students found</p>
                  </td>
                </tr>
              ) : (
                students.map((student, i) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="hover:bg-brand/5 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-gradient-brand text-white text-xs">
                            {student.firstName?.charAt(0)}
                            {student.lastName?.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm truncate">
                            {student.firstName} {student.lastName}
                          </div>
                          <div className="text-xs text-muted-foreground truncate md:hidden">
                            {student.user?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="space-y-0.5">
                        <div className="text-xs flex items-center gap-1">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          {student.user?.email}
                        </div>
                        <div className="text-xs flex items-center gap-1">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          {student.user?.phone || "N/A"}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="text-xs">
                        <div className="font-medium">{student.preferredProgram || "—"}</div>
                        <div className="text-muted-foreground">{student.preferredField || "Not specified"}</div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={stageColors[student.stage] || "bg-muted"}>
                        {student.stage?.replace(/_/g, " ") || "NEW"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <div className="text-sm font-semibold">{student.applications?.length || 0}</div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="text-xs text-muted-foreground">
                        {new Date(student.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
