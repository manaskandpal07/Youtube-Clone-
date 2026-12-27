// Sign up and login
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

const reply = (res, user) =>
    res.json({ token: generateToken(user._id), user: { _id: user._id, name: user.name, email: user.email } });

export async function register(req, res) {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6)
        return res.status(400).json({ message: 'Name, email and a 6+ character password are required' });
    if (await User.findOne({ email: String(email).toLowerCase() }))
        return res.status(400).json({ message: 'Email already used' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    reply(res, user);
}

export async function login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(String(password), user.password)))
        return res.status(401).json({ message: 'Wrong email or password' });
    reply(res, user);
}