
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const path = require('path');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const authRoutes = require('./routes/auth');
const musicRoutes = require('./routes/music');
const reviewRoutes = require('./routes/review');
const authMiddleware = require('./middleware/auth');
const userRoutes = require('./routes/user');
const favoriteRoutes = require('./routes/favorite');

app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/favorite', authMiddleware, favoriteRoutes);
app.use('/api/music', authMiddleware, musicRoutes);
app.use('/api/review', authMiddleware, reviewRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
