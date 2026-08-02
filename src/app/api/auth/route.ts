import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  hashPassword,
  verifyPassword,
  signToken,
  validateEmail,
  validatePhone,
  validatePassword,
  checkRateLimit,
  getClientIP,
  getUserAgent,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    const ip = getClientIP(request);
    const userAgent = getUserAgent(request);

    // Rate limiting
    const rateLimit = checkRateLimit(`auth:${ip}`, 10, 15 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many attempts. Please try again later." },
        { status: 429 }
      );
    }

    if (action === "register") {
      return await handleRegister(body, ip, userAgent);
    } else if (action === "login") {
      return await handleLogin(body, ip, userAgent);
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function handleRegister(
  body: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  },
  ip: string,
  userAgent: string
) {
  const { name, email, password, phone } = body;

  // Validation
  if (!name || name.trim().length < 2) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  if (!validateEmail(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  if (phone && !validatePhone(phone)) {
    return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
  }
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) {
    return NextResponse.json(
      { error: passwordCheck.errors[0] },
      { status: 400 }
    );
  }

  // Check if user exists
  const existing = await db.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 }
    );
  }

  // Create user
  const passwordHash = await hashPassword(password);
  const user = await db.user.create({
    data: {
      email: email.toLowerCase(),
      name,
      phone,
      passwordHash,
      role: "STUDENT",
      status: "ACTIVE",
      emailVerified: new Date(),
    },
  });

  // Create student profile
  await db.student.create({
    data: {
      userId: user.id,
      firstName: name.split(" ")[0] || name,
      lastName: name.split(" ").slice(1).join(" ") || "",
    },
  });

  // Audit log
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "REGISTER",
      resource: "USER",
      resourceId: user.id,
      ipAddress: ip,
      userAgent,
      details: JSON.stringify({ email, role: "STUDENT" }),
      severity: "INFO",
    },
  });

  // Generate token
  const token = signToken({
    userId: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
    },
    token,
  });
}

async function handleLogin(
  body: { email: string; password: string },
  ip: string,
  userAgent: string
) {
  const { email, password } = body;

  if (!validateEmail(email) || !password) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 400 }
    );
  }

  const user = await db.user.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (!user) {
    await db.securityEvent.create({
      data: {
        type: "FAILED_LOGIN",
        ipAddress: ip,
        userAgent,
        details: JSON.stringify({ email, reason: "user_not_found" }),
        blocked: false,
      },
    });
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    );
  }

  if (user.status !== "ACTIVE") {
    return NextResponse.json(
      { error: "Account suspended. Please contact support." },
      { status: 403 }
    );
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    await db.securityEvent.create({
      data: {
        type: "FAILED_LOGIN",
        ipAddress: ip,
        userAgent,
        userId: user.id,
        details: JSON.stringify({ email, reason: "wrong_password" }),
        blocked: false,
      },
    });
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 }
    );
  }

  // Update last login
  await db.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  // Audit log
  await db.auditLog.create({
    data: {
      userId: user.id,
      action: "LOGIN",
      resource: "USER",
      resourceId: user.id,
      ipAddress: ip,
      userAgent,
      severity: "INFO",
    },
  });

  const token = signToken({
    userId: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  });

  return NextResponse.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
    },
    token,
  });
}
