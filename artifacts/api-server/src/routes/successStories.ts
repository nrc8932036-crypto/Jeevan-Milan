import { Router, Request, Response } from "express";
import { db, successStoriesTable } from "@workspace/db";

const router = Router();

// GET /success-stories
router.get("/", async (_req: Request, res: Response) => {
  const stories = await db.select().from(successStoriesTable).orderBy(successStoriesTable.marriageYear);
  res.json(
    stories.map((s) => ({
      id: s.id,
      groomName: s.groomName,
      brideName: s.brideName,
      marriageYear: s.marriageYear,
      story: s.story,
      photoUrl: s.photoUrl,
      city: s.city ?? null,
    }))
  );
});

export default router;
