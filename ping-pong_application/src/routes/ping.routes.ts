import { Router } from "express";
import { handlePingPong, getPings } from "../controllers/ping.controller.ts";

const router = Router();

router.get("/pingpong", handlePingPong);
router.get("/pings", getPings);
export default router;
