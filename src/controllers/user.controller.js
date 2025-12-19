const User = require('../models/user.model');
const { asyncHandler, ApiResponse } = require('../utils/response');

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password');
  res.status(200).json(new ApiResponse(200, users));
});

const createUser = asyncHandler(async (req, res) => {
  const { username, email, password, role, isActive } = req.body;
  const userExists = await User.findOne({ $or: [{ username }, { email }] });

  if (userExists) {
    return res.status(400).json(new ApiResponse(400, null, 'Username or email already exists'));
  }

  const user = await User.create({ username, email, password, role, isActive });

  const userResponse = user.toObject();
  delete userResponse.password;

  res.status(201).json(new ApiResponse(201, userResponse, 'User created successfully'));
});

const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { username, email, password, role } = req.body;
  
  const user = await User.findById(id);
  if (!user) {
    return res.status(404).json(new ApiResponse(404, null, 'User not found'));
  }

  user.username = username || user.username;
  user.email = email || user.email;
  user.role = role || user.role;
  if (password) {
    user.password = password;
  }

  const updatedUser = await user.save();
  const userResponse = updatedUser.toObject();
  delete userResponse.password;
  
  res.status(200).json(new ApiResponse(200, userResponse, 'User updated successfully'));
});

const deleteUser = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
        return res.status(404).json(new ApiResponse(404, null, 'User not found'));
    }
    if (user.role === 'superadmin') {
        return res.status(400).json(new ApiResponse(400, null, 'Cannot delete superadmin'));
    }

    await User.findByIdAndDelete(id);
    res.status(200).json(new ApiResponse(200, null, 'User deleted successfully'));
});

const toggleUserActive = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);

  if (!user) {
    return res.status(404).json(new ApiResponse(404, null, 'User not found'));
  }
  if (user.role === 'superadmin') {
    return res.status(400).json(new ApiResponse(400, null, 'Cannot deactivate superadmin'));
  }
  
  user.isActive = !user.isActive;
  await user.save();
  
  res.status(200).json(new ApiResponse(200, { isActive: user.isActive }, 'User status updated'));
});

module.exports = { getAllUsers, createUser, updateUser, deleteUser, toggleUserActive };