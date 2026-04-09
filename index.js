const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');
const leadRoutes = require('./routes/leadRoutes');
const interviewRoutes = require('./routes/interviewRoutes');
const userInterviewRoutes = require('./routes/userInterviewRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/leads', leadRoutes);
app.use('/api/interviews', interviewRoutes);
app.use('/api/user', userInterviewRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Internal server error',
    error: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints available at http://localhost:${PORT}/api`);
});
