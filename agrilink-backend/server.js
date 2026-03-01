require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const marketsRouter = require('./routes/markets');
const statsRouter = require('./routes/stats');

const app = express();
app.use(cors());
app.use(express.json());

const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agrilink';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Mongo connection error:', err));

app.use('/api/markets', marketsRouter);
app.use('/api/stats', statsRouter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('Server listening on', PORT));
