const express = require('express');
const router = express.Router();
const roleController = require('../controllers/roleController');

// CRUD operations for Role
router.get('/', roleController.getAllRoles);
router.post('/', roleController.createRole);

// Get users by role ID (must be before /:id route)
router.get('/:id/users', require('../controllers/userController').getUsersByRole);

router.get('/:id', roleController.getRoleById);
router.put('/:id', roleController.updateRole);
router.delete('/:id', roleController.deleteRole);

module.exports = router;
