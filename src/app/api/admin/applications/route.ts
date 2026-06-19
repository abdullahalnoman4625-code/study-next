import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyToken, getClientIP, getUserAgent } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const payload = verifyToken(authHeader.substring(7));
    if (!payload || payload.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where: any = {};
    if (status) where.status = status;

    const applications = await db.application.findMany({
      where,
      include: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            user: { select: { email: true, phone: true } },
          },
        },
        university: { select: { name: true, city: true } },
        payments: { select: { id: true, amount: true, status: true, type: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ applications });
  } catch (error) {
    console.error("Admin applications error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const payload = verifyToken(authHeader.substring(7));
    if (!payload || payload.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { applicationId, status, adminNotes, consultantNotes, rejectionReason } = body;

    const existing = await db.application.findUnique({
      where: { id: applicationId },
    });

    if (!existing) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    const updateData: any = {};
    if (status) updateData.status = status;
    if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
    if (consultantNotes !== undefined) updateData.consultantNotes = consultantNotes;
    if (rejectionReason !== undefined) updateData.rejectionReason = rejectionReason;

    // Add timestamp based on status
    const now = new Date();
    if (status === "SUBMITTED" && !existing.submittedAt) updateData.submittedAt = now;
    if (status === "OFFER_RECEIVED" && !existing.offerDate) updateData.offerDate = now;
    if (status === "VISA_FILED" && !existing.visaFiledDate) updateData.visaFiledDate = now;
    if (status === "VISA_APPROVED" && !existing.visaDecisionDate) updateData.visaDecisionDate = now;
    if (status === "ENROLLED" && !existing.enrollmentDate) updateData.enrollmentDate = now;

    const updated = await db.application.update({
      where: { id: applicationId },
      data: updateData,
    });

    // Add timeline
    if (status && status !== existing.status) {
      await db.applicationTimeline.create({
        data: {
          applicationId,
          event: `STATUS_CHANGED`,
          description: `Status changed from ${existing.status} to ${status}`,
          performedById: payload.userId,
          performedByName: payload.name,
          metadata: JSON.stringify({ from: existing.status, to: status }),
        },
      });
    }

    // Audit log
    await db.auditLog.create({
      data: {
        userId: payload.userId,
        action: "UPDATE",
        resource: "APPLICATION",
        resourceId: applicationId,
        ipAddress: getClientIP(request),
        userAgent: getUserAgent(request),
        details: JSON.stringify({ from: existing, to: updateData }),
        severity: "INFO",
      },
    });

    return NextResponse.json({ application: updated });
  } catch (error) {
    console.error("Update application error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
