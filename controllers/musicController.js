const Music = require('../models/Music');

exports.getAllMusic = async (req, res) => {
  try {
    const music = await Music.find();
    res.json(music);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMusicById = async (req, res) => {
  try {
    const music = await Music.findById(req.params.id);
    if (!music) return res.status(404).json({ message: 'Not found' });
    res.json(music);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createMusic = async (req, res) => {
  try {
    const music = new Music(req.body);
    await music.save();
    res.status(201).json(music);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
