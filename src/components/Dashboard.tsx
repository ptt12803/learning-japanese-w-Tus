import { UserProgress } from '../types';
import { BADGES_DATA, HIRAGANA_DATA, KATAKANA_DATA, KANJI_DATA } from '../data/japaneseData';
import { playSound } from '../utils/audio';
import { Award, Flame, Zap, Trophy, CheckCircle, BookOpen, Clock, Lock } from 'lucide-react';

interface DashboardProps {
  progress: UserProgress;
}

export default function Dashboard({ progress }: DashboardProps) {
  // Calculations
  const hiraganaLearned = progress.learnedCharacters.filter(id => id.startsWith('h_')).length;
  const katakanaLearned = progress.learnedCharacters.filter(id => id.startsWith('k_')).length;
  const kanjiLearned = progress.learnedCharacters.filter(id => id.startsWith('kan_')).length;

  const totalHiragana = HIRAGANA_DATA.length;
  const totalKatakana = KATAKANA_DATA.length;
  const totalKanji = KANJI_DATA.length;

  const hPercent = Math.round((hiraganaLearned / totalHiragana) * 100) || 0;
  const kPercent = Math.round((katakanaLearned / totalKatakana) * 100) || 0;
  const kanjiPercent = Math.round((kanjiLearned / totalKanji) * 100) || 0;

  // XP needed for next level: standard game algorithm (Level * 100)
  const xpNeededForNextLevel = progress.level * 150;
  const xpInCurrentLevel = progress.xp % 150;
  const levelProgressPercent = Math.round((xpInCurrentLevel / xpNeededForNextLevel) * 100) || 0;

  // Render SVG Chart for XP Progression (Last 7 Days)
  const getXPHistoryData = () => {
    // Generate last 7 days including today
    const list = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const found = progress.xpHistory.find(item => item.date === key);
      const label = d.toLocaleDateString('vi-VN', { weekday: 'short', day: 'numeric' });
      list.push({
        dateStr: label,
        xp: found ? found.xp : 0
      });
    }
    return list;
  };

  const chartData = getXPHistoryData();
  const maxXPInChart = Math.max(...chartData.map(d => d.xp), 50); // Minimum scale is 50 XP

  // Create SVG points coordinates
  const svgWidth = 500;
  const svgHeight = 150;
  const paddingX = 40;
  const paddingY = 20;

  const points = chartData.map((d, i) => {
    const x = paddingX + (i * (svgWidth - paddingX * 2)) / (chartData.length - 1);
    const y = svgHeight - paddingY - (d.xp / maxXPInChart) * (svgHeight - paddingY * 2);
    return { x, y, xp: d.xp, label: d.dateStr };
  });

  const polylinePoints = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div id="dashboard-container" className="space-y-6">
      {/* Visual Level & Streak Hero Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Level Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-6 shadow-md">
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
            <Trophy className="w-40 h-40" />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-indigo-100 block">Cấp Độ Hiện Tại</span>
              <span className="text-4xl font-extrabold font-sans leading-none block mt-1">Cấp {progress.level}</span>
            </div>
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
              <Trophy className="w-6 h-6 text-yellow-300" />
            </div>
          </div>

          <div className="mt-8 space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-indigo-100">
              <span>Tiến độ cấp độ</span>
              <span>{xpInCurrentLevel} / {xpNeededForNextLevel} XP</span>
            </div>
            <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-yellow-300 h-full rounded-full transition-all duration-500"
                style={{ width: `${levelProgressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Streak Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 shadow-md">
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
            <Flame className="w-40 h-40" />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-orange-100 block">Chuỗi Học Tập</span>
              <span className="text-4xl font-extrabold leading-none block mt-1">{progress.streak} ngày</span>
            </div>
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
              <Flame className="w-6 h-6 text-yellow-300 animate-bounce" />
            </div>
          </div>
          <p className="text-xs text-orange-100 leading-relaxed mt-6">
            {progress.streak > 0 
              ? 'Tuyệt vời! Hãy tiếp tục duy trì ngọn lửa kiên trì học tập mỗi ngày nhé.'
              : 'Hãy học ngay 1 chữ cái hoặc làm bài trắc nghiệm để thắp sáng ngọn lửa streak!'}
          </p>
        </div>

        {/* Total Points Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-6 shadow-md">
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
            <Zap className="w-40 h-40" />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-emerald-100 block">Tổng Điểm XP Tích Lũy</span>
              <span className="text-4xl font-extrabold leading-none block mt-1">{progress.xp} XP</span>
            </div>
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md">
              <Zap className="w-6 h-6 text-yellow-300" />
            </div>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-100 shrink-0" />
            <span className="text-xs text-emerald-100">Đã học được {progress.learnedCharacters.length} chữ cái và từ vựng</span>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Tracker (2 cols on desktop) */}
        <div className="lg:col-span-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-base font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-500" />
              Biểu đồ tiến độ học tập tuần qua
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Theo dõi số điểm XP tích lũy nhận được mỗi ngày</p>
          </div>

          {/* SVG line chart */}
          <div className="relative pt-2">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full overflow-visible">
              {/* Grid Lines */}
              <line x1={paddingX} y1={paddingY} x2={svgWidth - paddingX} y2={paddingY} stroke="#e4e4e7" strokeDasharray="3,3" className="dark:stroke-zinc-800" />
              <line x1={paddingX} y1={svgHeight / 2} x2={svgWidth - paddingX} y2={svgHeight / 2} stroke="#e4e4e7" strokeDasharray="3,3" className="dark:stroke-zinc-800" />
              <line x1={paddingX} y1={svgHeight - paddingY} x2={svgWidth - paddingX} y2={svgHeight - paddingY} stroke="#e4e4e7" className="dark:stroke-zinc-800" strokeWidth={1} />

              {/* Area Under Curve */}
              {points.length > 0 && (
                <polygon
                  points={`${paddingX},${svgHeight - paddingY} ${polylinePoints} ${svgWidth - paddingX},${svgHeight - paddingY}`}
                  fill="url(#chart-area-gradient)"
                  opacity={0.1}
                />
              )}

              {/* Connecting Line */}
              <polyline
                fill="none"
                stroke="url(#line-gradient)"
                strokeWidth="3.5"
                points={polylinePoints}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dots & Labels */}
              {points.map((p, idx) => (
                <g key={idx} className="group cursor-pointer">
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    className="fill-indigo-600 dark:fill-indigo-400 stroke-white dark:stroke-zinc-900 hover:r-7 transition-all duration-150"
                    strokeWidth="2.5"
                  />
                  {/* Tooltip on top */}
                  <text
                    x={p.x}
                    y={p.y - 10}
                    textAnchor="middle"
                    className="text-[10px] font-bold fill-zinc-700 dark:fill-zinc-300"
                  >
                    {p.xp > 0 ? `+${p.xp}` : ''}
                  </text>
                  {/* X Axis Date labels */}
                  <text
                    x={p.x}
                    y={svgHeight - 4}
                    textAnchor="middle"
                    className="text-[9px] font-medium fill-zinc-400 dark:fill-zinc-500 font-mono"
                  >
                    {p.label}
                  </text>
                </g>
              ))}

              {/* SVG Gradients definitions */}
              <defs>
                <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <linearGradient id="chart-area-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Letter progress cards */}
          <div className="space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
            <h3 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">Tiến Trình Chữ Cái</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Hiragana Progress */}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900/40 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-pink-600 dark:text-pink-400">Hiragana (平仮名)</span>
                  <span className="text-zinc-500 dark:text-zinc-400 font-mono font-medium">{hiraganaLearned}/{totalHiragana}</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-400 to-rose-500 rounded-full transition-all duration-300" style={{ width: `${hPercent}%` }} />
                </div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">Đã hoàn thành {hPercent}%</span>
              </div>

              {/* Katakana Progress */}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900/40 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-orange-600 dark:text-orange-400">Katakana (片仮名)</span>
                  <span className="text-zinc-500 dark:text-zinc-400 font-mono font-medium">{katakanaLearned}/{totalKatakana}</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-orange-400 to-amber-500 rounded-full transition-all duration-300" style={{ width: `${kPercent}%` }} />
                </div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">Đã hoàn thành {kPercent}%</span>
              </div>

              {/* Kanji Progress */}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900/40 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">Kanji (漢字)</span>
                  <span className="text-zinc-500 dark:text-zinc-400 font-mono font-medium">{kanjiLearned}/{totalKanji}</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-300" style={{ width: `${kanjiPercent}%` }} />
                </div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">Đã hoàn thành {kanjiPercent}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Badges and Achievements List (1 col) */}
        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-base font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Huy hiệu đạt được ({progress.unlockedBadges.length}/{BADGES_DATA.length})
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Vượt qua thử thách để mở khóa huy hiệu</p>
          </div>

          {/* Badges Scroller / Stack */}
          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {BADGES_DATA.map((badge) => {
              const isUnlocked = progress.unlockedBadges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  onClick={() => isUnlocked && playSound.click()}
                  className={`flex items-center gap-3.5 p-3 rounded-xl border transition-all ${
                    isUnlocked
                      ? 'bg-gradient-to-r from-zinc-50 to-white dark:from-zinc-950/20 dark:to-zinc-900/40 border-zinc-100 dark:border-zinc-800/80 shadow-sm'
                      : 'bg-zinc-100/40 dark:bg-zinc-950/10 border-zinc-100 dark:border-zinc-900 opacity-60'
                  }`}
                >
                  {/* Badge Icon Shield */}
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border shadow-sm ${
                      isUnlocked
                        ? `bg-gradient-to-br ${badge.color} text-white border-transparent`
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {isUnlocked ? (
                      <Award className="w-5 h-5 text-white" />
                    ) : (
                      <Lock className="w-4 h-4 text-zinc-400" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block truncate">{badge.title}</span>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal line-clamp-2 mt-0.5">{badge.description}</p>
                    <span className="text-[9px] font-medium text-indigo-500 dark:text-indigo-400 block mt-1">Yêu cầu: {badge.requirement}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
