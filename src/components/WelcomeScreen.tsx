import { ChefHat } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-12 text-center space-y-8">
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-orange-400 to-red-500 p-6 rounded-full shadow-lg">
            <ChefHat className="w-16 h-16 text-white" strokeWidth={1.5} />
          </div>
        </div>

        <h1 className="text-5xl font-bold text-gray-800">
          いらっしゃいませ！
        </h1>

        <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
          <p className="text-xl font-medium text-orange-600">
            我們一起練習在日本餐廳會用到的日文吧
          </p>

          <div className="bg-orange-50 rounded-2xl p-6 space-y-4 text-left">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <p>每個選項跟題目都是音檔，請你選出正確的答案。</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <p>有的題目會有很多個可以的答案，選擇你喜歡的回覆即可。</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="font-semibold text-red-600">失敗就要從頭再來喔</p>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          className="mt-8 px-12 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          進入餐廳
        </button>
      </div>
    </div>
  );
};
