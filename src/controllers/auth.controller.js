const User = require('../models/user.model');
const { generateToken } = require('../utils/jwt');
const { asyncHandler, ApiResponse } = require('../utils/response');

const loginUser = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json(new ApiResponse(400, null, 'Username and password are required'));
  }

  const user = await User.findOne({ username });

  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  if (!user.isActive) {
    return res.status(403).json(new ApiResponse(403, null, 'Account is inactive'));
  }

  const payload = { id: user._id, role: user.role };
  const token = generateToken(payload);

  const userResponse = user.toObject();
  delete userResponse.password;

  res.status(200).json(new ApiResponse(200, { token, user: userResponse }, 'Login successful'));
});

module.exports = { loginUser };