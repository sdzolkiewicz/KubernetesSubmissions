import { Router, type Request, type Response } from "express";
import pingRoutes from "./ping.routes.ts";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("ok");
});
router.use("/pingpong", pingRoutes);

export default router;
