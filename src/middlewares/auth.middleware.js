const { verifyToken } = require('../utils/jwt');
const User = require('../models/user.model');
const { asyncHandler, ApiResponse } = require('../utils/response');

const verifyJWT = asyncHandler(async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json(new ApiResponse(401, null, 'Unauthorized request: No token provided'));
  }

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json(new ApiResponse(401, null, 'Invalid token: User not found'));
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid or expired token'));
  }
});

const isSuperAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'superadmin') {
    next();
  } else {
    res.status(403).json(new ApiResponse(403, null, 'Forbidden: Access denied. Requires superadmin role.'));
  }
};

module.exports = { verifyJWT, isSuperAdmin };