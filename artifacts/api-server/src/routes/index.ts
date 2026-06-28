import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import usersRouter from "./users.js";
import adminRouter from "./admin.js";
import successStoriesRouter from "./successStories.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/users", usersRouter);
router.use("/admin", adminRouter);
router.use("/success-stories", successStoriesRouter);

export default router;
