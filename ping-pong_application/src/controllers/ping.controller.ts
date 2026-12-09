import { type Request, type Response } from "express";
import pingService from "../services/ping.service.ts";

export const getPing = (req: Request, res: Response): void => {
  const count = pingService.reqisterRequest();

  res.send(`pong ${count}`);
};
