const mongoose = require('mongoose');

const coachSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nationality: { type: String, required: true },
  experience: { type: Number },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', unique: true }
}, { timestamps: true });

module.exports = mongoose.model('Coach', coachSchema);