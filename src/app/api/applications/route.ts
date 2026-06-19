import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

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

    if (!student) {
      return NextResponse.json({ applications: [] });
    }

    const applications = await db.application.findMany({
      where: { studentId: student.id },
      include: {
        university: {
          select: {
            id: true,
            name: true,
            city: true,
            logoUrl: true,
          },
        },
        timeline: {
          orderBy: { createdAt: "desc" },
        },
        payments: true,
        documents: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ applications });
  } catch (error) {
    console.error("Get applications error:", error);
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
    const { universityId, programName, programLevel, intake, duration } = body;

    // Get student
    const student = await db.student.findUnique({
      where: { userId: payload.userId },
    });

    if (!student) {
      return NextResponse.json(
        { error: "Student profile not found" },
        { status: 404 }
      );
    }

    // Validate university
    const university = await db.university.findUnique({
      where: { id: universityId },
    });

    if (!university) {
      return NextResponse.json(
        { error: "University not found" },
        { status: 404 }
      );
    }

    // Generate application code
    const year = new Date().getFullYear();
    const count = await db.application.count();
    const applicationCode = `SNM-${year}-${String(count + 1).padStart(5, "0")}`;

    const application = await db.application.create({
      data: {
        applicationCode,
        studentId: student.id,
        universityId,
        applicantUserId: payload.userId,
        programName,
        programLevel,
        intake,
        duration,
        status: "DRAFT",
        tuitionFee: body.tuitionFee || null,
      },
    });

    // Add timeline entry
    await db.applicationTimeline.create({
      data: {
        applicationId: application.id,
        event: "APPLICATION_CREATED",
        description: "Application created by student",
        performedById: payload.userId,
        performedByName: payload.name,
      },
    });

    return NextResponse.json({ application });
  } catch (error) {
    console.error("Create application error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
