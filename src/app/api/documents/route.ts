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
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const student = await db.student.findUnique({
      where: { userId: payload.userId },
    });

    const where: any = {};
    if (student) where.studentId = student.id;
    else where.uploaderId = payload.userId;

    const documents = await db.document.findMany({
      where,
      include: {
        student: { select: { firstName: true, lastName: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ documents });
  } catch (error) {
    console.error("Get documents error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const payload = verifyToken(authHeader.substring(7));
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const body = await request.json();
    const { type, title, fileName, filePath, fileSize, mimeType, fileHash, applicationId } = body;

    // Get student
    const student = await db.student.findUnique({
      where: { userId: payload.userId },
    });

    if (!student && payload.role === "STUDENT") {
      return NextResponse.json(
        { error: "Student profile not found" },
        { status: 404 }
      );
    }

    const document = await db.document.create({
      data: {
        studentId: student?.id || null,
        applicationId: applicationId || null,
        uploaderId: payload.userId,
        type,
        title,
        fileName,
        filePath,
        fileSize: parseInt(fileSize) || 0,
        mimeType,
        fileHash,
        isEncrypted: true,
      },
    });

    // Audit log
    await db.auditLog.create({
      data: {
        userId: payload.userId,
        action: "CREATE",
        resource: "DOCUMENT",
        resourceId: document.id,
        ipAddress: getClientIP(request),
        userAgent: getUserAgent(request),
        details: JSON.stringify({ type, title, fileName }),
        severity: "INFO",
      },
    });

    return NextResponse.json({ document });
  } catch (error) {
    console.error("Upload document error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
