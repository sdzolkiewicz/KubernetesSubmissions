import { Router } from "express";
import { generateStatus } from "../services/status.ts";

const router = Router();

router.get("/", (req, res) => {
  res.send("hello world");
});

router.get("/status", (req, res) => {
  res.send(generateStatus());
});

export default router;
