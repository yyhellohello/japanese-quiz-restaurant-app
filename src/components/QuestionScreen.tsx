import { useState } from 'react';
import { Volume2, Send } from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import type { Question, Option } from '../data/questions';

interface QuestionScreenProps {
  question: Question;
  onSubmit: (option: Option) => void;
  totalQuestions: number;
  currentQuestionIndex: number;
}

export const QuestionScreen = ({
  question,
  onSubmit,
  totalQuestions,
  currentQuestionIndex
}: QuestionScreenProps) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const { speak, isSpeaking, currentText } = useSpeech();

  const handleSubmit = () => {
    if (!selectedOptionId) return;

    const selectedOption = question.options.find(opt => opt.id === selectedOptionId);
    if (selectedOption) {
      onSubmit(selectedOption, question);
    }
  };

  const selectedOption = question.options.find(opt => opt.id === selectedOptionId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* 背景圖區域 */}
        <div className="h-64 bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-300 rounded-full blur-3xl"></div>
          </div>
          <div className="text-center z-10">
            <div className="text-6xl mb-4">🍜</div>
            <p className="text-white text-lg font-medium">
              第 {currentQuestionIndex + 1} 題 / 共 {totalQuestions} 題
            </p>
          </div>
        </div>

        {/* 內容區域 */}
        <div className="p-8 space-y-8">
          {/* 問題區域 */}
          {question.isTextOnly ? (
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-800">
                {question.questionTextCN}
              </h2>
              <p className="text-xl text-gray-600">
                {question.questionText}
              </p>
            </div>
          ) : (
            <div className="flex justify-center">
              <button
                onClick={() => speak(question.questionText)}
                disabled={isSpeaking && currentText === question.questionText}
                className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Volume2 className={`w-6 h-6 ${isSpeaking && currentText === question.questionText ? 'animate-pulse' : ''}`} />
                <span className="text-lg font-medium">
                  {isSpeaking && currentText === question.questionText ? '播放中...' : '播放問題'}
                </span>
              </button>
            </div>
          )}

          {/* 選項區域 */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 text-center mb-6">
              請選擇你的回答
            </h3>

            {question.options.map((option, index) => (
              <div
                key={option.id}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-300 ${
                  selectedOptionId === option.id
                    ? 'border-orange-500 bg-orange-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-orange-300 hover:shadow-md'
                }`}
              >
                {/* Radio Button */}
                <input
                  type="radio"
                  id={option.id}
                  name="answer"
                  value={option.id}
                  checked={selectedOptionId === option.id}
                  onChange={(e) => setSelectedOptionId(e.target.value)}
                  className="w-5 h-5 text-orange-500 focus:ring-orange-500 cursor-pointer"
                />

                {/* 選項標籤 */}
                <label
                  htmlFor={option.id}
                  className="flex-1 cursor-pointer"
                >
                  {question.isTextOnly ? (
                    <div className="space-y-1">
                      <p className="text-lg font-bold text-gray-800">{option.text}</p>
                      <p className="text-sm text-gray-600">{option.textCN}</p>
                    </div>
                  ) : (
                    <p className="text-lg font-medium text-gray-700">選項 {index + 1}</p>
                  )}
                </label>

                {/* 播放選項語音按鈕 */}
                <button
                  onClick={() => speak(option.text)}
                  disabled={isSpeaking && currentText === option.text}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    isSpeaking && currentText === option.text
                      ? 'bg-green-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-green-100 hover:shadow-md'
                  }`}
                >
                  <Volume2 className={`w-5 h-5 ${isSpeaking && currentText === option.text ? 'animate-pulse' : ''}`} />
                  <span className="text-sm font-medium">
                    {isSpeaking && currentText === option.text ? '播放中' : '播放'}
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* 送出按鈕 */}
          <div className="flex justify-center pt-4">
            <button
              onClick={handleSubmit}
              disabled={!selectedOptionId}
              className="flex items-center gap-3 px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Send className="w-6 h-6" />
              <span>送出答案</span>
            </button>
          </div>

          {/* 已選擇提示 */}
          {selectedOption && (
            <p className="text-center text-gray-500 text-sm">
              你選擇了：選項 {question.options.findIndex(opt => opt.id === selectedOptionId) + 1}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
