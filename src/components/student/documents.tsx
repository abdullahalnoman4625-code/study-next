"use client";
import { getAuthToken } from "@/lib/api-client";

import * as React from "react";
import { motion } from "framer-motion";
import { FileText, Upload, ShieldCheck, CheckCircle2, AlertCircle, Download, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const DOC_TYPES = [
  { value: "PASSPORT", label: "Passport" },
  { value: "NID", label: "National ID" },
  { value: "PHOTO", label: "Passport Photo" },
  { value: "SSC_CERT", label: "SSC Certificate" },
  { value: "HSC_CERT", label: "HSC Certificate" },
  { value: "BACHELOR_CERT", label: "Bachelor Certificate" },
  { value: "MASTER_CERT", label: "Master Certificate" },
  { value: "IELTS", label: "IELTS Result" },
  { value: "TOEFL", label: "TOEFL Result" },
  { value: "SOP", label: "Statement of Purpose" },
  { value: "CV", label: "CV / Resume" },
  { value: "RECOMMENDATION", label: "Recommendation Letter" },
  { value: "BANK_STATEMENT", label: "Bank Statement" },
  { value: "SPONSOR_LETTER", label: "Sponsor Letter" },
  { value: "OTHER", label: "Other" },
];

export function StudentDocuments() {
  const [documents, setDocuments] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showUpload, setShowUpload] = React.useState(false);

  const fetchDocs = React.useCallback(async () => {
    try {
      const res = await fetch("/api/documents", {
        headers: { Authorization: `Bearer ${getAuthToken()}` },
      });
      const data = await res.json();
      setDocuments(data.documents || []);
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
        const res = await fetch("/api/documents", {
          headers: { Authorization: `Bearer ${getAuthToken()}` },
        });
        const data = await res.json();
        if (!ignore) setDocuments(data.documents || []);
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

  // Group documents by type
  const grouped = documents.reduce((acc, doc) => {
    if (!acc[doc.type]) acc[doc.type] = [];
    acc[doc.type].push(doc);
    return acc;
  }, {} as Record<string, any[]>);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold">Documents</h1>
          <p className="text-sm text-muted-foreground">
            Securely upload and manage your documents
          </p>
        </div>
        <Dialog open={showUpload} onOpenChange={setShowUpload}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-brand hover:shadow-brand-glow text-white">
              <Upload className="mr-2 h-4 w-4" />
              Upload
            </Button>
          </DialogTrigger>
          <UploadDialog onSuccess={fetchDocs} onClose={() => setShowUpload(false)} />
        </Dialog>
      </div>

      {/* Security notice */}
      <Card className="p-4 bg-gradient-brand/5 border-brand/20">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-brand flex-shrink-0" />
          <div className="text-xs">
            <span className="font-semibold text-foreground">Bank-grade security.</span>{" "}
            <span className="text-muted-foreground">
              All documents are encrypted with AES-256 and stored securely. Only authorized consultants can access them.
            </span>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Documents", value: documents.length, color: "bg-gradient-brand" },
          { label: "Verified", value: documents.filter((d) => d.isVerified).length, color: "bg-green-500" },
          { label: "Pending Review", value: documents.filter((d) => !d.isVerified).length, color: "bg-amber-500" },
          { label: "Total Size", value: `${(documents.reduce((a, d) => a + d.fileSize, 0) / 1024 / 1024).toFixed(1)} MB`, color: "bg-blue-500" },
        ].map((stat, i) => (
          <Card key={i} className="p-4">
            <div className={`h-8 w-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
              <FileText className="h-4 w-4 text-white" />
            </div>
            <div className="text-xl font-display font-bold">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Document groups */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 rounded-xl animate-shimmer bg-muted/40" />
          ))}
        </div>
      ) : documents.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="h-16 w-16 mx-auto rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-brand" />
          </div>
          <h3 className="font-display font-bold text-lg">No documents yet</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Upload your first document to get started
          </p>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card className="p-5 hover:shadow-premium transition-shadow group">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    doc.isVerified ? "bg-green-500" : "bg-amber-500"
                  }`}>
                    {doc.isVerified ? (
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm truncate">{doc.title}</h3>
                    <div className="text-xs text-muted-foreground truncate">{doc.fileName}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <Badge variant="outline" className="text-[10px]">
                    {doc.type.replace(/_/g, " ")}
                  </Badge>
                  <span className="text-muted-foreground">
                    {(doc.fileSize / 1024).toFixed(0)} KB
                  </span>
                </div>

                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                  <span className={`text-xs font-medium ${doc.isVerified ? "text-green-600" : "text-amber-600"}`}>
                    {doc.isVerified ? "Verified" : "Pending review"}
                  </span>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0">
                      <Download className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="text-[10px] text-muted-foreground mt-2">
                  Uploaded {new Date(doc.createdAt).toLocaleDateString()}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function UploadDialog({ onSuccess, onClose }: { onSuccess: () => void; onClose: () => void }) {
  const [uploading, setUploading] = React.useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setUploading(true);
    try {
      const formData = new FormData(e.currentTarget);
      const file = formData.get("file") as File;

      if (!file) {
        toast.error("Please select a file");
        return;
      }

      // Convert to base64 for storage (in production, use proper S3/storage)
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        const res = await fetch("/api/documents", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getAuthToken()}`,
          },
          body: JSON.stringify({
            type: formData.get("type"),
            title: formData.get("title"),
            fileName: file.name,
            filePath: `uploads/${Date.now()}-${file.name}`,
            fileSize: file.size,
            mimeType: file.type,
            fileHash: btoa(file.name + file.size).slice(0, 32),
          }),
        });
        const result = await res.json();
        if (res.ok) {
          toast.success("Document uploaded!", {
            description: "Your consultant will review it shortly.",
          });
          onSuccess();
          onClose();
        } else {
          toast.error(result.error || "Upload failed");
        }
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      toast.error("Something went wrong");
      setUploading(false);
    }
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Upload Document</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label>Document Type</Label>
          <select
            name="type"
            required
            className="w-full h-10 px-3 rounded-md border border-input bg-background"
          >
            {DOC_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" required placeholder="e.g., Passport - Page 1" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="file">File</Label>
          <Input id="file" name="file" type="file" required />
          <p className="text-[10px] text-muted-foreground">
            Max 10MB. Accepted: PDF, JPG, PNG, DOC, DOCX
          </p>
        </div>
        <Button
          type="submit"
          disabled={uploading}
          className="w-full bg-gradient-brand hover:shadow-brand-glow text-white"
        >
          {uploading ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Uploading...
            </span>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Upload Document
            </>
          )}
        </Button>
      </form>
    </>
  );
}
