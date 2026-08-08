require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./src/utils/db');
const productRoutes = require('./src/routes/productRoutes');
const inquiryRoutes = require('./src/routes/inquiryRoutes');
const authRoutes = require('./src/routes/authRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const mongoSanitize = require('./src/middleware/mongoSanitize');
const cookieParser = require('cookie-parser');
const errorHandler = require('./src/middleware/errorHandler');
const helmet = require('helmet');
const {inquiryRateLimiter} = require('./src/middleware/rateLimiter')
const { rateLimit } = require("express-rate-limit");

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(helmet());// secure http headers
app.use(morgan('dev'));// log requests

// API Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
});
app.use("/api", limiter);

// Dynamic CORS configuration
const allowedOrigins = process.env.NODE_ENV === 'production'
  ? [CLIENT_URL]
  : [CLIENT_URL, 'http://localhost:5173'];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) === -1) {
        return callback(new Error('CORS Policy block: Origin not allowed'), false);
      }
      return callback(null, true);
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({
  extended: true, 
  limit: '100kb',
  parameterLimit: 100
}));
app.use(cookieParser()); // parse cookies from req.cookies
app.use(mongoSanitize); // prevent noSQL injection

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1',inquiryRateLimiter,inquiryRoutes);

// ─── 404 Fallback ─────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────────────────────────
const start = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

start();
