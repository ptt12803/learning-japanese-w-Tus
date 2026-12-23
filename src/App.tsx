import { useState, useEffect } from 'react';
import { playSound } from './utils/audio';
import { fetchSharedLessons, loadLearned, loadLessons, loadTheme, saveLearned, saveLessons, saveTheme } from './utils/storage';
import { Lesson } from './types';
import { RuleId } from './data/rulesData';

import AlphabetGrid from './components/AlphabetGrid';
import RulesSection from './components/RulesSection';
import InteractiveGame from './components/InteractiveGame';
import GrammarSection from './components/GrammarSection';
import MyLessons from './components/MyLessons';

import { BookOpen, Languages, NotebookPen, Moon, Sparkles, Sun, Volume2 } from 'lucide-react';

type Tab = 'alphabet' | 'rules' | 'grammar' | 'mine' | 'games';

// Thực đơn: "label" hiện trên laptop và iPad, "short" hiện trên iPhone
const TABS: { id: Tab; label: string; short: string; Icon: typeof BookOpen }[] = [
  { id: 'alphabet', label: 'Học bảng chữ cái', short: 'Chữ cái', Icon: Languages },
  { id: 'rules', label: 'Quy tắc đọc', short: 'Quy tắc', Icon: Volume2 },
  { id: 'grammar', label: 'Ngữ pháp & Trắc nghiệm', short: 'Ngữ pháp', Icon: BookOpen },
  { id: 'mine', label: 'Bài của mình', short: 'Của mình', Icon: NotebookPen },
  { id: 'games', label: 'Trò chơi tương tác', short: 'Trò chơi', Icon: Sparkles },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('alphabet');
  const [ruleId, setRuleId] = useState<RuleId>('beat');
  const [darkMode, setDarkMode] = useState<boolean>(loadTheme);
  const [learned, setLearned] = useState<string[]>(loadLearned);
  const [ownLessons, setOwnLessons] = useState<Lesson[]>(loadLessons);
  const [sharedLessons, setSharedLessons] = useState<Lesson[]>([]);

  useEffect(() => {
    fetchSharedLessons().then(setSharedLessons);
  }, []);

  const changeLessons = (lessons: Lesson[]) => {
    const saved = saveLessons(lessons);
    if (saved) setOwnLessons(lessons);
    return saved;
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    saveTheme(darkMode);
  }, [darkMode]);

  const openTab = (tab: Tab) => {
    setActiveTab(tab);
    window.scrollTo(0, 0);
    playSound.click();
  };

  // Từ bảng Katakana bấm sang đúng bài trong trang Quy tắc đọc
  const openRule = (id: RuleId) => {
    setRuleId(id);
    openTab('rules');
  };

  const toggleLearned = (charId: string) => {
    const isLearned = learned.includes(charId);
    const updated = isLearned ? learned.filter(id => id !== charId) : [...learned, charId];
    setLearned(updated);
    saveLearned(updated);
    if (isLearned) playSound.click();
    else playSound.success();
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 font-sans transition-colors duration-300 pb-24 md:pb-0">

      <header className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/60 dark:border-zinc-900 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/10">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold font-display text-zinc-900 dark:text-zinc-50 tracking-tight flex items-center gap-1.5 leading-none">
                Nihongo <span className="text-pink-600 dark:text-pink-400 font-bold font-sans">Visual</span>
              </h1>
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium block mt-0.5">Nhật ngữ trực quan sinh động</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => { setDarkMode(!darkMode); playSound.click(); }}
            className="p-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl transition-all cursor-pointer"
            aria-label={darkMode ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
            title={darkMode ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
          >
            {darkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-5 gap-6">

        {/* Thực đơn bên trái (laptop, iPad) */}
        <nav className="hidden md:block col-span-1 space-y-1.5 sticky top-20 h-fit">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block px-3.5 mb-2">Thực đơn chính</span>
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={activeTab === id ? 'page' : undefined}
              onClick={() => openTab(id)}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
                activeTab === id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        <main className="col-span-1 md:col-span-4 min-w-0">
          {activeTab === 'alphabet' && <AlphabetGrid learned={learned} onToggleLearned={toggleLearned} onOpenRule={openRule} />}
          {activeTab === 'rules' && <RulesSection ruleId={ruleId} onSelectRule={setRuleId} />}
          {activeTab === 'games' && <InteractiveGame />}
          {activeTab === 'grammar' && <GrammarSection learned={learned} onToggleLearned={toggleLearned} myLessons={[...ownLessons, ...sharedLessons]} />}
          {activeTab === 'mine' && <MyLessons own={ownLessons} shared={sharedLessons} onChange={changeLessons} />}
        </main>
      </div>

      {/* Thực đơn dưới đáy (iPhone) */}
      <nav
        id="mobile-sticky-navigation"
        className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200/60 dark:border-zinc-900 pt-2.5 px-3 z-40 grid grid-cols-5 gap-1 shadow-2xl"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        {TABS.map(({ id, short, Icon }) => (
          <button
            key={id}
            type="button"
            aria-current={activeTab === id ? 'page' : undefined}
            onClick={() => openTab(id)}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-[11px] font-bold cursor-pointer transition-colors ${
              activeTab === id ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-500'
            }`}
          >
            <Icon className="w-5 h-5" />
            {short}
          </button>
        ))}
      </nav>
    </div>
  );
}
