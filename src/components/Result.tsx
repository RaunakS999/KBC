import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, RotateCcw, Share2, Plus, Trophy } from 'lucide-react';

const Result: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { score = 0, total = 10, level = 'beginner' } = location.state || {};

  const percentage = (score / total) * 100;

  const getResultMessage = (score: number, total: number) => {
    if (score <= 2) {
      return {
        title: "Audience भी नहीं बन सकता! 😅",
        message: "Bhaii, thoda aur padhai karo! YouTube tutorials dekho!",
        emoji: "🤦‍♂️",
        color: "text-red-400"
      };
    } else if (score <= 5) {
      return {
        title: "गली Cricket का Captain! 🏏",
        message: "Average hai, lekin improvement ki zaroorat hai!",
        emoji: "🤔",
        color: "text-yellow-400"
      };
    } else if (score <= 8) {
      return {
        title: "Kapil Show का Permanent Guest! 🎭",
        message: "Waah! Kapil भाई impressed होंगे!",
        emoji: "🎉",
        color: "text-blue-400"
      };
    } else {
      return {
        title: "Kapil Sharma Show का Producer! 👑",
        message: "Boss! Aap toh genius निकले! Netflix show launch करो!",
        emoji: "🔥",
        color: "text-green-400"
      };
    }
  };

  const result = getResultMessage(score, total);

  useEffect(() => {
    // Save score to leaderboard
    saveToLeaderboard();
  }, []);

  const saveToLeaderboard = async () => {
    try {
      const playerName = prompt('अपना नाम बताओ (Leaderboard के लिए):') || 'Anonymous';
      
      await fetch('http://localhost:3001/leaderboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: playerName,
          score,
          total,
          level,
          percentage,
          timestamp: new Date().toISOString()
        })
      });
    } catch (error) {
      console.error('Error saving to leaderboard:', error);
    }
  };

  const shareResult = () => {
    const text = `मैंने "के भाएल करोड़पति" में ${score}/${total} score किया! ${result.title} 🎯\n\nCome challenge me!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'के भाएल करोड़पति - My Score',
        text: text,
        url: window.location.origin
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('Result copied to clipboard! 📋');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.5, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="bg-white/10 backdrop-blur-md rounded-3xl p-8 w-full max-w-2xl text-center border border-white/20"
      >
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-8xl mb-6"
        >
          {result.emoji}
        </motion.div>

        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`text-3xl md:text-4xl font-bold mb-4 ${result.color}`}
        >
          {result.title}
        </motion.h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
          className="mb-6"
        >
          <div className="text-6xl font-bold text-white mb-2">
            {score}<span className="text-3xl text-white/60">/{total}</span>
          </div>
          <div className="text-2xl text-yellow-400 font-semibold">
            {percentage.toFixed(1)}%
          </div>
        </motion.div>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-white/90 mb-8"
        >
          {result.message}
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl flex flex-col items-center gap-2 transition-colors"
          >
            <Home size={20} />
            <span className="text-sm">Home</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/quiz/${level}`)}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl flex flex-col items-center gap-2 transition-colors"
          >
            <RotateCcw size={20} />
            <span className="text-sm">Retry</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={shareResult}
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-xl flex flex-col items-center gap-2 transition-colors"
          >
            <Share2 size={20} />
            <span className="text-sm">Share</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/add-question')}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-4 rounded-xl flex flex-col items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            <span className="text-sm">Add Q</span>
          </motion.button>
        </motion.div>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/leaderboard')}
          className="w-full mt-6 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 transition-all"
        >
          <Trophy size={24} />
          Leaderboard देखो
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 text-center"
      >
        <p className="text-white/60 text-sm">
          {level === 'beginner' && 'बुद्धू लेवल'}
          {level === 'intermediate' && 'समझदार लेवल'}  
          {level === 'hard' && 'चौथी फेल लेवल'}
          {' completed! '}
          <span className="text-white/80">Keep playing! 🎮</span>
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Result;