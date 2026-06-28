import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { db, usersTable, sessionsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { signToken, verifyToken } from "../lib/jwt.js";
import {
  RegisterUserBody,
  LoginUserBody,
  ForgotPasswordBody,
  ResetPasswordBody,
  VerifyEmailBody,
} from "@workspace/api-zod";
import crypto from "crypto";

const router = Router();

function userToProfile(user: typeof usersTable.$inferSelect) {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    gender: user.gender,
    dateOfBirth: user.dateOfBirth ?? null,
    phone: user.phone ?? null,
    bio: user.bio ?? null,
    religion: user.religion ?? null,
    caste: user.caste ?? null,
    city: user.city ?? null,
    state: user.state ?? null,
    country: user.country ?? null,
    height: user.height ?? null,
    education: user.education ?? null,
    occupation: user.occupation ?? null,
    annualIncome: user.annualIncome ?? null,
    maritalStatus: user.maritalStatus ?? null,
    diet: user.diet ?? null,
    profilePhoto: user.profilePhoto ?? null,
    isEmailVerified: user.isEmailVerified,
    isPremium: user.isPremium,
    createdAt: user.createdAt.toISOString(),
  };
}

// POST /auth/register
router.post("/register", async (req: Request, res: Response) => {
  const parsed = RegisterUserBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
    return;
  }

  const { firstName, lastName, email, password, gender, dateOfBirth, phone } = parsed.data;

  const existing = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
  if (existing.length > 0) {
    res.status(409).json({ error: "Email already registered" });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const verifyToken = crypto.randomBytes(32).toString("hex");

  const [user] = await db
    .insert(usersTable)
    .values({
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      gender: gender as "male" | "female" | "other",
      dateOfBirth: dateOfBirth ?? null,
      phone: phone ?? null,
      emailVerifyToken: verifyToken,
    })
    .returning();

  const token = signToken({ userId: user.id });

  res.status(201).json({ token, user: userToProfile(user) });
});

// POST /auth/login
router.post("/login", async (req: Request, res: Response) => {
  const parsed = LoginUserBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { email, password } = parsed.data;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email.toLowerCase()))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    res.status(401).json({ error: "Invalid email or password" });
    return;
  }

  // Create session record
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const token = signToken({ userId: user.id, isAdmin: user.isAdmin });

  await db.insert(sessionsTable).values({
    userId: user.id,
    token,
    userAgent: req.headers["user-agent"] ?? null,
    ipAddress: req.ip ?? null,
    expiresAt,
  });

  res.json({ token, user: userToProfile(user) });
});

// POST /auth/logout
router.post("/logout", async (req: Request, res: Response) => {
  const authHeader = req.headers["authorization"];
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7);
    await db.delete(sessionsTable).where(eq(sessionsTable.token, token));
  }
  res.json({ message: "Logged out successfully" });
});

// POST /auth/forgot-password
router.post("/forgot-password", async (req: Request, res: Response) => {
  const parsed = ForgotPasswordBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { email } = parsed.data;
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email.toLowerCase()))
    .limit(1);

  if (!user) {
    // Don't reveal if email exists
    res.json({ message: "If this email is registered, you will receive a reset link shortly." });
    return;
  }

  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await db
    .update(usersTable)
    .set({ passwordResetToken: resetToken, passwordResetExpiry: resetExpiry })
    .where(eq(usersTable.id, user.id));

  // In production: send email with reset link containing resetToken
  req.log.info({ email, resetToken }, "Password reset requested");

  res.json({ message: "If this email is registered, you will receive a reset link shortly." });
});

// POST /auth/reset-password
router.post("/reset-password", async (req: Request, res: Response) => {
  const parsed = ResetPasswordBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { token, password } = parsed.data;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.passwordResetToken, token))
    .limit(1);

  if (!user || !user.passwordResetExpiry || user.passwordResetExpiry < new Date()) {
    res.status(400).json({ error: "Invalid or expired reset token" });
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  await db
    .update(usersTable)
    .set({
      password: hashedPassword,
      passwordResetToken: null,
      passwordResetExpiry: null,
    })
    .where(eq(usersTable.id, user.id));

  // Invalidate all sessions
  await db.delete(sessionsTable).where(eq(sessionsTable.userId, user.id));

  res.json({ message: "Password reset successfully. Please login with your new password." });
});

// POST /auth/verify-email
router.post("/verify-email", async (req: Request, res: Response) => {
  const parsed = VerifyEmailBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { token } = parsed.data;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.emailVerifyToken, token))
    .limit(1);

  if (!user) {
    res.status(400).json({ error: "Invalid verification token" });
    return;
  }

  await db
    .update(usersTable)
    .set({ isEmailVerified: true, emailVerifyToken: null })
    .where(eq(usersTable.id, user.id));

  res.json({ message: "Email verified successfully. You can now login." });
});

export default router;
