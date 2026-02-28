// src/routes/analytics.routes.ts
import { Router } from 'express';
import { getOverview, getChartData, getActivity } from '../controllers/analytics.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/overview', getOverview);
router.get('/charts', getChartData);
router.get('/activity', getActivity);

export default router;
