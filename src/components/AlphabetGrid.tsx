import React, { useState, useRef, useEffect } from 'react';
import { Character, UserProgress } from '../types';
import { HIRAGANA_DATA, KATAKANA_DATA, KANJI_DATA } from '../data/japaneseData';
import { playSound } from '../utils/audio';
import { Search, Volume2, PenTool, CheckCircle, X, RotateCcw, AlertCircle, Apple, Flame, Milestone, HelpCircle } from 'lucide-react';

interface AlphabetGridProps {
  progress: UserProgress;
  onMarkLearned: (charId: string) => void;
}

export default function AlphabetGrid({ progress, onMarkLearned }: AlphabetGridProps) {
  const [activeTab, setActiveTab] = useState<'hiragana' | 'katakana' | 'kanji'>('hiragana');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRow, setSelectedRow] = useState<string>('All');
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);

  // Drawing Canvas refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [canvasColor, setCanvasColor] = useState('#6366f1'); // Default Indigo
  const [audioSpeed, setAudioSpeed] = useState<number>(0.8);

  const getCharacters = () => {
    switch (activeTab) {
      case 'hiragana': return HIRAGANA_DATA;
      case 'katakana': return KATAKANA_DATA;
      case 'kanji': return KANJI_DATA;
    }
  };

  const characters = getCharacters();

  // Get unique rows/categories for filtering
  const categories = ['All', ...Array.from(new Set(characters.map(c => c.category)))];

  // Filter list
  const filteredChars = characters.filter(c => {
    const matchesSearch = c.romaji.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.char.includes(searchQuery) ||
                          c.example.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.example.word.toLowerCase().includes(searchQuery.toLowerCase());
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

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    ctx.beginPath();
    ctx.strokeStyle = canvasColor;
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Prevent scrolling on mobile while writing
    if (e.cancelable) {
      e.preventDefault();
    }

    const rect = canvas.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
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

  // Helper to render dynamic vector icons or visual tags
  const renderVisualMnemonicSymbol = (concept: string) => {
    return (
      <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-zinc-950 flex items-center justify-center border border-indigo-100 dark:border-zinc-800 text-indigo-500">
        <PenTool className="w-6 h-6" />
      </div>
    );
  };

  return (
    <div id="alphabet-grid-container" className="space-y-6">
      {/* Category Tabs */}
      <div className="flex bg-zinc-100 dark:bg-zinc-950 p-1 rounded-xl w-full max-w-md mx-auto">
        <button
          type="button"
          onClick={() => { setActiveTab('hiragana'); setSelectedRow('All'); playSound.click(); }}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'hiragana'
              ? 'bg-white dark:bg-zinc-800 text-pink-600 dark:text-pink-400 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          Hiragana
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab('katakana'); setSelectedRow('All'); playSound.click(); }}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'katakana'
              ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          Katakana
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab('kanji'); setSelectedRow('All'); playSound.click(); }}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'kanji'
              ? 'bg-white dark:bg-zinc-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          Chữ Kanji
        </button>
      </div>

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
              {cat === 'All' ? 'Tất cả nhóm' : cat.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Characters List Grid */}
      <div id="character-list-grid" className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {filteredChars.map((char) => {
          const isLearned = progress.learnedCharacters.includes(char.id);

          return (
            <div
              key={char.id}
              onClick={() => { setSelectedChar(char); playSound.click(); playSound.pronounce(char.char); }}
              className={`relative overflow-hidden group cursor-pointer bg-white dark:bg-zinc-900 border rounded-2xl p-4 flex flex-col items-center justify-center transition-all duration-200 ${
                isLearned
                  ? 'border-emerald-100 dark:border-emerald-950/40 hover:shadow-emerald-50 dark:hover:shadow-none'
                  : 'border-zinc-200/60 dark:border-zinc-800/80 hover:border-zinc-300 hover:shadow-sm dark:hover:border-zinc-700'
              }`}
            >
              {/* Mark Learned indicator */}
              {isLearned && (
                <div className="absolute top-1.5 right-1.5 text-emerald-500">
                  <CheckCircle className="w-4 h-4 fill-emerald-50 dark:fill-zinc-900" />
                </div>
              )}

              {/* Huge character letter */}
              <span className={`text-4xl font-extrabold tracking-tight mt-1 group-hover:scale-110 transition-transform ${
                activeTab === 'hiragana' ? 'text-pink-600 dark:text-pink-400' :
                activeTab === 'katakana' ? 'text-orange-600 dark:text-orange-400' :
                'text-emerald-600 dark:text-emerald-400'
              }`}>
                {char.char}
              </span>

              {/* Romaji */}
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mt-2">
                /{char.romaji}/
              </span>

              {/* Mnemonic Hint */}
              <span className="text-[9px] text-zinc-500 dark:text-zinc-400 mt-1 block text-center truncate w-full">
                {char.illustration.concept}
              </span>
            </div>
          );
        })}

        {filteredChars.length === 0 && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 space-y-2">
            <AlertCircle className="w-8 h-8 opacity-60" />
            <p className="text-xs">Không tìm thấy chữ cái phù hợp với từ khóa.</p>
          </div>
        )}
      </div>

      {/* Detailed Modal/Drawer */}
      {selectedChar && (
        <div id="character-detail-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-sm animate-fade-in">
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
                className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto">
              
              {/* Left Column: Visual illustration, mnemonics, audio */}
              <div className="space-y-6">
                <div className="flex items-center gap-6 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900">
                  <div className="text-center shrink-0">
                    <span className="text-7xl font-black block text-indigo-600 dark:text-indigo-400">{selectedChar.char}</span>
                    <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500 block uppercase mt-2">Romaji: {selectedChar.romaji}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => playSound.pronounce(selectedChar.char, audioSpeed)}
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

                {/* Mnemonic Explanation */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Phương Pháp Gợi Nhớ (Mnemonic)</h4>
                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Apple className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Hình ảnh dễ mường tượng</span>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">{selectedChar.illustration.concept}</span>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed italic">
                      "{selectedChar.mnemonic}"
                    </p>
                  </div>
                </div>

                {/* Example word */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Ví dụ minh họa</h4>
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-zinc-800 dark:text-zinc-200">{selectedChar.example.word}</span>
                      <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium block">/{selectedChar.example.romaji}/ ({selectedChar.example.kana})</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{selectedChar.example.meaning}</span>
                      <span className="text-[10px] text-zinc-400 block mt-0.5">Ý nghĩa từ vựng</span>
                    </div>
                  </div>
                </div>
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
                    <span className="text-[160px] font-black font-sans leading-none">{selectedChar.char}</span>
                  </div>

                  {/* HTML5 Canvas */}
                  <canvas
                    ref={canvasRef}
                    width={320}
                    height={320}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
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
              <span className="text-[10px] text-zinc-400 dark:text-zinc-500">Mẹo: Viết xong hãy đánh dấu đã học để nhận 10 XP nhé!</span>
              
              <button
                type="button"
                onClick={() => {
                  onMarkLearned(selectedChar.id);
                  setSelectedChar(null);
                }}
                disabled={progress.learnedCharacters.includes(selectedChar.id)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer ${
                  progress.learnedCharacters.includes(selectedChar.id)
                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-200 dark:border-emerald-950 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/10'
                }`}
              >
                <CheckCircle className="w-4 h-4" />
                {progress.learnedCharacters.includes(selectedChar.id) ? 'Đã hoàn thành bài học' : 'Đã hiểu & Đánh dấu Đã Học (+10 XP)'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
