const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data file paths
const QUESTIONS_FILE = path.join(__dirname, 'data', 'questions.json');
const LEADERBOARD_FILE = path.join(__dirname, 'data', 'leaderboard.json');
const ANSWERS_FILE = path.join(__dirname, 'data', 'answers.json');

// Ensure data directory exists
const ensureDataDirectory = async () => {
  try {
    await fs.mkdir(path.join(__dirname, 'data'), { recursive: true });
  } catch (error) {
    console.log('Data directory already exists or error creating it:', error.message);
  }
};

// Initialize data files with default content
const initializeDataFiles = async () => {
  try {
    // Initialize questions file with default funny questions
    const defaultQuestions = [
      // Beginner Level
      {
        id: 1,
        question: "Kapil Sharma का favourite dialogue कौन सा है?",
        options: ["Thank you so much!", "Babaji ka thullu!", "Main hoon na!", "Kya baat hai!"],
        correct: 1,
        level: "beginner",
        funnyRemark: "Areh yaar! Babaji ka thullu तो famous dialogue है! YouTube par viral हो गया था! 😂"
      },
      {
        id: 2,
        question: "Comedy Nights with Kapil में सबसे funny character कौन था?",
        options: ["Gutthi", "Palak", "Dadi", "सभी equally funny"],
        correct: 3,
        level: "beginner",
        funnyRemark: "Bilkul sahi! सब अपने-अपने style में mast थे! हर character का अपना charm था! 🎭"
      },
      {
        id: 3,
        question: "Kapil Show में audience हमेशा क्यों हंसती है?",
        options: ["Paisa मिलता है", "Comedy genuinely अच्छी है", "Clapping machine है", "डर से"],
        correct: 1,
        level: "beginner",
        funnyRemark: "Haha! Comedy toh sach में बेहतरीन होती है! Natural laughter ही real entertainment है! 🤣"
      },

      // Intermediate Level
      {
        id: 4,
        question: "Kapil Sharma कितनी बार weight lose करने की कोशिश कर चुका है?",
        options: ["Never", "2-3 बार", "हर महीने", "Bas kal से start karunga"],
        correct: 3,
        level: "intermediate",
        funnyRemark: "Areh bhai! हम सब का यही हाल है - 'Kal से diet' but kal kabhi aata hi nahi! 😅"
      },
      {
        id: 5,
        question: "The Kapil Sharma Show में कौन सी celebrity ने सबसे ज्यादा fun किया?",
        options: ["Shah Rukh Khan", "Akshay Kumar", "All are equal", "मैंने नहीं देखा"],
        correct: 2,
        level: "intermediate",
        funnyRemark: "Exactly! सब अपने तरीके से entertainment करते हैं! Variety ही तो show का मज़ा है! 🌟"
      },

      // Hard Level
      {
        id: 6,
        question: "Kapil Sharma की success का real secret क्या है?",
        options: ["Pure talent", "Hard work + luck", "Audience की love", "सब कुछ combined"],
        correct: 3,
        level: "hard",
        funnyRemark: "Wah! Bilkul सही analysis! Success में सब चीज़ें matter करती हैं - talent, mehnat, time, और audience का प्यार! 👏"
      },
      {
        id: 7,
        question: "अगर Kapil Sharma politician बन जाए तो पहले क्या करेगा?",
        options: ["Comedy mandatory करेगा", "Tax पर jokes बनाएगा", "Parliament में laughter show", "सब options सही हैं"],
        correct: 3,
        level: "hard",
        funnyRemark: "Hahaha! Imagine करो - Parliament में भी 'The Kapil Sharma Show'! Politics में भी comedy की जरूरत है! 🏛️😂"
      }
    ];

    try {
      await fs.access(QUESTIONS_FILE);
    } catch {
      await fs.writeFile(QUESTIONS_FILE, JSON.stringify(defaultQuestions, null, 2));
      console.log('Default questions file created');
    }

    // Initialize leaderboard file
    const defaultLeaderboard = [
      {
        name: "Pappu Kumar",
        score: 10,
        total: 10,
        level: "hard",
        percentage: 100,
        timestamp: "2024-01-15T10:30:00.000Z"
      },
      {
        name: "Chintu Maharaj", 
        score: 9,
        total: 10,
        level: "intermediate",
        percentage: 90,
        timestamp: "2024-01-14T15:20:00.000Z"
      },
      {
        name: "Bubbly Devi",
        score: 8,
        total: 10,
        level: "beginner", 
        percentage: 80,
        timestamp: "2024-01-13T09:45:00.000Z"
      },
      {
        name: "Golu Bhai",
        score: 7,
        total: 10,
        level: "hard",
        percentage: 70,
        timestamp: "2024-01-12T14:10:00.000Z"
      }
    ];

    try {
      await fs.access(LEADERBOARD_FILE);
    } catch {
      await fs.writeFile(LEADERBOARD_FILE, JSON.stringify(defaultLeaderboard, null, 2));
      console.log('Default leaderboard file created');
    }

    // Initialize answers file
    try {
      await fs.access(ANSWERS_FILE);
    } catch {
      await fs.writeFile(ANSWERS_FILE, JSON.stringify([], null, 2));
      console.log('Answers file created');
    }

  } catch (error) {
    console.error('Error initializing data files:', error);
  }
};

