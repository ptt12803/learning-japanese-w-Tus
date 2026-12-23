import { ChangeEvent, useRef, useState } from 'react';
import { Lesson } from '../types';
import { CHATGPT_PROMPT, TEMPLATE, lessonToText, lessonsToFile, parseLessons } from '../utils/lessonText';
import { playSound } from '../utils/audio';
import LessonView from './LessonView';
import { Note, btnLink, btnPlain, btnPrimary } from './shared';
import { ArrowLeft, Copy, Download, ExternalLink, Pencil, Plus, Trash2, Upload } from 'lucide-react';

interface MyLessonsProps {
  own: Lesson[]; // bài lưu trong máy này
  shared: Lesson[]; // bài nằm trong file trên GitHub
  onChange: (lessons: Lesson[]) => boolean; // false = máy không lưu được
}

type View = { name: 'list' } | { name: 'add' } | { name: 'write' } | { name: 'read'; id: string } | { name: 'edit'; id: string };

const isUrlOnly = (text: string) => /^\s*https?:\/\/\S+\s*$/.test(text);
const inputClass = 'w-full px-4 py-3 text-base bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40';
const card = 'bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 sm:p-6';

const describe = (l: Lesson) =>
  [[l.points.length, 'ý chính'], [l.words.length, 'từ'], [l.examples.length, 'ví dụ'], [l.quiz.length, 'câu trắc nghiệm']]
    .filter(([n]) => n).map(([n, name]) => `${n} ${name}`).join(', ') || 'ghi chú';

function CopyPrompt() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const copy = async () => {
    playSound.click();
    try {
      await navigator.clipboard.writeText(CHATGPT_PROMPT);
      setState('copied');
    } catch {
      setState('failed');
    }
  };
  return (
    <div className="space-y-3">
      <button type="button" className={btnPrimary} onClick={copy}>
        <Copy className="w-4 h-4" />
        {state === 'copied' ? 'Đã sao chép' : 'Sao chép câu lệnh'}
      </button>
      {state === 'failed' && <p className="text-sm">Trình duyệt không cho sao chép tự động. Bạn bấm vào ô dưới, chọn tất cả rồi sao chép nhé.</p>}
      <details open={state === 'failed'}>
        <summary className="text-sm font-semibold cursor-pointer text-zinc-600 dark:text-zinc-400 py-1">Xem câu lệnh</summary>
        <textarea readOnly value={CHATGPT_PROMPT} rows={8} onFocus={e => e.target.select()} aria-label="Câu lệnh gửi ChatGPT" className={`${inputClass} mt-2 text-sm font-mono`} />
      </details>
    </div>
  );
}

// Cho biết trang đọc được gì từ phần vừa dán, trước khi lưu
function Preview({ text }: { text: string }) {
  if (!text.trim()) return null;
  if (isUrlOnly(text)) {
    return <Note>Đây là link chứ chưa phải nội dung bài. ChatGPT không cho trang web khác đọc link chia sẻ, nên bạn dán câu trả lời mà ChatGPT viết ra ở bước 2 nhé.</Note>;
  }
  const { lessons, warnings } = parseLessons(text);
  return (
    <div role="status" className="p-4 rounded-xl bg-emerald-500/10 text-sm leading-relaxed text-emerald-900 dark:text-emerald-200 space-y-1">
      <p className="font-bold">Đọc được {lessons.length} bài:</p>
      {lessons.map(l => <p key={l.id}>{l.title} ({describe(l)})</p>)}
      {warnings.map(w => <p key={w} className="text-amber-800 dark:text-amber-200">{w}</p>)}
    </div>
  );
}

