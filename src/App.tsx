import React, { useState, useEffect } from 'react';
import { UserProgress } from './types';
import { BADGES_DATA } from './data/japaneseData';
import { playSound } from './utils/audio';

// Subcomponents
import Dashboard from './components/Dashboard';
import AlphabetGrid from './components/AlphabetGrid';
import InteractiveGame from './components/InteractiveGame';
import GrammarSection from './components/GrammarSection';
import Reminders from './components/Reminders';
import SyncManager from './components/SyncManager';

// Icons
import {
  Sparkles,
  Trophy,
  Flame,
  Zap,
  BookOpen,
  LayoutDashboard,
  RefreshCw,
  Bell,
  Sun,
  Moon,
  Volume2,
  Award,
  CheckCircle2,
  X,
  Languages,
  ArrowRight
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'alphabet' | 'games' | 'grammar' | 'reminders' | 'sync'>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Check local storage or system preference
    const saved = localStorage.getItem('nihongo_theme');
    return saved ? saved === 'dark' : true; // Default to eye-safe Dark Mode as requested
  });

  // User Profile progress states
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('nihongo_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Lỗi khi khôi phục tiến độ:', e);
      }
    }
    // Default initial profile
    return {
      xp: 0,
      level: 1,
      streak: 0,
      lastActive: '',
      learnedCharacters: [],
      unlockedBadges: [],
      quizHistory: [],
      xpHistory: []
    };
  });

  // Sync Code for cross-device synchronization
  const [syncCode, setSyncCode] = useState<string>(() => {
    return localStorage.getItem('nihongo_sync_code') || '';
  });

  // Level Up Celebration overlay
  const [showLevelUpModal, setShowLevelUpModal] = useState<boolean>(false);
  const [unlockedLevel, setUnlockedLevel] = useState<number>(1);

  // New badge unlocked alert
  const [unlockedBadgeTitle, setUnlockedBadgeTitle] = useState<string | null>(null);

  // Apply Theme class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('nihongo_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nihongo_theme', 'light');
    }
  }, [darkMode]);

  // Handle automatic Daily Streak computation on launch
  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastActiveStr = progress.lastActive;

    if (!lastActiveStr) {
      // First active ever
      const updated = {
        ...progress,
        lastActive: todayStr,
        streak: 1
      };
      setProgress(updated);
      localStorage.setItem('nihongo_progress', JSON.stringify(updated));
    } else if (lastActiveStr !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      let newStreak = progress.streak;
      if (lastActiveStr === yesterdayStr) {
        // Active yesterday, increment streak
        newStreak += 1;
      } else {
        // Missed a day, reset streak to 1
        newStreak = 1;
      }

      const updated = {
        ...progress,
        lastActive: todayStr,
        streak: newStreak
      };
      setProgress(updated);
      localStorage.setItem('nihongo_progress', JSON.stringify(updated));
      
      // Auto-save sync if connected
      if (syncCode) {
        saveProgressToServer(updated, syncCode);
      }
    }
  }, []);

  // Sync Code local storage watcher
  useEffect(() => {
    if (syncCode) {
      localStorage.setItem('nihongo_sync_code', syncCode);
    } else {
      localStorage.removeItem('nihongo_sync_code');
    }
  }, [syncCode]);

  // Helper to save progress to express server
  const saveProgressToServer = async (currentProgress: UserProgress, codeToUse: string): Promise<string | null> => {
    try {
      const response = await fetch('/api/sync/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          syncCode: codeToUse,
          progress: currentProgress
        })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        if (!codeToUse) {
          setSyncCode(data.syncCode);
        }
        return data.syncCode;
      }
    } catch (err) {
      console.warn('Không thể tự động đồng bộ lên đám mây:', err);
    }
    return null;
  };

  // Central save logic combining LocalStorage & Server Sync
  const updateAndPersistProgress = (updated: UserProgress) => {
    setProgress(updated);
    localStorage.setItem('nihongo_progress', JSON.stringify(updated));

    // Try auto-saving to server in background if the user has a Sync Code
    if (syncCode) {
      saveProgressToServer(updated, syncCode);
    }
  };

  // Helper to check and award achievements/badges
  const checkBadges = (currentProgress: UserProgress): string[] => {
    const unlocked = [...currentProgress.unlockedBadges];
    const hiraganaCount = currentProgress.learnedCharacters.filter(id => id.startsWith('h_')).length;
    const katakanaCount = currentProgress.learnedCharacters.filter(id => id.startsWith('k_')).length;
    const kanjiCount = currentProgress.learnedCharacters.filter(id => id.startsWith('kan_')).length;

    // Badge 1: First Step (Học ít nhất 1 chữ cái)
    if (!unlocked.includes('badge_first_step') && currentProgress.learnedCharacters.length >= 1) {
      unlocked.push('badge_first_step');
      triggerBadgeUnlockAlert('Khởi đầu vững chắc');
    }

    // Badge 2: Hiragana Pro (Học 5 chữ cái Hiragana)
    if (!unlocked.includes('badge_hiragana_pro') && hiraganaCount >= 5) {
      unlocked.push('badge_hiragana_pro');
      triggerBadgeUnlockAlert('Chiến thần Hiragana');
    }

    // Badge 3: Katakana Pro (Học 5 chữ cái Katakana)
    if (!unlocked.includes('badge_katakana_pro') && katakanaCount >= 5) {
      unlocked.push('badge_katakana_pro');
      triggerBadgeUnlockAlert('Chinh phục Katakana');
    }

    // Badge 4: Kanji Novice (Học 3 chữ Kanji)
    if (!unlocked.includes('badge_kanji_novice') && kanjiCount >= 3) {
      unlocked.push('badge_kanji_novice');
      triggerBadgeUnlockAlert('Nhà hiền triết Kanji');
    }

    // Badge 5: Quiz Master (Đạt >150 XP điểm học)
    if (!unlocked.includes('badge_quiz_master') && currentProgress.xp >= 150) {
      unlocked.push('badge_quiz_master');
      triggerBadgeUnlockAlert('Bậc thầy luyện tập');
    }

    // Badge 6: Streak Hero (Streak >= 1)
    if (!unlocked.includes('badge_streak_hero') && currentProgress.streak >= 1) {
      unlocked.push('badge_streak_hero');
      triggerBadgeUnlockAlert('Ngọn lửa chăm chỉ');
    }

    return unlocked;
  };

  const triggerBadgeUnlockAlert = (title: string) => {
    setUnlockedBadgeTitle(title);
    playSound.levelUp();
    setTimeout(() => {
      setUnlockedBadgeTitle(null);
    }, 4500);
  };

  // Action: Add XP and check for Level Up & Badges
  const handleAwardXP = (xpAmount: number) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newXP = progress.xp + xpAmount;

    // Calculate level (every 150 XP levels up)
    const newLevel = Math.floor(newXP / 150) + 1;
    const isLevelUp = newLevel > progress.level;

    // Update XP History for our gorgeous progression chart
    const updatedXPHistory = [...progress.xpHistory];
    const historyIndex = updatedXPHistory.findIndex(item => item.date === todayStr);
    if (historyIndex >= 0) {
      updatedXPHistory[historyIndex].xp += xpAmount;
    } else {
      updatedXPHistory.push({ date: todayStr, xp: xpAmount });
    }

    // Crop history to last 14 records to save storage space
    if (updatedXPHistory.length > 14) {
      updatedXPHistory.shift();
    }

    let updatedProgress: UserProgress = {
      ...progress,
      xp: newXP,
      level: newLevel,
      xpHistory: updatedXPHistory
    };

    // Check badges
    const newlyUnlockedBadges = checkBadges(updatedProgress);
    updatedProgress.unlockedBadges = newlyUnlockedBadges;

    updateAndPersistProgress(updatedProgress);

    if (isLevelUp) {
      setUnlockedLevel(newLevel);
      setShowLevelUpModal(true);
      playSound.levelUp();
    }
  };

  // Action: Mark character as learned
  const handleMarkCharacterLearned = (charId: string) => {
    if (progress.learnedCharacters.includes(charId)) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const updatedLearned = [...progress.learnedCharacters, charId];
    
    // Gain 10 XP per character learned
    const xpAmount = 10;
    const newXP = progress.xp + xpAmount;
    const newLevel = Math.floor(newXP / 150) + 1;
    const isLevelUp = newLevel > progress.level;

    // Update XP history
    const updatedXPHistory = [...progress.xpHistory];
    const historyIndex = updatedXPHistory.findIndex(item => item.date === todayStr);
    if (historyIndex >= 0) {
      updatedXPHistory[historyIndex].xp += xpAmount;
    } else {
      updatedXPHistory.push({ date: todayStr, xp: xpAmount });
    }

    let updatedProgress: UserProgress = {
      ...progress,
      xp: newXP,
      level: newLevel,
      learnedCharacters: updatedLearned,
      xpHistory: updatedXPHistory
    };

    // Check achievements
    const newlyUnlockedBadges = checkBadges(updatedProgress);
    updatedProgress.unlockedBadges = newlyUnlockedBadges;

    updateAndPersistProgress(updatedProgress);
    playSound.success();

    if (isLevelUp) {
      setUnlockedLevel(newLevel);
      setShowLevelUpModal(true);
      playSound.levelUp();
    }
  };

  // Action: Sync Progress Imported from Cloud Sync Manager
  const handleImportProgress = (imported: UserProgress) => {
    setProgress(imported);
    localStorage.setItem('nihongo_progress', JSON.stringify(imported));
  };

  // Trigger manual save
  const handleTriggerManualSave = async (currentProgress?: UserProgress) => {
    const dataToSave = currentProgress || progress;
    const code = await saveProgressToServer(dataToSave, syncCode);
    return code;
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 font-sans transition-colors duration-300 pb-20 md:pb-0">
      
      {/* Upper Navigation Header Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/60 dark:border-zinc-900 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Name */}
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/10">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold font-display text-zinc-900 dark:text-zinc-50 tracking-tight flex items-center gap-1.5 leading-none">
                Nihongo <span className="text-pink-600 dark:text-pink-400 font-bold font-sans">Visual</span>
              </h1>
              <span className="text-[10px] text-zinc-400 font-medium block mt-0.5">Nhật ngữ trực quan sinh động</span>
            </div>
          </div>

          {/* User mini status details bar */}
          <div className="flex items-center gap-4">
            
            {/* XP status */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-zinc-900 border border-indigo-100/40 dark:border-zinc-800 rounded-xl" title="Tổng XP">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-black font-mono text-indigo-600 dark:text-indigo-400">{progress.xp} XP</span>
            </div>

            {/* Streak status */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 dark:bg-zinc-900 border border-orange-100/40 dark:border-zinc-800 rounded-xl" title="Chuỗi Streak">
              <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
              <span className="text-xs font-black font-mono text-orange-600 dark:text-orange-400">{progress.streak}d</span>
            </div>

            {/* Level status */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 dark:bg-zinc-900 border border-emerald-100/40 dark:border-zinc-800 rounded-xl" title="Cấp độ">
              <Trophy className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">Lv.{progress.level}</span>
            </div>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={() => { setDarkMode(!darkMode); playSound.click(); }}
              className="p-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl transition-all cursor-pointer"
              title={darkMode ? 'Bật chế độ sáng' : 'Bật chế độ tối'}
            >
              {darkMode ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Main App Shell Layout */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-5 gap-6">
        
        {/* Desktop Sidebar Navigation Rails (1 col) */}
        <nav className="hidden md:block col-span-1 space-y-1.5 sticky top-20 h-fit">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block px-3.5 mb-2">Thực đơn chính</span>
          
          <button
            type="button"
            onClick={() => { setActiveTab('dashboard'); playSound.click(); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
              activeTab === 'dashboard'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Bảng tiến trình
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('alphabet'); playSound.click(); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
              activeTab === 'alphabet'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Languages className="w-4 h-4" />
            Học bảng chữ cái
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('games'); playSound.click(); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
              activeTab === 'games'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Trò chơi tương tác
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('grammar'); playSound.click(); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
              activeTab === 'grammar'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Ngữ pháp & Trắc nghiệm
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('reminders'); playSound.click(); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
              activeTab === 'reminders'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Bell className="w-4 h-4" />
            Lập lịch nhắc nhở
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('sync'); playSound.click(); }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-semibold text-xs transition-all text-left cursor-pointer ${
              activeTab === 'sync'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-bold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            Đồng bộ thiết bị
          </button>
        </nav>

        {/* Content Section (4 cols on desktop) */}
        <main className="col-span-1 md:col-span-4 animate-fade-in">
          {activeTab === 'dashboard' && <Dashboard progress={progress} />}
          {activeTab === 'alphabet' && <AlphabetGrid progress={progress} onMarkLearned={handleMarkCharacterLearned} />}
          {activeTab === 'games' && <InteractiveGame progress={progress} onAwardXP={handleAwardXP} />}
          {activeTab === 'grammar' && <GrammarSection progress={progress} onAwardXP={handleAwardXP} />}
          {activeTab === 'reminders' && <Reminders />}
          {activeTab === 'sync' && (
            <SyncManager
              progress={progress}
              syncCode={syncCode}
              setSyncCode={setSyncCode}
              onImportProgress={handleImportProgress}
              triggerSave={handleTriggerManualSave}
            />
          )}
        </main>

      </div>

      {/* Mobile Sticky Tab Navigation Rails (visible on phone screens) */}
      <nav id="mobile-sticky-navigation" className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200/60 dark:border-zinc-900 py-2.5 px-3 z-40 grid grid-cols-6 gap-1 shadow-2xl">
        <button
          type="button"
          onClick={() => { setActiveTab('dashboard'); playSound.click(); }}
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-bold cursor-pointer transition-colors ${
            activeTab === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-600'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Tiến độ
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('alphabet'); playSound.click(); }}
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-bold cursor-pointer transition-colors ${
            activeTab === 'alphabet' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-600'
          }`}
        >
          <Languages className="w-4 h-4" />
          Chữ cái
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('games'); playSound.click(); }}
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-bold cursor-pointer transition-colors ${
            activeTab === 'games' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-600'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Trò chơi
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('grammar'); playSound.click(); }}
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-bold cursor-pointer transition-colors ${
            activeTab === 'grammar' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-600'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Ngữ pháp
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('reminders'); playSound.click(); }}
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-bold cursor-pointer transition-colors ${
            activeTab === 'reminders' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-600'
          }`}
        >
          <Bell className="w-4 h-4" />
          Giờ học
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab('sync'); playSound.click(); }}
          className={`flex flex-col items-center justify-center gap-1 text-[9px] font-bold cursor-pointer transition-colors ${
            activeTab === 'sync' ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-600'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          Đồng bộ
        </button>
      </nav>

      {/* Gamified Achievement Unlocked Toast Banner */}
      {unlockedBadgeTitle && (
        <div id="badge-unlocked-banner" className="fixed bottom-24 right-4 sm:right-6 sm:bottom-6 z-50 p-4 bg-gradient-to-r from-zinc-900 to-indigo-950 text-white rounded-2xl border border-indigo-500/20 shadow-2xl flex items-center gap-4 animate-scale-up max-w-sm">
          <div className="w-12 h-12 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
            <Award className="w-6 h-6 text-yellow-300 animate-spin-slow" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-indigo-400 block tracking-wider">Mở khóa huy hiệu mới!</span>
            <strong className="text-sm font-extrabold text-white block mt-0.5">{unlockedBadgeTitle}</strong>
            <p className="text-[10px] text-zinc-400 mt-1">Đã thêm vào bộ sưu tập thành tích của bạn.</p>
          </div>
        </div>
      )}

      {/* Full screen Level Up Modal */}
      {showLevelUpModal && (
        <div id="levelup-celebration-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-zinc-900 border border-indigo-500/20 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl animate-scale-up">
            <div className="relative inline-block">
              {/* Golden crown trophy icon */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400 via-amber-500 to-orange-500 text-white flex items-center justify-center mx-auto shadow-xl shadow-amber-500/20">
                <Trophy className="w-12 h-12" />
              </div>
              <div className="absolute -top-2 -right-2 p-1.5 bg-indigo-600 text-white rounded-full">
                <Sparkles className="w-4 h-4 animate-bounce" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">Thăng Cấp Thành Công!</span>
              <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-50 leading-none">Cấp độ {unlockedLevel}</h2>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-[280px] mx-auto">
                Bạn thật xuất sắc! Hãy kiên trì học hỏi mỗi ngày để mở khóa thêm các thử thách và vươn tới danh hiệu Cao thủ Nhật ngữ nhé!
              </p>
            </div>

            <div className="p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-100 dark:border-zinc-800 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-medium">Huy hiệu đạt được:</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">{progress.unlockedBadges.length} / {BADGES_DATA.length}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-medium">Chữ cái đã học:</span>
                <span className="font-bold text-zinc-800 dark:text-zinc-200">{progress.learnedCharacters.length}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { setShowLevelUpModal(false); playSound.click(); }}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
            >
              Tiếp tục hành trình học tập
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
