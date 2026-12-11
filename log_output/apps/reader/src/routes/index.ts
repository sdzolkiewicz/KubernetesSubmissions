import { Router } from 'express';
import { getStatus } from '../services/status.ts';

const router = Router();

router.get('/status', async (req, res) => {
  res.send(await getStatus());
});

export default router;
