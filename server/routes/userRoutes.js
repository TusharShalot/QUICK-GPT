import { Router } from 'express';
import { register, login, getMe } from '../controllers/userController.js';
import { auth } from '../middlewares/auth.js';
import { wrap } from '../utils/http.js';

const router = Router();
router.post('/register', wrap(register));
router.post('/login', wrap(login));
router.get('/me', auth, wrap(getMe));
export default router;
