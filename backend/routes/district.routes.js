const express = require('express');
const {
  getDistricts,
  getDistrict,
  createDistrict,
  updateDistrict,
  deleteDistrict
} = require('../controllers/district.controller');

const { protect, authorize } = require('../middleware/auth');

// Include park routes
const parkRouter = require('./park.routes');

const router = express.Router();

// Re-route into other resource routers
router.use('/:districtId/parks', parkRouter);

// Public routes
router.get('/', getDistricts);
router.get('/:id', getDistrict);

// Protected routes - Super admin only
router.use(protect);
router.use(authorize('super-admin'));

router.post('/', createDistrict);
router.put('/:id', updateDistrict);
router.delete('/:id', deleteDistrict);

module.exports = router;