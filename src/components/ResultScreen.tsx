import { CheckCircle2, XCircle, Volume2 } from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import type { Option, Question } from '../data/questions';

interface ResultScreenProps {
  isCorrect: boolean;
  selectedOption: Option;
  question: Question;
  onNext: () => void;
  onRestart: () => void;
}

export const ResultScreen = ({
  isCorrect,
  selectedOption,
  question,
  onNext,
  onRestart
}: ResultScreenProps) => {
  const { speak, isSpeaking, currentText } = useSpeech();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center space-y-8">
        {/* 結果圖示 */}
        <div className="flex justify-center">
          {isCorrect ? (
            <div className="relative">
              <CheckCircle2 className="w-32 h-32 text-green-500 animate-bounce" strokeWidth={1.5} />
              <div className="absolute inset-0 bg-green-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            </div>
          ) : (
            <div className="relative">
              <XCircle className="w-32 h-32 text-red-500 animate-bounce" strokeWidth={1.5} />
              <div className="absolute inset-0 bg-red-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            </div>
          )}
        </div>

        {/* 標題 */}
        <h1 className={`text-5xl font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
          {isCorrect ? '答對了！' : '通關失敗'}
        </h1>

        {/* 顯示問題 */}
        <div className="bg-blue-50 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">題目：</h3>
          <div className="space-y-2 mb-4">
            <p className="text-xl font-bold text-gray-800">{question.questionText}</p>
            <p className="text-lg text-gray-600">{question.questionTextCN}</p>
          </div>
          {!question.isTextOnly && (
            <div className="flex justify-center">
              <button
                onClick={() => speak(question.questionText)}
                disabled={isSpeaking && currentText === question.questionText}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300 disabled:opacity-50"
              >
                <Volume2 className={`w-5 h-5 ${isSpeaking && currentText === question.questionText ? 'animate-pulse' : ''}`} />
                <span className="text-sm font-medium">
                  {isSpeaking && currentText === question.questionText ? '播放中' : '播放問題'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* 所有選項的顯示 */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800">所有選項：</h3>

          {question.options.map((option, index) => {
            const isSelected = option.id === selectedOption.id;
            const isCorrectOption = option.isCorrect;

            return (
              <div
                key={option.id}
                className={`flex items-center gap-4 p-6 rounded-2xl border-2 transition-all duration-300 ${
                  isSelected && isCorrectOption
                    ? 'border-green-500 bg-green-50'
                    : isSelected && !isCorrectOption
                    ? 'border-red-500 bg-red-50'
                    : isCorrectOption
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                {/* 選項標記 */}
                <div className="flex-shrink-0">
                  {isSelected && isCorrectOption ? (
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  ) : isSelected && !isCorrectOption ? (
                    <XCircle className="w-8 h-8 text-red-600" />
                  ) : isCorrectOption ? (
                    <CheckCircle2 className="w-8 h-8 text-blue-500" />
                  ) : (
                    <div className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-500">{index + 1}</span>
                    </div>
                  )}
                </div>

                {/* 選項內容 */}
                <div className="flex-1 text-left">
                  <p className="text-lg font-bold text-gray-800">
                    {option.text}
                  </p>
                  <p className="text-base text-gray-600 mt-1">
                    {option.textCN}
                  </p>
                  {isSelected && isCorrectOption && (
                    <p className="text-sm text-gray-800 mt-2 font-bold">
                      你選擇的答案
                    </p>
                  )}
                  {isSelected && !isCorrectOption && (
                    <p className="text-sm text-red-600 mt-2 font-bold">
                      你選擇的答案
                    </p>
                  )}
                  {!isSelected && isCorrectOption && (
                    <p className="text-sm text-blue-600 mt-2 font-medium">
                      這個也可以選喔，不同情境
                    </p>
                  )}
                </div>

                {/* 播放按鈕 */}
                {!question.isTextOnly && (
                  <button
                    onClick={() => speak(option.text)}
                    disabled={isSpeaking && currentText === option.text}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 flex-shrink-0 ${
                      isSpeaking && currentText === option.text
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    <Volume2 className={`w-5 h-5 ${isSpeaking && currentText === option.text ? 'animate-pulse' : ''}`} />
                    <span className="text-sm font-medium">
                      {isSpeaking && currentText === option.text ? '播放中' : '播放'}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* 提示訊息 */}
        {!isCorrect && (
          <div className="bg-red-50 rounded-2xl p-6 border-2 border-red-200">
            <p className="text-lg text-red-700 font-medium">
              😅 看來這個回答不太合適呢
            </p>
            <p className="text-gray-600 mt-2">
              別灰心！重新挑戰吧！
            </p>
          </div>
        )}

        {/* 按鈕 */}
        <div className="pt-4">
          {isCorrect ? (
            <button
              onClick={onNext}
              className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              下一題
            </button>
          ) : (
            <button
              onClick={onRestart}
              className="px-12 py-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              重新開始
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
