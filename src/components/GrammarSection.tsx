import { useState } from 'react';
import { Lesson, QuizItem } from '../types';
import { GRAMMAR_LESSONS } from '../data/grammarData';
import { playSound } from '../utils/audio';
import LessonView from './LessonView';
import { Quiz, btnLink, btnPlain, btnPrimary } from './shared';
import { ArrowLeft, ArrowRight, CheckCircle, Shuffle } from 'lucide-react';

interface GrammarSectionProps {
  learned: string[];
  onToggleLearned: (id: string) => void;
  myLessons: Lesson[]; // để trộn cả câu hỏi trong bài tự thêm
}

const GROUPS = Array.from(new Set(GRAMMAR_LESSONS.map(l => l.group!)));

export default function GrammarSection({ learned, onToggleLearned, myLessons }: GrammarSectionProps) {
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [review, setReview] = useState<QuizItem[] | null>(null);

  const go = (id: string | null) => {
    setLessonId(id);
    setReview(null);
    window.scrollTo(0, 0);
    playSound.click();
  };

  // Ôn trộn: lấy câu từ bài đã đánh dấu và bài tự thêm. Chưa đánh dấu bài nào thì lấy từ tất cả.
  const doneLessons = GRAMMAR_LESSONS.filter(l => learned.includes(l.id));
  const startReview = () => {
    const pool = [...(doneLessons.length ? doneLessons : GRAMMAR_LESSONS), ...myLessons].flatMap(l => l.quiz);
    go(null);
    setReview([...pool].sort(() => Math.random() - 0.5).slice(0, 10));
  };

  const back = (
    <button type="button" className={btnLink} onClick={() => go(null)}>
      <ArrowLeft className="w-4 h-4" />
      Tất cả bài ngữ pháp
    </button>
  );
  const card = 'bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 sm:p-6 space-y-6';

  if (review) {
    return (
      <div className="space-y-3">
        {back}
        <article className={card}>
          <h2 className="text-xl font-extrabold">Ôn trộn {review.length} câu</h2>
          <Quiz key={review[0]?.question} items={review} />
          <button type="button" className={btnPlain} onClick={startReview}><Shuffle className="w-4 h-4" />Đổi {review.length} câu khác</button>
        </article>
      </div>
    );
  }

  const index = GRAMMAR_LESSONS.findIndex(l => l.id === lessonId);
  if (index >= 0) {
    const lesson = GRAMMAR_LESSONS[index];
    const next = GRAMMAR_LESSONS[index + 1];
    const isDone = learned.includes(lesson.id);
    return (
      <div className="space-y-3">
        {back}
        <article className={card}>
          <LessonView key={lesson.id} lesson={lesson} />
          <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800 flex flex-wrap justify-between gap-3">
            <button type="button" className={btnPlain} onClick={() => onToggleLearned(lesson.id)}>
              <CheckCircle className={`w-4 h-4 ${isDone ? 'text-emerald-500' : ''}`} />
              {isDone ? 'Bỏ đánh dấu đã học' : 'Đánh dấu đã học'}
            </button>
            {next && <button type="button" className={btnPrimary} onClick={() => go(next.id)}>Bài tiếp: {next.title}<ArrowRight className="w-4 h-4 shrink-0" /></button>}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50">Ngữ pháp cơ bản</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-[60ch]">
            {GRAMMAR_LESSONS.length} bài xếp từ dễ đến khó, mỗi bài có trắc nghiệm ở cuối. Bạn học lần lượt từ trên xuống.
          </p>
        </div>
        <button type="button" className={`${btnPrimary} shrink-0`} onClick={startReview}>
          <Shuffle className="w-4 h-4" />
          {doneLessons.length ? 'Ôn trộn bài đã học' : 'Ôn trộn 10 câu'}
        </button>
      </div>

      {GROUPS.map(group => (
        <section key={group} className="space-y-3">
          <h3 className="text-base font-bold">{group}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {GRAMMAR_LESSONS.map((l, i) => l.group === group && (
              <button key={l.id} type="button" onClick={() => go(l.id)} className="flex gap-3 text-left p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors cursor-pointer">
                <span className="w-7 shrink-0 text-lg font-extrabold font-display text-indigo-600 dark:text-indigo-400">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block font-bold leading-snug">{l.title}</span>
                  <span className="block text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-snug">{l.summary}</span>
                </span>
                {learned.includes(l.id) && <CheckCircle className="w-5 h-5 ml-auto shrink-0 text-emerald-500" aria-label="Đã học" />}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
