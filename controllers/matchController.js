const Match = require('../models/Match');

exports.createMatch = async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Match scheduled successfully!',
      data: match
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to schedule match. ' + error.message
    });
  }
};

exports.getMatches = async (req, res) => {
  try {
    const matches = await Match.find().populate('homeTeam awayTeam stadium');
    res.status(200).json({
      success: true,
      message: `Found ${matches.length} matches`,
      data: matches
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch matches. ' + error.message
    });
  }
};

exports.getMatchById = async (req, res) => {
  try {
    const match = await Match.findById(req.params.id).populate('homeTeam awayTeam stadium');
    if (!match) return res.status(404).json({
      success: false,
      message: 'Oops! Match not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Match found!',
      data: match
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch match. ' + error.message
    });
  }
};

exports.updateMatch = async (req, res) => {
  try {
    const match = await Match.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!match) return res.status(404).json({
      success: false,
      message: 'Oops! Match not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Match details updated successfully!',
      data: match
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update match. ' + error.message
    });
  }
};

exports.deleteMatch = async (req, res) => {
  try {
    const match = await Match.findByIdAndDelete(req.params.id);
    if (!match) return res.status(404).json({
      success: false,
      message: 'Oops! Match not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Match has been removed from the schedule successfully!'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete match. ' + error.message
    });
  }
};