const mongoose = require('mongoose');

const stadiumSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  capacity: { type: Number, required: true },
  surface: { type: String, enum: ['Grass', 'Artificial'], default: 'Grass' }
}, { timestamps: true });

module.exports = mongoose.model('Stadium', stadiumSchema);