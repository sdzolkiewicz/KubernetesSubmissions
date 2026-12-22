import { Router } from 'express';
import { getLogsWithPings } from '../services/logsWithPingsFacade.ts';

const router = Router();

router.get('/', async (req, res) => {
  res.send(await getLogsWithPings());
});

export default router;
