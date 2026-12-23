import { Fragment, ReactNode, useMemo, useState } from 'react';
import { QuizItem } from '../types';
import { playSound } from '../utils/audio';
import { Check, ExternalLink, Volume2, X } from 'lucide-react';

/* Các mảnh giao diện dùng chung cho Quy tắc đọc, Ngữ pháp và Bài của mình */

export const btnPrimary = 'inline-flex items-center justify-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed';
export const btnPlain = 'inline-flex items-center justify-center gap-2 px-4 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 font-bold text-sm rounded-xl transition-colors cursor-pointer';
export const btnLink = 'inline-flex items-center gap-1.5 py-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer';

export function PlayButton({ word, label }: { word: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => playSound.pronounce(word.replace(/\s+/g, ''), 0.75)}
      aria-label={label ?? `Nghe ${word}`}
      className="p-2.5 shrink-0 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl transition-colors cursor-pointer"
    >
      <Volume2 className="w-4 h-4" />
    </button>
  );
}

// Hiện **chữ đậm** trong dữ liệu thành chữ đậm thật
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <strong key={i} className="font-bold text-orange-700 dark:text-orange-300">{part}</strong> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 pt-6 border-t border-zinc-200/70 dark:border-zinc-800">
      <h3 className="text-base font-bold text-zinc-800 dark:text-zinc-100">{title}</h3>
      {children}
    </section>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-base text-zinc-700 dark:text-zinc-200 leading-relaxed max-w-[65ch]">{children}</p>;
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm leading-relaxed max-w-[65ch] p-4 rounded-xl bg-amber-500/10 text-amber-900 dark:text-amber-200 whitespace-pre-line">{children}</p>
  );
}

const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);

function Question({ item, index, onAnswer }: { item: QuizItem; index: number; onAnswer: (right: boolean) => void }) {
  const options = useMemo(() => shuffle(item.options), [item]);
  const [picked, setPicked] = useState<string | null>(null);

  const pick = (option: string) => {
    setPicked(option);
    const right = option === item.correct;
    onAnswer(right);
    if (right) playSound.success();
    else playSound.error();
  };

  return (
    <li className="space-y-3">
      <p className="text-base font-semibold text-zinc-800 dark:text-zinc-100 whitespace-pre-line">{index + 1}. {item.question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map(option => {
          const right = option === item.correct;
          const state = picked === null
            ? 'border-zinc-200 dark:border-zinc-700 hover:border-indigo-400 cursor-pointer'
            : right
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : picked === option
                ? 'border-red-600 bg-red-600 text-white'
                : 'border-zinc-200 dark:border-zinc-800 opacity-50';
          return (
            <button key={option} type="button" disabled={picked !== null} onClick={() => pick(option)} className={`flex items-center justify-between gap-2 text-left px-4 py-3 border-2 rounded-xl text-base transition-colors ${state}`}>
              {option}
              {picked !== null && right && <Check className="w-4 h-4 shrink-0" />}
              {picked === option && !right && <X className="w-4 h-4 shrink-0" />}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
          <b>{picked === item.correct ? 'Đúng rồi. ' : 'Chưa đúng. '}</b>{item.why}
        </p>
      )}
    </li>
  );
}

// Trắc nghiệm: chọn là biết đúng sai ngay, làm hết thì hiện điểm
export function Quiz({ items }: { items: QuizItem[] }) {
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = answers.length === items.length;

  return (
    <div className="space-y-8 max-w-2xl">
      <ol key={round} className="space-y-8">
        {items.map((item, i) => (
          <Question key={i} item={item} index={i} onAnswer={right => setAnswers(prev => [...prev, right])} />
        ))}
      </ol>
      {done && (
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-base font-bold">Đúng {answers.filter(Boolean).length}/{items.length} câu.</p>
          <button type="button" className={btnLink} onClick={() => { setAnswers([]); setRound(round + 1); playSound.click(); }}>Làm lại</button>
        </div>
      )}
    </div>
  );
}

export function SourceLink({ url }: { url: string }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className={btnLink}>
      <ExternalLink className="w-4 h-4" />
      Mở đoạn chat gốc
    </a>
  );
}
