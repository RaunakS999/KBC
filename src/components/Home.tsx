import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play, HelpCircle, Plus, Trophy } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.5, y: -50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          के भाएल
        </h1>
        <motion.h2
          animate={{ 
            color: ['#FFFFFF', '#FFD700', '#FFFFFF'],
            textShadow: [
              '0 0 10px rgba(255,215,0,0.5)',
              '0 0 20px rgba(255,215,0,0.8)',
              '0 0 10px rgba(255,215,0,0.5)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl md:text-7xl font-extrabold text-yellow-300 mb-6"
        >
          करोड़पति
        </motion.h2>
        <p className="text-xl text-white/80 max-w-md mx-auto">
          Kapil Sharma style quiz में अपना दिमाग test करो!
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl"
      >
        <motion.button
          whileHover={{ scale: 1.05, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/levels')}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-colors"
        >
          <Play size={24} />
          Quiz शुरू करो
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => alert('Game Rules:\n1. हर level में 10 questions\n2. गलत answer पर funny comment\n3. अपना answer भी लिख सकते हो\n4. Score के हिसाब से roast या compliment!')}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-colors"
        >
          <HelpCircle size={24} />
          कैसे खेलें
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/add-question')}
          className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-colors"
        >
          <Plus size={24} />
          Funny Question Add करो
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/leaderboard')}
          className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-colors"
        >
          <Trophy size={24} />
          Leaderboard
        </motion.button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 text-center"
      >
        <p className="text-white/60 text-sm">
          Made with ❤️ for comedy lovers
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Home;