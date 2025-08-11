const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

// Quiz model
const Quiz = mongoose.model('Quiz', new mongoose.Schema({
  text: String,
  options: [String],
  scores: [Number]
}));

// Routes
app.get('/api/quiz', async (req, res) => {
  const questions = await Quiz.find();
  res.json(questions);
});

app.listen(5000, () => console.log('Server running on port 5000'));
