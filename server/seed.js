const mongoose = require('mongoose');
require('dotenv').config();

const Quiz = mongoose.model('Quiz', new mongoose.Schema({
  text: String,
  options: [String],
  scores: [Number]
}));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  await Quiz.deleteMany(); // clear old data

  await Quiz.insertMany([
    {
      text: "Little interest or pleasure in doing things",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Feeling down, depressed, or hopeless",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Trouble falling or staying asleep, or sleeping too much",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Feeling tired or having little energy",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Poor appetite or overeating",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Trouble concentrating on things, such as reading or watching TV",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless?",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    },
    {
      text: "Thoughts that you would be better off dead, or of hurting yourself",
      options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
      scores: [0, 1, 2, 3]
    }
  ]);

  console.log("✅ PHQ-9 quiz inserted!");
  process.exit();
});
