import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "100");

    const where: any = { isPublished: true };
    if (featured === "true") where.isFeatured = true;
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { city: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const universities = await db.university.findMany({
      where,
      orderBy: [{ isFeatured: "desc" }, { ranking: "asc" }, { name: "asc" }],
      take: limit,
    });

    return NextResponse.json({ universities });
  } catch (error) {
    console.error("Get universities error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
