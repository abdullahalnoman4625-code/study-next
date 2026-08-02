import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const testimonials = await db.testimonial.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { order: "asc" }],
    });
    return NextResponse.json({ testimonials });
  } catch (error) {
    console.error("Get testimonials error:", error);
    return NextResponse.json({ testimonials: [] }, { status: 200 });
  }
}
