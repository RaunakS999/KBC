import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, Lightbulb, GraduationCap } from 'lucide-react';

const LevelSelection: React.FC = () => {
  const navigate = useNavigate();

  const levels = [
    {
      id: 'beginner',
      name: 'बुद्धू लेवल',
      description: 'Bachpan से ही slow हो?',
      icon: Brain,
      color: 'bg-green-500 hover:bg-green-600',
      questions: 10
    },
    {
      id: 'intermediate', 
      name: 'समझदार लेवल',
      description: 'Thoda dimag hai lagta है',
      icon: Lightbulb,
      color: 'bg-yellow-500 hover:bg-yellow-600',
      questions: 10
    },
    {
      id: 'hard',
      name: 'चौथी फेल लेवल',
      description: 'Einstein भी fail हो जाए!',
      icon: GraduationCap,
      color: 'bg-red-500 hover:bg-red-600',
      questions: 10
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center p-6"
    >
      <motion.button
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
      >
        <ArrowLeft size={24} />
      </motion.button>

      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-4xl md:text-5xl font-bold text-white mb-4 text-center"
      >
        अपना Level चुनो
      </motion.h1>
      
      <motion.p
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-white/80 mb-12 text-center"
      >
        कौन सा comedian बनना है?
      </motion.p>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl"
      >
        {levels.map((level, index) => {
          const IconComponent = level.icon;
          return (
            <motion.div
              key={level.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/quiz/${level.id}`)}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 cursor-pointer hover:bg-white/20 transition-all border border-white/20"
            >
              <div className={`w-16 h-16 ${level.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <IconComponent size={32} className="text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3 text-center">
                {level.name}
              </h3>
              
              <p className="text-white/70 text-center mb-4">
                {level.description}
              </p>
              
              <div className="text-center">
                <span className="text-white/80 text-sm">
                  {level.questions} Questions
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 text-center"
      >
        <p className="text-white/60 text-sm">
          हर level में मज़ेदार questions हैं!
        </p>
      </motion.div>
    </motion.div>
  );
};

export default LevelSelection;