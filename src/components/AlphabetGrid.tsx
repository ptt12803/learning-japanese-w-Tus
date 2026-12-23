import React, { useState, useRef, useEffect } from 'react';
import { Character } from '../types';
import { HIRAGANA_DATA, HIRAGANA_GROUPS } from '../data/hiraganaData';
import { KANJI_DATA, KANJI_SECTIONS } from '../data/kanjiData';
import { KATAKANA_DATA, KATAKANA_GROUPS } from '../data/katakanaData';
import { RuleId } from '../data/rulesData';
import { playSound } from '../utils/audio';
import { Search, Volume2, CheckCircle, X, RotateCcw, AlertCircle, ArrowRight } from 'lucide-react';

interface AlphabetGridProps {
  learned: string[];
  onToggleLearned: (charId: string) => void;
  onOpenRule: (id: RuleId) => void;
}

type Script = Character['type'];

interface Section {
  group: string;
  intro: string;
  layout: 'vowel' | 'combo' | 'kanji'; // vowel: xếp theo cột a-i-u-e-o
  rule?: RuleId;
  ruleLabel?: string;
}

const kanaSections = (g: { base: string; marks: string; combo: string }, baseIntro: string, small: string): Section[] => [
  { group: g.base, layout: 'vowel', intro: baseIntro, rule: 'lookalike', ruleLabel: 'Các chữ dễ nhầm' },
  { group: g.marks, layout: 'vowel', intro: 'Không phải chữ mới. Vẫn là chữ ở bảng gốc, thêm hai chấm (tenten) hoặc vòng tròn (maru).', rule: 'marks', ruleLabel: 'Quy tắc tenten' },
  { group: g.combo, layout: 'combo', intro: `Chữ thuộc cột i đi với ${small} viết nhỏ, đọc liền một nhịp.`, rule: 'combo', ruleLabel: 'Quy tắc âm ghép' },
];

// Mỗi bảng chữ: dữ liệu, lời dẫn, các phần, và màu chữ
const SCRIPTS: Record<Script, { label: string; data: Character[]; lead: string; sections: Section[]; text: string; hover: string }> = {
  hiragana: {
    label: 'Hiragana',
    data: HIRAGANA_DATA,
    lead: 'Học bảng này đầu tiên. Từ gốc Nhật và mọi trợ từ, đuôi động từ đều viết bằng Hiragana.',
    sections: kanaSections(HIRAGANA_GROUPS, 'Mỗi hàng ngang đọc theo a, i, u, e, o. Học từng hàng 5 chữ, thuộc rồi mới sang hàng sau.', 'ゃ ゅ ょ'),
    text: 'text-pink-600 dark:text-pink-400',
    hover: 'hover:border-pink-300 dark:hover:border-pink-800',
  },
  katakana: {
    label: 'Katakana',
    data: KATAKANA_DATA,
    lead: 'Cùng cách đọc với Hiragana, chỉ khác mặt chữ. Dùng cho từ mượn nước ngoài: cà phê, taxi, tên của bạn.',
    sections: [
      ...kanaSections(KATAKANA_GROUPS, 'Âm giống hệt Hiragana. Học theo hàng, đối chiếu với chữ Hiragana cùng âm.', 'ャ ュ ョ'),
      { group: KATAKANA_GROUPS.loan, layout: 'combo', intro: 'Cách ghép để ghi âm nước ngoài mà tiếng Nhật gốc không có.', rule: 'loan', ruleLabel: 'Quy tắc âm ngoại lai' },
    ],
    text: 'text-orange-600 dark:text-orange-400',
    hover: 'hover:border-orange-300 dark:hover:border-orange-800',
  },
  kanji: {
    label: 'Kanji',
    data: KANJI_DATA,
    lead: `${KANJI_DATA.length} chữ hay gặp ở trình độ N5, kèm âm Hán Việt. Học theo nhóm nghĩa, mỗi ngày vài chữ là đủ.`,
    sections: KANJI_SECTIONS.map(s => ({ ...s, layout: 'kanji' as const })),
    text: 'text-emerald-600 dark:text-emerald-400',
    hover: 'hover:border-emerald-300 dark:hover:border-emerald-800',
  },
};

const GRID: Record<Section['layout'], string> = {
  vowel: 'grid-cols-5',
  combo: 'grid-cols-3 lg:grid-cols-6',
  kanji: 'grid-cols-3 sm:grid-cols-4 xl:grid-cols-6',
};

// Đặt chữ vào đúng cột a-i-u-e-o, nhờ vậy hàng ya và wa có ô trống đúng chỗ
const vowelColumn = (c: Character) => (c.romaji === 'n' ? 1 : 'aiueo'.indexOf(c.romaji.slice(-1)) + 1);

