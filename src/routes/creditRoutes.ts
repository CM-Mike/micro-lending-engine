import { Router } from 'express';
import { getCreditScore } from '../controllers/creditController';

const router = Router();

// Endpoint path will resolve to: /api/v1/credit-score/:merchantId
router.get('/credit-score/:merchantId', getCreditScore);

export default router;