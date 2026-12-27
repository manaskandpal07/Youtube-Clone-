import app from '../backend/src/app.js';
import connectDB from '../backend/src/config/db.js';

let connected;

export default async function handler(req, res) {
    if (!connected) {
        connected = connectDB();
    }

    await connected;
    return app(req, res);
}
