import React, { useState } from 'react';
import { UserProgress } from '../types';
import { playSound } from '../utils/audio';
import { RefreshCw, Copy, Check, UploadCloud, DownloadCloud, HelpCircle } from 'lucide-react';

interface SyncManagerProps {
  progress: UserProgress;
  syncCode: string;
  setSyncCode: (code: string) => void;
  onImportProgress: (imported: UserProgress) => void;
  triggerSave: (currentProgress?: UserProgress) => Promise<string | null>;
}

export default function SyncManager({
  progress,
  syncCode,
  setSyncCode,
  onImportProgress,
  triggerSave
}: SyncManagerProps) {
  const [inputCode, setInputCode] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  const handleCopyCode = () => {
    if (!syncCode) return;
    navigator.clipboard.writeText(syncCode);
    setCopied(true);
    playSound.click();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProgress = async () => {
    setIsSaving(true);
    setMessage(null);
    playSound.click();
    try {
      const code = await triggerSave(progress);
      if (code) {
        setMessage({
          text: `Đã sao lưu lên máy chủ thành công với mã đồng bộ: ${code}`,
          type: 'success'
        });
      } else {
        setMessage({
          text: 'Không thể kết nối tới máy chủ đồng bộ.',
          type: 'error'
        });
      }
    } catch (err: any) {
      setMessage({
        text: err.message || 'Lỗi không xác định khi đồng bộ dữ liệu.',
        type: 'error'
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleLoadProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    setIsLoading(true);
    setMessage(null);
    playSound.click();

    try {
      const formattedCode = inputCode.toUpperCase().trim();
      const response = await fetch(`/api/sync/load/${formattedCode}`);
      const result = await response.json();

      if (response.ok && result.success) {
        onImportProgress(result.progress);
        setSyncCode(result.syncCode);
        setMessage({
          text: `Đã khôi phục dữ liệu học tập thành công cho mã [${result.syncCode}]!`,
          type: 'success'
        });
        playSound.success();
      } else {
        setMessage({
          text: result.error || 'Mã đồng bộ không chính xác hoặc đã hết hạn.',
          type: 'error'
        });
        playSound.error();
      }
    } catch (err: any) {
      setMessage({
        text: 'Có lỗi kết nối mạng xảy ra khi tải dữ liệu.',
        type: 'error'
      });
      playSound.error();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="sync-manager-container" className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl p-6 border border-zinc-100 dark:border-zinc-800 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-500">
          <RefreshCw className="w-5 h-5 animate-spin-slow" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">Đồng bộ đám mây</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Đồng bộ tiến trình học tập thời gian thực giữa máy tính và điện thoại</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Save Box */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
            <UploadCloud className="w-4 h-4 text-emerald-500" />
            Sao lưu dữ liệu từ thiết bị này
          </h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Nhấn nút để lưu tất cả điểm số, XP, cấp độ, chữ đã học và huy hiệu của bạn lên đám mây. Bạn sẽ nhận được 1 Mã đồng bộ bí mật gồm 6 ký tự.
          </p>

          {syncCode ? (
            <div className="bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900 rounded-xl p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 block uppercase tracking-wider">Mã đồng bộ của bạn</span>
                <span className="text-2xl font-mono font-bold text-indigo-600 dark:text-indigo-400 tracking-widest">{syncCode}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="p-2 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-lg hover:text-indigo-500 hover:border-indigo-100 dark:hover:border-indigo-950 transition-colors flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Đã sao chép' : 'Sao chép'}
              </button>
            </div>
          ) : (
            <div className="bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-4 flex items-start gap-2.5 text-xs text-yellow-600 dark:text-yellow-400">
              <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Bạn chưa lưu dữ liệu lên đám mây. Hãy nhấn "Lưu ngay" bên dưới để lấy mã đồng bộ nhé!</span>
            </div>
          )}

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSaveProgress}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 text-white font-medium text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <UploadCloud className="w-4 h-4" />
            {isSaving ? 'Đang tải lên...' : 'Lưu dữ liệu học lên Đám Mây'}
          </button>
        </div>

        {/* Load Box */}
        <div className="space-y-4 border-t border-zinc-100 dark:border-zinc-800 md:border-t-0 md:border-l md:pl-8 pt-6 md:pt-0">
          <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
            <DownloadCloud className="w-4 h-4 text-blue-500" />
            Nhập dữ liệu học từ thiết bị khác
          </h3>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Đã có mã đồng bộ từ thiết bị khác? Nhập mã 6 ký tự vào ô bên dưới để tải và đồng nhất tức thì toàn bộ tiến trình học tập của bạn.
          </p>

          <form onSubmit={handleLoadProgress} className="space-y-3">
            <div>
              <label htmlFor="sync-code-input" className="sr-only">Nhập mã đồng bộ</label>
              <input
                id="sync-code-input"
                type="text"
                placeholder="Ví dụ: AB8X92"
                maxLength={6}
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value.toUpperCase())}
                className="w-full text-center tracking-widest font-mono text-lg font-bold py-2.5 px-4 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:font-sans placeholder:tracking-normal placeholder:text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !inputCode.trim()}
              className="w-full py-2.5 px-4 bg-zinc-800 hover:bg-zinc-700 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-white disabled:bg-zinc-300 dark:disabled:bg-zinc-800 font-medium text-sm rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <DownloadCloud className="w-4 h-4" />
              {isLoading ? 'Đang tìm kiếm...' : 'Đồng bộ & Tải Tiến trình học'}
            </button>
          </form>
        </div>
      </div>

      {message && (
        <div
          id="sync-message-alert"
          className={`mt-6 p-4 rounded-xl border text-sm flex items-start gap-2.5 ${
            message.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
              : message.type === 'error'
              ? 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400'
              : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-400'
          }`}
        >
          <div className="flex-1 leading-relaxed">
            {message.text}
          </div>
          <button
            type="button"
            onClick={() => setMessage(null)}
            className="text-xs font-bold hover:underline opacity-70 shrink-0"
          >
            Đóng
          </button>
        </div>
      )}
    </div>
  );
}
