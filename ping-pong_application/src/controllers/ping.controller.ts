import { type Request, type Response } from "express";
import pingService from "../services/ping.service.ts";

export const getPing = async (req: Request, res: Response): Promise<void> => {
  const count = await pingService.reqisterRequest();

  res.send(`pong ${count}`);
};