export default function AlphabetGrid({ learned, onToggleLearned, onOpenRule }: AlphabetGridProps) {
  const [activeTab, setActiveTab] = useState<Script>('hiragana');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRow, setSelectedRow] = useState<string>('All');
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);

  // Drawing Canvas refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [canvasColor, setCanvasColor] = useState('#6366f1'); // Default Indigo
  const [audioSpeed, setAudioSpeed] = useState<number>(0.8);

  const script = SCRIPTS[activeTab];
  const characters = script.data;

  // Get unique rows/categories for filtering
  const categories = ['All', ...Array.from(new Set(characters.map(c => c.category)))];

  // Filter list
  const query = searchQuery.trim().toLowerCase();
  const filteredChars = characters.filter(c => {
    const matchesSearch = c.romaji.toLowerCase().includes(query) ||
                          c.char.includes(query) ||
                          (c.example?.meaning.toLowerCase().includes(query) ?? false) ||
                          (c.example?.word.toLowerCase().includes(query) ?? false) ||
                          (c.hanviet?.toLowerCase().includes(query) ?? false) ||
                          (c.meaning?.toLowerCase().includes(query) ?? false);
    const matchesRow = selectedRow === 'All' || c.category === selectedRow;
    return matchesSearch && matchesRow;
  });

  // Canvas drawing handlers
  useEffect(() => {
    if (selectedChar && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 6;
        clearCanvas();
      }
    }
  }, [selectedChar]);

  // Vị trí bút trên khung vẽ. Trên iPhone khung bị thu nhỏ nên phải nhân lại tỉ lệ, nếu không nét sẽ lệch.
  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  // Pointer dùng chung cho chuột, ngón tay và Apple Pencil
  const startDrawing = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    setIsDrawing(true);
    ctx.beginPath();
    ctx.strokeStyle = canvasColor;
    ctx.moveTo(x, y);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const ctx = e.currentTarget.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const openChar = (char: Character) => {
    setSelectedChar(char);
    playSound.click();
    playSound.pronounce(char.say ?? char.char);
  };

  // Một ô trong bảng chữ
  const renderTile = (char: Character, column?: number) => {
    const isLearned = learned.includes(char.id);
    const isBase = char.category === HIRAGANA_GROUPS.base;
    return (
      <button
        key={char.id}
        type="button"
        onClick={() => openChar(char)}
        style={column ? { gridColumnStart: column } : undefined}
        aria-label={`${char.char}, ${char.hanviet ? `Hán Việt là ${char.hanviet}, nghĩa là ${char.meaning}` : `đọc là ${char.romaji}`}${isLearned ? ', đã thuộc' : ''}`}
        className={`relative cursor-pointer bg-white dark:bg-zinc-900 border rounded-2xl px-1 py-3 sm:p-4 flex flex-col items-center transition-colors min-w-0 ${
          isLearned ? 'border-emerald-300 dark:border-emerald-800' : `border-zinc-200/60 dark:border-zinc-800/80 ${script.hover}`
        }`}
      >
        {isLearned && <CheckCircle className="absolute top-1 right-1 w-3.5 h-3.5 text-emerald-500" />}
        <span lang="ja" className={`text-3xl sm:text-4xl font-extrabold whitespace-nowrap ${script.text}`}>{char.char}</span>
        <span className={`text-xs font-bold text-zinc-600 dark:text-zinc-300 mt-1 ${char.hanviet ? '' : 'font-mono'}`}>{char.hanviet ?? char.romaji}</span>
        {char.meaning && <span className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 text-center leading-snug">{char.meaning}</span>}
        {isBase && (
          <span className="hidden sm:block text-[11px] text-zinc-500 dark:text-zinc-400 mt-1.5 text-center leading-snug">
            {/\p{Extended_Pictographic}/u.test(char.illustration.symbol) && `${char.illustration.symbol} `}{char.illustration.concept}
          </span>
        )}
      </button>
    );
  };

  return (
    <div id="alphabet-grid-container" className="space-y-6">
      {/* Category Tabs */}
      <div className="flex bg-zinc-100 dark:bg-zinc-950 p-1 rounded-xl w-full max-w-md mx-auto">
        {(Object.keys(SCRIPTS) as Script[]).map(id => (
          <button
            key={id}
            type="button"
            aria-pressed={activeTab === id}
            onClick={() => { setActiveTab(id); setSelectedRow('All'); playSound.click(); }}
            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === id
                ? `bg-white dark:bg-zinc-800 shadow-sm ${SCRIPTS[id].text}`
                : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
            }`}
          >
            {SCRIPTS[id].label}
          </button>
        ))}
      </div>
      <p className="text-center text-sm text-zinc-600 dark:text-zinc-400 max-w-[60ch] mx-auto">{script.lead}</p>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
          <input
            id="char-search-input"
            type="text"
            placeholder="Tìm chữ, cách đọc, nghĩa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-zinc-400"
          />
        </div>

        {/* Row Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => { setSelectedRow(cat); playSound.click(); }}
              className={`px-3 py-1.5 text-[11px] font-bold rounded-full whitespace-nowrap border transition-all cursor-pointer ${
                selectedRow === cat
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              {cat === 'All' ? 'Tất cả nhóm' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bảng chữ, chia theo từng phần */}
      <div className="space-y-10">
        {script.sections.map(section => {
          const chars = filteredChars.filter(c => c.category === section.group);
          if (chars.length === 0) return null;
          return (
            <section key={section.group} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-zinc-800 dark:text-zinc-100">{section.group}</h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5 max-w-[60ch]">{section.intro}</p>
                </div>
                {section.rule && (
                  <button
                    type="button"
                    onClick={() => onOpenRule(section.rule!)}
                    className="shrink-0 self-start sm:self-auto inline-flex items-center gap-1 py-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    {section.ruleLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className={`grid gap-2 sm:gap-3 ${GRID[section.layout]}`}>
                {chars.map(c => renderTile(c, section.layout === 'vowel' && !query ? vowelColumn(c) : undefined))}
              </div>
            </section>
          );
        })}

        {filteredChars.length === 0 && (
          <div className="py-12 flex flex-col items-center justify-center text-zinc-500 space-y-2">
            <AlertCircle className="w-8 h-8 opacity-60" />
            <p className="text-sm">Không tìm thấy chữ nào khớp. Thử gõ cách đọc (ka) hoặc nghĩa (nước).</p>
          </div>
        )}
      </div>

      {/* Detailed Modal/Drawer */}
      {selectedChar && (
        <div id="character-detail-modal" onClick={(e) => { if (e.target === e.currentTarget) setSelectedChar(null); }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col relative animate-scale-up">
            
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{selectedChar.category}</span>
                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-100 mt-0.5">Chi tiết chữ: {selectedChar.char}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedChar(null)}
                aria-label="Đóng"
                className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Visual illustration, mnemonics, audio */}
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-6 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900">
                  <div className="text-center shrink-0">
                    <span className="text-7xl font-black block whitespace-nowrap text-indigo-600 dark:text-indigo-400">{selectedChar.char}</span>
                    <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500 block uppercase mt-2">Romaji: {selectedChar.romaji}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => playSound.pronounce(selectedChar.say ?? selectedChar.char, audioSpeed)}
                        className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all shadow-md hover:shadow-indigo-500/20 flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        Nghe phát âm chuẩn
                      </button>
                    </div>

                    {/* Audio Speed buttons */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase">Tốc độ:</span>
                      <button
                        type="button"
                        onClick={() => setAudioSpeed(0.8)}
                        className={`px-2 py-0.5 text-[9px] font-bold rounded-md ${audioSpeed === 0.8 ? 'bg-indigo-500/10 text-indigo-600' : 'text-zinc-400'}`}
                      >
                        Chuẩn
                      </button>
                      <button
                        type="button"
                        onClick={() => setAudioSpeed(0.4)}
                        className={`px-2 py-0.5 text-[9px] font-bold rounded-md ${audioSpeed === 0.4 ? 'bg-indigo-500/10 text-indigo-600' : 'text-zinc-400'}`}
                      >
                        Chậm (0.5x)
                      </button>
                    </div>
                  </div>
                </div>

                {selectedChar.hanviet && (
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                    <dt className="text-zinc-500 dark:text-zinc-400">Hán Việt</dt><dd className="font-bold">{selectedChar.hanviet}</dd>
                    <dt className="text-zinc-500 dark:text-zinc-400">Nghĩa</dt><dd className="font-bold">{selectedChar.meaning}</dd>
                    {selectedChar.kun && <><dt className="text-zinc-500 dark:text-zinc-400">Âm Nhật (kun)</dt><dd lang="ja" className="font-bold">{selectedChar.kun}</dd></>}
                    {selectedChar.on && <><dt className="text-zinc-500 dark:text-zinc-400">Âm Hán (on)</dt><dd lang="ja" className="font-bold">{selectedChar.on}</dd></>}
                  </dl>
                )}

                {/* Mnemonic Explanation */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Phương Pháp Gợi Nhớ (Mnemonic)</h4>
                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl space-y-3">
                    <div className="flex items-center gap-3">
                      <div lang="ja" className="min-w-14 h-14 px-2 shrink-0 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center text-3xl font-black whitespace-nowrap">
                        {selectedChar.illustration.symbol}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Hình ảnh dễ mường tượng</span>
                        <span className="text-sm text-zinc-600 dark:text-zinc-300 block">{selectedChar.illustration.concept}</span>
                      </div>
                    </div>
                    <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                      {selectedChar.mnemonic}
                    </p>
                  </div>
                </div>

                {/* Example word */}
                {selectedChar.example && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Ví dụ minh họa</h4>
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900 rounded-2xl flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => playSound.pronounce(selectedChar.example!.kana, audioSpeed)}
                        aria-label={`Nghe từ ${selectedChar.example.word}`}
                        className="p-2.5 shrink-0 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 rounded-xl transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <div className="min-w-0">
                        <span lang="ja" className="text-lg font-bold text-zinc-800 dark:text-zinc-200">{selectedChar.example.word}</span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium block">
                          {selectedChar.example.romaji}
                          {selectedChar.example.kana !== selectedChar.example.word && ` (${selectedChar.example.kana})`}
                        </span>
                      </div>
                      <span className="ml-auto text-right text-sm font-bold text-emerald-600 dark:text-emerald-400">{selectedChar.example.meaning}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Practice Writing Canvas */}
              <div className="space-y-6 md:border-l md:border-zinc-100 md:dark:border-zinc-800 md:pl-8">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Tập Viết Chữ Cái (Stroke Drawing)</h4>
                  <p className="text-[11px] text-zinc-500">Dùng chuột hoặc ngón tay để vẽ đè lên chữ mờ dưới đây nhé!</p>
                </div>

                {/* Canvas Drawing Board */}
                <div className="relative border border-zinc-100 dark:border-zinc-800 rounded-2xl bg-zinc-50 dark:bg-zinc-950/80 aspect-square max-w-[320px] mx-auto overflow-hidden shadow-inner">
                  
                  {/* Guideline character behind canvas */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15 select-none">
                    <span lang="ja" className={`${selectedChar.char.length > 1 ? 'text-[120px] tracking-tighter' : 'text-[220px]'} font-medium font-sans leading-none whitespace-nowrap`}>{selectedChar.char}</span>
                  </div>

                  {/* HTML5 Canvas */}
                  <canvas
                    ref={canvasRef}
                    width={320}
                    height={320}
                    onPointerDown={startDrawing}
                    onPointerMove={draw}
                    onPointerUp={stopDrawing}
                    onPointerLeave={stopDrawing}
                    onPointerCancel={stopDrawing}
                    className="absolute inset-0 w-full h-full cursor-crosshair z-10 touch-none"
                  />
                </div>

                {/* Canvas Tools */}
                <div className="flex items-center justify-between gap-3 max-w-[320px] mx-auto">
                  {/* Colors palette */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => { setCanvasColor('#6366f1'); playSound.click(); }}
                      className={`w-5 h-5 rounded-full bg-indigo-500 border-2 ${canvasColor === '#6366f1' ? 'border-zinc-800 dark:border-zinc-200 scale-110' : 'border-transparent'}`}
                    />
                    <button
                      type="button"
                      onClick={() => { setCanvasColor('#ec4899'); playSound.click(); }}
                      className={`w-5 h-5 rounded-full bg-pink-500 border-2 ${canvasColor === '#ec4899' ? 'border-zinc-800 dark:border-zinc-200 scale-110' : 'border-transparent'}`}
                    />
                    <button
                      type="button"
                      onClick={() => { setCanvasColor('#10b981'); playSound.click(); }}
                      className={`w-5 h-5 rounded-full bg-emerald-500 border-2 ${canvasColor === '#10b981' ? 'border-zinc-800 dark:border-zinc-200 scale-110' : 'border-transparent'}`}
                    />
                    <button
                      type="button"
                      onClick={() => { setCanvasColor('#171717'); playSound.click(); }}
                      className={`w-5 h-5 rounded-full bg-zinc-900 border-2 ${canvasColor === '#171717' ? 'border-zinc-800 dark:border-zinc-200 scale-110' : 'border-transparent'}`}
                    />
                  </div>

                  {/* Reset Canvas */}
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="p-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded-lg flex items-center gap-1 text-[10px] font-bold transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Xóa nét vẽ
                  </button>
                </div>
              </div>
            </div>

            {/* Footer containing Mark Learned action */}
            <div className="flex items-center justify-between p-5 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20">
              <button
                type="button"
                onClick={() => {
                  onToggleLearned(selectedChar.id);
                  setSelectedChar(null);
                }}
                className={`ml-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                  learned.includes(selectedChar.id)
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/10'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                {learned.includes(selectedChar.id) ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
