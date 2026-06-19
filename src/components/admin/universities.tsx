"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Building2, MapPin, Star, Users, Plus, Search, Edit } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export function AdminUniversities() {
  const [universities, setUniversities] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    fetch("/api/universities")
      .then((r) => r.json())
      .then((d) => setUniversities(d.universities || []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = universities.filter((u) =>
    !search ||
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.city?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Universities</h1>
          <p className="text-sm text-muted-foreground">Manage partner universities</p>
        </div>
        <Button className="bg-gradient-brand hover:shadow-brand-glow text-white">
          <Plus className="mr-2 h-4 w-4" />
          Add University
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search universities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 rounded-xl animate-shimmer bg-muted/40" />
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((uni, i) => (
            <motion.div
              key={uni.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card className="p-5 hover:shadow-premium-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="h-12 w-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand-glow">
                    <Building2 className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex gap-1">
                    {uni.isFeatured && (
                      <Badge className="bg-gold hover:bg-gold text-white text-[10px]">
                        <Star className="h-2.5 w-2.5 mr-1 fill-current" />
                        Featured
                      </Badge>
                    )}
                    <Button size="icon" variant="ghost" className="h-7 w-7">
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <h3 className="font-display font-bold text-sm leading-tight">{uni.name}</h3>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <MapPin className="h-3 w-3" />
                  {uni.city || "Malaysia"}
                </div>

                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-border">
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase">Type</div>
                    <div className="text-xs font-semibold">{uni.type}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase">Students</div>
                    <div className="text-xs font-semibold">
                      {uni.totalStudents ? `${Math.round(uni.totalStudents / 1000)}k` : "—"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase">QS Rank</div>
                    <div className="text-xs font-semibold">#{uni.qsRanking || "—"}</div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase">Tuition From</div>
                    <div className="text-sm font-bold text-gradient-brand">
                      MYR {uni.tuitionFrom?.toLocaleString() || "—"}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    {uni.isPublished ? "Published" : "Draft"}
                  </Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
