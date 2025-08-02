import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Questionnaire from './components/Questionnaire';
import RecommendationScreen from './components/RecommendationScreen';
import Spinner from './components/Spinner';
import { QUESTIONS } from './constants';
import type { Answers, Recommendation } from './types';

type AppState = 'welcome' | 'questionnaire' | 'loading' | 'recommendation' | 'error';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => {
    setAppState('questionnaire');
  };

  const fetchRecommendation = useCallback(() => {
    setAppState('loading');
    setError(null);
    
    // AI를 호출하는 대신, 2초 후에 미리 준비된 결과를 보여줍니다.
    setTimeout(() => {
      const staticRecommendation: Recommendation = {
        menuName: "따끈따끈 치즈 떡볶이",
        reason: "공부하느라 힘들었지? 스트레스 받을 땐 매콤달콤한 떡볶이가 최고야! 쭉 늘어나는 치즈처럼 기분도 쭉쭉 좋아질 거야. 친구랑 같이 먹으면 더 맛있을걸?"
      };
      setRecommendation(staticRecommendation);
      setAppState('recommendation');
    }, 2000);

  }, []);

  const handleAnswerSelect = (questionId: number, answer: string) => {
    const newAnswers = { ...answers, [questionId]: answer };
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      fetchRecommendation();
    }
  };
  
  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleReset = () => {
    setAppState('welcome');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setRecommendation(null);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'questionnaire':
        return (
          <Questionnaire
            question={QUESTIONS[currentQuestionIndex]}
            onAnswerSelect={handleAnswerSelect}
            onBack={handleBack}
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={QUESTIONS.length}
          />
        );
      case 'loading':
        return <Spinner />;
      case 'recommendation':
        return recommendation && <RecommendationScreen recommendation={recommendation} onReset={handleReset} />;
      case 'error':
        return (
          <div className="flex flex-col items-center justify-center text-center p-8">
            <p className="text-red-500 text-lg mb-6">{error}</p>
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-orange-500 text-white font-bold rounded-lg shadow-lg hover:bg-orange-600 transition-all duration-300"
            >
              처음으로 돌아가기
            </button>
          </div>
        );
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
            오늘 뭐 먹지?
            </h1>
            <p className="text-amber-700 mt-2">AI 메뉴 추천</p>
        </header>
        <main className="bg-white rounded-3xl shadow-xl shadow-amber-200/80 overflow-hidden transition-all duration-500">
            {renderContent()}
        </main>
        <footer className="text-center mt-8 text-amber-800/60 text-sm">
            Made with ❤️
        </footer>
      </div>
    </div>
  );
};

export default App;