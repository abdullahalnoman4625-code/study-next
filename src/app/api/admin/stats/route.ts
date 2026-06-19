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

    if (payload.role !== "ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [
      totalStudents,
      totalApplications,
      totalUniversities,
      totalPayments,
      totalRevenue,
      pendingApplications,
      approvedVisas,
      recentApplications,
      applicationsByStatus,
      monthlyApplications,
    ] = await Promise.all([
      db.student.count(),
      db.application.count(),
      db.university.count(),
      db.payment.count(),
      db.payment.aggregate({ _sum: { amountInBDT: true }, where: { status: "COMPLETED" } }),
      db.application.count({ where: { status: "SUBMITTED" } }),
      db.application.count({ where: { status: "VISA_APPROVED" } }),
      db.application.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: {
          student: { select: { firstName: true, lastName: true, user: { select: { email: true, phone: true } } } },
          university: { select: { name: true, city: true } },
        },
      }),
      db.application.groupBy({
        by: ["status"],
        _count: { status: true },
      }),
      db.application.findMany({
        where: { createdAt: { gte: new Date(new Date().setMonth(new Date().getMonth() - 6)) } },
        select: { createdAt: true, status: true },
      }),
    ]);

    // Format monthly data
    const monthly: { month: string; count: number }[] = [];
    const monthsBack = 6;
    for (let i = monthsBack - 1; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const monthName = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
      const count = monthlyApplications.filter((a) => {
        const ad = new Date(a.createdAt);
        return ad.getMonth() === d.getMonth() && ad.getFullYear() === d.getFullYear();
      }).length;
      monthly.push({ month: monthName, count });
    }

    return NextResponse.json({
      stats: {
        totalStudents,
        totalApplications,
        totalUniversities,
        totalPayments,
        totalRevenue: totalRevenue._sum.amountInBDT || 0,
        pendingApplications,
        approvedVisas,
      },
      recentApplications,
      applicationsByStatus,
      monthlyApplications: monthly,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
