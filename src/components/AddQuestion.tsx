import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, CheckCircle } from 'lucide-react';

const AddQuestion: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    question: '',
    options: ['', '', '', ''],
    correct: 0,
    level: 'beginner',
    funnyRemark: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData(prev => ({
      ...prev,
      options: newOptions
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.question.trim() || formData.options.some(opt => !opt.trim()) || !formData.funnyRemark.trim()) {
      alert('सभी fields भरो भाई!');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:3001/add-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
          userSubmitted: true
        })
      });

      if (response.ok) {
        setShowSuccess(true);
        // Reset form
        setFormData({
          question: '',
          options: ['', '', '', ''],
          correct: 0,
          level: 'beginner',
          funnyRemark: ''
        });
        
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      } else {
        alert('Question save नहीं हुआ! Try again.');
      }
    } catch (error) {
      console.error('Error adding question:', error);
      alert('कुछ तो गड़बड़ है! Check your connection.');
    }
    
    setIsSubmitting(false);
  };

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
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Funny Question Add करो!
        </h1>
        <p className="text-xl text-white/80">
          अपना dimag use करके comedy question बनाओ
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex-1 flex justify-center"
      >
        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-2xl border border-white/20">
          
          {/* Question Input */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <label className="block text-white/80 mb-2 text-lg font-semibold">
              Question (Hindi में लिखो!)
            </label>
            <textarea
              value={formData.question}
              onChange={(e) => handleInputChange('question', e.target.value)}
              placeholder="Example: Kapil Sharma कितनी बार शादी करना चाहता है? 😄"
              rows={3}
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 focus:bg-white/20 resize-none"
            />
          </motion.div>

          {/* Options */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <label className="block text-white/80 mb-3 text-lg font-semibold">
              Options (4 choices दो)
            </label>
            <div className="space-y-3">
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="bg-yellow-500 text-black font-bold w-8 h-8 rounded-full flex items-center justify-center text-sm">
                    {['A', 'B', 'C', 'D'][index]}
                  </span>
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Option ${['A', 'B', 'C', 'D'][index]}...`}
                    className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 focus:bg-white/20"
                  />
                  <input
                    type="radio"
                    name="correct"
                    checked={formData.correct === index}
                    onChange={() => handleInputChange('correct', index)}
                    className="w-5 h-5 accent-yellow-500"
                  />
                </div>
              ))}
            </div>
            <p className="text-white/60 text-sm mt-2">
              ✅ Radio button से correct answer mark करो
            </p>
          </motion.div>

          {/* Level Selection */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mb-6"
          >
            <label className="block text-white/80 mb-2 text-lg font-semibold">
              Difficulty Level
            </label>
            <select
              value={formData.level}
              onChange={(e) => handleInputChange('level', e.target.value)}
              className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-yellow-400 focus:bg-white/20"
            >
              <option value="beginner" className="bg-gray-800">बुद्धू लेवल</option>
              <option value="intermediate" className="bg-gray-800">समझदार लेवल</option>
              <option value="hard" className="bg-gray-800">चौथी फेल लेवल</option>
            </select>
          </motion.div>

          {/* Funny Remark */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mb-8"
          >
            <label className="block text-white/80 mb-2 text-lg font-semibold">
              Funny Remark (Answer के बाद show होगा)
            </label>
            <textarea
              value={formData.funnyRemark}
              onChange={(e) => handleInputChange('funnyRemark', e.target.value)}
              placeholder="Example: Areh yaar! Kapil का दिल तो बच्चों जैसा है - हमेशा नई toys चाहिए! 😂"
              rows={2}
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 focus:bg-white/20 resize-none"
            />
          </motion.div>

          {/* Submit Button */}
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-4 px-8 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-colors ${
              isSubmitting 
                ? 'bg-gray-500 cursor-not-allowed' 
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isSubmitting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                />
                Saving...
              </>
            ) : (
              <>
                <Plus size={24} />
                Question Add करो!
              </>
            )}
          </motion.button>
        </form>
      </motion.div>

      {/* Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 50 }}
          className="fixed bottom-8 right-8 bg-green-500 text-white p-6 rounded-2xl shadow-lg flex items-center gap-3"
        >
          <CheckCircle size={24} />
          <div>
            <p className="font-bold">Question Successfully Added!</p>
            <p className="text-sm text-green-100">अब quiz में दिखेगा</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default AddQuestion;