import { ReactNode, useState } from 'react';
import { playSound } from '../utils/audio';
import {
  BEAT_QUIZ, BEAT_WORDS, COMBO_PAIRS, COMBO_WORDS, LOAN_SETS, LONG_HIRAGANA, LONG_PAIRS, LONG_WORDS, LOOKALIKES_HIRA, LOOKALIKES_KATA,
  MARK_PAIRS, MARK_ROWS, Mark, N_CASES, N_PAIRS, PARTICLE_READS, PITCH_PAIRS, Pair, REAL_WORDS_HIRA, REAL_WORDS_KATA, RULES, RuleId,
  SILENT_WORDS, SOUND_PAIRS, SOUND_TIPS, SPECIAL_QUIZ, STOP_PAIRS, STOP_WORDS, Word, w
} from '../data/rulesData';
import { Block, Lead, Note, PlayButton, Quiz } from './shared';
import { ArrowRight, Volume2 } from 'lucide-react';

interface RulesSectionProps {
  ruleId: RuleId;
  onSelectRule: (id: RuleId) => void;
}

/* ------------------------------------------------------------------ *
 *  CÁC MẢNH DÙNG CHUNG
 * ------------------------------------------------------------------ */

// Tách từ thành nhịp: chữ nhỏ (ャ ュ ョ ァ...) đi chung nhịp với chữ trước, còn ー ッ ン là một nhịp riêng
const splitBeats = (word: string) => word.match(/.[ャュョァィゥェォゃゅょぁぃぅぇぉ]?/g) ?? [];

// Một từ, mỗi nhịp một ô. "accent" là những chữ cần tô nổi.
function BeatWord({ item, accent = '' }: { item: Word; accent?: string }) {
  const beats = splitBeats(item.word);
  return (
    <div className="flex items-start gap-3">
      <PlayButton word={item.word} />
      <div className="min-w-0">
        <div lang="ja" className="flex flex-wrap gap-1">
          {beats.map((beat, i) => (
            <span
              key={i}
              className={`min-w-10 h-10 px-1.5 rounded-lg flex items-center justify-center text-xl font-bold whitespace-nowrap ${
                [...beat].some(ch => accent.includes(ch))
                  ? 'bg-orange-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100'
              }`}
            >
              {beat}
            </span>
          ))}
        </div>
        <p className="text-sm mt-1.5">
          <span className="font-bold text-zinc-800 dark:text-zinc-100">{item.meaning}</span>
          <span className="text-zinc-500 dark:text-zinc-400"> · {item.romaji} · {beats.length} nhịp</span>
        </p>
      </div>
    </div>
  );
}

// Nút đổi qua lại giữa Hiragana và Katakana
function ScriptSwitch({ value, onChange }: { value: 'hira' | 'kata'; onChange: (v: 'hira' | 'kata') => void }) {
  return (
    <div className="inline-flex p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950">
      {(['hira', 'kata'] as const).map(id => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => { onChange(id); playSound.click(); }}
          className={`px-5 py-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${value === id ? 'bg-white dark:bg-zinc-800 shadow-sm' : 'text-zinc-500'}`}
        >
          {id === 'hira' ? 'Hiragana' : 'Katakana'}
        </button>
      ))}
    </div>
  );
}

function PairList({ pairs, accent }: { pairs: Pair[]; accent?: string }) {
  return (
    <div className="space-y-3">
      {pairs.map(([a, b]) => (
        <div key={a.word} className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40">
          <BeatWord item={a} accent={accent} />
          <BeatWord item={b} accent={accent} />
        </div>
      ))}
    </div>
  );
}

