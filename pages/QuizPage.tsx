
import React, { useState, useEffect, useCallback } from 'react';
import { QuizQuestion } from '../types';
import { generateQuizQuestion, getSolutionExplanation } from '../services/geminiService';

const QuizPage: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [previousFunctions, setPreviousFunctions] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const fetchNewQuestion = useCallback(async () => {
    setIsLoading(true);
    setQuestion(null);
    setSelectedAnswer(null);
    setFeedback(null);
    setIsCorrect(null);
    setIsSubmitted(false);

    const newQuestion = await generateQuizQuestion(previousFunctions);
    setQuestion(newQuestion);
    setPreviousFunctions(prev => [...prev, newQuestion.functionText]);
    setIsLoading(false);
  }, [previousFunctions]);

  useEffect(() => {
    fetchNewQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async () => {
    if (!selectedAnswer || !question) return;

    setIsSubmitted(true);
    setIsLoading(true);

    const correct = selectedAnswer === question.correctAnswer;
    setIsCorrect(correct);
    if(correct) {
        setScore(prev => prev + 1);
    }
    
    const explanation = await getSolutionExplanation(question, selectedAnswer);
    setFeedback(explanation);
    setIsLoading(false);
  };

  const getButtonClass = (option: string) => {
    if (!isSubmitted) {
      return selectedAnswer === option 
        ? 'bg-blue-600 text-white' 
        : 'bg-white hover:bg-blue-100';
    }

    if (option === question?.correctAnswer) {
      return 'bg-green-500 text-white animate-pulse';
    }

    if (option === selectedAnswer && option !== question?.correctAnswer) {
      return 'bg-red-500 text-white';
    }

    return 'bg-gray-200 text-gray-500';
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">แบบทดสอบย่อย</h1>
      <p className="text-center text-gray-500 mb-6">ทดสอบความเข้าใจเรื่องอนุพันธ์ของคุณ!</p>
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">คำถามปัจจุบัน</h2>
          <div className="text-lg font-bold text-blue-600 bg-blue-100 px-4 py-1 rounded-full">
            คะแนน: {score}
          </div>
        </div>

        {(!question && isLoading) && <LoadingSpinner />}
        
        {question && (
          <div className="animate-fade-in">
            <p className="text-xl text-center font-medium bg-gray-100 p-6 rounded-lg mb-6">{question.functionText}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !isSubmitted && setSelectedAnswer(option)}
                  disabled={isSubmitted}
                  className={`p-4 rounded-lg text-lg text-center font-semibold border-2 transition-all duration-300 ${getButtonClass(option)} ${!isSubmitted ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                >
                  {option}
                </button>
              ))}
            </div>
            
            <div className="mt-6 flex justify-center">
              {!isSubmitted ? (
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer || isLoading}
                  className="bg-green-600 text-white font-bold py-3 px-10 rounded-full hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'กำลังประมวลผล...' : 'ส่งคำตอบ'}
                </button>
              ) : (
                <button
                  onClick={fetchNewQuestion}
                  disabled={isLoading}
                  className="bg-indigo-600 text-white font-bold py-3 px-10 rounded-full hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'กำลังโหลด...' : 'คำถามถัดไป'}
                </button>
              )}
            </div>
          </div>
        )}

        {isSubmitted && feedback && (
          <div className="mt-8 p-6 rounded-lg bg-gray-50 border animate-fade-in-up">
            <h3 className={`text-2xl font-bold mb-4 ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
              {isCorrect ? 'เยี่ยมมาก! คำตอบถูกต้อง' : 'เกือบถูกแล้ว! ลองอีกครั้งนะ'}
            </h3>
            <div className="prose max-w-none text-gray-700" dangerouslySetInnerHTML={{ __html: feedback.replace(/\n/g, '<br />') }} />
          </div>
        )}
      </div>
    </div>
  );
};

const LoadingSpinner = () => (
    <div className="flex flex-col items-center justify-center p-10">
        <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-lg text-gray-600">กำลังสร้างโจทย์ใหม่...</p>
    </div>
);

export default QuizPage;
