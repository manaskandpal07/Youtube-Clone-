// Saves uploaded video and thumbnail into the "uploads" folder
import multer from 'multer';
import path from 'path';
import fs from 'fs';

fs.mkdirSync('uploads', { recursive: true });

const storage = multer.diskStorage({
    destination: 'uploads',
    filename: (req, file, cb) =>
        cb(null, `${Date.now()}-${file.fieldname}${path.extname(file.originalname).toLowerCase()}`),
});

// Only accept video and image file types
const allowed = {
    video: ['.mp4', '.webm', '.ogg'],
    thumbnail: ['.jpg', '.jpeg', '.png', '.webp'],
};
const fileFilter = (req, file, cb) =>
    cb(null, !!allowed[file.fieldname]?.includes(path.extname(file.originalname).toLowerCase()));

export default multer({ storage, fileFilter, limits: { fileSize: 100 * 1024 * 1024 } }); // 100 MB