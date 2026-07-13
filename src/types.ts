export interface Character {
  id: string;
  char: string;
  romaji: string;
  type: 'hiragana' | 'katakana' | 'kanji';
  category: string; // e.g., 'Vowels', 'K-Row', 'Dakuten', etc.
  mnemonic: string; // Vivid mental explanation
  visualSvgPath?: string; // Optional custom SVG path
  illustration: {
    concept: string; // e.g., "Apple" for あ
    color: string; // Tailwind colors (e.g., "red-500")
    iconName?: string; // Lucide icon fallback
  };
  example: {
    word: string;
    kana: string;
    meaning: string;
    romaji: string;
  };
}

export interface GrammarLesson {
  id: string;
  title: string;
  level: string; // e.g., "N5 - Sơ cấp"
  explanation: string; // Simple visual explanation with markup
  examples: {
    japanese: string;
    romaji: string;
    vietnamese: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon identifier
  color: string; // Tailwind gradient/color class
  requirement: string; // Description of requirement
}

export interface QuizHistory {
  date: string; // YYYY-MM-DD
  score: number;
  total: number;
  xpEarned: number;
}

export interface XPHistory {
  date: string; // YYYY-MM-DD
  xp: number;
}

export interface UserProgress {
  xp: number;
  level: number;
  streak: number;
  lastActive: string; // ISO date string YYYY-MM-DD
  learnedCharacters: string[]; // List of character IDs
  unlockedBadges: string[]; // List of Badge IDs
  quizHistory: QuizHistory[];
  xpHistory: XPHistory[];
}

export interface SyncData {
  syncCode: string;
  progress: UserProgress;
  updatedAt: string;
}
