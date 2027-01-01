const Team = require('../models/Team');

exports.createTeam = async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Team registered successfully!',
      data: team
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to register team. ' + error.message
    });
  }
};

exports.getTeams = async (req, res) => {
  try {
    const teams = await Team.find().populate('stadium');
    res.status(200).json({
      success: true,
      message: `Found ${teams.length} teams`,
      data: teams
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch teams. ' + error.message
    });
  }
};

exports.getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id).populate('stadium');
    if (!team) return res.status(404).json({
      success: false,
      message: 'Oops! Team not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Team found!',
      data: team
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch team. ' + error.message
    });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!team) return res.status(404).json({
      success: false,
      message: 'Oops! Team not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Team updated successfully!',
      data: team
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update team. ' + error.message
    });
  }
};

exports.deleteTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);
    if (!team) return res.status(404).json({
      success: false,
      message: 'Oops! Team not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: `Team "${team.name}" has been removed successfully!`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete team. ' + error.message
    });
  }
};