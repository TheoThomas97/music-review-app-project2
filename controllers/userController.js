const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.updateUser = async (req, res) => {
  const userId = req.user.userId;
  const { username, password } = req.body;
  try {
    const update = {};
    if (username) update.username = username;
    if (password) update.password = await bcrypt.hash(password, 10);
    const user = await User.findByIdAndUpdate(userId, update, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Profile updated', user });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
