import { useState, useEffect } from 'react';
import { Character } from '../types';
import { HIRAGANA_DATA, HIRAGANA_GROUPS } from '../data/hiraganaData';
import { KANJI_DATA } from '../data/kanjiData';
import { KATAKANA_DATA, KATAKANA_GROUPS } from '../data/katakanaData';
import { playSound } from '../utils/audio';
import { Volume2, Trophy, ArrowRight, RefreshCw, Eye, Sparkles, HelpCircle, Flame, CheckCircle2, Heart } from 'lucide-react';

type GameMode = 'idle' | 'flashcards' | 'listening' | 'speedmatch';

// Bộ chữ để chơi. Bỏ các chữ quá hiếm (không có từ ví dụ).
const POOLS: Record<string, { label: string; chars: Character[] }> = {
  mix: { label: 'Trộn', chars: [...HIRAGANA_DATA, ...KATAKANA_DATA, ...KANJI_DATA] },
  hiraBase: { label: 'Hiragana gốc', chars: HIRAGANA_DATA.filter(c => c.category === HIRAGANA_GROUPS.base) },
  hiraMore: { label: 'Hiragana biến âm, âm ghép', chars: HIRAGANA_DATA.filter(c => c.category !== HIRAGANA_GROUPS.base) },
  kataBase: { label: 'Katakana gốc', chars: KATAKANA_DATA.filter(c => c.category === KATAKANA_GROUPS.base) },
  kataMore: { label: 'Katakana biến âm, âm ghép', chars: KATAKANA_DATA.filter(c => c.category !== KATAKANA_GROUPS.base) },
  kanji: { label: 'Kanji', chars: KANJI_DATA },
};

// Hai chữ đọc giống nhau (か và カ, 日 và 火) không được ra cùng một ván, nếu không sẽ có hai đáp án đúng
const soundOf = (c: Character) => c.romaji;

const pickDistinct = (chars: Character[], count: number, exclude: string[] = []) => {
  const used = new Set(exclude);
  const picked: Character[] = [];
  for (const c of [...chars].sort(() => Math.random() - 0.5)) {
    if (picked.length === count) break;
    if (used.has(soundOf(c))) continue;
    used.add(soundOf(c));
    picked.push(c);
  }
  return picked;
};

