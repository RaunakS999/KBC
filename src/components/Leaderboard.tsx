import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trophy, Medal, Award, Crown } from 'lucide-react';

interface LeaderboardEntry {
  name: string;
  score: number;
  total: number;
  level: string;
  percentage: number;
  timestamp: string;
}

const Leaderboard: React.FC = () => {
  const navigate = useNavigate();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('http://localhost:3001/leaderboard');
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
      // Fallback fake data
      const fakeData: LeaderboardEntry[] = [
        { name: 'Pappu Kumar', score: 10, total: 10, level: 'hard', percentage: 100, timestamp: '2024-01-01' },
        { name: 'Chintu Maharaj', score: 9, total: 10, level: 'intermediate', percentage: 90, timestamp: '2024-01-02' },
        { name: 'Bubbly Devi', score: 8, total: 10, level: 'beginner', percentage: 80, timestamp: '2024-01-03' },
        { name: 'Golu Bhai', score: 7, total: 10, level: 'hard', percentage: 70, timestamp: '2024-01-04' },
        { name: 'Munna Master', score: 6, total: 10, level: 'intermediate', percentage: 60, timestamp: '2024-01-05' }
      ];
      setLeaderboard(fakeData);
    }
    setLoading(false);
  };

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Crown className="text-yellow-400" size={28} />;
      case 1: return <Trophy className="text-gray-300" size={24} />;
      case 2: return <Medal className="text-orange-400" size={22} />;
      default: return <Award className="text-blue-400" size={20} />;
    }
  };

  const getRankColor = (index: number) => {
    switch (index) {
      case 0: return 'from-yellow-500 to-orange-500';
      case 1: return 'from-gray-300 to-gray-400';
      case 2: return 'from-orange-400 to-red-400';
      default: return 'from-blue-400 to-purple-400';
    }
  };

  const getLevelDisplay = (level: string) => {
    switch (level) {
      case 'beginner': return 'बुद्धू लेवल';
      case 'intermediate': return 'समझदार लेवल';
      case 'hard': return 'चौथी फेल लेवल';
      default: return level;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col p-6"
    >
      <motion.button
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => navigate('/')}
        className="self-start bg-white/20 hover:bg-white/30 text-white p-3 rounded-full mb-8 transition-colors"
      >
        <ArrowLeft size={24} />
      </motion.button>

      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-8"
      >
        <motion.h1
          animate={{ 
            color: ['#FFFFFF', '#FFD700', '#FFFFFF'],
            textShadow: [
              '0 0 10px rgba(255,215,0,0.5)',
              '0 0 20px rgba(255,215,0,0.8)', 
              '0 0 10px rgba(255,215,0,0.5)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
        >
          🏆 Hall of Fame 🏆
        </motion.h1>
        <p className="text-xl text-white/80">
          Top Players की list देखो!
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex-1 flex justify-center"
      >
        <div className="w-full max-w-4xl">
          {leaderboard.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
              <p className="text-2xl text-white/80">कोई player नहीं मिला!</p>
              <p className="text-white/60 mt-2">पहले quiz खेलो!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {leaderboard.map((entry, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className={`bg-gradient-to-r ${getRankColor(index)} p-[2px] rounded-2xl`}
                >
                  <div className="bg-black/60 backdrop-blur-md rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-full">
                          {getRankIcon(index)}
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            #{index + 1} {entry.name}
                            {index < 3 && (
                              <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded-full">
                                TOP 3
                              </span>
                            )}
                          </h3>
                          <p className="text-white/70 text-sm">
                            {getLevelDisplay(entry.level)} completed
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-bold text-white">
                          {entry.score}/{entry.total}
                        </div>
                        <div className="text-yellow-400 font-semibold">
                          {entry.percentage.toFixed(1)}%
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="w-full bg-white/10 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${entry.percentage}%` }}
                          transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                          className={`h-3 bg-gradient-to-r ${getRankColor(index)} rounded-full`}
                        />
                      </div>
                    </div>

                    {/* Funny Comments for Top 3 */}
                    {index === 0 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                        className="text-yellow-300 text-sm mt-2 italic"
                      >
                        👑 "Boss! Netflix से call आएगी!"
                      </motion.p>
                    )}
                    {index === 1 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.6 }}
                        className="text-gray-300 text-sm mt-2 italic"
                      >
                        🥈 "Almost there! Retry करो!"
                      </motion.p>
                    )}
                    {index === 2 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.7 }}
                        className="text-orange-300 text-sm mt-2 italic"
                      >
                        🥉 "Bronze भी medal है bhaii!"
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/levels')}
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all"
            >
              अपना नाम भी add करो! 🚀
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Leaderboard;