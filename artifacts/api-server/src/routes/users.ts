import { Router, Request, Response, NextFunction } from "express";
import { db, usersTable } from "@workspace/db";
import { eq, and, gte, lte, ilike, sql } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth.js";
import { UpdateMyProfileBody, SearchProfilesQueryParams } from "@workspace/api-zod";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, "../../uploads");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      cb(new Error("Only image files are allowed"));
      return;
    }
    cb(null, true);
  },
});

const router = Router();

function userToProfile(user: typeof usersTable.$inferSelect) {
  return {
    id: user.id,
    firstName: user.firstName ?? null,
    lastName: user.lastName ?? null,
    email: user.email,
    gender: user.gender ?? null,
    dateOfBirth: user.dateOfBirth ?? null,
    phone: user.phone ?? null,
    bio: user.bio ?? null,
    religion: user.religion ?? null,
    caste: user.caste ?? null,
    subCaste: user.subCaste ?? null,
    gotra: user.gotra ?? null,
    city: user.city ?? null,
    state: user.state ?? null,
    district: user.district ?? null,
    country: user.country ?? null,
    pincode: user.pincode ?? null,
    height: user.height ?? null,
    weight: user.weight ?? null,
    education: user.education ?? null,
    collegeName: user.collegeName ?? null,
    occupation: user.occupation ?? null,
    companyName: user.companyName ?? null,
    annualIncome: user.annualIncome ?? null,
    maritalStatus: user.maritalStatus ?? null,
    motherTongue: user.motherTongue ?? null,
    diet: user.diet ?? null,
    smoking: user.smoking ?? null,
    drinking: user.drinking ?? null,
    hobbies: user.hobbies ?? null,
    profilePhoto: user.profilePhoto ?? null,
    isEmailVerified: user.isEmailVerified,
    isPremium: user.isPremium,
    registrationStep: user.registrationStep,
    isProfileComplete: user.isProfileComplete,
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
    res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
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

// POST /users/me/photo
router.post(
  "/me/photo",
  requireAuth,
  (req: Request, res: Response, next: NextFunction) => {
    upload.single("photo")(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          res.status(400).json({ error: "File size must be under 5 MB" });
          return;
        }
        res.status(400).json({ error: err.message });
        return;
      }
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      next();
    });
  },
  async (req: Request, res: Response) => {
    if (!req.file) {
      res.status(400).json({ error: "No photo uploaded" });
      return;
    }

    const photoUrl = `/api/uploads/${req.file.filename}`;

    const [updated] = await db
      .update(usersTable)
      .set({ profilePhoto: photoUrl, updatedAt: new Date() })
      .where(eq(usersTable.id, req.userId!))
      .returning();

    res.json({ photoUrl, user: userToProfile(updated) });
  }
);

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

  conditions.push(eq(usersTable.isProfileComplete, true));

  const [profiles, countResult] = await Promise.all([
    db.select().from(usersTable)
      .where(and(...conditions))
      .orderBy(sql`profile_photo NULLS LAST`, usersTable.createdAt)
      .limit(limit).offset(offset),
    db.select({ count: sql<number>`count(*)::int` }).from(usersTable).where(and(...conditions)),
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
  const id = String(req.params["id"]);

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
