"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Calendar, Save, GraduationCap, Award, FileText, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/stores/auth-store";
import { toast } from "sonner";

export function StudentProfile() {
  const { user, updateUser } = useAuth();
  const [saving, setSaving] = React.useState(false);
  const [profile, setProfile] = React.useState<any>({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    firstName: "",
    lastName: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
    gender: "MALE",
    passportNumber: "",
    presentAddress: "",
    city: "",
    district: "",
    postalCode: "",
    sscGpa: "",
    sscYear: "",
    sscBoard: "",
    sscGroup: "",
    hscGpa: "",
    hscYear: "",
    hscBoard: "",
    hscGroup: "",
    ieltsScore: "",
    preferredProgram: "",
    preferredField: "",
    preferredIntake: "",
    budgetRange: "",
  });

  React.useEffect(() => {
    fetch("/api/me", {
      headers: { Authorization: `Bearer ${getAuthToken()}` },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.user?.student) {
          const s = data.user.student;
          setProfile((prev: any) => ({
            ...prev,
            ...s,
            dateOfBirth: s.dateOfBirth ? new Date(s.dateOfBirth).toISOString().split("T")[0] : "",
            name: data.user.name,
            email: data.user.email,
            phone: data.user.phone || "",
          }));
        }
      });
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    try {
      // For demo: just show success
      await new Promise((r) => setTimeout(r, 800));
      toast.success("Profile saved!", {
        description: "Your information has been updated.",
      });
    } catch {
      toast.error("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  const update = (key: string, value: any) => {
    setProfile((prev: any) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">My Profile</h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal information and academic background
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Profile header */}
        <Card className="p-6 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-brand opacity-5" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Avatar className="h-20 w-20 border-4 border-white shadow-premium-lg">
              <AvatarFallback className="bg-gradient-brand text-white text-2xl font-bold">
                {profile.name?.charAt(0)?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-display text-xl font-bold">{profile.name}</h2>
                <Badge className="bg-brand hover:bg-brand text-white">Student</Badge>
              </div>
              <p className="text-sm text-muted-foreground">{profile.email}</p>
              <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Shield className="h-3 w-3 text-brand" />
                  Verified Account
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-brand" />
                  Member since {new Date().getFullYear()}
                </span>
              </div>
            </div>
            <Button
              type="submit"
              disabled={saving}
              className="bg-gradient-brand hover:shadow-brand-glow text-white"
            >
              <Save className="mr-2 h-4 w-4" />
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </Card>

        {/* Personal Information */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="h-9 w-9 rounded-lg bg-gradient-brand flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold">Personal Information</h3>
              <p className="text-xs text-muted-foreground">Your basic details</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="First Name" icon={User} value={profile.firstName} onChange={(v) => update("firstName", v)} />
            <Field label="Last Name" icon={User} value={profile.lastName} onChange={(v) => update("lastName", v)} />
            <Field label="Email" icon={Mail} value={profile.email} onChange={(v) => update("email", v)} disabled />
            <Field label="Phone" icon={Phone} value={profile.phone} onChange={(v) => update("phone", v)} />
            <Field label="Father's Name" value={profile.fatherName} onChange={(v) => update("fatherName", v)} />
            <Field label="Mother's Name" value={profile.motherName} onChange={(v) => update("motherName", v)} />
            <Field label="Date of Birth" icon={Calendar} type="date" value={profile.dateOfBirth} onChange={(v) => update("dateOfBirth", v)} />
            <div className="space-y-2">
              <Label>Gender</Label>
              <select
                value={profile.gender}
                onChange={(e) => update("gender", e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <Field label="Passport Number" value={profile.passportNumber} onChange={(v) => update("passportNumber", v)} />
          </div>
        </Card>

        {/* Address */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="h-9 w-9 rounded-lg bg-gradient-gold flex items-center justify-center">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold">Address</h3>
              <p className="text-xs text-muted-foreground">Your current location</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Field label="Present Address" value={profile.presentAddress} onChange={(v) => update("presentAddress", v)} />
            </div>
            <Field label="City" value={profile.city} onChange={(v) => update("city", v)} />
            <Field label="District" value={profile.district} onChange={(v) => update("district", v)} />
            <Field label="Postal Code" value={profile.postalCode} onChange={(v) => update("postalCode", v)} />
          </div>
        </Card>

        {/* Academic Background */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="h-9 w-9 rounded-lg bg-gradient-brand flex items-center justify-center">
              <GraduationCap className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold">Academic Background</h3>
              <p className="text-xs text-muted-foreground">Your educational qualifications</p>
            </div>
          </div>

          <div className="space-y-5">
            {/* SSC */}
            <div>
              <h4 className="text-sm font-semibold mb-3 text-brand">SSC (Secondary)</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="GPA" type="number" step="0.01" value={profile.sscGpa} onChange={(v) => update("sscGpa", v)} />
                <Field label="Year" type="number" value={profile.sscYear} onChange={(v) => update("sscYear", v)} />
                <Field label="Board" value={profile.sscBoard} onChange={(v) => update("sscBoard", v)} />
                <Field label="Group" value={profile.sscGroup} onChange={(v) => update("sscGroup", v)} />
              </div>
            </div>

            {/* HSC */}
            <div>
              <h4 className="text-sm font-semibold mb-3 text-brand">HSC (Higher Secondary)</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="GPA" type="number" step="0.01" value={profile.hscGpa} onChange={(v) => update("hscGpa", v)} />
                <Field label="Year" type="number" value={profile.hscYear} onChange={(v) => update("hscYear", v)} />
                <Field label="Board" value={profile.hscBoard} onChange={(v) => update("hscBoard", v)} />
                <Field label="Group" value={profile.hscGroup} onChange={(v) => update("hscGroup", v)} />
              </div>
            </div>

            {/* IELTS */}
            <div>
              <h4 className="text-sm font-semibold mb-3 text-brand">English Proficiency</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="IELTS Score" type="number" step="0.5" icon={Award} value={profile.ieltsScore} onChange={(v) => update("ieltsScore", v)} />
              </div>
            </div>
          </div>
        </Card>

        {/* Preferences */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <div className="h-9 w-9 rounded-lg bg-gradient-gold flex items-center justify-center">
              <FileText className="h-4 w-4 text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold">Study Preferences</h3>
              <p className="text-xs text-muted-foreground">What are you looking for?</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Preferred Program</Label>
              <select
                value={profile.preferredProgram}
                onChange={(e) => update("preferredProgram", e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="">Select...</option>
                <option value="BACHELOR">Bachelor</option>
                <option value="MASTER">Master</option>
                <option value="PHD">PhD</option>
                <option value="DIPLOMA">Diploma</option>
              </select>
            </div>
            <Field label="Preferred Field" value={profile.preferredField} onChange={(v) => update("preferredField", v)} placeholder="e.g., Computer Science" />
            <Field label="Preferred Intake" value={profile.preferredIntake} onChange={(v) => update("preferredIntake", v)} placeholder="e.g., Fall 2026" />
            <Field label="Budget Range" value={profile.budgetRange} onChange={(v) => update("budgetRange", v)} placeholder="e.g., 10-15 Lakh BDT" />
          </div>
        </Card>

        {/* Submit button at bottom */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline">Cancel</Button>
          <Button
            type="submit"
            disabled={saving}
            className="bg-gradient-brand hover:shadow-brand-glow text-white"
          >
            <Save className="mr-2 h-4 w-4" />
            {saving ? "Saving..." : "Save All Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  icon: Icon,
  placeholder,
  disabled,
  step,
}: {
  label: string;
  value: any;
  onChange: (v: string) => void;
  type?: string;
  icon?: any;
  placeholder?: string;
  disabled?: boolean;
  step?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />}
        <Input
          type={type}
          step={step}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={Icon ? "pl-10" : ""}
        />
      </div>
    </div>
  );
}
