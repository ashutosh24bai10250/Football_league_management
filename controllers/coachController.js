const Coach = require('../models/Coach');

exports.createCoach = async (req, res) => {
  try {
    const coach = await Coach.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Coach added to the system successfully!',
      data: coach
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to add coach. ' + error.message
    });
  }
};

exports.getCoaches = async (req, res) => {
  try {
    const coaches = await Coach.find().populate('team');
    res.status(200).json({
      success: true,
      message: `Found ${coaches.length} coaches`,
      data: coaches
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch coaches. ' + error.message
    });
  }
};

exports.getCoachById = async (req, res) => {
  try {
    const coach = await Coach.findById(req.params.id).populate('team');
    if (!coach) return res.status(404).json({
      success: false,
      message: 'Oops! Coach not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Coach found!',
      data: coach
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch coach. ' + error.message
    });
  }
};

exports.updateCoach = async (req, res) => {
  try {
    const coach = await Coach.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!coach) return res.status(404).json({
      success: false,
      message: 'Oops! Coach not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Coach details updated successfully!',
      data: coach
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update coach. ' + error.message
    });
  }
};

exports.deleteCoach = async (req, res) => {
  try {
    const coach = await Coach.findByIdAndDelete(req.params.id);
    if (!coach) return res.status(404).json({
      success: false,
      message: 'Oops! Coach not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: `Coach "${coach.name}" has been removed successfully!`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete coach. ' + error.message
    });
  }
};