const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const MONGODB_URI = 'mongodb://127.0.0.1:27017/pomodoro';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB successfully!'))
.catch((error) => console.error('MongoDB connection error:', error));

const Session = require('./models/Session');

app.post('/api/sessions', async (req, res) => {
  try {
    const { sessionType, duration } = req.body;
    
    const newSession = new Session({
      sessionType,
      duration
    });

    await newSession.save();
    res.status(201).json({ message: 'Session saved successfully!', session: newSession });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save session', error: error.message });
  }
});

app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = await Session.find().sort({ date: -1 });
    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch sessions', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
