import { type Request, type Response } from "express";
import pingService from "../services/ping.service.ts";

export const handlePingPong = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const count = await pingService.reqisterRequest();

  res.send(`pong ${count}`);
};
export const getPings = async (req: Request, res: Response): Promise<void> => {
  const count = await pingService.getPings();

  res.send(count);
};
