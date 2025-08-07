const District = require('../models/District');

// @desc    Get all districts
// @route   GET /api/districts
// @access  Public
exports.getDistricts = async (req, res) => {
  try {
    const districts = await District.find();

    res.status(200).json({
      success: true,
      count: districts.length,
      data: districts
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Get single district
// @route   GET /api/districts/:id
// @access  Public
exports.getDistrict = async (req, res) => {
  try {
    const district = await District.findById(req.params.id);

    if (!district) {
      return res.status(404).json({
        success: false,
        message: `No district found with id ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      data: district
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Create new district
// @route   POST /api/districts
// @access  Private/SuperAdmin
exports.createDistrict = async (req, res) => {
  try {
    const district = await District.create(req.body);

    res.status(201).json({
      success: true,
      data: district
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Update district
// @route   PUT /api/districts/:id
// @access  Private/SuperAdmin
exports.updateDistrict = async (req, res) => {
  try {
    const district = await District.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!district) {
      return res.status(404).json({
        success: false,
        message: `No district found with id ${req.params.id}`
      });
    }

    res.status(200).json({
      success: true,
      data: district
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};

// @desc    Delete district
// @route   DELETE /api/districts/:id
// @access  Private/SuperAdmin
exports.deleteDistrict = async (req, res) => {
  try {
    const district = await District.findById(req.params.id);

    if (!district) {
      return res.status(404).json({
        success: false,
        message: `No district found with id ${req.params.id}`
      });
    }

    await district.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};