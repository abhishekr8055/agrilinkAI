const mongoose = require('mongoose');
const MarketSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Market', MarketSchema);