export default function InteractiveGame() {
  const [activeMode, setActiveMode] = useState<GameMode>('idle');

  // Bộ chữ đang chọn
  const [poolId, setPoolId] = useState('hiraBase');
  const allChars = POOLS[poolId].chars.filter(c => c.example);

  // --- GAME 1: FLASHCARDS STATES ---
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flashcardPool, setFlashcardPool] = useState<Character[]>([]);

  // --- GAME 2: LISTENING STATES ---
  const [listeningPool, setListeningPool] = useState<Character[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<Character | null>(null);
  const [options, setOptions] = useState<Character[]>([]);
  const [answeredId, setAnsweredId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(1);
  const [totalQuestions] = useState(5);

  // --- GAME 3: SPEED MATCH STATES ---
  const [matchCards, setMatchCards] = useState<{ id: string; type: 'char' | 'romaji'; value: string; originalId: string; isMatched: boolean }[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [matchTimer, setMatchTimer] = useState(0);
  const [isMatchFinished, setIsMatchFinished] = useState(false);

  // Start Flashcards Mode
  const startFlashcards = () => {
    const shuffled = pickDistinct(allChars, 8);
    setFlashcardPool(shuffled);
    setFlashcardIndex(0);
    setIsFlipped(false);
    setActiveMode('flashcards');
    playSound.click();
  };

  // Start Listening Quiz Mode
  const startListening = () => {
    const shuffled = pickDistinct(allChars, 5);
    setListeningPool(shuffled);
    setScore(0);
    setQuestionCount(1);
    setAnsweredId(null);
    setIsCorrect(null);
    setActiveMode('listening');
    playSound.click();
  };

  // Set up a single listening question
  useEffect(() => {
    if (activeMode === 'listening' && listeningPool.length >= 4) {
      const target = listeningPool[questionCount - 1] || listeningPool[Math.floor(Math.random() * listeningPool.length)];
      setCurrentQuestion(target);
      
      // Select 3 incorrect options from the general pool
      const incorrects = pickDistinct(allChars.filter(c => c.type === target.type), 3, [soundOf(target)]);
      
      // Merge and shuffle options
      const mergedOptions = [target, ...incorrects].sort(() => Math.random() - 0.5);
      setOptions(mergedOptions);
      setAnsweredId(null);
      setIsCorrect(null);

      // Play the sound after a short delay
      setTimeout(() => {
        playSound.pronounce(target.say ?? target.char, 0.85);
      }, 300);
    }
  }, [activeMode, questionCount, listeningPool]);

  const handleListeningAnswer = (selected: Character) => {
    if (answeredId !== null) return; // Prevent double clicking
    setAnsweredId(selected.id);
    const isAnsCorrect = selected.id === currentQuestion?.id;
    setIsCorrect(isAnsCorrect);

    if (isAnsCorrect) {
      setScore(prev => prev + 1);
      playSound.success();
    } else {
      playSound.error();
    }
  };

  const nextListeningQuestion = () => {
    if (questionCount < totalQuestions) {
      setQuestionCount(prev => prev + 1);
      playSound.click();
    } else {
      // Completed the quiz!
      setActiveMode('idle');
      playSound.levelUp();
    }
  };

  // Start Speed Match Mode
  const startSpeedMatch = () => {
    // Pick 6 random characters
    const selected = pickDistinct(allChars, 6);
    
    // Create dual matching cards (Character card & Romaji card)
    const cards: any[] = [];
    selected.forEach(c => {
      cards.push({
        id: `char_${c.id}`,
        type: 'char',
        value: c.char,
        originalId: c.id,
        isMatched: false
      });
      cards.push({
        id: `romaji_${c.id}`,
        type: 'romaji',
        value: c.meaning ?? c.romaji, // Kanji thì ghép với nghĩa
        originalId: c.id,
        isMatched: false
      });
    });

    // Shuffle the matching deck
    setMatchCards(cards.sort(() => Math.random() - 0.5));
    setSelectedCards([]);
    setMatchTimer(0);
    setIsMatchFinished(false);
    setActiveMode('speedmatch');
    playSound.click();
  };

  // Matching game timer logic
  useEffect(() => {
    let interval: any = null;
    if (activeMode === 'speedmatch' && !isMatchFinished) {
      interval = setInterval(() => {
        setMatchTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeMode, isMatchFinished]);

  const handleCardClick = (index: number) => {
    const clickedCard = matchCards[index];
    if (clickedCard.isMatched || selectedCards.includes(index)) return;
    playSound.click();

    const newSelected = [...selectedCards, index];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      const card1 = matchCards[newSelected[0]];
      const card2 = matchCards[newSelected[1]];

      // Check for match (must have same original character ID and different type)
      if (card1.originalId === card2.originalId && card1.type !== card2.type) {
        // Matched successfully!
        setTimeout(() => {
          setMatchCards(prev => {
            const updated = [...prev];
            updated[newSelected[0]].isMatched = true;
            updated[newSelected[1]].isMatched = true;
            
            // Check if all matched
            const allMatched = updated.every(c => c.isMatched);
            if (allMatched) {
              setIsMatchFinished(true);
              playSound.levelUp();
            } else {
              playSound.success();
            }
            return updated;
          });
          setSelectedCards([]);
        }, 400);
      } else {
        // Mis-match
        setTimeout(() => {
          playSound.error();
          setSelectedCards([]);
        }, 800);
      }
    }
  };

  return (
    <div id="interactive-games-dashboard" className="space-y-6">
      {activeMode === 'idle' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-base font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              Khu trò chơi tương tác
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Luyện tập phản xạ nhanh, thính lực và trực giác qua các thử thách sinh động</p>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Chơi với bộ chữ</span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(POOLS).map(([id, pool]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={poolId === id}
                  onClick={() => { setPoolId(id); playSound.click(); }}
                  className={`px-3.5 py-2 text-xs font-bold rounded-full border transition-colors cursor-pointer ${
                    poolId === id
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300'
                  }`}
                >
                  {pool.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Flashcards */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center font-bold text-lg">
                  あ
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Trí nhớ Thẻ Lật (Flashcards)</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Học bằng hình ảnh mnemonics sinh động. Thích hợp cho những người có thói quen tư duy hình khối, liên tưởng cao.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={startFlashcards}
                className="mt-6 w-full py-2.5 bg-pink-50 hover:bg-pink-100/80 dark:bg-pink-950/20 dark:hover:bg-pink-950/40 text-pink-600 dark:text-pink-400 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Học qua thẻ lật
              </button>
            </div>

            {/* Listening game */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Thính Lực Nhạy Bén</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Nghe phát âm tự nhiên của chữ cái tiếng Nhật và đoán ký tự chính xác. Rèn luyện phản xạ đôi tai nhạy bén.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={startListening}
                className="mt-6 w-full py-2.5 bg-orange-50 hover:bg-orange-100/80 dark:bg-orange-950/20 dark:hover:bg-orange-950/40 text-orange-600 dark:text-orange-400 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Thử thách thính lực
              </button>
            </div>

            {/* Speedmatch game */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">Ghép Đôi Siêu Tốc</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    Ghép từng chữ với cách đọc (Kanji thì ghép với nghĩa), có tính thời gian.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={startSpeedMatch}
                className="mt-6 w-full py-2.5 bg-indigo-50 hover:bg-indigo-100/80 dark:bg-indigo-950/20 dark:hover:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Chơi ghép chữ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- GAME 1 SCREEN: FLASHCARDS --- */}
      {activeMode === 'flashcards' && flashcardPool.length > 0 && (
        <div className="max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">Bài học Thẻ Lật ({flashcardIndex + 1}/{flashcardPool.length})</span>
            <button
              type="button"
              onClick={() => { setActiveMode('idle'); playSound.click(); }}
              className="text-xs font-bold text-rose-500 hover:underline"
            >
              Thoát ra ngoài
            </button>
          </div>

          {/* Flashcard Component */}
          <div
            onClick={() => { setIsFlipped(!isFlipped); playSound.click(); if(!isFlipped) playSound.pronounce(flashcardPool[flashcardIndex].say ?? flashcardPool[flashcardIndex].char); }}
            className={`w-full aspect-[4/5] bg-white dark:bg-zinc-900 border rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform cursor-pointer flex flex-col justify-between items-center relative select-none ${
              isFlipped ? 'border-indigo-400 ring-2 ring-indigo-500/10' : 'border-zinc-200 dark:border-zinc-800'
            }`}
          >
            {!isFlipped ? (
              // Front Face
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 w-full">
                <span className="text-[100px] font-black leading-none whitespace-nowrap text-indigo-600 dark:text-indigo-400 block animate-pulse">
                  {flashcardPool[flashcardIndex].char}
                </span>
                <div className="text-zinc-400 dark:text-zinc-500 text-xs font-semibold uppercase flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  Nhấn vào thẻ để lật ngược
                </div>
              </div>
            ) : (
              // Back Face (Flipped)
              <div className="flex-1 flex flex-col justify-between w-full text-center p-2 animate-scale-up">
                <div className="space-y-1">
                  <span className="text-5xl font-black text-indigo-500">{flashcardPool[flashcardIndex].char}</span>
                  <span className="text-sm font-mono font-bold text-zinc-400 block">{flashcardPool[flashcardIndex].hanviet ? `${flashcardPool[flashcardIndex].hanviet} · ${flashcardPool[flashcardIndex].meaning} · ${flashcardPool[flashcardIndex].romaji}` : flashcardPool[flashcardIndex].romaji}</span>
                </div>

                <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 my-4 space-y-2 text-left">
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 block">💡 Hình ảnh liên tưởng:</span>
                  <p className="text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                    {flashcardPool[flashcardIndex].illustration.symbol} {flashcardPool[flashcardIndex].mnemonic}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs p-3 bg-zinc-50 dark:bg-zinc-950/40 rounded-xl">
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">Ví dụ: {flashcardPool[flashcardIndex].example?.word}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">{flashcardPool[flashcardIndex].example?.meaning}</span>
                </div>
              </div>
            )}
          </div>

          {/* Flashcard Navigation */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={flashcardIndex === 0}
              onClick={() => { setFlashcardIndex(prev => prev - 1); setIsFlipped(false); playSound.click(); }}
              className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 disabled:opacity-40 rounded-xl text-xs font-bold transition-all cursor-pointer"
            >
              Thẻ trước
            </button>

            <button
              type="button"
              onClick={() => {
                if (flashcardIndex < flashcardPool.length - 1) {
                  setFlashcardIndex(prev => prev + 1);
                  setIsFlipped(false);
                  playSound.click();
                } else {
                  // Finish Pool
                  setActiveMode('idle');
                  playSound.levelUp();
                }
              }}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-md cursor-pointer"
            >
              {flashcardIndex === flashcardPool.length - 1 ? 'Hoàn thành bài thẻ' : 'Thẻ tiếp theo'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* --- GAME 2 SCREEN: LISTENING CHALLENGE --- */}
      {activeMode === 'listening' && currentQuestion && (
        <div className="max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wider">Thử Thách Phát Âm</span>
              <span className="text-xs font-semibold text-zinc-500 block">Câu hỏi {questionCount}/{totalQuestions}</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Đúng: {score} câu</span>
            </div>
          </div>

          {/* Audio Speaker Hero */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4">
            <button
              type="button"
              onClick={() => playSound.pronounce(currentQuestion.say ?? currentQuestion.char, 0.8)}
              className="w-20 h-20 rounded-full bg-orange-600 hover:bg-orange-500 hover:scale-105 active:scale-95 text-white flex items-center justify-center shadow-lg shadow-orange-600/20 transition-all cursor-pointer"
            >
              <Volume2 className="w-8 h-8 animate-bounce" />
            </button>
            <div>
              <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 block">Nhấp loa để phát âm</span>
              <p className="text-[10px] text-zinc-500 mt-1">Lắng tai nghe và tìm chữ cái phù hợp nhất ở bên dưới nhé!</p>
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-4">
            {options.map((option) => {
              const isSelected = answeredId === option.id;
              const isOptionCorrect = option.id === currentQuestion.id;
              
              let btnClass = 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100';
              if (answeredId !== null) {
                if (isOptionCorrect) {
                  btnClass = 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10';
                } else if (isSelected) {
                  btnClass = 'bg-red-500 border-red-500 text-white shadow-md shadow-red-500/10';
                } else {
                  btnClass = 'opacity-40 border-zinc-100 bg-zinc-50 text-zinc-400 dark:bg-zinc-950 dark:text-zinc-800';
                }
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={answeredId !== null}
                  onClick={() => handleListeningAnswer(option)}
                  className={`py-5 border text-3xl font-black rounded-2xl transition-all cursor-pointer ${btnClass}`}
                >
                  {option.char}
                </button>
              );
            })}
          </div>

          {/* Question Explainer & Next navigation */}
          {answeredId !== null && (
            <div className="space-y-4 animate-scale-up">
              <div className={`p-4 rounded-2xl text-xs border ${
                isCorrect 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400' 
                  : 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400'
              }`}>
                <span className="font-bold block text-sm mb-1">{isCorrect ? 'Chính Xác! Tuyệt vời lắm' : 'Chưa đúng mất rồi!'}</span>
                <p className="leading-relaxed">
                  Chữ cái phát ra là <strong className="text-base">{currentQuestion.char}</strong>, đọc là <strong>{currentQuestion.romaji}</strong>{currentQuestion.meaning && `, nghĩa là ${currentQuestion.meaning}`}.
                  <br />
                  💡 Gợi nhớ nhanh: "{currentQuestion.mnemonic}"
                </p>
              </div>

              <button
                type="button"
                onClick={nextListeningQuestion}
                className="w-full py-3 bg-zinc-800 dark:bg-zinc-100 hover:bg-zinc-700 dark:hover:bg-zinc-200 dark:text-zinc-900 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {questionCount === totalQuestions ? 'Hoàn thành thử thách' : 'Câu tiếp theo'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* --- GAME 3 SCREEN: SPEED MATCH --- */}
      {activeMode === 'speedmatch' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">Trò Chơi Trí Não</span>
              <h3 className="text-xs font-semibold text-zinc-500">Ghép chữ cái siêu tốc</h3>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono font-bold text-zinc-500">
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-rose-500" />
                <span>Thời gian: {matchTimer}s</span>
              </div>
            </div>
          </div>

          {/* Match cards grid */}
          {!isMatchFinished ? (
            <div className="grid grid-cols-3 gap-3">
              {matchCards.map((card, idx) => {
                const isSelected = selectedCards.includes(idx);

                let cardClass = 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-800 dark:text-zinc-200';
                if (card.isMatched) {
                  cardClass = 'border-emerald-100 dark:border-emerald-950 bg-emerald-50/20 dark:bg-emerald-950/10 text-emerald-500/40 pointer-events-none opacity-40';
                } else if (isSelected) {
                  cardClass = 'border-indigo-500 ring-2 ring-indigo-500/10 bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 font-extrabold';
                }

                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleCardClick(idx)}
                    className={`h-24 border rounded-2xl flex items-center justify-center transition-all duration-150 select-none cursor-pointer ${cardClass}`}
                  >
                    <span className={card.type === 'char' ? 'text-3xl font-black' : 'text-sm font-bold text-center px-1 leading-tight'}>
                      {card.value}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            // Matching Complete Celebration
            <div className="p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl text-center space-y-4 animate-scale-up">
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/15">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-emerald-700 dark:text-emerald-400">Chúc Mừng Bạn Đã Chiến Thắng!</h4>
                <p className="text-xs text-zinc-500">Bạn đã hoàn thành ghép đôi 12 thẻ chữ chỉ trong vòng <strong className="text-indigo-600">{matchTimer} giây</strong>!</p>
              </div>

              <div className="pt-2 flex gap-3 max-w-xs mx-auto">
                <button
                  type="button"
                  onClick={startSpeedMatch}
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  Chơi ván mới
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveMode('idle'); playSound.click(); }}
                  className="flex-1 py-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Quay lại menu
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
