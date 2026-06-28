import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { db, usersTable } from "@workspace/db";
import { eq, sql, and, gte } from "drizzle-orm";
import { signToken } from "../lib/jwt.js";
import { AdminLoginBody, ListAdminUsersQueryParams } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/auth.js";

const router = Router();

// POST /admin/login
router.post("/login", async (req: Request, res: Response) => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const { email, password } = parsed.data;

  const [admin] = await db
    .select()
    .from(usersTable)
    .where(and(eq(usersTable.email, email.toLowerCase()), eq(usersTable.isAdmin, true)))
    .limit(1);

  if (!admin) {
    res.status(401).json({ error: "Invalid admin credentials" });
    return;
  }

  const isValid = await bcrypt.compare(password, admin.password);
  if (!isValid) {
    res.status(401).json({ error: "Invalid admin credentials" });
    return;
  }

  const token = signToken({ userId: admin.id, isAdmin: true });

  res.json({
    token,
    user: {
      id: admin.id,
      firstName: admin.firstName,
      lastName: admin.lastName,
      email: admin.email,
      gender: admin.gender,
      dateOfBirth: admin.dateOfBirth ?? null,
      phone: admin.phone ?? null,
      bio: admin.bio ?? null,
      religion: admin.religion ?? null,
      caste: admin.caste ?? null,
      city: admin.city ?? null,
      state: admin.state ?? null,
      country: admin.country ?? null,
      height: admin.height ?? null,
      education: admin.education ?? null,
      occupation: admin.occupation ?? null,
      annualIncome: admin.annualIncome ?? null,
      maritalStatus: admin.maritalStatus ?? null,
      diet: admin.diet ?? null,
      profilePhoto: admin.profilePhoto ?? null,
      isEmailVerified: admin.isEmailVerified,
      isPremium: admin.isPremium,
      createdAt: admin.createdAt.toISOString(),
    },
  });
});

// GET /admin/stats
router.get("/stats", requireAdmin, async (_req: Request, res: Response) => {
  const thisMonthStart = new Date();
  thisMonthStart.setDate(1);
  thisMonthStart.setHours(0, 0, 0, 0);

  const [
    totalResult,
    maleResult,
    femaleResult,
    premiumResult,
    verifiedResult,
    newThisMonthResult,
  ] = await Promise.all([
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(eq(usersTable.isAdmin, false)),
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(and(eq(usersTable.gender, "male"), eq(usersTable.isAdmin, false))),
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(and(eq(usersTable.gender, "female"), eq(usersTable.isAdmin, false))),
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(and(eq(usersTable.isPremium, true), eq(usersTable.isAdmin, false))),
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(and(eq(usersTable.isEmailVerified, true), eq(usersTable.isAdmin, false))),
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(and(gte(usersTable.createdAt, thisMonthStart), eq(usersTable.isAdmin, false))),
  ]);

  res.json({
    totalUsers: totalResult[0]?.count ?? 0,
    totalMale: maleResult[0]?.count ?? 0,
    totalFemale: femaleResult[0]?.count ?? 0,
    premiumUsers: premiumResult[0]?.count ?? 0,
    verifiedUsers: verifiedResult[0]?.count ?? 0,
    newThisMonth: newThisMonthResult[0]?.count ?? 0,
  });
});

// GET /admin/users
router.get("/users", requireAdmin, async (req: Request, res: Response) => {
  const parsed = ListAdminUsersQueryParams.safeParse(req.query);
  const page = parsed.success ? (parsed.data.page ?? 1) : 1;
  const limit = parsed.success ? (parsed.data.limit ?? 20) : 20;
  const offset = (page - 1) * limit;

  const [users, countResult] = await Promise.all([
    db
      .select()
      .from(usersTable)
      .where(eq(usersTable.isAdmin, false))
      .limit(limit)
      .offset(offset)
      .orderBy(usersTable.createdAt),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(usersTable)
      .where(eq(usersTable.isAdmin, false)),
  ]);

  res.json({
    users: users.map((u) => ({
      id: u.id,
      firstName: u.firstName,
      lastName: u.lastName,
      email: u.email,
      gender: u.gender,
      isEmailVerified: u.isEmailVerified,
      isPremium: u.isPremium,
      createdAt: u.createdAt.toISOString(),
    })),
    total: countResult[0]?.count ?? 0,
    page,
    limit,
  });
});

export default router;
