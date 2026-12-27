// URLs for /api/users
import { Router } from 'express';
import { getChannel, getChannelVideos, toggleSubscribe, getHistory } from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.get('/history', protect, getHistory); // must stay above /:id
router.get('/:id', getChannel);
router.get('/:id/videos', getChannelVideos);
router.post('/:id/subscribe', protect, toggleSubscribe);
export default router;