// URLs for /api/videos
import { Router } from 'express';
import { getVideos, getVideo, uploadVideo, toggleLike } from '../controllers/video.controller.js';
import { getComments, addComment } from '../controllers/comment.controller.js';
import { protect, optionalAuth } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = Router();
router.get('/', getVideos);
router.post('/', protect, upload.fields([{ name: 'video', maxCount: 1 }, { name: 'thumbnail', maxCount: 1 }]), uploadVideo);
router.get('/:id', optionalAuth, getVideo);
router.post('/:id/like', protect, toggleLike);
router.get('/:id/comments', getComments);
router.post('/:id/comments', protect, addComment);
export default router;