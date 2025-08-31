const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  genre: { type: String },
  releaseYear: { type: Number },
  coverImage: { type: String },
  type: { type: String, enum: ['song', 'album'], required: true }
});

module.exports = mongoose.model('Music', musicSchema);
