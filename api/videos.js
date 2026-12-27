import connectDB from '../backend/src/config/db.js';
import Video from '../backend/src/models/Video.js';
import '../backend/src/models/User.js';

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        await connectDB();
        const query = typeof req.query.q === 'string'
            ? req.query.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
            : '';

        const videos = await Video.find(
            query ? { title: new RegExp(query, 'i') } : {}
        )
            .populate('owner', 'name')
            .sort('-createdAt');

        res.status(200).json(videos);
    } catch (error) {
        res.status(500).json({
            message: 'Failed to load videos',
            error: error?.name || 'UnknownError',
            code: error?.code
        });
    }
}
