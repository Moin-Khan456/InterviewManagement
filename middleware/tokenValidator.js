const jwt = require('jsonwebtoken');

// Middleware to validate token from header
const validateToken = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token not provided in header'
      });
    }

    // For demo purposes, decode token (in production use JWT secret)
    // Expected token format: "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..." or simple format
    let decoded;
    
    try {
      // Try to verify JWT token (replace with your JWT_SECRET)
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production-2024');
    } catch (jwtError) {
      // If JWT verification fails, treat it as a simple token with userId
      // Format: "userId:email:name" (base64 encoded or plain)
      try {
        const buffer = Buffer.from(token, 'base64');
        const decodedStr = buffer.toString('utf-8');
        const parts = decodedStr.split(':');
        
        if (parts.length < 1) {
          return res.status(401).json({
            success: false,
            message: 'Invalid token format'
          });
        }
        
        decoded = {
          userId: parts[0],
          email: parts[1] || '',
          name: parts[2] || 'User'
        };
      } catch (e) {
        return res.status(401).json({
          success: false,
          message: 'Invalid or expired token'
        });
      }
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Token validation failed',
      error: error.message
    });
  }
};

module.exports = validateToken;
