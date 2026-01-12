require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/database');

const app = express();

// connectDB(); // Tạm comment để chạy không cần MongoDB

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: '🚀 LT Backend API is running',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth'
    }
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════╗
  ║                                        ║
  ║   🚀 Server is running                 ║
  ║   📡 Port: ${PORT}                        ║
  ║   🌍 http://localhost:${PORT}            ║
  ║                                        ║
  ╚════════════════════════════════════════╝
  `);
});
