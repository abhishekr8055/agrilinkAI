const express = require('express');
const router = express.Router();
const Farmer = require('../models/Farmer');
const Market = require('../models/Market');

router.get('/', async (req, res) => {
  try {
    const farmers = await Farmer.countDocuments();
    const markets = await Market.countDocuments();
    const pending = await Market.countDocuments({ status: 'pending' });
    res.json({ farmers, markets, pending });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