// Utility function to read JSON file
const readJsonFile = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

// Utility function to write JSON file
const writeJsonFile = async (filePath, data) => {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    throw error;
  }
};

// Routes

// GET /questions - Get questions by level
app.get('/questions', async (req, res) => {
  try {
    const { level } = req.query;
    const questions = await readJsonFile(QUESTIONS_FILE);
    
    let filteredQuestions = questions;
    if (level) {
      filteredQuestions = questions.filter(q => q.level === level);
    }
    
    // Shuffle questions and return all (no limit)
    const shuffled = filteredQuestions.sort(() => 0.5 - Math.random());
    res.json(shuffled);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// POST /answer - Save user answers
app.post('/answer', async (req, res) => {
  try {
    const { level, answers, score, timestamp } = req.body;
    
    const existingAnswers = await readJsonFile(ANSWERS_FILE);
    const newEntry = {
      id: Date.now(),
      level,
      answers,
      score,
      timestamp
    };
    
    existingAnswers.push(newEntry);
    await writeJsonFile(ANSWERS_FILE, existingAnswers);
    
    res.json({ success: true, message: 'Answers saved successfully' });
  } catch (error) {
    console.error('Error saving answers:', error);
    res.status(500).json({ error: 'Failed to save answers' });
  }
});

// POST /add-question - Add new question
app.post('/add-question', async (req, res) => {
  try {
    const { question, options, correct, level, funnyRemark, timestamp, userSubmitted } = req.body;
    
    const questions = await readJsonFile(QUESTIONS_FILE);
    const newId = Math.max(...questions.map(q => q.id), 0) + 1;
    
    const newQuestion = {
      id: newId,
      question,
      options,
      correct,
      level,
      funnyRemark,
      timestamp,
      userSubmitted: userSubmitted || false
    };
    
    questions.push(newQuestion);
    await writeJsonFile(QUESTIONS_FILE, questions);
    
    res.json({ success: true, message: 'Question added successfully' });
  } catch (error) {
    console.error('Error adding question:', error);
    res.status(500).json({ error: 'Failed to add question' });
  }
});

// GET /leaderboard - Get leaderboard
app.get('/leaderboard', async (req, res) => {
  try {
    const leaderboard = await readJsonFile(LEADERBOARD_FILE);
    
    // Sort by percentage (desc), then by score (desc)
    const sorted = leaderboard.sort((a, b) => {
      if (b.percentage !== a.percentage) {
        return b.percentage - a.percentage;
      }
      return b.score - a.score;
    });
    
    res.json(sorted);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// POST /leaderboard - Add score to leaderboard
app.post('/leaderboard', async (req, res) => {
  try {
    const { name, score, total, level, percentage, timestamp } = req.body;
    
    const leaderboard = await readJsonFile(LEADERBOARD_FILE);
    
    const newEntry = {
      name,
      score,
      total,
      level,
      percentage,
      timestamp
    };
    
    leaderboard.push(newEntry);
    
    // Keep only top 50 entries
    const sorted = leaderboard.sort((a, b) => b.percentage - a.percentage);
    const trimmed = sorted.slice(0, 50);
    
    await writeJsonFile(LEADERBOARD_FILE, trimmed);
    
    res.json({ success: true, message: 'Score added to leaderboard' });
  } catch (error) {
    console.error('Error adding to leaderboard:', error);
    res.status(500).json({ error: 'Failed to add to leaderboard' });
  }
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'के भाएल करोड़पति Server is running!' });
});

// Initialize server
const startServer = async () => {
  await ensureDataDirectory();
  await initializeDataFiles();
  
  app.listen(PORT, () => {
    console.log(`🚀 के भाएल करोड़पति Server running on port ${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}`);
  });
};

startServer().catch(console.error);