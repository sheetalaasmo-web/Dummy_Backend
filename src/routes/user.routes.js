const express = require('express');
const {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  toggleUserActive,
} = require('../controllers/user.controller');
const { isSuperAdmin } = require('../middlewares/auth.middleware');

const router = express.Router();

// All user management routes require superadmin access
router.use(isSuperAdmin);

router.route('/')
  .get(getAllUsers)
  .post(createUser);

router.route('/:id')
  .put(updateUser)
  .delete(deleteUser);

router.patch('/:id/toggle-active', toggleUserActive);

module.exports = router;