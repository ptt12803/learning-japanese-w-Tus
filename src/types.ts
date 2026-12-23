export interface Character {
  id: string;
  char: string;
  say?: string; // Chữ đưa cho máy đọc, khi đọc thẳng "char" dễ sai
  romaji: string;
  type: 'hiragana' | 'katakana' | 'kanji';
  category: string; // Tên nhóm hiện trên trang
  mnemonic: string; // Câu chuyện gợi nhớ
  illustration: {
    concept: string; // Tên hình gợi nhớ
    symbol: string; // Emoji hoặc ký tự vẽ to
  };
  example?: { // Chữ quá hiếm thì không có từ ví dụ
    word: string;
    kana: string;
    meaning: string;
    romaji: string;
  };
  // Chỉ Kanji mới có
  hanviet?: string;
  meaning?: string;
  kun?: string;
  on?: string;
}

// Một dòng tiếng Nhật kèm cách đọc và nghĩa
export interface Line {
  ja: string;
  romaji: string;
  vi: string;
}

export interface QuizItem {
  question: string;
  options: string[]; // Thứ tự được xáo lại mỗi lần hiện
  correct: string; // Phải trùng với một trong các lựa chọn
  why: string;
}

// Dùng chung cho bài ngữ pháp có sẵn và bài bạn tự thêm
export interface Lesson {
  id: string;
  title: string;
  group?: string;
  summary: string;
  pattern?: string; // Công thức
  points: string[]; // Ý chính
  words: Line[];
  examples: Line[];
  note?: string;
  body?: string[]; // Ghi chú tự do, chỉ bài tự thêm mới có
  quiz: QuizItem[];
  source?: string; // Link đoạn chat gốc
}
