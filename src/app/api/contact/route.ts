import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyToken, getClientIP, getUserAgent } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    // Store as a notification for admins
    const admins = await db.user.findMany({
      where: { role: "ADMIN", status: "ACTIVE" },
      select: { id: true },
    });

    const ip = getClientIP(request);
    const userAgent = getUserAgent(request);

    for (const admin of admins) {
      await db.notification.create({
        data: {
          userId: admin.id,
          type: "MESSAGE",
          title: `New inquiry from ${name}`,
          message: `Email: ${email}\nPhone: ${phone || "N/A"}\n\n${message}`,
          metadata: JSON.stringify({ name, email, phone, ip, userAgent, createdAt: new Date().toISOString() }),
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent. We'll respond within 24 hours.",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
