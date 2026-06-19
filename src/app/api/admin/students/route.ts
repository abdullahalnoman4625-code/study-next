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
    if (!payload || payload.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const stage = searchParams.get("stage");
    const limit = parseInt(searchParams.get("limit") || "100");

    const where: any = {};
    if (stage) where.stage = stage;
    if (search) {
      where.OR = [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { user: { email: { contains: search } } },
        { user: { phone: { contains: search } } },
        { passportNumber: { contains: search } },
      ];
    }

    const students = await db.student.findMany({
      where,
      include: {
        user: {
          select: { email: true, phone: true, name: true, lastLoginAt: true },
        },
        applications: {
          select: {
            id: true,
            applicationCode: true,
            status: true,
            university: { select: { name: true } },
            programName: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });

    return NextResponse.json({ students });
  } catch (error) {
    console.error("Admin students error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
