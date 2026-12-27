// Read and add comments
import Comment from '../models/Comment.js';

export async function getComments(req, res) {
    const comments = await Comment.find({ video: req.params.id }).populate('user', 'name').sort('-createdAt');
    res.json(comments);
}

export async function addComment(req, res) {
    const comment = await Comment.create({ video: req.params.id, user: req.userId, text: req.body.text });
    res.status(201).json(await comment.populate('user', 'name'));
}