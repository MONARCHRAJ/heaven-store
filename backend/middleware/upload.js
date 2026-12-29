const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadDir = path.join(__dirname, '..', 'uploads', 'products');
fs.mkdirSync(uploadDir, { recursive: true });

// JFIF is a JPEG-family format. Browsers may report it as image/jpeg,
// image/pjpeg, or image/jfif depending on the operating system.
const extensions = {
  'image/jpeg': '.jpg',
  'image/pjpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/jfif': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const extension = extensions[file.mimetype];
    cb(null, crypto.randomUUID() + extension);
  }
});

module.exports = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (extensions[file.mimetype]) return cb(null, true);
    return cb(new Error('Use a JPG/JPEG/JFIF, PNG, or WEBP image.'));
  }
});
