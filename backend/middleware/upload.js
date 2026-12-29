const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadDir = path.join(__dirname, '..', 'uploads', 'products');
fs.mkdirSync(uploadDir, { recursive: true });

const mimeExtensions = {
  'image/jpeg': '.jpg',
  'image/pjpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/jfif': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};
const allowedExtensions = new Set(['.jpg', '.jpeg', '.jfif', '.png', '.webp']);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const originalExtension = path.extname(file.originalname || '').toLowerCase();
    const extension = mimeExtensions[file.mimetype] ||
      (allowedExtensions.has(originalExtension) ? (originalExtension === '.jfif' || originalExtension === '.jpeg' ? '.jpg' : originalExtension) : null);
    if (!extension) return cb(new Error('Unsupported product image format.'));
    cb(null, crypto.randomUUID() + extension);
  }
});

module.exports = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (mimeExtensions[file.mimetype] || allowedExtensions.has(ext)) return cb(null, true);
    return cb(new Error('Use a JPG/JPEG/JFIF, PNG, or WEBP image.'));
  }
});
