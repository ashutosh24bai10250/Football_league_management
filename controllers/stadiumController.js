const Stadium = require('../models/Stadium');

exports.createStadium = async (req, res) => {
  try {
    const stadium = await Stadium.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Stadium added successfully!',
      data: stadium
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to add stadium. ' + error.message
    });
  }
};

exports.getStadiums = async (req, res) => {
  try {
    const stadiums = await Stadium.find();
    res.status(200).json({
      success: true,
      message: `Found ${stadiums.length} stadiums`,
      data: stadiums
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stadiums. ' + error.message
    });
  }
};

exports.getStadiumById = async (req, res) => {
  try {
    const stadium = await Stadium.findById(req.params.id);
    if (!stadium) return res.status(404).json({
      success: false,
      message: 'Oops! Stadium not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Stadium found!',
      data: stadium
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stadium. ' + error.message
    });
  }
};

exports.updateStadium = async (req, res) => {
  try {
    const stadium = await Stadium.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!stadium) return res.status(404).json({
      success: false,
      message: 'Oops! Stadium not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Stadium updated successfully!',
      data: stadium
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update stadium. ' + error.message
    });
  }
};

exports.deleteStadium = async (req, res) => {
  try {
    const stadium = await Stadium.findByIdAndDelete(req.params.id);
    if (!stadium) return res.status(404).json({
      success: false,
      message: 'Oops! Stadium not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: `Stadium "${stadium.name}" has been removed successfully!`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete stadium. ' + error.message
    });
  }
};