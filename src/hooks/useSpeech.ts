import { useState, useCallback, useEffect, useRef } from 'react';

interface UseSpeechReturn {
  speak: (text: string, lang?: string) => void;
  stop: () => void;
  isSpeaking: boolean;
  currentText: string | null;
  isReady: boolean;
}

export const useSpeech = (): UseSpeechReturn => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const voicesLoadedRef = useRef(false);

  // 確保語音引擎已載入
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      console.error('瀏覽器不支援語音合成');
      return;
    }

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        voicesLoadedRef.current = true;
        setIsReady(true);
      }
    };

    // 立即嘗試載入
    loadVoices();

    // 監聽語音載入完成事件
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    // 如果 500ms 後還沒載入，標記為已準備（某些瀏覽器不會觸發 voiceschanged）
    const timeoutId = setTimeout(() => {
      if (!voicesLoadedRef.current) {
        setIsReady(true);
      }
    }, 500);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      clearTimeout(timeoutId);
    };
  }, []);

  const speak = useCallback((text: string, lang: string = 'ja-JP') => {
    // 檢查瀏覽器支援
    if (!('speechSynthesis' in window)) {
      console.error('瀏覽器不支援語音合成');
      return;
    }

    // 停止當前語音並重置引擎
    window.speechSynthesis.cancel();

    // 在文字前加入短暫的靜音符號，防止開頭被切掉
    // 使用全形空格和句號讓引擎有時間啟動
    const paddedText = `　。${text}`;

    // 延遲確保 cancel 完成
    setTimeout(() => {
      try {
        // 取得所有可用語音
        const voices = window.speechSynthesis.getVoices();

        // 尋找最佳的日文語音
        let selectedVoice = null;
        if (lang === 'ja-JP' && voices.length > 0) {
          // 優先選擇本地的日文語音，通常品質較好
          selectedVoice = voices.find(voice =>
            voice.lang.startsWith('ja') && voice.localService
          ) || voices.find(voice =>
            voice.lang.startsWith('ja')
          ) || voices.find(voice =>
            voice.name.includes('Japanese') || voice.name.includes('Japan')
          );
        }

        // 建立新的語音
        const utterance = new SpeechSynthesisUtterance(paddedText);
        utterance.lang = lang;
        utterance.rate = 0.9; // 稍微放慢速度
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        // 如果找到適合的語音，使用它
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        // 設定事件監聽
        utterance.onstart = () => {
          setIsSpeaking(true);
          setCurrentText(text);
        };

        utterance.onend = () => {
          setIsSpeaking(false);
          setCurrentText(null);
        };

        utterance.onerror = (event) => {
          console.error('語音播放錯誤:', event);
          setIsSpeaking(false);
          setCurrentText(null);
        };

        // 使用 resume 確保語音引擎處於活躍狀態
        window.speechSynthesis.resume();

        // 播放語音
        window.speechSynthesis.speak(utterance);

        // 立即再次 resume 以防止某些瀏覽器的暫停問題
        setTimeout(() => {
          window.speechSynthesis.resume();
        }, 100);

      } catch (error) {
        console.error('語音播放異常:', error);
        setIsSpeaking(false);
        setCurrentText(null);
      }
    }, 300);
  }, []);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setCurrentText(null);
  }, []);

  return {
    speak,
    stop,
    isSpeaking,
    currentText,
    isReady
  };
};
