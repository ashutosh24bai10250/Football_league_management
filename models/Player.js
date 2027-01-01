const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  position: { type: String, enum: ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'] },
  nationality: { type: String },
  jerseyNumber: { type: Number },
  team: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' }
}, { timestamps: true });

module.exports = mongoose.model('Player', playerSchema);