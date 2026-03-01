const mongoose = require('mongoose');
const FarmerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Farmer', FarmerSchema);
