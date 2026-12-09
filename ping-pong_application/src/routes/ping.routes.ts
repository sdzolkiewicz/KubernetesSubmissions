import { Router } from "express";
import { getPing } from "../controllers/ping.controller.ts";

const router = Router();

router.get("/", getPing);

export default router;
