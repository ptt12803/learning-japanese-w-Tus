import { Lesson } from '../types';
import { parseLessons } from './lessonText';

// Đọc và ghi bộ nhớ trình duyệt. Có máy chặn bộ nhớ này, nên lỗi thì bỏ qua để trang vẫn chạy.
const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* không lưu được thì thôi */
  }
};

export const loadTheme = () => read('nihongo_theme') !== 'light';
export const saveTheme = (dark: boolean) => write('nihongo_theme', dark ? 'dark' : 'light');

// Danh sách chữ đã đánh dấu thuộc. Bản cũ của trang lưu chung trong "nihongo_progress", vẫn lấy lại được.
export const loadLearned = (): string[] => {
  try {
    const saved = JSON.parse(read('nihongo_learned') ?? 'null');
    if (Array.isArray(saved)) return saved;
    const old = JSON.parse(read('nihongo_progress') ?? 'null');
    return Array.isArray(old?.learnedCharacters) ? old.learnedCharacters : [];
  } catch {
    return [];
  }
};
export const saveLearned = (ids: string[]) => write('nihongo_learned', JSON.stringify(ids));

// Bài học tự thêm. saveLessons trả về false khi máy không cho lưu, để trang báo cho người dùng biết.
export const loadLessons = (): Lesson[] => {
  try {
    const saved = JSON.parse(read('nihongo_lessons') ?? '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};
export const saveLessons = (lessons: Lesson[]): boolean => {
  try {
    localStorage.setItem('nihongo_lessons', JSON.stringify(lessons));
    return true;
  } catch {
    return false;
  }
};

// Bài học nằm trong file trên GitHub, máy nào mở trang cũng thấy
export const fetchSharedLessons = async (): Promise<Lesson[]> => {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}bai-hoc-cua-minh.txt`, { cache: 'no-cache' });
    if (!res.ok) return [];
    const text = await res.text();
    if (text.trimStart().startsWith('<')) return [];
    return parseLessons(text).lessons.map(l => ({ ...l, id: `file_${l.title}` }));
  } catch {
    return [];
  }
};
