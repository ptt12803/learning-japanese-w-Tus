import { useState } from 'react';
import { GrammarLesson, UserProgress } from '../types';
import { GRAMMAR_DATA } from '../data/japaneseData';
import { playSound } from '../utils/audio';
import { BookOpen, CheckCircle, HelpCircle, GraduationCap, ArrowRight, Play } from 'lucide-react';

interface GrammarSectionProps {
  progress: UserProgress;
  onAwardXP: (xp: number) => void;
}

export default function GrammarSection({ progress, onAwardXP }: GrammarSectionProps) {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(GRAMMAR_DATA[0].id);
  const [quizStates, setQuizStates] = useState<Record<string, { answeredIndex: number | null; isSubmitted: boolean; selectedIndex: number | null }>>({});

  const lesson = GRAMMAR_DATA.find(l => l.id === selectedLessonId) || GRAMMAR_DATA[0];

  const handleSelectOption = (lessonId: string, questionIndex: number, optionIndex: number) => {
    const key = `${lessonId}_${questionIndex}`;
    // Prevent changing answer if already submitted
    if (quizStates[key]?.isSubmitted) return;

    setQuizStates(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        selectedIndex: optionIndex
      }
    }));
    playSound.click();
  };

  const handleSubmitAnswer = (lessonId: string, questionIndex: number) => {
    const key = `${lessonId}_${questionIndex}`;
    const state = quizStates[key];
    if (!state || state.selectedIndex === null || state.isSubmitted) return;

    const quizItem = lesson.quiz[questionIndex];
    const isCorrect = state.selectedIndex === quizItem.correctIndex;

    setQuizStates(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        answeredIndex: state.selectedIndex,
        isSubmitted: true
      }
    }));

    if (isCorrect) {
      onAwardXP(30); // Award 30 XP per correct quiz question!
      playSound.success();
    } else {
      playSound.error();
    }
  };

  return (
    <div id="grammar-section-container" className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Lessons Sidebar (1 col) */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest px-1">Danh sách bài học</h3>
        
        <div className="flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
          {GRAMMAR_DATA.map((item) => {
            const isActive = item.id === selectedLessonId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { setSelectedLessonId(item.id); playSound.click(); }}
                className={`w-full text-left p-3.5 rounded-xl border transition-all whitespace-nowrap lg:whitespace-normal cursor-pointer flex items-center gap-3 shrink-0 ${
                  isActive
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10'
                    : 'bg-white dark:bg-zinc-900 border-zinc-200/60 dark:border-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <div className={`p-1.5 rounded-lg shrink-0 ${isActive ? 'bg-white/20' : 'bg-indigo-50 dark:bg-zinc-950 text-indigo-500'}`}>
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className={`text-[10px] uppercase font-bold block ${isActive ? 'text-indigo-100' : 'text-indigo-500 dark:text-indigo-400'}`}>{item.level}</span>
                  <span className="text-xs font-bold truncate block mt-0.5">{item.title.split(': ')[1] || item.title}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Lesson Content (3 cols) */}
      <div className="lg:col-span-3 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-6">
        {/* Title */}
        <div className="flex items-start justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <span className="px-2.5 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded-full uppercase tracking-wider">{lesson.level}</span>
            <h2 className="text-base font-extrabold text-zinc-800 dark:text-zinc-100 mt-2">{lesson.title}</h2>
          </div>
          <div className="p-2 bg-indigo-50 dark:bg-zinc-950 text-indigo-500 rounded-xl">
            <GraduationCap className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        {/* Lesson Explanation */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Kiến Thức Ngữ Pháp</h3>
          <div className="prose prose-sm dark:prose-invert max-w-none text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
            {lesson.explanation}
          </div>
        </div>

        {/* Examples Section */}
        <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Mẫu Câu Trực Quan</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {lesson.examples.map((example, idx) => (
              <div key={idx} className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900/40 rounded-xl space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => playSound.pronounce(example.japanese, 0.8)}
                    className="p-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-500 rounded-lg transition-colors cursor-pointer"
                    title="Nghe phát âm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <span className="text-xs font-mono font-bold text-zinc-400 block">Ví dụ {idx + 1}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200 block">{example.japanese}</span>
                  <span className="text-[10px] text-zinc-400 font-medium block">/{example.romaji}/</span>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 block mt-1">→ {example.vietnamese}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Challenge Section */}
        <div className="space-y-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="space-y-1">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-indigo-500 animate-bounce" />
              Luyện tập củng cố kiến thức (+30 XP)
            </h3>
            <p className="text-[11px] text-zinc-500">Hoàn thành bài luyện tập để tích lũy XP học tập nhé!</p>
          </div>

          <div className="space-y-6">
            {lesson.quiz.map((q, qIdx) => {
              const key = `${lesson.id}_${qIdx}`;
              const state = quizStates[key] || { selectedIndex: null, answeredIndex: null, isSubmitted: false };
              const isCorrect = state.answeredIndex === q.correctIndex;

              return (
                <div key={qIdx} className="border border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 bg-zinc-50/50 dark:bg-zinc-950/20 space-y-4">
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 flex items-start gap-2">
                    <span className="px-1.5 py-0.5 bg-indigo-500/10 text-indigo-500 text-[10px] font-mono rounded-md shrink-0">Q{qIdx + 1}</span>
                    <span>{q.question}</span>
                  </h4>

                  {/* Options List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((option, optIdx) => {
                      const isSelected = state.selectedIndex === optIdx;
                      const isOptionSubmitted = state.isSubmitted;
                      const isCorrectOpt = optIdx === q.correctIndex;

                      let btnClass = 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300';
                      if (isOptionSubmitted) {
                        if (isCorrectOpt) {
                          btnClass = 'bg-emerald-500 border-emerald-500 text-white font-semibold';
                        } else if (isSelected) {
                          btnClass = 'bg-red-500 border-red-500 text-white font-semibold';
                        } else {
                          btnClass = 'opacity-50 bg-zinc-50 border-zinc-100 text-zinc-400 dark:bg-zinc-950';
                        }
                      } else if (isSelected) {
                        btnClass = 'border-indigo-500 ring-2 ring-indigo-500/10 bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 font-semibold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={state.isSubmitted}
                          onClick={() => handleSelectOption(lesson.id, qIdx, optIdx)}
                          className={`w-full text-left p-3 border text-xs rounded-xl transition-all flex items-center justify-between cursor-pointer ${btnClass}`}
                        >
                          <span>{option}</span>
                          {state.isSubmitted && isCorrectOpt && (
                            <CheckCircle className="w-4 h-4 text-white fill-emerald-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Action or Explanations */}
                  {!state.isSubmitted ? (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        disabled={state.selectedIndex === null}
                        onClick={() => handleSubmitAnswer(lesson.id, qIdx)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 disabled:text-zinc-400 text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        Nộp câu trả lời
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className={`p-3.5 rounded-xl text-[11px] leading-relaxed border ${
                      isCorrect 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400' 
                        : 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400'
                    }`}>
                      <span className="font-bold block mb-0.5">{isCorrect ? '✓ Trả lời chính xác! Nhận +30 XP' : '✗ Rất tiếc, câu trả lời chưa đúng.'}</span>
                      <p>💡 Giải thích: {q.explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
