const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  founded: { type: Number },
  stadium: { type: mongoose.Schema.Types.ObjectId, ref: 'Stadium' }
}, { timestamps: true });

module.exports = mongoose.model('Team', teamSchema);