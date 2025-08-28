import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Award } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  level: string;
  funnyRemark: string;
}

const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const { level } = useParams<{ level: string }>();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [customAnswer, setCustomAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [showFunnyRemark, setShowFunnyRemark] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, [level]);

  const fetchQuestions = async () => {
    try {
      const response = await fetch(`http://localhost:3001/questions?level=${level}`);
      const data = await response.json();
      setQuestions(data);
    } catch (error) {
      console.error('Error fetching questions:', error);
      // Fallback questions if backend is not available
      const fallbackQuestions = [
        // बुद्धू लेवल (Beginner)
        {
          id: 1,
          question: "Film Phool Aur Kaante में पत्तियाँ कहाँ गईं?",
          options: ["अजय देवगन ने खा ली", "उड़ गईं", "बैकग्राउंड में थीं", "कपिल ने बेच दी"],
          correct: 1,
          level: "budhu",
          funnyRemark: "पत्तियाँ तो गईं, लेकिन audience हँसते-हँसते लोटपोट हो गई!"
        },
        {
          id: 2,
          question: "अगर चाय ठंडी हो जाए तो उसे क्या कहते हैं?",
          options: ["आइस टी", "पानी में टी पत्ती", "फ्रीजर का हादसा", "ड्रामा"],
          correct: 0,
          level: "budhu",
          funnyRemark: "ठंडी चाय से अच्छा है फ्रिज में ice cubes डाल लो!"
        },
        {
          id: 3,
          question: "बच्चा यादव का favourite dialogue क्या है?",
          options: ["अरे बाप रे!", "ओ हो हो!", "गजब बेइज्जती है!", "Arey wah!"],
          correct: 2,
          level: "budhu",
          funnyRemark: "गजब बेइज्जती है – ये सुनते ही audience ROFL!"
        },
        {
          id: 4,
          question: "अगर कपिल Sharma show में लाइट चली जाए तो क्या होगा?",
          options: ["Comedy dark mode", "Show बंद", "Audience flashlight निकालेगी", "Dadi गाना गाएगी"],
          correct: 0,
          level: "budhu",
          funnyRemark: "Comedy dark mode: हँसी तो वैसे भी आती है!"
        },
        {
          id: 5,
          question: "Dr. Mashoor Gulati की clinic fee क्या है?",
          options: ["हंसी", "500 रुपए", "Free", "चाय और समोसा"],
          correct: 0,
          level: "budhu",
          funnyRemark: "वो तो हंसी लेता है, EMI में!"
        },
        {
          id: 6,
          question: "Kapil का favourite timepass?",
          options: ["Comedy", "Selfie लेना", "लोगों को छेड़ना", "सोना"],
          correct: 0,
          level: "budhu",
          funnyRemark: "Comedy तो उसका Oxygen है!"
        },
        {
          id: 7,
          question: "Rajesh Arora का favourite word?",
          options: ["Arora saab", "Oye Hoye", "Tussi Great ho", "Balle Balle"],
          correct: 1,
          level: "budhu",
          funnyRemark: "Oye Hoye सुनते ही सबको हंसी आती है!"
        },
        {
          id: 8,
          question: "Kapil शो की सबसे बड़ी ताकत क्या है?",
          options: ["Jokes", "Audience की हँसी", "Celebrity guest", "Sidhu Paaji की हँसी"],
          correct: 1,
          level: "budhu",
          funnyRemark: "Audience हँसती है तभी तो शो चलता है!"
        },
        {
          id: 9,
          question: "अगर Palak dance करे तो?",
          options: ["Stage टूटेगा", "Audience हँसेगी", "Kapil भाग जाएगा", "Gutthi रोएगी"],
          correct: 1,
          level: "budhu",
          funnyRemark: "Palak के dance से बिजली भी हँस देती है!"
        },
        {
          id: 10,
          question: "Kapil Sharma show का असली theme क्या है?",
          options: ["Family comedy", "Politics", "Cricket", "News"],
          correct: 0,
          level: "budhu",
          funnyRemark: "Family comedy ही असली मसाला है!"
        },
        // समझदार लेवल (Intermediate)
        {
          id: 11,
          question: "Kapil Sharma की शादी में सबसे पहले कौन हँसा?",
          options: ["गिन्नी", "बैंड वाला", "शर्मा जी की बिजली", "EMI वाला बैंक"],
          correct: 1,
          level: "samajhdar",
          funnyRemark: "बैंड वाला हँसे बिना रह ही नहीं सकता!"
        },
        {
          id: 12,
          question: "अगर कपिल doctor बन जाए तो?",
          options: ["सभी patient हँस कर ठीक हो जाएँगे", "Hospital बंद", "दवाई बिकेगी", "Comedy का injection मिलेगा"],
          correct: 0,
          level: "samajhdar",
          funnyRemark: "Laughter ही असली दवा है!"
        },
        {
          id: 13,
          question: "Kapil Sharma का सबसे बड़ा दुश्मन कौन?",
          options: ["Sleep", "Stage", "Gutthi", "Sidhu Paaji"],
          correct: 0,
          level: "samajhdar",
          funnyRemark: "सुबह उठना ही उसका biggest enemy है!"
        },
        {
          id: 14,
          question: "अगर शो में कोई joke फ्लॉप हो जाए तो?",
          options: ["Audience सो जाएगी", "Kapil बचा लेगा", "Gutthi नाच लेगी", "Sidhu हँस देगा"],
          correct: 3,
          level: "samajhdar",
          funnyRemark: "Sidhu paaji हँसें तो हर joke हिट है!"
        },
        {
          id: 15,
          question: "Kapil के show का permanent guest कौन है?",
          options: ["Akshay Kumar", "Salman Khan", "Krishna Abhishek", "Sony Channel"],
          correct: 0,
          level: "samajhdar",
          funnyRemark: "Akshay Kumar तो शो का हिस्सा लगते हैं!"
        },
        {
          id: 16,
          question: "अगर बच्चा यादव गाना गाए तो?",
          options: ["Auto tune टूट जाएगा", "Audience भाग जाएगी", "Comedy बन जाएगी", "Kapil रो देगा"],
          correct: 2,
          level: "samajhdar",
          funnyRemark: "उसका गाना भी comedy है!"
        },
        {
          id: 17,
          question: "Kapil का सबसे बड़ा weapon?",
          options: ["Microphone", "Smile", "Gutthi", "Sleep"],
          correct: 1,
          level: "samajhdar",
          funnyRemark: "उसकी smile ही जादू है!"
        },
        {
          id: 18,
          question: "अगर शो में celebrity guest joke सुनाए?",
          options: ["Kapil jealous", "Audience हँसेगी", "TRP double", "Gutthi सो जाएगी"],
          correct: 2,
          level: "samajhdar",
          funnyRemark: "Celebrity joke = TRP का booster!"
        },
        {
          id: 19,
          question: "Dr. Mashoor Gulati की सबसे बड़ी degree?",
          options: ["MBBS", "Comedy PhD", "Funny Bone Specialist", "Laughter MBA"],
          correct: 2,
          level: "samajhdar",
          funnyRemark: "वो तो funny bone surgeon है!"
        },
        {
          id: 20,
          question: "Kapil शो में सबसे ज्यादा किस पर हँसी आती है?",
          options: ["Audience reaction", "Celebrity expressions", "Kapil की timing", "Gutthi-Palak की जोड़ी"],
          correct: 3,
          level: "samajhdar",
          funnyRemark: "Gutthi और Palak = laughter का double dose!"
        },
        // चौथी फ़ेल लेवल (Hard)
        {
          id: 21,
          question: "अगर बर्तन खुद-ब-खुद धोने लगें तो?",
          options: ["बाई strike", "पति शादी करेगा", "बिल दोगुना", "सपना नया शो बनाएगी"],
          correct: 0,
          level: "chouthiFail",
          funnyRemark: "ऐसा सपना में ही हो सकता है!"
        },
        {
          id: 22,
          question: "अगर Kapil politics join कर ले?",
          options: ["Parliament हँसेगी", "Election joke बन जाएगा", "Opposition हारेगी", "Sab हँसते-हँसते वोट देंगे"],
          correct: 1,
          level: "chouthiFail",
          funnyRemark: "Politics में भी comedy guarantee!"
        },
        {
          id: 23,
          question: "अगर Palak IAS बन जाए तो?",
          options: ["Dance ban", "Files हँसेंगी", "Government collapse", "Comedy IAS academy"],
          correct: 1,
          level: "chouthiFail",
          funnyRemark: "Files भी Palak को देखकर हँसेंगी!"
        },
        {
          id: 24,
          question: "अगर Gutthi teacher बन जाए तो?",
          options: ["Student हँसेंगे", "Classroom टूटेगा", "Homework joke बनेगा", "PTM comedy बनेगी"],
          correct: 0,
          level: "chouthiFail",
          funnyRemark: "Student पढ़ने की जगह हँसेंगे!"
        },
        {
          id: 25,
          question: "अगर बच्चा यादव scientist बन जाए तो?",
          options: ["New Raag discover", "Rocket गाना गाएगा", "Lab हँसेगी", "Formula comedy बनेगा"],
          correct: 2,
          level: "chouthiFail",
          funnyRemark: "Scientist भी हँसी रोक नहीं पाएंगे!"
        },
        {
          id: 26,
          question: "अगर Rajesh Arora judge बन जाए तो?",
          options: ["Oye Hoye court में", "Case हँसी में खत्म", "Lawyer confuse", "Justice comedy बनेगी"],
          correct: 1,
          level: "chouthiFail",
          funnyRemark: "हर case Oye Hoye से खत्म होगा!"
        },
        {
          id: 27,
          question: "अगर Sidhu commentary करे Kapil शो में?",
          options: ["Cricket चलेगा", "Comedy poetry बनेगी", "Audience confuse", "Stage हिलेगा"],
          correct: 1,
          level: "chouthiFail",
          funnyRemark: "Sidhu की poetry में comedy का masala है!"
        },
        {
          id: 28,
          question: "अगर Kapil का show बिना audience हो?",
          options: ["Empty हँसी", "Kapil सो जाएगा", "Camera रो देगा", "Silence comedy"],
          correct: 3,
          level: "chouthiFail",
          funnyRemark: "Silence भी Kapil के jokes पर हँस पड़ेगा!"
        },
        {
          id: 29,
          question: "अगर Sapna beauty parlour में scientist आए?",
          options: ["Haircut rocket", "Facial experiment", "Comedy explosion", "Sapna IAS बनेगी"],
          correct: 2,
          level: "chouthiFail",
          funnyRemark: "Parlour से भी science निकलेगा!"
        },
        {
          id: 30,
          question: "अगर शो में कोई ना हँसे तो?",
          options: ["TRP zero", "Kapil रो देगा", "Sidhu जोर से हँस देगा", "Sony channel बंद"],
          correct: 2,
          level: "chouthiFail",
          funnyRemark: "Sidhu paaji की हँसी सबको हँसाएगी!"
        }
      ];
      setQuestions(fallbackQuestions);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === questions[currentQuestion].correct;
    const newAnswer = {
      questionId: questions[currentQuestion].id,
      selectedAnswer,
      customAnswer,
      isCorrect
    };

    setAnswers([...answers, newAnswer]);
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setShowFunnyRemark(true);
    
    setTimeout(() => {
      setShowFunnyRemark(false);
      setSelectedAnswer(null);
      setCustomAnswer('');
      
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        submitAnswers();
        navigate('/result', { 
          state: { 
            score: isCorrect ? score + 1 : score, 
            total: questions.length,
            level 
          } 
        });
      }
    }, 3000);
  };

  const submitAnswers = async () => {
    try {
      await fetch('http://localhost:3001/answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          level,
          answers,
          score,
          timestamp: new Date().toISOString()
        })
      });
    } catch (error) {
      console.error('Error submitting answers:', error);
    }
  };

  if (questions.length === 0) {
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

  const question = questions[currentQuestion];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col p-6"
    >
      <div className="flex justify-between items-center mb-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate('/levels')}
          className="bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </motion.button>

        <div className="flex items-center gap-4 text-white">
          <div className="flex items-center gap-2">
            <Clock size={20} />
            <span>प्रश्न {currentQuestion + 1}/{questions.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <Award size={20} />
            <span>Score: {score}</span>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showFunnyRemark ? (
          <motion.div
            key="remark"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-2xl text-center border border-white/20">
              <motion.h2
                animate={{ 
                  color: selectedAnswer === question.correct ? '#10B981' : '#EF4444',
                }}
                className="text-3xl font-bold mb-4"
              >
                {selectedAnswer === question.correct ? '🎉 सही जवाब!' : '😅 गलत जवाब!'}
              </motion.h2>
              <p className="text-xl text-white/90 mb-4">
                {question.funnyRemark}
              </p>
              <p className="text-white/70">
                सही जवाब: {question.options[question.correct]}
              </p>
              {customAnswer && (
                <div className="mt-4 p-4 bg-yellow-500/20 rounded-lg">
                  <p className="text-white/80 text-sm">आपका जवाब:</p>
                  <p className="text-white font-semibold">"{customAnswer}"</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="question"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-4xl border border-white/20">
              <motion.h2
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-2xl md:text-3xl font-bold text-white mb-8 text-center"
              >
                {question.question}
              </motion.h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {question.options.map((option, index) => (
                  <motion.button
                    key={index}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswerSelect(index)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedAnswer === index
                        ? 'bg-yellow-500 border-yellow-400 text-black font-semibold'
                        : 'bg-white/5 border-white/20 text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="font-bold mr-2">
                      {['A', 'B', 'C', 'D'][index]}.
                    </span>
                    {option}
                  </motion.button>
                ))}
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-6"
              >
                <label className="block text-white/80 mb-2 text-sm">
                  अपना जवाब भी लिख दो! (Optional)
                </label>
                <input
                  type="text"
                  value={customAnswer}
                  onChange={(e) => setCustomAnswer(e.target.value)}
                  placeholder="यहाँ अपना creative answer लिखो..."
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-yellow-400 focus:bg-white/20"
                />
              </motion.div>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextQuestion}
                disabled={selectedAnswer === null}
                className={`w-full py-4 px-8 rounded-xl font-bold text-lg transition-colors ${
                  selectedAnswer !== null
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                }`}
              >
                {currentQuestion + 1 === questions.length ? 'Result देखो' : 'Next Question'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Quiz;