// List, watch, upload and like videos
import Video from '../models/Video.js';
import User from '../models/User.js';

const fileUrl = (req, file) => `${req.protocol}://${req.get('host')}/uploads/${file.filename}`;

// All videos, or search by title with ?q=
export async function getVideos(req, res) {
    const q = String(req.query.q || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // make search text safe
    const videos = await Video.find(q ? { title: new RegExp(q, 'i') } : {})
        .populate('owner', 'name').sort('-createdAt');
    res.json(videos);
}

// One video: add a view and save it to history
export async function getVideo(req, res) {
    const video = await Video.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
        .populate('owner', 'name');
    if (!video) return res.status(404).json({ message: 'Video not found' });
    if (req.userId) {
        await User.findByIdAndUpdate(req.userId, { $pull: { history: video._id } });
        await User.findByIdAndUpdate(req.userId, { $push: { history: video._id } });
    }
    res.json({ ...video.toObject(), likes: video.likedBy.length });
}

export async function uploadVideo(req, res) {
    const videoFile = req.files?.video?.[0];
    const thumb = req.files?.thumbnail?.[0];
    if (!videoFile || !thumb)
        return res.status(400).json({ message: 'Video (mp4/webm) and thumbnail (jpg/png) are required' });
    const video = await Video.create({
        title: req.body.title,
        description: req.body.description,
        videoUrl: fileUrl(req, videoFile),
        thumbnailUrl: fileUrl(req, thumb),
        owner: req.userId,
    });
    res.status(201).json(video);
}

// Like, or remove the like if already liked
export async function toggleLike(req, res) {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    if (video.likedBy.some((id) => id.equals(req.userId))) video.likedBy.pull(req.userId);
    else video.likedBy.push(req.userId);
    await video.save();
    res.json({ likes: video.likedBy.length });
}