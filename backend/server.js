require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const path = require('path');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const { seedProducts } = require('./utils/seedProducts');
const app = express();

// Uploaded product images are requested by the storefront on a different
// localhost port, so allow browsers to display these public image resources.
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { maxAge: '7d' }));
app.use('/api/auth', rateLimit({ windowMs: 900000, limit: 100 }), authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.get('/api/health', (_req,res) => res.json({status:'ok',service:'HEAVEN API'}));
app.use((err,_req,res,_next) => {
  console.error(err);
  const isMulter = err.name === 'MulterError';
  const status = err.code === 'LIMIT_FILE_SIZE'
    ? 413
    : (isMulter || err.message?.includes('JPG') || err.message?.includes('JFIF') || err.message?.includes('WEBP')
      ? 400
      : (err.status || 500));
  res.status(status).json({
    message: err.code === 'LIMIT_FILE_SIZE'
      ? 'Product image must be 5 MB or smaller.'
      : err.message || 'Internal server error'
  });
});
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI).then(async () => {
  console.log('Connected to MongoDB');
  await seedProducts();
  app.listen(PORT,()=>console.log('HEAVEN API running on port '+PORT));
}).catch(error => {
  console.error('MongoDB connection failed:',error.message);
  process.exit(1);
});
