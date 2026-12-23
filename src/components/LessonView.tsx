import { useState } from 'react';
import { Lesson, Line } from '../types';
import { playSound } from '../utils/audio';
import { Block, Lead, Note, PlayButton, Quiz, Rich, SourceLink, btnLink } from './shared';

// Khung trình bày một bài học. Bài có sẵn và bài tự thêm đều hiện bằng khung này.

function WordList({ words }: { words: Line[] }) {
  const [hidden, setHidden] = useState(false);
  const [opened, setOpened] = useState<number[]>([]);

  return (
    <div className="space-y-3">
      <button type="button" className={btnLink} onClick={() => { setHidden(!hidden); setOpened([]); playSound.click(); }}>
        {hidden ? 'Hiện hết nghĩa' : 'Che nghĩa để tự kiểm tra'}
      </button>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y sm:divide-y-0 divide-zinc-200/70 dark:divide-zinc-800">
        {words.map((w, i) => {
          const show = !hidden || opened.includes(i);
          return (
            <li key={i} className="flex items-center gap-3 py-2.5 sm:border-b border-zinc-200/70 dark:border-zinc-800">
              <PlayButton word={w.ja.split(/[/(]/)[0].trim()} />
              <div className="min-w-0">
                <p lang="ja" className="text-lg font-bold leading-snug">{w.ja}</p>
                {show && w.romaji && <p className="text-sm text-zinc-500 dark:text-zinc-400">{w.romaji}</p>}
              </div>
              {show ? (
                <p className="ml-auto text-right text-sm font-semibold text-emerald-700 dark:text-emerald-400">{w.vi}</p>
              ) : (
                <button type="button" className={`${btnLink} ml-auto`} onClick={() => setOpened([...opened, i])}>Xem</button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function LessonView({ lesson }: { lesson: Lesson }) {
  return (
    <>
      <div className="space-y-2">
        <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-snug">{lesson.title}</h2>
        {lesson.summary && <Lead><Rich text={lesson.summary} /></Lead>}
        {lesson.source && <SourceLink url={lesson.source} />}
      </div>

      {lesson.pattern && (
        <p lang="ja" className="text-lg sm:text-xl font-bold leading-relaxed p-4 rounded-2xl bg-indigo-500/10 text-indigo-900 dark:text-indigo-100 whitespace-pre-line">{lesson.pattern}</p>
      )}

      {lesson.points.length > 0 && (
        <ul className="space-y-3 list-disc pl-5 text-base leading-relaxed max-w-[65ch] text-zinc-700 dark:text-zinc-200">
          {lesson.points.map((p, i) => <li key={i}><Rich text={p} /></li>)}
        </ul>
      )}

      {!!lesson.body?.length && (
        <div className="space-y-2 max-w-[65ch] text-base leading-relaxed text-zinc-700 dark:text-zinc-200">
          {lesson.body.map((t, i) => {
            if (/^#+\s/.test(t)) return <h3 key={i} className="font-bold pt-3 text-zinc-800 dark:text-zinc-100">{t.replace(/^#+\s*/, '')}</h3>;
            const bullet = /^[-*•]\s+/.test(t);
            return <p key={i} className={bullet ? 'pl-4' : ''}>{bullet && '• '}<Rich text={t.replace(/^[-*•]\s+/, '')} /></p>;
          })}
        </div>
      )}

      {lesson.words.length > 0 && <Block title="Từ vựng"><WordList words={lesson.words} /></Block>}

      {lesson.examples.length > 0 && (
        <Block title="Ví dụ">
          <ul className="space-y-4">
            {lesson.examples.map((e, i) => (
              <li key={i} className="flex items-start gap-3">
                <PlayButton word={e.ja} />
                <div>
                  <p lang="ja" className="text-lg font-bold leading-snug">{e.ja}</p>
                  {e.romaji && <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">{e.romaji}</p>}
                  <p className="text-base mt-0.5 text-zinc-700 dark:text-zinc-200">{e.vi}</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {lesson.note && <Note><Rich text={lesson.note} /></Note>}

      {lesson.quiz.length > 0 && <Block title="Trắc nghiệm"><Quiz key={lesson.id} items={lesson.quiz} /></Block>}
    </>
  );
}