// Máy đọc một trong hai từ, người học chọn từ mình nghe được
function ListenQuiz({ pairs }: { pairs: Pair[] }) {
  const [round, setRound] = useState<{ pair: Pair; answer: 0 | 1 } | null>(null);
  const [picked, setPicked] = useState<0 | 1 | null>(null);

  const next = () => {
    // Có từ hai cặp trở lên thì không hỏi lại cặp vừa rồi
    const choices = pairs.length > 1 ? pairs.filter(p => p !== round?.pair) : pairs;
    const pair = choices[Math.floor(Math.random() * choices.length)];
    const answer = Math.random() < 0.5 ? 0 : 1;
    setRound({ pair, answer });
    setPicked(null);
    playSound.pronounce(pair[answer].word, 0.8);
  };

  const pick = (choice: 0 | 1) => {
    setPicked(choice);
    if (choice === round?.answer) playSound.success();
    else playSound.error();
  };

  return (
    <Block title="Nghe thử xem là từ nào">
      {!round ? (
        <button type="button" onClick={next} className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer">
          <Volume2 className="w-4 h-4" />
          Phát một từ
        </button>
      ) : (
        <div className="space-y-3 max-w-lg">
          <div className="grid grid-cols-2 gap-3">
            {round.pair.map((item, i) => {
              const isAnswer = i === round.answer;
              const state = picked === null
                ? 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-indigo-400 cursor-pointer'
                : isAnswer
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : picked === i
                    ? 'border-red-600 bg-red-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 opacity-50';
              return (
                <button key={item.word} type="button" disabled={picked !== null} onClick={() => pick(i as 0 | 1)} className={`p-4 border-2 rounded-2xl text-center transition-colors ${state}`}>
                  <span lang="ja" className="block text-xl sm:text-2xl font-bold">{item.word}</span>
                  <span className="block text-sm mt-1">{item.meaning}</span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <PlayButton word={round.pair[round.answer].word} label="Nghe lại" />
            {picked === null ? (
              <span className="text-sm text-zinc-500 dark:text-zinc-400">Bấm loa để nghe lại.</span>
            ) : (
              <>
                <span className="text-sm font-bold">{picked === round.answer ? 'Đúng rồi!' : 'Chưa đúng, nghe lại nhé.'}</span>
                <button type="button" onClick={next} className="ml-auto inline-flex items-center gap-1 py-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
                  Từ khác
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </Block>
  );
}

/* ------------------------------------------------------------------ *
 *  TỪNG BÀI
 * ------------------------------------------------------------------ */

function BeatRule() {
  return (
    <>
      <Lead>Tiếng Nhật đi đều như gõ nhịp: mỗi chữ kana một nhịp, dài bằng nhau. Nắm được nhịp thì trường âm, âm ngắt và âm ghép ở các bài sau đều dễ.</Lead>
      <Block title="Vỗ tay theo từng ô">
        <div className="space-y-4">{BEAT_WORDS.map(item => <BeatWord key={item.word} item={item} />)}</div>
        <Note>Chữ nhỏ ゃ ゅ ょ đi chung một nhịp với chữ đứng trước. Còn っ, ん và ー tuy không giống một tiếng, vẫn chiếm trọn một nhịp.</Note>
      </Block>
      <Block title="Đừng đọc theo tiếng Việt">
        <Lead>Tiếng Việt gộp phụ âm cuối vào tiếng: “hon” là một tiếng. Tiếng Nhật thì ほん (sách) là hai nhịp: ho, n. Bạn đọc chậm lại và cho ん đủ một nhịp.</Lead>
        <BeatWord item={w('ほん', 'hon', 'Quyển sách')} accent="ん" />
      </Block>
      <Block title="Đếm thử số nhịp"><Quiz items={BEAT_QUIZ} /></Block>
    </>
  );
}

function SoundsRule() {
  return (
    <>
      <Lead>Phần lớn âm tiếng Nhật có sẵn trong tiếng Việt. Chỉ vài âm dưới đây cần chỉnh lại lưỡi và môi.</Lead>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
        {SOUND_TIPS.map(s => (
          <div key={s.char} className="flex gap-4 py-5 border-t border-zinc-200/70 dark:border-zinc-800">
            <button type="button" onClick={() => playSound.pronounce(s.char, 0.7)} aria-label={`Nghe ${s.romaji}`} className="w-20 h-20 shrink-0 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer">
              <span lang="ja" className="block text-3xl font-bold">{s.char}</span>
              <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400">{s.romaji}</span>
            </button>
            <div className="space-y-3 min-w-0">
              <p className="text-sm leading-relaxed">{s.tip}</p>
              <BeatWord item={s.example} accent={s.char} />
            </div>
          </div>
        ))}
      </div>
      <Block title="Nghe cho rõ từng cặp"><PairList pairs={SOUND_PAIRS} accent="つざぶ" /></Block>
      <ListenQuiz pairs={SOUND_PAIRS} />
    </>
  );
}

function SpecialRule() {
  return (
    <>
      <Lead>Hầu hết kana viết sao đọc vậy. Chỉ có hai trường hợp phải nhớ: ba chữ làm trợ từ, và âm i, u bị nuốt.</Lead>
      <Block title="Ba trợ từ đọc khác mặt chữ">
        <div className="space-y-5">
          {PARTICLE_READS.map(p => (
            <div key={p.char} className="flex items-start gap-4">
              <div className="w-24 shrink-0 text-center">
                <span lang="ja" className="block text-4xl font-bold text-orange-600 dark:text-orange-400">{p.char}</span>
                <span className="block text-sm font-mono mt-1">{p.normal === p.particle ? <b>{p.particle}</b> : <><s className="text-zinc-500">{p.normal}</s> → <b>{p.particle}</b></>}</span>
              </div>
              <div className="flex items-start gap-3">
                <PlayButton word={p.example.word} />
                <div>
                  <p lang="ja" className="text-lg font-bold">{p.example.word}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{p.example.romaji}</p>
                  <p className="text-sm">{p.example.meaning}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Note>Chỉ đổi cách đọc khi làm trợ từ, tức là đứng sau một từ. Nằm trong từ thì đọc bình thường: はな là “hana”, へや là “heya”.</Note>
      </Block>
      <Block title="Âm i và u bị nuốt">
        <Lead>Khi i, u nằm giữa các phụ âm k, s, t, h, p, hoặc ở cuối câu sau s, người Nhật chỉ thở nhẹ chứ gần như không phát ra tiếng. Miệng vẫn giữ đủ nhịp.</Lead>
        <ul className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
          {SILENT_WORDS.map(item => (
            <li key={item.word} className="flex items-center gap-3 py-2.5">
              <PlayButton word={item.word} />
              <span lang="ja" className="w-16 text-lg font-bold">{item.word}</span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{item.romaji} → <b className="text-orange-700 dark:text-orange-300">{item.heard}</b></span>
              <span className="ml-auto text-sm text-right">{item.meaning}</span>
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Thử lại xem nhớ chưa"><Quiz items={SPECIAL_QUIZ} /></Block>
    </>
  );
}

function PitchRule() {
  return (
    <>
      <Lead>Tiếng Nhật không có sáu thanh như tiếng Việt, chỉ có nhịp cao và nhịp thấp. Cùng một cách viết, lên xuống khác nhau thì nghĩa khác nhau.</Lead>
      <Block title="Ô cao là giọng cao, ô thấp là giọng thấp">
        <div className="space-y-3">
          {PITCH_PAIRS.map(pair => (
            <div key={pair[0].word} className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40">
              {pair.map(item => (
                <div key={item.say} className="flex items-center gap-3">
                  <PlayButton word={item.say} label={`Nghe ${item.meaning}`} />
                  <div className="flex gap-1 h-16" lang="ja">
                    {[...item.word].map((c, i) => (
                      <span key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl font-bold ${item.pitch[i] === 'H' ? 'self-start bg-orange-600 text-white' : 'self-end bg-zinc-200 dark:bg-zinc-800'}`}>{c}</span>
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{item.meaning}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.pitch === 'HL' ? 'Cao rồi thấp' : 'Thấp rồi cao'}</p>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Block>
      <Block title="Mới học thì cần nhớ gì">
        <ul className="space-y-2 text-base leading-relaxed text-zinc-700 dark:text-zinc-200 list-disc pl-5 max-w-[65ch]">
          <li>Giọng Tokyo: nhịp thứ nhất và nhịp thứ hai luôn khác nhau, một cao một thấp.</li>
          <li>Trong một từ, giọng đã xuống thì không lên lại nữa.</li>
          <li>Đừng thêm dấu sắc, dấu nặng vào từng chữ như tiếng Việt. Bạn giữ giọng đều, chỉ nâng nhẹ.</li>
          <li>Chưa cần học thuộc. Người nghe đoán được nhờ cả câu, nên ưu tiên nhịp và trường âm trước.</li>
        </ul>
        <Note>Giọng máy đọc trên một số thiết bị lên xuống chưa chuẩn. Phần này nên nghe thêm người thật.</Note>
      </Block>
    </>
  );
}

function MarksRule() {
  const [mark, setMark] = useState<Mark>('none');
  const [script, setScript] = useState<'kata' | 'hira'>('kata');
  const marks: { id: Mark; sign: string; label: string }[] = [
    { id: 'none', sign: 'カ', label: 'Gốc' },
    { id: 'tenten', sign: '゛', label: 'Tenten' },
    { id: 'maru', sign: '゜', label: 'Maru' },
  ];

  return (
    <>
      <Lead>
        Thêm hai chấm (tenten) thì âm nhẹ thành âm rung cổ họng. Thêm vòng tròn (maru) thì hàng H thành P. Mặt chữ giữ nguyên, nên bạn không phải học chữ mới.
      </Lead>

      <Block title="Bấm dấu để xem cả bảng đổi âm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {marks.map(m => (
              <button
                key={m.id}
                type="button"
                aria-pressed={mark === m.id}
                onClick={() => { setMark(m.id); playSound.click(); }}
                className={`px-3.5 sm:px-4 h-12 rounded-xl border-2 font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                  mark === m.id
                    ? 'border-orange-600 bg-orange-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
                }`}
              >
                <span lang="ja" className="text-xl leading-none">{m.sign}</span>
                {m.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => { setScript(script === 'kata' ? 'hira' : 'kata'); playSound.click(); }} className="py-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
            {script === 'kata' ? 'Xem bằng Hiragana' : 'Xem bằng Katakana'}
          </button>
        </div>

        <div className="space-y-2">
          {MARK_ROWS.map(row => {
            const active = row[script][mark] !== null;
            const shown: Mark = active ? mark : 'none';
            const romaji = row.romaji[shown]!;
            return (
              <div key={row.sound.none} className={`flex items-center gap-2 transition-opacity ${active ? '' : 'opacity-30'}`}>
                <span className="w-14 sm:w-20 shrink-0 font-mono font-bold text-sm text-zinc-500 dark:text-zinc-400">
                  {shown === 'none' ? row.sound.none : <>{row.sound.none} → <span className="text-orange-600 dark:text-orange-400">{row.sound[shown]}</span></>}
                </span>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2 flex-1">
                  {[...row[script][shown]!].map((char, i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={!active}
                      onClick={() => playSound.pronounce(char, 0.8)}
                      className="py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 enabled:hover:bg-orange-100 dark:enabled:hover:bg-zinc-700 enabled:cursor-pointer transition-colors"
                    >
                      <span lang="ja" className="block text-2xl font-bold">{char}</span>
                      <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400">{romaji[i]}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Bấm vào từng chữ để nghe. Hàng mờ là hàng không nhận dấu đó.</p>
      </Block>

      <Block title="Cần để ý">
        <ul className="space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200 list-disc pl-5 max-w-[65ch]">
          <li>Chỉ hàng H nhận được vòng tròn maru.</li>
          <li>シ thành “ji”, チ thêm chấm cũng đọc “ji”. ス và ツ thêm chấm đều đọc “zu”. Từ mượn hầu như chỉ dùng ジ và ズ.</li>
          <li>“P” đọc bật hơi môi, đừng đọc lẫn thành “b”: パン là bánh mì.</li>
          <li>“G” luôn là g cứng: ギ đọc như “ghi”, không đọc như “gi” trong “gì”.</li>
        </ul>
      </Block>

      <Block title="Khác một dấu, khác hẳn nghĩa"><PairList pairs={MARK_PAIRS} accent="ぎデバパ" /></Block>
      <ListenQuiz pairs={MARK_PAIRS} />
    </>
  );
}

function LongRule() {
  return (
    <>
      <Lead>
        Trường âm là giữ nguyên âm dài gấp đôi. Mỗi ô bên dưới là một nhịp gõ tay, ô màu cam là nhịp kéo dài. Romaji ghi bằng gạch trên đầu: ō là “o” hai nhịp.
      </Lead>
      <Block title="Katakana: chỉ cần dấu ー">
        <Lead>Gặp ー thì kéo dài âm ngay trước nó, bất kể là âm gì. Khi chữ viết theo hàng dọc, dấu này cũng dựng đứng lên.</Lead>
        <div className="space-y-4">{LONG_WORDS.map(item => <BeatWord key={item.word} item={item} accent="ー" />)}</div>
      </Block>
      <Block title="Hiragana: thêm một nguyên âm">
        <div className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
          {LONG_HIRAGANA.map(row => (
            <div key={row.after} className="py-3 grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-3">
              <p className="text-sm sm:pt-2">Sau âm <b>{row.after}</b> thêm <b lang="ja" className="text-lg text-orange-600 dark:text-orange-400">{row.add}</b></p>
              <div>
                <BeatWord item={row.example} />
                {row.note && <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">{row.note}</p>}
              </div>
            </div>
          ))}
        </div>
        <Note>Viết là えい nhưng thường đọc thành “ê” kéo dài. Viết là おう nhưng đọc thành “ô” kéo dài, không đọc rời “ô-u”.</Note>
      </Block>
      <Block title="Ngắn hay dài là hai từ khác nhau"><PairList pairs={LONG_PAIRS} accent="ー" /></Block>
      <ListenQuiz pairs={LONG_PAIRS} />
    </>
  );
}

function StopRule() {
  return (
    <>
      <Lead>
        Chữ ッ (っ) viết nhỏ không đọc thành “tsu”. Nó là một nhịp im lặng: khựng lại, nén hơi, rồi bật chữ phía sau.
      </Lead>
      <Block title="Cách đọc">
        <Lead>Trong romaji, phụ âm phía sau được viết gấp đôi: ベッド là “beddo”. Riêng “ch” thì thêm chữ t: マッチ là “matchi”.</Lead>
        <div className="space-y-4">{STOP_WORDS.map(item => <BeatWord key={item.word} item={item} accent="ッ" />)}</div>
        <Note>Nhìn cỡ chữ để phân biệt. ツ to là chữ “tsu” bình thường, ッ nhỏ mới là âm ngắt.</Note>
      </Block>
      <Block title="Có khựng và không khựng"><PairList pairs={STOP_PAIRS} accent="っ" /></Block>
      <ListenQuiz pairs={STOP_PAIRS} />
    </>
  );
}

function ComboRule() {
  return (
    <>
      <Lead>
        Lấy một chữ thuộc cột i (キ シ チ ニ ヒ ミ リ…) ghép với ャ ュ ョ viết nhỏ. Bỏ âm “i” đi rồi đọc liền: キ + ャ thành “kya”, chỉ một nhịp.
      </Lead>
      <Block title="Một ô là một nhịp">
        <div className="space-y-4">{COMBO_WORDS.map(item => <BeatWord key={item.word} item={item} accent="ャュョ" />)}</div>
        <Note>シ, チ và ジ không có chữ y trong romaji: シャ là “sha”, チャ là “cha”, ジャ là “ja”.</Note>
      </Block>
      <Block title="Chữ to và chữ nhỏ khác nhau thế nào">
        <Lead>Chữ ya, yu, yo viết to thì đọc rời thành hai nhịp. Viết nhỏ thì đọc gộp thành một nhịp.</Lead>
        <PairList pairs={COMBO_PAIRS} accent="ゃゅょ" />
      </Block>
      <ListenQuiz pairs={COMBO_PAIRS} />
    </>
  );
}

function NRule() {
  return (
    <>
      <Lead>ン (ん) là chữ duy nhất không kèm nguyên âm, và nó chiếm trọn một nhịp. Âm của nó đổi theo chữ đứng sau cho thuận miệng.</Lead>
      <Block title="Ba cách đọc">
        <div className="space-y-5">
          {N_CASES.map(c => (
            <div key={c.when} className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-2">
              <p className="text-sm sm:pt-2">{c.when}: đọc như <b className="text-orange-600 dark:text-orange-400">{c.sound}</b></p>
              <BeatWord item={c.example} accent="ん" />
            </div>
          ))}
        </div>
        <Note>Không cần học thuộc. Bạn cứ đọc nhanh cả từ, miệng sẽ tự chuyển sang âm đúng.</Note>
      </Block>
      <Block title="Đừng nối ん vào nguyên âm phía sau">
        <Lead>きんえん đọc là ki, n, e, n: bốn nhịp rời. Nếu nối thành “ki-nen” thì người nghe hiểu sang từ khác.</Lead>
        <PairList pairs={N_PAIRS} accent="ん" />
      </Block>
      <ListenQuiz pairs={N_PAIRS} />
    </>
  );
}

function LoanRule() {
  return (
    <>
      <Lead>
        Tiếng Nhật gốc không có “fa”, “ti” hay “we”. Để ghi từ nước ngoài, người Nhật ghép một chữ với nguyên âm viết nhỏ ァ ィ ェ ォ: lấy phụ âm của chữ to, nguyên âm của chữ nhỏ.
      </Lead>
      {LOAN_SETS.map(set => (
        <Block key={set.small} title={set.small}>
          <div className="flex flex-wrap gap-2">
            {set.items.map(([char, romaji]) => (
              <button key={char} type="button" onClick={() => playSound.pronounce(char, 0.8)} className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer">
                <span lang="ja" className="block text-2xl font-bold">{char}</span>
                <span className="block text-xs font-mono text-zinc-500 dark:text-zinc-400">{romaji}</span>
              </button>
            ))}
          </div>
          <BeatWord item={set.example} accent="ァィェォ" />
        </Block>
      ))}
    </>
  );
}

function LookalikeRule() {
  const [script, setScript] = useState<'hira' | 'kata'>('hira');
  return (
    <>
      <Lead>Đây là các chữ ai học cũng nhầm. Bạn nhìn chúng cạnh nhau và chỉ nhớ đúng một điểm khác.</Lead>
      <ScriptSwitch value={script} onChange={setScript} />
      {(script === 'hira' ? LOOKALIKES_HIRA : LOOKALIKES_KATA).map(group => (
        <section key={group.trick} className="space-y-3 pt-6 border-t border-zinc-200/70 dark:border-zinc-800">
          <div className={`grid gap-3 grid-cols-2 ${group.chars.length > 2 ? 'lg:grid-cols-4' : ''}`}>
            {group.chars.map(([char, romaji, tip]) => (
              <button key={char} type="button" onClick={() => playSound.pronounce(char, 0.8)} className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-100 dark:hover:bg-zinc-700 text-center transition-colors cursor-pointer">
                <span lang="ja" className="block text-6xl font-medium leading-tight text-orange-600 dark:text-orange-400">{char}</span>
                <span className="block font-mono font-bold text-sm mt-1">{romaji}</span>
                <span className="block text-sm text-zinc-600 dark:text-zinc-300 mt-1 leading-snug">{tip}</span>
              </button>
            ))}
          </div>
          <p className="text-sm font-semibold leading-relaxed max-w-[65ch]">{group.trick}</p>
        </section>
      ))}
    </>
  );
}

function ReadRule() {
  const [script, setScript] = useState<'hira' | 'kata'>('hira');
  const [opened, setOpened] = useState<string[]>([]);
  const open = (word: string) => {
    if (!opened.includes(word)) setOpened([...opened, word]);
    playSound.pronounce(word, 0.75);
  };

  return (
    <>
      <Lead>Ráp hết các quy tắc lại bằng những từ gặp ngoài đời. Bạn đọc to trước, rồi chạm vào thẻ để nghe và xem nghĩa.</Lead>
      <ScriptSwitch value={script} onChange={setScript} />
      {(script === 'hira' ? REAL_WORDS_HIRA : REAL_WORDS_KATA).map(group => (
        <Block key={group.place} title={group.place}>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {group.words.map(item => {
              const isOpen = opened.includes(item.word);
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => open(item.word)}
                  className={`p-4 rounded-2xl border-2 text-left min-h-24 transition-colors cursor-pointer ${
                    isOpen ? 'border-orange-500 bg-orange-500/5' : 'border-zinc-200 dark:border-zinc-700 hover:border-orange-300'
                  }`}
                >
                  <span lang="ja" className="block text-xl font-bold">{item.word}</span>
                  {isOpen ? (
                    <span className="block text-sm mt-1.5"><b>{item.meaning}</b><span className="text-zinc-500 dark:text-zinc-400"> · {item.romaji}</span></span>
                  ) : (
                    <span className="block text-sm mt-1.5 text-zinc-500 dark:text-zinc-400">Chạm để mở</span>
                  )}
                </button>
              );
            })}
          </div>
        </Block>
      ))}
      {opened.length > 0 && (
        <button type="button" onClick={() => { setOpened([]); playSound.click(); }} className="py-2 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
          Úp lại hết để đọc lần nữa
        </button>
      )}
    </>
  );
}

const CONTENT: Record<RuleId, () => ReactNode> = {
  beat: BeatRule,
  marks: MarksRule,
  long: LongRule,
  stop: StopRule,
  combo: ComboRule,
  n: NRule,
  sounds: SoundsRule,
  special: SpecialRule,
  pitch: PitchRule,
  loan: LoanRule,
  lookalike: LookalikeRule,
  read: ReadRule,
};

export default function RulesSection({ ruleId, onSelectRule }: RulesSectionProps) {
  const index = RULES.findIndex(r => r.id === ruleId);
  const rule = RULES[index];
  const nextRule = RULES[index + 1];
  const Content = CONTENT[rule.id];

  const select = (id: RuleId) => {
    onSelectRule(id);
    window.scrollTo(0, 0);
    playSound.click();
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 lg:grid-cols-6 gap-2">
        {RULES.map(r => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === ruleId}
            onClick={() => select(r.id)}
            className={`px-1 py-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
              r.id === ruleId
                ? 'bg-indigo-600 border-indigo-600 text-white'
                : 'bg-white dark:bg-zinc-900 border-zinc-200/60 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            <span lang="ja" className="block h-7 text-lg font-bold leading-7 whitespace-nowrap">{r.sign}</span>
            <span className="block text-[11px] font-semibold leading-tight mt-0.5">{r.title}</span>
          </button>
        ))}
      </div>

      <article key={rule.id} className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-2xl p-4 sm:p-6 space-y-6">
        <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-50">{rule.title}</h2>
        <Content />
        {nextRule && (
          <div className="pt-4 border-t border-zinc-200/70 dark:border-zinc-800 flex justify-end">
            <button type="button" onClick={() => select(nextRule.id)} className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer">
              Bài tiếp: {nextRule.title}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
