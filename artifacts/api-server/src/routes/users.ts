import { Router, Request, Response } from "express";
import { db, usersTable } from "@workspace/db";
import { eq, and, gte, lte, ilike, sql, ne } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth.js";
import { UpdateMyProfileBody, SearchProfilesQueryParams } from "@workspace/api-zod";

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

// GET /users/me
router.get("/me", requireAuth, async (req: Request, res: Response) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, req.userId!))
    .limit(1);

  if (!user) {
    res.status(401).json({ error: "User not found" });
    return;
  }

  res.json(userToProfile(user));
});

// PATCH /users/me
router.patch("/me", requireAuth, async (req: Request, res: Response) => {
  const parsed = UpdateMyProfileBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const updateData = parsed.data;

  const [updated] = await db
    .update(usersTable)
    .set({ ...updateData, updatedAt: new Date() })
    .where(eq(usersTable.id, req.userId!))
    .returning();

  res.json(userToProfile(updated));
});

// GET /users/search
router.get("/search", async (req: Request, res: Response) => {
  const parsed = SearchProfilesQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid query parameters" });
    return;
  }

  const { gender, minAge, maxAge, religion, city, page = 1, limit = 12 } = parsed.data;

  const conditions = [eq(usersTable.isAdmin, false)];

  if (gender) conditions.push(eq(usersTable.gender, gender as "male" | "female" | "other"));

  if (religion) conditions.push(ilike(usersTable.religion, `%${religion}%`));
  if (city) conditions.push(ilike(usersTable.city, `%${city}%`));

  if (minAge || maxAge) {
    const today = new Date();
    if (maxAge) {
      const minBirth = new Date(today.getFullYear() - maxAge, today.getMonth(), today.getDate());
      conditions.push(gte(usersTable.dateOfBirth, minBirth.toISOString().split("T")[0]!));
    }
    if (minAge) {
      const maxBirth = new Date(today.getFullYear() - minAge, today.getMonth(), today.getDate());
      conditions.push(lte(usersTable.dateOfBirth, maxBirth.toISOString().split("T")[0]!));
    }
  }

  const offset = (page - 1) * limit;

  const [profiles, countResult] = await Promise.all([
    db
      .select()
      .from(usersTable)
      .where(and(...conditions))
      .limit(limit)
      .offset(offset),
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(usersTable)
      .where(and(...conditions)),
  ]);

  res.json({
    profiles: profiles.map(userToProfile),
    total: countResult[0]?.count ?? 0,
    page,
    limit,
  });
});

// GET /users/:id
router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(and(eq(usersTable.id, id), eq(usersTable.isAdmin, false)))
    .limit(1);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(userToProfile(user));
});

export default router;
