import { Trophy, RotateCcw } from 'lucide-react';

interface SuccessScreenProps {
  onRestart: () => void;
}

export const SuccessScreen = ({ onRestart }: SuccessScreenProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center space-y-8">
        {/* 獎盃圖示 */}
        <div className="flex justify-center">
          <div className="relative">
            <Trophy className="w-40 h-40 text-yellow-500 animate-bounce" strokeWidth={1.5} />
            <div className="absolute inset-0 bg-yellow-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          </div>
        </div>

        {/* 恭喜標題 */}
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 via-orange-500 to-red-500">
            恭喜過關！
          </h1>
          <p className="text-3xl font-bold text-gray-800">
            ありがとうございました！
          </p>
        </div>

        {/* 通關訊息 */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 space-y-4">
          <p className="text-2xl text-gray-800 font-medium">
            🎉 太棒了！
          </p>
          <p className="text-xl text-gray-700 leading-relaxed">
            你已經成功完成了整個日本餐廳的用餐對話！
          </p>
          <p className="text-lg text-gray-600">
            現在你可以更有自信地在日本餐廳點餐了！
          </p>
        </div>

        {/* 再玩一次按鈕 */}
        <button
          onClick={onRestart}
          className="flex items-center gap-3 mx-auto px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          <RotateCcw className="w-6 h-6" />
          <span>再玩一次</span>
        </button>

        {/* 小提示 */}
        <p className="text-sm text-gray-500 pt-4">
          多練習幾次，讓這些對話變得更自然！
        </p>
      </div>
    </div>
  );
};
