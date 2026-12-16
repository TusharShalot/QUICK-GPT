import { Router } from 'express';
import { getPlans, checkout, confirmPayment } from '../controllers/creditController.js';
import { auth } from '../middlewares/auth.js';
import { wrap } from '../utils/http.js';

const router = Router();
router.get('/plans', wrap(getPlans));
router.post('/checkout', auth, wrap(checkout));
router.post('/checkout/confirm', auth, wrap(confirmPayment));
export default router;
