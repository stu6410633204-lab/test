import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { generateGamePairs } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { generateQuizQuestion } from '../services/geminiService';

// --- Matching Game Component ---

interface DraggableItem {
    id: number;
    text: string;
    type: 'function' | 'derivative';
    pairId: number;
}

const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

const GameLoadingSpinner: React.FC<{text: string}> = ({text}) => (
    <div className="flex flex-col items-center justify-center p-10 h-64">
        <svg className="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="mt-4 text-xl text-gray-600">{text}</p>
    </div>
);

const MatchingGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [functions, setFunctions] = useState<DraggableItem[]>([]);
    const [derivatives, setDerivatives] = useState<DraggableItem[]>([]);
    const [matches, setMatches] = useState<Record<number, number | null>>({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNewGame = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setMatches({});

        try {
            const pairs = await generateGamePairs();
            const functionItems: DraggableItem[] = [];
            const derivativeItems: DraggableItem[] = [];

            pairs.forEach((pair, index) => {
                const funcId = index + 1;
                const derivId = 100 + index + 1;
                functionItems.push({ id: funcId, text: pair.function, type: 'function', pairId: derivId });
                derivativeItems.push({ id: derivId, text: pair.derivative, type: 'derivative', pairId: funcId });
            });
            
            setFunctions(shuffleArray(functionItems));
            setDerivatives(shuffleArray(derivativeItems));
        } catch (err) {
            setError('ไม่สามารถสร้างเกมใหม่ได้ โปรดลองอีกครั้ง');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchNewGame();
    }, [fetchNewGame]);
    
    const allCorrect = useMemo(() => {
        if (functions.length === 0) return false;
        return functions.every(f => {
            const derivativeId = matches[f.id];
            if (derivativeId === null || derivativeId === undefined) return false;
            return f.pairId === derivativeId;
        });
    }, [matches, functions]);

    useEffect(() => {
        if (allCorrect) {
            const timer = setTimeout(() => {
                fetchNewGame();
            }, 2000);
            return () => clearTimeout(timer);
        }
    }, [allCorrect, fetchNewGame]);

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, item: DraggableItem) => {
        e.dataTransfer.setData('application/json', JSON.stringify(item));
        e.currentTarget.classList.add('opacity-50', 'scale-105');
    };

    const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
        e.currentTarget.classList.remove('opacity-50', 'scale-105');
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.currentTarget.classList.add('bg-blue-200');
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.currentTarget.classList.remove('bg-blue-200');
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, targetFunction: DraggableItem) => {
        e.preventDefault();
        e.currentTarget.classList.remove('bg-blue-200');
        const droppedItem: DraggableItem = JSON.parse(e.dataTransfer.getData('application/json'));

        if (droppedItem.type === 'derivative') {
            setMatches(prev => ({...prev, [targetFunction.id]: droppedItem.id }));
        }
    };
    
    const isCorrectMatch = (functionId: number) => {
        const derivativeId = matches[functionId];
        if (derivativeId === null || derivativeId === undefined) return null;
        const func = functions.find(f => f.id === functionId);
        return func?.pairId === derivativeId;
    };
    
    const matchedDerivatives = Object.values(matches).filter((id): id is number => id !== null);
    const availableDerivatives = derivatives.filter(d => !matchedDerivatives.includes(d.id));

    return (
        <div className="max-w-5xl mx-auto text-center">
            <button onClick={onBack} className="absolute top-24 left-8 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-full transition-colors">
                &larr; กลับ
            </button>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">เกมจับคู่แคลคูลัส</h1>
            <p className="text-lg text-gray-600 mb-8">ลากอนุพันธ์ที่ถูกต้องไปวางคู่กับฟังก์ชัน</p>

            {isLoading ? (
                <GameLoadingSpinner text="กำลังสร้างเกมใหม่..." />
            ) : error ? (
                <div className="text-center p-10 bg-red-100 text-red-700 rounded-lg">
                    <p className="text-xl font-bold">เกิดข้อผิดพลาด</p>
                    <p>{error}</p>
                    <button onClick={fetchNewGame} className="mt-4 bg-red-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-red-700">
                        ลองอีกครั้ง
                    </button>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-semibold text-gray-700">ฟังก์ชัน (f(x))</h2>
                        {functions.map(func => (
                            <div key={func.id} 
                                 onDragOver={handleDragOver}
                                 onDragLeave={handleDragLeave}
                                 onDrop={(e) => handleDrop(e, func)}
                                 className={`p-4 rounded-lg flex items-center justify-between transition-all duration-300 min-h-[80px] ${
                                    isCorrectMatch(func.id) === true ? 'border-4 border-green-400 bg-green-100' : 
                                    isCorrectMatch(func.id) === false ? 'border-4 border-red-400 bg-red-100' : 
                                    'border-2 border-dashed border-gray-400 bg-gray-100'
                                 }`}>
                                <span className="font-mono text-xl">{func.text}</span>
                                {matches[func.id] && (
                                    <div className="p-3 bg-white shadow-md rounded-lg font-mono text-lg">
                                        {derivatives.find(d => d.id === matches[func.id])?.text}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="space-y-4 bg-white p-6 rounded-2xl shadow-lg min-h-[400px]">
                         <h2 className="text-2xl font-semibold text-gray-700">อนุพันธ์ (f'(x))</h2>
                         {allCorrect ? (
                             <div className="flex flex-col items-center justify-center h-full text-green-600 animate-pulse">
                                 <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                 <p className="text-3xl font-bold mt-4">สุดยอด! ถูกต้องทั้งหมด</p>
                                 <p className="text-lg mt-2">กำลังเตรียมโจทย์ชุดต่อไป...</p>
                             </div>
                         ) : availableDerivatives.length > 0 ? (
                             availableDerivatives.map(deriv => (
                                <div key={deriv.id} 
                                     draggable 
                                     onDragStart={(e) => handleDragStart(e, deriv)}
                                     onDragEnd={handleDragEnd}
                                     className="p-4 bg-blue-500 text-white rounded-lg cursor-grab shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-200">
                                    <span className="font-mono text-xl">{deriv.text}</span>
                                </div>
                            ))
                         ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                                <p className="text-xl font-semibold">ตรวจสอบคำตอบของคุณ!</p>
                            </div>
                         )}
                    </div>
                </div>
            )}
        </div>
    );
};

// --- Time Challenge Game Component ---

const TOTAL_LIVES = 3;
const TIME_PER_QUESTION = 15;
const TOTAL_QUESTIONS = 10;

const TimeChallengeGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [gameState, setGameState] = useState<'loading' | 'playing' | 'feedback' | 'gameOver'>('loading');
    const [questions, setQuestions] = useState<QuizQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(TOTAL_LIVES);
    const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

    const loadQuestions = useCallback(async () => {
        setGameState('loading');
        const questionPromises = Array(TOTAL_QUESTIONS).fill(null).map(() => generateQuizQuestion([]));
        const newQuestions = await Promise.all(questionPromises);
        setQuestions(newQuestions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setLives(TOTAL_LIVES);
        setTimeLeft(TIME_PER_QUESTION);
        setGameState('playing');
    }, []);

    useEffect(() => {
        loadQuestions();
    }, [loadQuestions]);

    useEffect(() => {
        if (gameState !== 'playing') return;

        if (timeLeft === 0) {
            handleAnswer(null);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [gameState, timeLeft]);

    const handleAnswer = (selectedAnswer: string | null) => {
        setGameState('feedback');
        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

        if (isCorrect) {
            setScore(prev => prev + 10 + timeLeft); // Bonus points for speed
            setFeedback('correct');
        } else {
            setLives(prev => prev - 1);
            setFeedback('incorrect');
        }

        setTimeout(() => {
            if (currentQuestionIndex + 1 >= TOTAL_QUESTIONS || (!isCorrect && lives - 1 <= 0)) {
                setGameState('gameOver');
            } else {
                setCurrentQuestionIndex(prev => prev + 1);
                setTimeLeft(TIME_PER_QUESTION);
                setFeedback(null);
                setGameState('playing');
            }
        }, 1500);
    };
    
    const currentQuestion = questions[currentQuestionIndex];
    const timerWidth = (timeLeft / TIME_PER_QUESTION) * 100;

    if (gameState === 'loading') {
        return <GameLoadingSpinner text="กำลังเตรียมความท้าทาย..." />;
    }

    if (gameState === 'gameOver') {
        return (
            <div className="max-w-md mx-auto text-center bg-white p-8 rounded-2xl shadow-xl">
                 <h2 className="text-3xl font-bold text-gray-800 mb-4">จบเกม!</h2>
                 <p className="text-5xl font-bold text-blue-600 mb-6">{score}</p>
                 <p className="text-xl text-gray-600 mb-8">คุณทำได้เยี่ยมมาก!</p>
                 <div className="flex justify-center space-x-4">
                    <button onClick={loadQuestions} className="bg-green-600 text-white font-bold py-3 px-8 rounded-full hover:bg-green-700 transition">
                        เล่นอีกครั้ง
                    </button>
                    <button onClick={onBack} className="bg-gray-200 text-gray-800 font-bold py-3 px-8 rounded-full hover:bg-gray-300 transition">
                        เลือกเกมอื่น
                    </button>
                 </div>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto">
            <button onClick={onBack} className="absolute top-24 left-8 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-full transition-colors">
                &larr; กลับ
            </button>
            <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex justify-between items-center mb-4">
                    <div className="text-lg font-bold text-blue-600 bg-blue-100 px-4 py-1 rounded-full">คะแนน: {score}</div>
                    <div className="flex space-x-1">
                        {Array(TOTAL_LIVES).fill(null).map((_, i) => (
                             <svg key={i} className={`w-8 h-8 ${i < lives ? 'text-red-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                        ))}
                    </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
                    <div className="bg-yellow-400 h-4 rounded-full transition-all duration-1000 linear" style={{ width: `${timerWidth}%` }}></div>
                </div>

                {currentQuestion && (
                    <>
                        <p className="text-2xl text-center font-medium bg-gray-100 p-6 rounded-lg mb-6">{currentQuestion.functionText}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentQuestion.options.map((option, index) => {
                                let buttonClass = 'bg-white hover:bg-blue-100';
                                if (gameState === 'feedback') {
                                    if (option === currentQuestion.correctAnswer) {
                                        buttonClass = 'bg-green-500 text-white';
                                    } else if (feedback === 'incorrect') {
                                        buttonClass = 'bg-red-500 text-white';
                                    } else {
                                        buttonClass = 'bg-gray-200 text-gray-500';
                                    }
                                }

                                return (
                                    <button
                                      key={index}
                                      onClick={() => handleAnswer(option)}
                                      disabled={gameState === 'feedback'}
                                      className={`p-4 rounded-lg text-lg text-center font-semibold border-2 transition-all duration-300 ${buttonClass}`}
                                    >
                                      {option}
                                    </button>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};


// --- Main Games Page Component (Selector) ---

const GameCard: React.FC<{title: string; description: string; icon: JSX.Element; onClick: () => void}> = ({ title, description, icon, onClick }) => (
    <button onClick={onClick} className="w-full bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 p-8 text-left transition-all duration-300 flex flex-col items-center text-center">
        <div className="bg-blue-100 text-blue-600 p-5 rounded-full mb-6">
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 flex-grow">{description}</p>
        <div className="mt-6 font-semibold text-blue-600">
            เริ่มเล่น &rarr;
        </div>
    </button>
);


const GamesPage: React.FC = () => {
    const [selectedGame, setSelectedGame] = useState<'matching' | 'timeChallenge' | null>(null);

    if (selectedGame === 'matching') {
        return <MatchingGame onBack={() => setSelectedGame(null)} />;
    }
    if (selectedGame === 'timeChallenge') {
        return <TimeChallengeGame onBack={() => setSelectedGame(null)} />;
    }

    return (
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">สื่อเกมแสนสนุก</h1>
            <p className="text-lg text-gray-600 mb-10">เลือกเกมเพื่อทบทวนความรู้เรื่องอนุพันธ์ของคุณ!</p>
            <div className="grid md:grid-cols-2 gap-8">
                 <GameCard 
                    title="เกมจับคู่"
                    description="ทดสอบความจำโดยการลากอนุพันธ์ไปจับคู่กับฟังก์ชันที่ถูกต้อง"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>}
                    onClick={() => setSelectedGame('matching')}
                 />
                 <GameCard 
                    title="ทดสอบความเร็ว"
                    description="ท้าทายความเร็วและความแม่นยำในการตอบคำถามก่อนที่เวลาจะหมด!"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    onClick={() => setSelectedGame('timeChallenge')}
                 />
            </div>
        </div>
    );
};

export default GamesPage;
