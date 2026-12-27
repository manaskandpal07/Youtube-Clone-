import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import connectDB from '../backend/src/config/db.js';
import User from '../backend/src/models/User.js';

const createToken = (userId) =>
    jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

const reply = (res, user) =>
    res.status(200).json({
        token: createToken(user._id),
        user: { _id: user._id, name: user.name, email: user.email }
    });

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const action = req.query.action;
    const { name, email, password } = req.body || {};

    try {
        await connectDB();

        if (action === 'register') {
            if (!name || !email || !password || String(password).length < 6) {
                return res.status(400).json({
                    message: 'Name, email and a 6+ character password are required'
                });
            }

            const normalizedEmail = String(email).toLowerCase().trim();
            if (await User.findOne({ email: normalizedEmail })) {
                return res.status(400).json({ message: 'Email already used' });
            }

            const user = await User.create({
                name: String(name).trim(),
                email: normalizedEmail,
                password: await bcrypt.hash(String(password), 10)
            });
            return reply(res, user);
        }

        if (action === 'login') {
            const normalizedEmail = String(email || '').toLowerCase().trim();
            const user = await User.findOne({ email: normalizedEmail }).select('+password');
            if (!user || !(await bcrypt.compare(String(password || ''), user.password))) {
                return res.status(401).json({ message: 'Wrong email or password' });
            }
            return reply(res, user);
        }

        return res.status(400).json({ message: 'Invalid auth action' });
    } catch (error) {
        res.status(500).json({
            message: 'Authentication service failed',
            error: error?.name || 'UnknownError'
        });
    }
}
