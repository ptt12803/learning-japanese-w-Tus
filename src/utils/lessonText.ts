import { Lesson, Line, QuizItem } from '../types';

/*
 * "MẪU BÀI HỌC" DẠNG CHỮ
 * ----------------------
 * ChatGPT viết ra theo mẫu này, trang đọc vào thành bài học. Sửa bài hay lưu ra file cũng dùng đúng mẫu này,
 * nên mở bằng ứng dụng ghi chú nào cũng đọc được.
 */

export const TEMPLATE = `# Tên bài học
Tóm tắt: một hoặc hai câu nói bài này dùng để làm gì

## Công thức
A は B です

## Ý chính
- Ý thứ nhất
- Ý thứ hai

## Từ vựng
- みず | mizu | Nước

## Ví dụ
- みずを のみます。 | Mizu o nomimasu. | Tôi uống nước.

## Lưu ý
Lỗi hay gặp hoặc mẹo nhớ

## Trắc nghiệm
1. Câu hỏi?
- [x] Đáp án đúng
- [ ] Đáp án sai
- [ ] Đáp án sai
- [ ] Đáp án sai
Giải thích: vì sao đúng`;

export const CHATGPT_PROMPT = `Hãy biến kiến thức tiếng Nhật trong đoạn chat này thành bài học cho người Việt mới bắt đầu.

Yêu cầu:
- Viết tiếng Việt đơn giản, câu ngắn, mỗi ý một dòng.
- Kiểm tra lại kiến thức, chỗ nào trong chat bị sai thì sửa cho đúng.
- Nếu đoạn chat có nhiều chủ đề thì tách thành nhiều bài, mỗi bài bắt đầu bằng một dòng "# Tên bài học".
- Mỗi bài có 3 đến 6 ví dụ và 3 đến 5 câu trắc nghiệm. Mỗi câu trắc nghiệm có đúng một đáp án [x].
- Phần nào không có nội dung thì bỏ hẳn phần đó.
- Trả lời bằng MỘT khối code duy nhất, theo đúng mẫu dưới đây, không thêm lời nào bên ngoài.

${TEMPLATE}`;

type Section = 'summary' | 'pattern' | 'points' | 'words' | 'examples' | 'note' | 'quiz' | 'source' | 'body';

const SECTIONS: [RegExp, Section][] = [
  [/^tóm tắt$/, 'summary'], [/^(công thức|cấu trúc|mẫu câu)$/, 'pattern'], [/^(ý chính|kiến thức|giải thích ngữ pháp)$/, 'points'],
  [/^(từ vựng|từ mới)$/, 'words'], [/^(ví dụ|câu ví dụ)$/, 'examples'], [/^(lưu ý|ghi nhớ|mẹo nhớ)$/, 'note'],
  [/^(trắc nghiệm|bài tập|luyện tập)$/, 'quiz'], [/^nguồn$/, 'source'],
];

// Dòng này có phải tên một phần không? Nhận "## Ví dụ", "**Ví dụ:**", "Ví dụ:", "Tóm tắt: nội dung ngay sau"
function readHeading(line: string): { section: Section; rest: string } | null {
  const clean = line.replace(/^#+\s*/, '').replace(/\*\*/g, '').trim();
  const exact = SECTIONS.find(([re]) => re.test(clean.replace(/[:\uFF1A]\s*$/, '').toLowerCase()));
  if (exact) return { section: exact[1], rest: '' };
  const [, name, rest] = clean.match(/^([^:\uFF1A]{3,25})[:\uFF1A]\s*(.+)$/) ?? [];
  if (!name) return null;
  const inline = SECTIONS.find(([re]) => re.test(name.trim().toLowerCase()));
  return inline ? { section: inline[1], rest } : null;
}

const stripBullet = (line: string) => line.replace(/^([-*•・]|\d+[.)])\s+/, '').trim();

function readLine(raw: string): Line | null {
  if (/^[\s|:\-–]+$/.test(raw)) return null; // đường kẻ của bảng
  const cells = stripBullet(raw).replace(/^\||\|$/g, '').split(/[|\uFF5C\t]/).map(c => c.replace(/\*\*/g, '').trim());
  if (cells.length < 2) return null;
  if (/^(tiếng nhật|từ|từ vựng|câu|kana|kanji)$/i.test(cells[0])) return null; // dòng tiêu đề của bảng
  if (cells.length === 2) return { ja: cells[0], romaji: '', vi: cells[1] };
  return { ja: cells[0], romaji: cells[1], vi: cells.slice(2).join(' · ') };
}

