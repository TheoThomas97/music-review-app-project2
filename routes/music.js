const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');

router.get('/', musicController.getAllMusic);
router.get('/:id', musicController.getMusicById);
router.post('/', musicController.createMusic);

module.exports = router;
