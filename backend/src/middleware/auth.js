// Reads the login token sent by the frontend
import jwt from 'jsonwebtoken';

function readUserId(req) {
    const token = req.headers.authorization?.split(' ')[1];
    try {
        return jwt.verify(token, process.env.JWT_SECRET).id;
    } catch {
        return null;
    }
}

// Blocks the request if not logged in
export function protect(req, res, next) {
    req.userId = readUserId(req);
    if (!req.userId) return res.status(401).json({ message: 'Please log in' });
    next();
}

// Allows everyone, but remembers who it is if logged in
export function optionalAuth(req, res, next) {
    req.userId = readUserId(req);
    next();
}