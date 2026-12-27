// Express setup: connects all routes
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import videoRoutes from './routes/video.routes.js';
import userRoutes from './routes/user.routes.js';
import errorHandler from './middleware/errorHandler.js';

const app = express();
app.use(cors()); // lets the frontend call this server
app.use(express.json()); // reads JSON sent by the frontend
app.use('/uploads', express.static('uploads')); // makes uploaded files viewable

app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/users', userRoutes);
app.use(errorHandler); // must be last

export default app;