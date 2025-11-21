import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { SuccessScreen } from './components/SuccessScreen';
import { questions, getQuestionById } from './data/questions';
import type { Option, Question } from './data/questions';

type GameState = 'welcome' | 'playing' | 'result' | 'success';

function App() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [currentQuestionId, setCurrentQuestionId] = useState<string>('q1');
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  // 開始遊戲
  const handleStart = () => {
    setGameState('playing');
    setCurrentQuestionId('q1');
    setSelectedOption(null);
  };

  // 提交答案
  const handleSubmit = (option: Option, question: Question) => {
    setSelectedOption(option);
    setIsCorrect(option.isCorrect);
    setCurrentQuestion(question);
    setGameState('result');
  };

  // 前往下一題
  const handleNext = () => {
    if (!selectedOption) return;

    // 檢查是否通關
    if (selectedOption.nextQuestionId === 'success') {
      setGameState('success');
      return;
    }

    // 前往下一題
    if (selectedOption.nextQuestionId) {
      setCurrentQuestionId(selectedOption.nextQuestionId);
      setSelectedOption(null);
      setGameState('playing');
    }
  };

  // 重新開始
  const handleRestart = () => {
    setGameState('welcome');
    setCurrentQuestionId('q1');
    setSelectedOption(null);
    setIsCorrect(false);
  };

  // 取得當前題目
  const activeQuestion = getQuestionById(currentQuestionId);
  const currentQuestionIndex = questions.findIndex(q => q.id === currentQuestionId);

  return (
    <>
      {gameState === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}

      {gameState === 'playing' && activeQuestion && (
        <QuestionScreen
          question={activeQuestion}
          onSubmit={handleSubmit}
          totalQuestions={questions.length}
          currentQuestionIndex={currentQuestionIndex}
        />
      )}

      {gameState === 'result' && selectedOption && currentQuestion && (
        <ResultScreen
          isCorrect={isCorrect}
          selectedOption={selectedOption}
          question={currentQuestion}
          onNext={handleNext}
          onRestart={handleRestart}
        />
      )}

      {gameState === 'success' && (
        <SuccessScreen onRestart={handleRestart} />
      )}
    </>
  );
}

export default App;
