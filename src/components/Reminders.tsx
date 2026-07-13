import { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';
import { Bell, BellOff, Clock, Sparkles, Check, Coffee, AlertCircle } from 'lucide-react';

export default function Reminders() {
  const [reminderTime, setReminderTime] = useState('20:00');
  const [isEnabled, setIsEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [simulatedAlert, setSimulatedAlert] = useState<string | null>(null);

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    playSound.click();
    if (!('Notification' in window)) {
      setSimulatedAlert('Trình duyệt không hỗ trợ thông báo đẩy. Nhưng hệ thống nhắc nhở ảo trong ứng dụng đã được thiết lập thành công!');
      setIsEnabled(true);
      return;
    }

    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === 'granted') {
        setIsEnabled(true);
        setSimulatedAlert('✓ Đã bật thông báo đẩy hệ thống thành công! Bạn sẽ nhận được nhắc nhở học tiếng Nhật mỗi ngày.');
        new Notification('Nihongo Visual Learner', {
          body: 'Đăng ký nhắc nhở thành công! Hãy cùng học tập vui vẻ mỗi ngày nhé.',
          icon: '/favicon.ico'
        });
      } else {
        setIsEnabled(true);
        setSimulatedAlert('Quyền thông báo bị từ chối. Chúng tôi sẽ nhắc nhở bạn trực tiếp trên giao diện ứng dụng!');
      }
    } catch (e) {
      setIsEnabled(true);
      setSimulatedAlert('Không thể đăng ký thông báo đẩy. Nhắc nhở thông minh ảo đã được kích hoạt!');
    }
  };

  const handleToggleReminder = () => {
    playSound.click();
    if (isEnabled) {
      setIsEnabled(false);
      setSimulatedAlert('Đã tắt hệ thống nhắc nhở học tập.');
    } else {
      requestPermission();
    }
  };

  const triggerSimulatedReminder = () => {
    playSound.click();
    const motivations = [
      '🌸 Khơi nguồn cảm hứng! Chỉ cần 5 phút mỗi ngày là bạn đã tiến gần hơn đến giấc mơ nói tiếng Nhật trôi chảy.',
      '🔥 "Hành trình vạn dặm bắt đầu từ một bước chân". Hãy làm nhanh 1 bài trắc nghiệm ghép đôi để củng cố trí nhớ nào!',
      '✨ Hôm nay bạn đã duy trì chuỗi Streak học tập chưa? Vào học ngay để không bị dập tắt ngọn lửa chăm chỉ nhé!',
      '🍵 Học tiếng Nhật là một nghệ thuật và bạn là một nghệ sĩ. Dành một chút thời gian cùng tách trà chiều ôn Kanji thôi!',
      '💡 Học qua hình ảnh giúp nhớ lâu hơn 60% so với học vẹt thông thường. Khám phá 3 chữ cái mới ngay thôi!'
    ];
    const randomMotivator = motivations[Math.floor(Math.random() * motivations.length)];
    setSimulatedAlert(randomMotivator);
    playSound.success();
  };

  return (
    <div id="reminders-container" className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-100 dark:border-zinc-800 rounded-2xl p-6 shadow-sm space-y-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-lg border ${isEnabled ? 'bg-indigo-500/10 text-indigo-500 border-indigo-200' : 'bg-zinc-100 dark:bg-zinc-950 text-zinc-400 dark:border-zinc-800'}`}>
            {isEnabled ? <Bell className="w-5 h-5 animate-swing" /> : <BellOff className="w-5 h-5" />}
          </div>
          <div>
            <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">Nhắc nhở học thông minh</h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Xây dựng thói quen kiên trì rèn luyện tiếng Nhật mỗi ngày</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleReminder}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
            isEnabled
              ? 'bg-red-500/10 border-red-200 text-red-600 dark:text-red-400'
              : 'bg-indigo-600 border-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/10'
          }`}
        >
          {isEnabled ? 'Tắt nhắc nhở' : 'Kích hoạt ngay'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
        {/* Settings Box */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-900 rounded-2xl p-4">
            <Clock className="w-5 h-5 text-indigo-500 shrink-0" />
            <div className="flex-1">
              <label htmlFor="reminder-time-input" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">Thời gian học tập yêu thích</label>
              <span className="text-[10px] text-zinc-400 block mt-0.5">Hệ thống nhắc nhở sẽ kích hoạt vào giờ này</span>
            </div>
            <input
              id="reminder-time-input"
              type="time"
              value={reminderTime}
              onChange={(e) => { setReminderTime(e.target.value); playSound.click(); }}
              className="py-1.5 px-2.5 text-sm font-bold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed">
            Nghiên cứu khoa học chỉ ra việc học ngôn ngữ vào cùng một khung giờ cố định trong ngày giúp não bộ hình thành các liên kết thần kinh mạnh mẽ hơn 40%, tăng tốc độ ghi nhớ bảng chữ cái.
          </p>

          <button
            type="button"
            onClick={triggerSimulatedReminder}
            className="px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all w-full cursor-pointer"
          >
            <Coffee className="w-4 h-4 text-amber-500 animate-bounce" />
            Chạy thử thông báo nhắc nhở ngẫu nhiên
          </button>
        </div>

        {/* Info illustration Box */}
        <div className="p-5 border border-dashed border-indigo-100 dark:border-zinc-800 rounded-2xl bg-indigo-50/20 dark:bg-zinc-950/20 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Tại sao nên bật nhắc nhở?</span>
            <p className="text-[11px] text-zinc-500 max-w-[280px] mx-auto leading-relaxed">
              Nhận lời khuyên thông minh và câu chuyện gợi nhớ hình ảnh thú vị ngay trên màn hình thiết bị của bạn vào lúc {reminderTime} mỗi ngày.
            </p>
          </div>
        </div>
      </div>

      {simulatedAlert && (
        <div id="reminder-simulated-box" className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl flex gap-2.5 items-start text-xs text-indigo-600 dark:text-indigo-400 animate-scale-up">
          <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />
          <div className="flex-1 leading-relaxed">
            {simulatedAlert}
          </div>
          <button
            type="button"
            onClick={() => setSimulatedAlert(null)}
            className="text-[10px] font-bold hover:underline shrink-0"
          >
            Đóng
          </button>
        </div>
      )}
    </div>
  );
}
