import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from './components/Home';
import LevelSelection from './components/LevelSelection';
import Quiz from './components/Quiz';
import Result from './components/Result';
import AddQuestion from './components/AddQuestion';
import Leaderboard from './components/Leaderboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-orange-400 via-pink-500 to-purple-600">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/levels" element={<LevelSelection />} />
            <Route path="/quiz/:level" element={<Quiz />} />
            <Route path="/result" element={<Result />} />
            <Route path="/add-question" element={<AddQuestion />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;