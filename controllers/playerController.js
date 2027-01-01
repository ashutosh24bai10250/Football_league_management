const Player = require('../models/Player');

exports.createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Player added to the squad successfully!',
      data: player
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to add player. ' + error.message
    });
  }
};

exports.getPlayers = async (req, res) => {
  try {
    const players = await Player.find().populate('team');
    res.status(200).json({
      success: true,
      message: `Found ${players.length} players`,
      data: players
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch players. ' + error.message
    });
  }
};

exports.getPlayerById = async (req, res) => {
  try {
    const player = await Player.findById(req.params.id).populate('team');
    if (!player) return res.status(404).json({
      success: false,
      message: 'Oops! Player not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Player found!',
      data: player
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch player. ' + error.message
    });
  }
};

exports.updatePlayer = async (req, res) => {
  try {
    const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!player) return res.status(404).json({
      success: false,
      message: 'Oops! Player not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: 'Player details updated successfully!',
      data: player
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update player. ' + error.message
    });
  }
};

exports.deletePlayer = async (req, res) => {
  try {
    const player = await Player.findByIdAndDelete(req.params.id);
    if (!player) return res.status(404).json({
      success: false,
      message: 'Oops! Player not found in our database.'
    });
    res.status(200).json({
      success: true,
      message: `Player "${player.name}" has been removed from the squad!`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete player. ' + error.message
    });
  }
};