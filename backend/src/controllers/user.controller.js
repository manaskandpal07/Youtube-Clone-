// Channel page, subscribe and watch history
import User from '../models/User.js';
import Video from '../models/Video.js';

export async function getChannel(req, res) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Channel not found' });
    res.json({ _id: user._id, name: user.name, subscribers: user.subscribers.length });
}

export async function getChannelVideos(req, res) {
    res.json(await Video.find({ owner: req.params.id }).populate('owner', 'name').sort('-createdAt'));
}

export async function toggleSubscribe(req, res) {
    if (req.params.id === req.userId) return res.status(400).json({ message: 'You cannot subscribe to yourself' });
    const channel = await User.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: 'Channel not found' });
    const already = channel.subscribers.some((id) => id.equals(req.userId));
    if (already) channel.subscribers.pull(req.userId);
    else channel.subscribers.push(req.userId);
    await channel.save();
    res.json({ subscribed: !already });
}

export async function getHistory(req, res) {
    const user = await User.findById(req.userId)
        .populate({ path: 'history', populate: { path: 'owner', select: 'name' } });
    res.json(user ? user.history.reverse() : []); // latest first
}