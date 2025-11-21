// 日語餐廳學習遊戲 - 完整題庫資料（22題）
export interface Option {
  id: string;
  text: string;
  textCN: string;
  nextQuestionId: string | null;
  isCorrect: boolean;
}

export interface Question {
  id: string;
  questionNumber: number;
  questionText: string;
  questionTextCN: string;
  options: Option[];
  isTextOnly?: boolean;
}

// 隨機排序函數
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const questionsData: Question[] = [
  {
    id: "q1",
    questionNumber: 1,
    questionText: "いらっしゃいませ。ご予約はされていますか。",
    questionTextCN: "歡迎光臨。請問您有預約嗎？",
    options: [
      {
        id: "q1_a",
        text: "はい。予約しています。",
        textCN: "是的，我有預約。",
        nextQuestionId: "q2",
        isCorrect: true
      },
      {
        id: "q1_b",
        text: "いいえ。予約していません。",
        textCN: "沒有，我沒預約。",
        nextQuestionId: "q4",
        isCorrect: true
      },
      {
        id: "q1_c",
        text: "ご飯を食べに来ました。",
        textCN: "我來吃飯。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q2",
    questionNumber: 2,
    questionText: "お名前をお伺いしてもよろしいですか。",
    questionTextCN: "請問可以告訴我您的大名嗎？",
    options: [
      {
        id: "q2_a",
        text: "ルビちゃんです。",
        textCN: "我是Ruby。",
        nextQuestionId: "q3",
        isCorrect: true
      },
      {
        id: "q2_b",
        text: "何が好き？",
        textCN: "你喜歡什麼？",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q2_c",
        text: "私は台湾人です。",
        textCN: "我是台灣人。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q3",
    questionNumber: 3,
    questionText: "ルビちゃん様ですね。お待たせいたしました。お席にご案内いたします。",
    questionTextCN: "Ruby小姐對吧。讓您久等了。我帶您到座位。",
    options: [
      {
        id: "q3_a",
        text: "ありがとうございます。",
        textCN: "謝謝。",
        nextQuestionId: "q8",
        isCorrect: true
      },
      {
        id: "q3_b",
        text: "なんでダメなんですか？",
        textCN: "為什麼不行？",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q3_c",
        text: "こんにちは。",
        textCN: "你好。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q4",
    questionNumber: 4,
    questionText: "何名様ですか。",
    questionTextCN: "請問幾位？",
    options: [
      {
        id: "q4_a",
        text: "ふたりです。",
        textCN: "兩位。",
        nextQuestionId: "q5",
        isCorrect: true
      },
      {
        id: "q4_b",
        text: "友達いないです。",
        textCN: "我沒有朋友。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q4_c",
        text: "一緒に食べませんか。",
        textCN: "要不要一起吃？",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q5",
    questionNumber: 5,
    questionText: "かしこまりました。では、ご案内します。",
    questionTextCN: "好的。那麼，請跟我來。",
    options: [
      {
        id: "q5_a",
        text: "お願いします。",
        textCN: "麻煩您了。",
        nextQuestionId: "q8",
        isCorrect: true
      },
      {
        id: "q5_b",
        text: "ついてこい。",
        textCN: "跟我來。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q5_c",
        text: "ありがとうございます。",
        textCN: "謝謝。",
        nextQuestionId: "q8",
        isCorrect: true
      }
    ]
  },
  {
    id: "q6",
    questionNumber: 6,
    questionText: "申し訳ございません。ただいま満席でお席が空いておらず、こちらにお名前をかいてお待ちいただいてもよろしいですか？",
    questionTextCN: "非常抱歉。目前客滿沒有座位。可以請您在這裡寫下大名，稍等一下嗎？",
    options: [
      {
        id: "q6_a",
        text: "分かりました。",
        textCN: "我知道了。",
        nextQuestionId: "q7",
        isCorrect: true
      },
      {
        id: "q6_b",
        text: "私は早くご飯が食べたい。",
        textCN: "我想快點吃飯。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q6_c",
        text: "ありがとうございます。",
        textCN: "謝謝。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q7",
    questionNumber: 7,
    questionText: "ルビちゃん様。お待たせいたしました。お席にご案内いたします。",
    questionTextCN: "Ruby小姐。讓您久等了。我帶您到座位。",
    options: [
      {
        id: "q7_a",
        text: "はい。",
        textCN: "好的。",
        nextQuestionId: "q8",
        isCorrect: true
      },
      {
        id: "q7_b",
        text: "トイレ行きたい。",
        textCN: "我想上廁所。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q7_c",
        text: "ごめんなさい",
        textCN: "對不起",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q8",
    questionNumber: 8,
    questionText: "こちらのお席へどうぞ。メニューはこちらです。",
    questionTextCN: "請到這個座位。菜單在這裡。",
    options: [
      {
        id: "q8_a",
        text: "ありがとうございます。",
        textCN: "謝謝。",
        nextQuestionId: "q9",
        isCorrect: true
      },
      {
        id: "q8_b",
        text: "なんだと",
        textCN: "你說什麼",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q8_c",
        text: "お酒飲みたい。",
        textCN: "我想喝酒。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q9",
    questionNumber: 9,
    questionText: "当店はお通し代をいただいておりまして、はじめにおつまみをお出しします。",
    questionTextCN: "本店會收取小菜費，一開始會先上小菜。",
    options: [
      {
        id: "q9_a",
        text: "了解です。",
        textCN: "了解。",
        nextQuestionId: "q10",
        isCorrect: true
      },
      {
        id: "q9_b",
        text: "それは出来ません。",
        textCN: "這不行。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q9_c",
        text: "早くお酒飲みたい。",
        textCN: "我想快點喝酒。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q10",
    questionNumber: 10,
    questionText: "お一人様一ドリンク制となっております。",
    questionTextCN: "本店採一人一飲料制。",
    options: [
      {
        id: "q10_a",
        text: "了解です。",
        textCN: "了解。",
        nextQuestionId: "q11",
        isCorrect: true
      },
      {
        id: "q10_b",
        text: "それは飲み放題ですか？",
        textCN: "那是喝到飽嗎？",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q10_c",
        text: "うらやはやはうら",
        textCN: "烏拉亞哈亞哈烏拉",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q11",
    questionNumber: 11,
    questionText: "ご注文がお決まりになりましたら、スタッフをお呼びください。",
    questionTextCN: "決定好要點什麼的話，請叫服務人員。",
    options: [
      {
        id: "q11_a",
        text: "分かりました。",
        textCN: "我知道了。",
        nextQuestionId: "q12",
        isCorrect: true
      },
      {
        id: "q11_b",
        text: "僕はもう疲れたよ。",
        textCN: "我已經累了。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q11_c",
        text: "ご注文はうさぎですか。",
        textCN: "點餐是兔子嗎？",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q12",
    questionNumber: 12,
    questionText: "請選擇你的餐點",
    questionTextCN: "請選擇你的餐點",
    isTextOnly: true,
    options: [
      {
        id: "q12_a",
        text: "ビール二つ、牛タン三つ、キムチ一つ、上カルビ一つ、お米二つ",
        textCN: "啤酒兩杯、牛舌三份、泡菜一份、上等牛五花一份、白飯兩碗",
        nextQuestionId: "q13",
        isCorrect: true
      },
      {
        id: "q12_b",
        text: "全部おいしそう",
        textCN: "全部看起來都很好吃",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q12_c",
        text: "パンケーキ食べたい",
        textCN: "我想吃鬆餅",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q13",
    questionNumber: 13,
    questionText: "申し訳ございません。じょうカルビはただいま売り切れておりまして、他のお品物に変更なさいますか？",
    questionTextCN: "非常抱歉。上等牛五花已經賣完了，可以換成其他的嗎？",
    options: [
      {
        id: "q13_a",
        text: "キャンセルで大丈夫です。",
        textCN: "取消沒關係。",
        nextQuestionId: "q14",
        isCorrect: true
      },
      {
        id: "q13_b",
        text: "領域展開",
        textCN: "領域展開",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q13_c",
        text: "卵スープに変更",
        textCN: "改成蛋花湯",
        nextQuestionId: "q14",
        isCorrect: true
      }
    ]
  },
  {
    id: "q14",
    questionNumber: 14,
    questionText: "お待たせしました。こちらはぎゅうタンになります。ご注文は以上となります。ごゆっくりどうぞ。",
    questionTextCN: "久等了。這是牛舌。您的餐點就這些了。請慢用。",
    options: [
      {
        id: "q14_a",
        text: "ありがとうございます。",
        textCN: "謝謝。",
        nextQuestionId: "q15",
        isCorrect: true
      },
      {
        id: "q14_b",
        text: "うらうら",
        textCN: "烏拉烏拉",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q14_c",
        text: "嘘ついたら針千本飲ます",
        textCN: "說謊的話就吞一千根針",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q15",
    questionNumber: 15,
    questionText: "你吃飽了要結帳了",
    questionTextCN: "你吃飽了要結帳了",
    isTextOnly: true,
    options: [
      {
        id: "q15_a",
        text: "お会計お願いします。",
        textCN: "麻煩結帳。",
        nextQuestionId: "q16",
        isCorrect: true
      },
      {
        id: "q15_b",
        text: "チェックお願いします。",
        textCN: "麻煩結帳。（Check please）",
        nextQuestionId: "q16",
        isCorrect: true
      },
      {
        id: "q15_c",
        text: "手比叉叉",
        textCN: "手比叉叉",
        nextQuestionId: "q16",
        isCorrect: true
      }
    ]
  },
  {
    id: "q16",
    questionNumber: 16,
    questionText: "かしこまりました。レジの方へどうぞ。お会計はご一緒ですか？",
    questionTextCN: "好的。請到櫃檯。請問要一起結帳嗎？",
    options: [
      {
        id: "q16_a",
        text: "別々でお願いします。",
        textCN: "分開結帳。",
        nextQuestionId: "q17",
        isCorrect: true
      },
      {
        id: "q16_b",
        text: "一緒で大丈夫です。",
        textCN: "一起結沒關係。",
        nextQuestionId: "q17",
        isCorrect: true
      },
      {
        id: "q16_c",
        text: "お金ない。",
        textCN: "沒有錢。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q17",
    questionNumber: 17,
    questionText: "お料理はすべてお揃いでしたか？",
    questionTextCN: "餐點都齊了嗎？",
    options: [
      {
        id: "q17_a",
        text: "はい。全部そろいました。",
        textCN: "是的，全部都到齊了。",
        nextQuestionId: "q18",
        isCorrect: true
      },
      {
        id: "q17_b",
        text: "お前はもう死んでいる。",
        textCN: "你已經死了。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q17_c",
        text: "何それ？",
        textCN: "那是什麼？",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q18",
    questionNumber: 18,
    questionText: "ありがとうございます。お会計は一万円になります。お支払いは現金のみになっております。",
    questionTextCN: "謝謝。總共是一萬日圓。付款只接受現金。",
    options: [
      {
        id: "q18_a",
        text: "これでお願いします。",
        textCN: "用這個付。",
        nextQuestionId: "q19",
        isCorrect: true
      },
      {
        id: "q18_b",
        text: "カードはだめですか。",
        textCN: "不能用卡嗎？",
        nextQuestionId: "q20",
        isCorrect: true
      },
      {
        id: "q18_c",
        text: "やれやれだぜ。",
        textCN: "真是的。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q19",
    questionNumber: 19,
    questionText: "ありがとうございます。お会計は一万円になります。お支払いはカードですか。現金ですか。",
    questionTextCN: "謝謝。總共是一萬日圓。請問用卡還是現金？",
    options: [
      {
        id: "q19_a",
        text: "現金でお願いします。",
        textCN: "用現金。",
        nextQuestionId: "q22",
        isCorrect: true
      },
      {
        id: "q19_b",
        text: "カードでお願いします。",
        textCN: "用卡。",
        nextQuestionId: "q21",
        isCorrect: true
      },
      {
        id: "q19_c",
        text: "君の名は？",
        textCN: "你的名字？",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q20",
    questionNumber: 20,
    questionText: "申し訳ございません。現金のみになっております。",
    questionTextCN: "非常抱歉。只能用現金。",
    options: [
      {
        id: "q20_a",
        text: "分かりました。これでお願いします。",
        textCN: "我知道了。用這個付。",
        nextQuestionId: "q22",
        isCorrect: true
      },
      {
        id: "q20_b",
        text: "だが断る。",
        textCN: "但是我拒絕。",
        nextQuestionId: null,
        isCorrect: false
      },
      {
        id: "q20_c",
        text: "りんごください。",
        textCN: "請給我蘋果。",
        nextQuestionId: null,
        isCorrect: false
      }
    ]
  },
  {
    id: "q21",
    questionNumber: 21,
    questionText: "ありがとうございました。またのご来店をお待ちしております。",
    questionTextCN: "謝謝光臨。歡迎再次光臨。",
    options: [
      {
        id: "q21_a",
        text: "ありがとうございました。",
        textCN: "謝謝。",
        nextQuestionId: "success",
        isCorrect: true
      }
    ]
  },
  {
    id: "q22",
    questionNumber: 22,
    questionText: "ありがとうございました。一万円のお返しになります。またのご来店をお待ちしております。",
    questionTextCN: "謝謝光臨。這是您的一萬日圓找零。歡迎再次光臨。",
    options: [
      {
        id: "q22_a",
        text: "ありがとうございました。",
        textCN: "謝謝。",
        nextQuestionId: "success",
        isCorrect: true
      }
    ]
  }
];

// 為每個題目的選項進行隨機排序
export const questions: Question[] = questionsData.map(question => ({
  ...question,
  options: shuffleArray(question.options)
}));

// 根據 ID 查找題目
export const getQuestionById = (id: string): Question | undefined => {
  return questions.find(q => q.id === id);
};

// 取得第一題
export const getFirstQuestion = (): Question => {
  return questions[0];
};
