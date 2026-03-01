require('dotenv').config();
const mongoose = require('mongoose');
const Farmer = require('./models/Farmer');
const Market = require('./models/Market');

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agrilink';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to Mongo, seeding...');
    await Farmer.deleteMany({});
    await Market.deleteMany({});
    await Farmer.insertMany([ { name: 'Farmer A' }, { name: 'Farmer B' }, { name: 'Farmer C' } ]);
    await Market.insertMany([ { name: 'Market X', status: 'pending' }, { name: 'Market Y', status: 'approved' } ]);
    console.log('Seed complete');
    process.exit(0);
  })
  .catch(err => { console.error(err); process.exit(1); });
