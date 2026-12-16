import { Router } from 'express';
import { getChats, createChat, deleteChat } from '../controllers/chatController.js';
import { sendMessage } from '../controllers/messageController.js';
import { auth } from '../middlewares/auth.js';
import { wrap } from '../utils/http.js';

const router = Router();
router.use(auth);
router.get('/', wrap(getChats));
router.post('/', wrap(createChat));
router.delete('/:id', wrap(deleteChat));
router.post('/:id/messages', wrap(sendMessage));
export default router;
