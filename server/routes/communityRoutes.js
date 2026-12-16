import { Router } from 'express';
import { getImages } from '../controllers/communityController.js';
import { auth } from '../middlewares/auth.js';
import { wrap } from '../utils/http.js';

const router = Router();
router.get('/', auth, wrap(getImages));
export default router;
