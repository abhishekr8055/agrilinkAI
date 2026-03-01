const express = require('express');
const router = express.Router();
const Market = require('../models/Market');

// list markets
router.get('/', async (req, res) => {
  try {
    const markets = await Market.find().sort({ createdAt: -1 }).lean();
    res.json(markets);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// create market
router.post('/', async (req, res) => {
  try {
    const m = new Market(req.body);
    await m.save();
    res.status(201).json(m);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// approve/reject
router.patch('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const m = await Market.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(m);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = router;
