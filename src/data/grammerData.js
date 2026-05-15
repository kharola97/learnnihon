
export const grammarData = [
  {
    lesson: "Lesson 1: Basic Sentences",
    patterns: [
      {
        pattern: "N1 は N2 です",
        reading: "N1 は N2 です",
        meaning: "N1 is N2",
        structure: "Noun + は + Noun + です",
        explanation:
          "N1 is the topic of the sentence, and N2 gives information about it.",
        examples: [
          {
            sentence: "私は学生です。",
            reading: "わたし は がくせい です。",
            translation: "I am a student."
          },
          {
            sentence: "ジョンは先生です。",
            reading: "ジョン は せんせい です。",
            translation: "John is a teacher."
          }
        ]
      },

      {
        pattern: "N1 は N2 じゃありません",
        reading: "N1 は N2 じゃありません",
        meaning: "N1 is not N2",
        structure: "Noun + は + Noun + じゃありません",
        explanation:
          "Negative form of です. Used to say something is not something.",
        examples: [
          {
            sentence: "私は日本人じゃありません。",
            reading: "わたし は にほんじん じゃありません。",
            translation: "I am not Japanese."
          },
          {
            sentence: "彼は先生じゃありません。",
            reading: "かれ は せんせい じゃありません。",
            translation: "He is not a teacher."
          }
        ]
      },

      {
        pattern: "N1 は N2 ですか",
        reading: "N1 は N2 ですか",
        meaning: "Is N1 N2?",
        structure: "Noun + は + Noun + ですか",
        explanation:
          "Adding か makes the sentence a question.",
        examples: [
          {
            sentence: "あなたは学生ですか？",
            reading: "あなた は がくせい ですか？",
            translation: "Are you a student?"
          },
          {
            sentence: "ジョンは先生ですか？",
            reading: "ジョン は せんせい ですか？",
            translation: "Is John a teacher?"
          }
        ]
      },

      {
        pattern: "N1 の N2",
        reading: "N1 の N2",
        meaning: "N2 belongs to N1 (possession)",
        structure: "Noun + の + Noun",
        explanation:
          "の is used to show possession or relationship.",
        examples: [
          {
            sentence: "私の本",
            reading: "わたし の ほん",
            translation: "My book"
          },
          {
            sentence: "日本の大学",
            reading: "にほん の だいがく",
            translation: "Japanese university"
          }
        ]
      },

      {
        pattern: "〜さん",
        reading: "〜さん",
        meaning: "Polite suffix for names",
        structure: "Name + さん",
        explanation:
          "Used to show respect when referring to someone.",
        examples: [
          {
            sentence: "田中さん",
            reading: "たなか さん",
            translation: "Mr./Ms. Tanaka"
          },
          {
            sentence: "山田さんは先生です。",
            reading: "やまだ さん は せんせい です。",
            translation: "Mr./Ms. Yamada is a teacher."
          }
        ]
      }
    ]
  },

  {
    lesson: "Lesson 2: This / That / Where",
    patterns: [
      {
        pattern: "これ / それ / あれ",
        reading: "これ / それ / あれ",
        meaning: "This / That / That over there",
        structure:
          "これ = near speaker, それ = near listener, あれ = far from both",
        explanation:
          "Used to refer to objects depending on distance from speaker and listener.",
        examples: [
          {
            sentence: "これは辞書です。",
            reading: "これは じしょ です。",
            translation: "This is a dictionary."
          },
          {
            sentence: "それは雑誌です。",
            reading: "それは ざっし です。",
            translation: "That is a magazine."
          },
          {
            sentence: "あれは傘です。",
            reading: "あれは かさ です。",
            translation: "That over there is an umbrella."
          }
        ]
      },

      {
        pattern: "この / その / あの + Noun",
        reading: "この / その / あの",
        meaning: "This ~ / That ~ / That ~ over there",
        structure: "この + Noun / その + Noun / あの + Noun",
        explanation:
          "Unlike これ/それ/あれ, these must be followed by a noun.",
        examples: [
          {
            sentence: "この本は私のです。",
            reading: "この ほん は わたし の です。",
            translation: "This book is mine."
          },
          {
            sentence: "あの人は誰ですか。",
            reading: "あの ひと は だれ ですか。",
            translation: "Who is that person?"
          }
        ]
      },

      {
        pattern: "そうです / そうじゃありません",
        reading: "そうです / そうじゃありません",
        meaning: "That is correct / That is not correct",
        structure: "そうです / そうじゃありません",
        explanation:
          "Used to agree or disagree with a statement/question.",
        examples: [
          {
            sentence: "それはラジオですか。",
            reading: "それは ラジオ ですか。",
            translation: "Is that a radio?"
          },
          {
            sentence: "はい、そうです。",
            reading: "はい、そうです。",
            translation: "Yes, it is."
          },
          {
            sentence: "いいえ、そうじゃありません。",
            reading: "いいえ、そうじゃありません。",
            translation: "No, it is not."
          }
        ]
      },

      {
        pattern: "〜か、〜か",
        reading: "〜か、〜か",
        meaning: "A or B",
        structure: "N1 ですか、N2 ですか",
        explanation:
          "Used when choosing between two alternatives.",
        examples: [
          {
            sentence: "それは本ですか、辞書ですか。",
            reading: "それは ほん ですか、じしょ ですか。",
            translation: "Is that a book or a dictionary?"
          },
          {
            sentence: "これはペンですか、鉛筆ですか。",
            reading: "これは ペン ですか、えんぴつ ですか。",
            translation: "Is this a pen or a pencil?"
          }
        ]
      },

      {
        pattern: "だれ / なん",
        reading: "だれ / なん",
        meaning: "Who / What",
        structure: "だれ = who, なん = what",
        explanation:
          "Question words used for people and things.",
        examples: [
          {
            sentence: "あの人は誰ですか。",
            reading: "あの ひと は だれ ですか。",
            translation: "Who is that person?"
          },
          {
            sentence: "それは何ですか。",
            reading: "それは なん ですか。",
            translation: "What is that?"
          }
        ]
      },

      {
        pattern: "N1 の N2",
        reading: "N1 の N2",
        meaning: "N2 about/of N1",
        structure: "Noun + の + Noun",
        explanation:
          "の can also describe content or category, not only possession.",
        examples: [
          {
            sentence: "日本語の本",
            reading: "にほんご の ほん",
            translation: "A Japanese language book"
          },
          {
            sentence: "コンピューターの本",
            reading: "コンピューター の ほん",
            translation: "A computer book"
          }
        ]
      },

      {
        pattern: "ここ / そこ / あそこ",
        reading: "ここ / そこ / あそこ",
        meaning: "Here / There / Over there",
        structure:
          "ここ = near speaker, そこ = near listener, あそこ = far from both",
        explanation:
          "Used to indicate places depending on distance.",
        examples: [
          {
            sentence: "ここは教室です。",
            reading: "ここ は きょうしつ です。",
            translation: "This is a classroom."
          },
          {
            sentence: "食堂はあそこです。",
            reading: "しょくどう は あそこ です。",
            translation: "The cafeteria is over there."
          }
        ]
      },

      {
        pattern: "どこ",
        reading: "どこ",
        meaning: "Where",
        structure: "どこ + ですか",
        explanation:
          "Used to ask about location.",
        examples: [
          {
            sentence: "トイレはどこですか。",
            reading: "トイレ は どこ ですか。",
            translation: "Where is the restroom?"
          },
          {
            sentence: "駅はどこですか。",
            reading: "えき は どこ ですか。",
            translation: "Where is the station?"
          }
        ]
      }
    ]
  },
  {
  lesson: "Lesson 3: Places, Directions and Possession",
  patterns: [
    {
      pattern: "ここ / そこ / あそこ / どこ",
      reading: "ここ / そこ / あそこ / どこ",
      meaning: "Here / There / Over there / Where",
      structure:
        "ここ = near speaker, そこ = near listener, あそこ = far from both, どこ = where",
      explanation:
        "Used for places and locations depending on distance from speaker and listener.",
      examples: [
        {
          sentence: "ここは教室です。",
          reading: "ここ は きょうしつ です。",
          translation: "This is a classroom."
        },
        {
          sentence: "食堂はあそこです。",
          reading: "しょくどう は あそこ です。",
          translation: "The cafeteria is over there."
        },
        {
          sentence: "トイレはどこですか。",
          reading: "トイレ は どこ ですか。",
          translation: "Where is the restroom?"
        }
      ]
    },

    {
      pattern: "こちら / そちら / あちら / どちら",
      reading: "こちら / そちら / あちら / どちら",
      meaning:
        "This way / That way / That way over there / Which way",
      structure:
        "Polite forms of ここ / そこ / あそこ / どこ",
      explanation:
        "Used in formal situations for places or directions.",
      examples: [
        {
          sentence: "エレベーターはこちらです。",
          reading: "エレベーター は こちら です。",
          translation: "The elevator is this way."
        },
        {
          sentence: "受付はどちらですか。",
          reading: "うけつけ は どちら ですか。",
          translation: "Which way is the reception?"
        }
      ]
    },

    {
      pattern: "N1 の N2",
      reading: "N1 の N2",
      meaning: "N2 belongs to N1 / N2 of N1",
      structure: "Noun + の + Noun",
      explanation:
        "Used to show possession, relationship, or description.",
      examples: [
        {
          sentence: "これは私の本です。",
          reading: "これ は わたし の ほん です。",
          translation: "This is my book."
        },
        {
          sentence: "木村さんのノートです。",
          reading: "きむらさん の ノート です。",
          translation: "It is Kimura-san's notebook."
        }
      ]
    },

    {
      pattern: "そうですか",
      reading: "そうですか",
      meaning: "I see / Is that so?",
      structure: "そうですか",
      explanation:
        "Used when receiving new information or showing understanding.",
      examples: [
        {
          sentence: "これはあなたの鉛筆ですか。",
          reading: "これ は あなた の えんぴつ ですか。",
          translation: "Is this your pencil?"
        },
        {
          sentence: "そうですか。",
          reading: "そうですか。",
          translation: "I see."
        }
      ]
    },

    {
      pattern: "N1 は どこの N2 ですか",
      reading: "N1 は どこの N2 ですか",
      meaning: "Where is N1 from?",
      structure: "Noun + は + どこの + Noun + ですか",
      explanation:
        "Used to ask the origin or manufacturer of something.",
      examples: [
        {
          sentence: "これはどこのコンピューターですか。",
          reading: "これ は どこの コンピューター ですか。",
          translation: "Where is this computer from?"
        },
        {
          sentence: "日本のコンピューターです。",
          reading: "にほん の コンピューター です。",
          translation: "It is a Japanese computer."
        }
      ]
    },

    {
      pattern: "N1 の N2",
      reading: "N1 の N2",
      meaning: "N2 made in/by N1",
      structure: "Country/Company + の + Product",
      explanation:
        "When N1 is a country or company and N2 is a product, it can mean the product is made there or by that company.",
      examples: [
        {
          sentence: "日本のコンピューターです。",
          reading: "にほん の コンピューター です。",
          translation: "It is a Japanese computer."
        },
        {
          sentence: "東芝のコンピューターです。",
          reading: "とうしば の コンピューター です。",
          translation: "It is a Toshiba computer."
        }
      ]
    },

    {
      pattern: "こ / そ / あ / ど System",
      reading: "こ / そ / あ / ど",
      meaning: "Demonstrative word system",
      structure:
        "こ = near speaker, そ = near listener, あ = far from both, ど = question word",
      explanation:
        "Japanese demonstrative words follow the ko-so-a-do pattern.",
      examples: [
        {
          sentence: "これ / それ / あれ / どれ",
          reading: "これ / それ / あれ / どれ",
          translation: "This / That / That over there / Which"
        },
        {
          sentence: "ここ / そこ / あそこ / どこ",
          reading: "ここ / そこ / あそこ / どこ",
          translation: "Here / There / Over there / Where"
        },
        {
          sentence: "こちら / そちら / あちら / どちら",
          reading: "こちら / そちら / あちら / どちら",
          translation: "This way / That way / That way over there / Which way"
        }
      ]
    },

    {
      pattern: "〜国",
      reading: "〜くに",
      meaning: "Country / nationality related expression",
      structure: "Country + の",
      explanation:
        "Used to ask or tell where someone or something is from.",
      examples: [
        {
          sentence: "お国はどちらですか。",
          reading: "おくに は どちら ですか。",
          translation: "Where are you from?"
        },
        {
          sentence: "お名前は？",
          reading: "おなまえ は？",
          translation: "What is your name?"
        }
      ]
    }
  ]
}

];