const newId = () => `my_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

const emptyLesson = (title = ''): Lesson => ({ id: newId(), title, summary: '', points: [], words: [], examples: [], body: [], quiz: [] });

export interface ParseResult {
  lessons: Lesson[];
  warnings: string[];
}

export function parseLessons(input: string): ParseResult {
  const warnings: string[] = [];
  const lessons: Lesson[] = [];
  let lesson: Lesson | null = null;
  let section: Section = 'body';
  let question: QuizItem | null = null;

  const current = () => {
    if (!lesson) { lesson = emptyLesson(); lessons.push(lesson); }
    return lesson;
  };
  const append = (old: string | undefined, text: string) => (old ? `${old}\n${text}` : text);

  const addContent = (raw: string) => {
    const l = current();
    const text = raw.trim();
    if (section === 'summary') l.summary = append(l.summary, text);
    else if (section === 'pattern') l.pattern = append(l.pattern, stripBullet(text));
    else if (section === 'points') l.points.push(stripBullet(text));
    else if (section === 'note') l.note = append(l.note, stripBullet(text));
    else if (section === 'source') l.source = text.match(/https?:\/\/\S+/)?.[0] ?? l.source;
    else if (section === 'words' || section === 'examples') {
      const row = readLine(text);
      if (row) l[section].push(row);
      else if (!/^[\s|:\-–]+$/.test(text) && !text.includes('|')) l.body!.push(text);
    } else if (section === 'quiz') {
      const option = text.match(/^(?:[-*•]\s*)?\[\s*([xX✓✔]?)\s*\]\s*(.+)$/);
      const why = text.match(/^(?:[-*•]\s*)?\**Giải thích\**\s*[:\uFF1A]\s*\**\s*(.+)$/i);
      if (option && question) {
        question.options.push(option[2].trim());
        if (option[1]) question.correct = option[2].trim();
      } else if (why && question) question.why = why[1].trim();
      else {
        const isQuestion = /^(\*\*)?(câu\s*)?\d+\s*[.):]/i.test(text) || !question || question.options.length > 0;
        const cleaned = text.replace(/\*\*/g, '').replace(/^(câu\s*)?\d+\s*[.):]\s*/i, '').trim();
        if (isQuestion) {
          question = { question: cleaned, options: [], correct: '', why: '' };
          l.quiz.push(question);
        } else if (question) question.question = append(question.question, cleaned);
      }
    } else l.body!.push(text);
  };

  for (const raw of input.normalize('NFC').replace(/[\u200B\uFEFF]/g, '').replace(/\u00A0/g, ' ').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('```') || line.startsWith('//') || /^-{3,}$/.test(line)) continue;
    const heading = readHeading(line);
    if (heading) {
      section = heading.section;
      question = null;
      if (heading.rest) addContent(heading.rest);
      continue;
    }
    const title = line.match(/^#\s+(.+)$/) ?? line.match(/^(?:tiêu đề|tên bài(?: học)?)\s*[:\uFF1A]\s*(.+)$/i);
    if (title) {
      lesson = emptyLesson(title[1].replace(/\*\*/g, '').trim());
      lessons.push(lesson);
      section = 'body';
      question = null;
      continue;
    }
    if (/^#{2,}\s/.test(line)) section = 'body'; // tên phần lạ thì đưa vào ghi chú
    addContent(line);
  }

  for (const l of lessons) {
    const before = l.quiz.length;
    l.quiz = l.quiz.filter(q => q.correct && new Set(q.options).size >= 2);
    l.quiz.forEach(q => { q.options = [...new Set(q.options)]; });
    if (l.quiz.length < before) warnings.push(`${before - l.quiz.length} câu trắc nghiệm bị bỏ qua vì thiếu đáp án đúng [x].`);
    if (!l.title) {
      const first = l.body!.find(t => t.length <= 80);
      l.title = first ? stripBullet(first.replace(/^#+\s*/, '')) : 'Bài chưa đặt tên';
      if (first) l.body = l.body!.filter(t => t !== first);
    }
  }
  return { lessons: lessons.filter(hasContent), warnings };
}

const hasContent = (l: Lesson) =>
  !!(l.summary || l.pattern || l.note || l.points.length || l.words.length || l.examples.length || l.body?.length || l.quiz.length);

export function lessonToText(l: Lesson): string {
  const rows = (lines: Line[]) => lines.map(x => `- ${[x.ja, x.romaji, x.vi].filter((c, i) => c || i !== 1).join(' | ')}`).join('\n');
  const part = (name: string, content: string | undefined) => (content ? `\n## ${name}\n${content}\n` : '');
  return [
    `# ${l.title}\n`,
    l.source ? `Nguồn: ${l.source}\n` : '',
    l.summary ? `Tóm tắt: ${l.summary}\n` : '',
    // Ghi chú tự do đứng ngay sau một dòng trống tên lạ để lúc đọc lại vẫn là ghi chú
    l.body?.length ? `\n${/^#{2,}\s/.test(l.body[0]) ? '' : '## Ghi chú\n'}${l.body.join('\n')}\n` : '',
    part('Công thức', l.pattern),
    part('Ý chính', l.points.map(p => `- ${p}`).join('\n')),
    part('Từ vựng', rows(l.words)),
    part('Ví dụ', rows(l.examples)),
    part('Lưu ý', l.note),
    part('Trắc nghiệm', l.quiz.map((q, i) =>
      `${i + 1}. ${q.question}\n${q.options.map(o => `- [${o === q.correct ? 'x' : ' '}] ${o}`).join('\n')}${q.why ? `\nGiải thích: ${q.why}` : ''}`
    ).join('\n\n')),
  ].join('');
}

export const lessonsToFile = (lessons: Lesson[]) => lessons.map(lessonToText).join('\n\n');
