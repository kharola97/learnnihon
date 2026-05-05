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
  }
];