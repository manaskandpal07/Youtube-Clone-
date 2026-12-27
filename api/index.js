import app from '../backend/src/app.js';
import connectDB from '../backend/src/config/db.js';

await connectDB();

export default app;