export default function MyLessons({ own, shared, onChange }: MyLessonsProps) {
  const [view, setView] = useState<View>({ name: 'list' });
  const [link, setLink] = useState('');
  const [text, setText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [message, setMessage] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  // Bài sửa trong máy được ưu tiên hơn bài cùng tên trong file trên GitHub
  const all = [...own, ...shared.filter(s => !own.some(o => o.title === s.title))];

  const go = (next: View, startText = '') => {
    setView(next);
    setText(startText);
    setConfirmDelete(false);
    setMessage('');
    window.scrollTo(0, 0);
    playSound.click();
  };

  const store = (lessons: Lesson[], done: () => void) => {
    if (onChange(lessons)) done();
    else setMessage('Máy này không cho trang lưu dữ liệu (có thể do đang mở ẩn danh). Bạn bấm “Lưu ra file” ở trang danh sách để giữ bài, hoặc mở trang bằng cửa sổ thường.');
  };

  const save = () => {
    const { lessons } = parseLessons(text);
    if (!lessons.length) return;
    if (view.name === 'edit') {
      const old = all.find(l => l.id === view.id)!;
      const isShared = !own.some(l => l.id === old.id);
      const [first, ...rest] = lessons;
      const updated = isShared ? first : { ...first, id: old.id };
      store(isShared ? [updated, ...rest, ...own] : own.flatMap(l => (l.id === old.id ? [updated, ...rest] : [l])), () => go({ name: 'read', id: updated.id }));
      return;
    }
    const url = link.trim();
    const added = lessons.map(l => ({ ...l, source: l.source ?? (isUrlOnly(url) ? url : undefined) }));
    store([...added, ...own], () => {
      setLink('');
      if (added.length === 1) go({ name: 'read', id: added[0].id });
      else go({ name: 'list' });
      playSound.success();
    });
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([lessonsToFile(all)], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bai-hoc-cua-minh.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const openFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const { lessons } = parseLessons(await file.text());
    const fresh = lessons.filter(l => !own.some(o => lessonToText(o) === lessonToText(l)));
    if (!fresh.length) { setMessage(lessons.length ? 'Các bài trong file này đã có sẵn trong máy.' : 'Không đọc được bài học nào trong file này.'); return; }
    store([...fresh, ...own], () => setMessage(`Đã thêm ${fresh.length} bài từ file.`));
  };

  const back = (
    <button type="button" className={btnLink} onClick={() => go({ name: 'list' })}>
      <ArrowLeft className="w-4 h-4" />
      Bài của mình
    </button>
  );
  const canSave = !!text.trim() && !isUrlOnly(text) && parseLessons(text).lessons.length > 0;
  const warning = message && <p role="status" className="text-sm font-semibold p-4 rounded-xl bg-amber-500/10 text-amber-900 dark:text-amber-200">{message}</p>;

  /* ---------- Đọc một bài ---------- */
  if (view.name === 'read') {
    const lesson = all.find(l => l.id === view.id);
    if (lesson) {
      const isShared = !own.some(l => l.id === lesson.id);
      return (
        <div className="space-y-3">
          {back}
          <article className={`${card} space-y-6`}>
            <LessonView key={lesson.id} lesson={lesson} />
            {warning}
            <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800 flex flex-wrap items-center gap-3">
              <button type="button" className={btnPlain} onClick={() => go({ name: 'edit', id: lesson.id }, lessonToText(lesson))}><Pencil className="w-4 h-4" />Sửa bài</button>
              {isShared ? (
                <span className="text-sm text-zinc-500 dark:text-zinc-400">Bài này nằm trong file trên GitHub, muốn xóa thì xóa trong file đó.</span>
              ) : confirmDelete ? (
                <>
                  <button type="button" className="px-4 py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-sm rounded-xl cursor-pointer" onClick={() => store(own.filter(l => l.id !== lesson.id), () => go({ name: 'list' }))}>Xóa hẳn bài này</button>
                  <button type="button" className={btnLink} onClick={() => setConfirmDelete(false)}>Giữ lại</button>
                </>
              ) : (
                <button type="button" className={btnPlain} onClick={() => setConfirmDelete(true)}><Trash2 className="w-4 h-4" />Xóa bài</button>
              )}
            </div>
          </article>
        </div>
      );
    }
  }

  /* ---------- Thêm bài từ ChatGPT ---------- */
  if (view.name === 'add') {
    const step = 'space-y-3 pt-6 border-t border-zinc-200/70 dark:border-zinc-800';
    return (
      <div className="space-y-3">
        {back}
        <article className={`${card} space-y-6`}>
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold">Biến đoạn chat ChatGPT thành bài học</h2>
            <p className="text-base leading-relaxed max-w-[65ch] text-zinc-700 dark:text-zinc-200">ChatGPT viết lại đoạn chat theo mẫu, bạn dán vào đây, trang tự dựng thành bài có ví dụ, nút nghe và trắc nghiệm.</p>
          </div>
          <section className={step}>
            <h3 className="font-bold">Bước 1. Dán link đoạn chat (không bắt buộc)</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Link được lưu kèm bài để sau này mở lại xem.</p>
            <input type="url" inputMode="url" value={link} onChange={e => setLink(e.target.value)} placeholder="https://chatgpt.com/share/..." aria-label="Link đoạn chat" className={inputClass} />
            {isUrlOnly(link) && <a href={link.trim()} target="_blank" rel="noreferrer" className={btnLink}><ExternalLink className="w-4 h-4" />Mở đoạn chat</a>}
          </section>
          <section className={step}>
            <h3 className="font-bold">Bước 2. Gửi câu lệnh này trong chính đoạn chat đó</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Bấm sao chép, quay lại ChatGPT, dán vào ô chat rồi gửi. ChatGPT sẽ trả về một khung chữ.</p>
            <CopyPrompt />
          </section>
          <section className={step}>
            <h3 className="font-bold">Bước 3. Dán câu trả lời của ChatGPT vào đây</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Bấm nút sao chép ở góc khung chữ của ChatGPT, rồi dán xuống ô dưới.</p>
            <textarea value={text} onChange={e => setText(e.target.value)} rows={8} placeholder="# Tên bài học..." aria-label="Câu trả lời của ChatGPT" className={inputClass} />
            <Preview text={text} />
            {warning}
            <button type="button" className={btnPrimary} disabled={!canSave} onClick={save}>Lưu thành bài học</button>
          </section>
        </article>
      </div>
    );
  }

  /* ---------- Tự viết hoặc sửa ---------- */
  if (view.name === 'write' || view.name === 'edit') {
    return (
      <div className="space-y-3">
        {back}
        <article className={`${card} space-y-4`}>
          <h2 className="text-xl font-extrabold">{view.name === 'edit' ? 'Sửa bài' : 'Tự viết bài mới'}</h2>
          <p className="text-sm leading-relaxed max-w-[65ch] text-zinc-600 dark:text-zinc-400">
            Giữ các dòng tên phần như “## Ví dụ”. Từ vựng và ví dụ viết mỗi dòng: tiếng Nhật | cách đọc | nghĩa. Đáp án đúng đánh dấu [x]. Phần nào không cần thì xóa đi, hoặc chỉ gõ ghi chú tự do cũng được.
          </p>
          <textarea value={text} onChange={e => setText(e.target.value)} rows={20} aria-label="Nội dung bài học" className={inputClass} />
          <Preview text={text} />
          {warning}
          <button type="button" className={btnPrimary} disabled={!canSave} onClick={save}>{view.name === 'edit' ? 'Lưu thay đổi' : 'Lưu bài'}</button>
        </article>
      </div>
    );
  }

  /* ---------- Danh sách ---------- */
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50">Bài của mình</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-[60ch]">Học được gì mới ở ngoài thì cất vào đây. Câu trắc nghiệm trong bài cũng được trộn vào phần “Ôn trộn” ở trang Ngữ pháp.</p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          <button type="button" className={btnPrimary} onClick={() => go({ name: 'add' })}><Plus className="w-4 h-4" />Thêm từ ChatGPT</button>
          <button type="button" className={btnPlain} onClick={() => go({ name: 'write' }, TEMPLATE)}><Pencil className="w-4 h-4" />Tự viết</button>
        </div>
      </div>

      {warning}

      {all.length === 0 ? (
        <div className="p-8 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 text-center">
          <p className="font-bold">Chưa có bài nào</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">Bấm “Thêm từ ChatGPT” để biến một đoạn chat thành bài học đầu tiên.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {all.map(l => (
            <button key={l.id} type="button" onClick={() => go({ name: 'read', id: l.id })} className="text-left p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors cursor-pointer">
              <span className="block font-bold leading-snug">{l.title}</span>
              {l.summary && <span className="block text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-snug line-clamp-2">{l.summary}</span>}
              <span className="block text-xs text-zinc-500 dark:text-zinc-400 mt-2">{describe(l)}</span>
            </button>
          ))}
        </div>
      )}

      <section className="space-y-3 pt-6 border-t border-zinc-200/70 dark:border-zinc-800">
        <h3 className="font-bold">Giữ bài và đưa sang máy khác</h3>
        <p className="text-sm leading-relaxed max-w-[65ch] text-zinc-600 dark:text-zinc-400">
          Bài mới chỉ nằm trong trình duyệt của máy này. Safari trên iPhone và iPad có thể tự xóa nếu lâu ngày không mở trang, nên thỉnh thoảng bạn lưu ra file. Mở file đó ở máy khác là có đủ bài.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={btnPlain} disabled={!all.length} onClick={download}><Download className="w-4 h-4" />Lưu ra file</button>
          <button type="button" className={btnPlain} onClick={() => fileRef.current?.click()}><Upload className="w-4 h-4" />Mở file đã lưu</button>
          <input ref={fileRef} type="file" accept=".txt,.md,text/plain" onChange={openFile} className="hidden" aria-label="Chọn file bài học" />
        </div>
        <details className="text-sm leading-relaxed max-w-[65ch] text-zinc-600 dark:text-zinc-400">
          <summary className="font-semibold cursor-pointer py-1">Muốn bài tự hiện trên mọi máy?</summary>
          <ol className="list-decimal pl-5 space-y-1 mt-1">
            <li>Bấm “Lưu ra file”, máy tải về file bai-hoc-cua-minh.txt.</li>
            <li>Vào repo trên GitHub, mở thư mục public.</li>
            <li>Bấm Add file, Upload files, kéo file vừa tải vào rồi bấm Commit changes.</li>
            <li>Đợi một, hai phút rồi tải lại trang. Máy nào mở link cũng thấy bài.</li>
          </ol>
          <p className="mt-2">Repo đang công khai, nên bài đưa lên đó người khác cũng xem được.</p>
        </details>
      </section>
    </div>
  );
}
