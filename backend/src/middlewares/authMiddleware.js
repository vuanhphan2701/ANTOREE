const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // split(): change the string into an array, then take the second element
  // e.g., "Bearer token" -> ["Bearer", "token"]
  //console.log('Authorization Header:', authHeader);
  
  const token = authHeader && authHeader.split(' ')[1];
  console.log('Token:', token);

  if (!token) return res.status(401).json({ message: 'Unauthorized: No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // user info inside token

    //console.log('Decoded User:', req.user);
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Forbidden: Invalid token' });
  }
};

module.exports = authMiddleware;