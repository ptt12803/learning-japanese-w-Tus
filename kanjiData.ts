import { Character } from '../types';
import { readSentence, toRomaji } from '../utils/kana';

/*
 * DỮ LIỆU KANJI (khoảng 100 chữ hay gặp ở trình độ N5)
 * ---------------------------------------------------
 * [mã, chữ, Hán Việt, âm kun, âm on, cách đọc nên nhớ trước, nghĩa, hình, câu chuyện, [từ, cách đọc, nghĩa]]
 * Phần trong ngoặc của âm kun là đuôi viết bằng hiragana: い(く) = 行く.
 */
type Row = [string, string, string, string, string, string, string, string, string, [string, string, string]];

const groups: { group: string; intro: string; rows: Row[] }[] = [
  {
    group: 'Số đếm và tiền', intro: 'Nhóm dễ nhất, nên học đầu tiên. Gặp ngay trên bảng giá và lịch.',
    rows: [
      ['ichi', '一', 'Nhất', 'ひと(つ)', 'イチ', 'いち', 'một', '1️⃣', 'Một gạch là một.', ['一人', 'ひとり', 'Một người']],
      ['ni', '二', 'Nhị', 'ふた(つ)', 'ニ', 'に', 'hai', '2️⃣', 'Hai gạch là hai.', ['二人', 'ふたり', 'Hai người']],
      ['san', '三', 'Tam', 'みっ(つ)', 'サン', 'さん', 'ba', '3️⃣', 'Ba gạch là ba.', ['三月', 'さんがつ', 'Tháng ba']],
      ['yon', '四', 'Tứ', 'よっ(つ), よん', 'シ', 'よん', 'bốn', '4️⃣', 'Cái khung bốn cạnh, bên trong có hai chân.', ['四月', 'しがつ', 'Tháng tư']],
      ['go', '五', 'Ngũ', 'いつ(つ)', 'ゴ', 'ご', 'năm (số 5)', '5️⃣', 'Nét xoắn ở giữa là số 5 viết vuông, kẹp giữa hai gạch.', ['五分', 'ごふん', 'Năm phút']],
      ['roku', '六', 'Lục', 'むっ(つ)', 'ロク', 'ろく', 'sáu', '6️⃣', 'Cái mũ ở trên, hai chân ở dưới.', ['六時', 'ろくじ', 'Sáu giờ']],
      ['nana', '七', 'Thất', 'なな(つ)', 'シチ', 'なな', 'bảy', '7️⃣', 'Như con dao cắt ngang. Cũng giống số 7 lật ngược.', ['七時', 'しちじ', 'Bảy giờ']],
      ['hachi', '八', 'Bát', 'やっ(つ)', 'ハチ', 'はち', 'tám', '8️⃣', 'Hai nét tách ra hai bên, giống ハ (ha) trong “hachi”.', ['八百屋', 'やおや', 'Tiệm rau']],
      ['kyuu', '九', 'Cửu', 'ここの(つ)', 'キュウ, ク', 'きゅう', 'chín', '9️⃣', 'Một nét móc cong như khuỷu tay gập lại, gần tròn mười rồi.', ['九時', 'くじ', 'Chín giờ']],
      ['juu', '十', 'Thập', 'とお', 'ジュウ', 'じゅう', 'mười', '🔟', 'Dấu cộng, cũng như chữ thập.', ['十分', 'じゅっぷん', 'Mười phút']],
      ['hyaku', '百', 'Bách', '', 'ヒャク', 'ひゃく', 'trăm', '💯', 'Số một 一 đặt trên chữ 白: một trăm.', ['三百', 'さんびゃく', 'Ba trăm']],
      ['sen', '千', 'Thiên', 'ち', 'セン', 'せん', 'nghìn', '🏮', 'Chữ thập 十 thêm một phẩy trên đầu.', ['千円', 'せんえん', 'Một nghìn yên']],
      ['man', '万', 'Vạn', '', 'マン', 'まん', 'mười nghìn', '💴', 'Tiếng Nhật đếm theo “vạn”: 一万 là 10.000.', ['一万円', 'いちまんえん', 'Mười nghìn yên']],
      ['en', '円', 'Viên', 'まる(い)', 'エン', 'えん', 'yên, hình tròn', '🪙', 'Quầy đổi tiền có hai ô cửa. Đồng xu thì tròn.', ['百円', 'ひゃくえん', 'Một trăm yên']],
    ],
  },
  {
    group: 'Thiên nhiên và thứ trong tuần', intro: 'Bảy chữ đầu cũng là bảy ngày trong tuần, thêm 曜日 vào sau là xong.',
    rows: [
      ['hi', '日', 'Nhật', 'ひ', 'ニチ, ジツ', 'ひ', 'ngày, mặt trời', '☀️', 'Mặt trời vẽ vuông lại, vạch giữa là tia sáng.', ['日曜日', 'にちようび', 'Chủ nhật']],
      ['tsuki', '月', 'Nguyệt', 'つき', 'ゲツ, ガツ', 'つき', 'tháng, mặt trăng', '🌙', 'Mặt trăng lưỡi liềm có hai dải mây vắt ngang.', ['月曜日', 'げつようび', 'Thứ hai']],
      ['hi_fire', '火', 'Hỏa', 'ひ', 'カ', 'ひ', 'lửa', '🔥', 'Đống lửa ở giữa, hai tia lửa bắn hai bên.', ['火曜日', 'かようび', 'Thứ ba']],
      ['mizu', '水', 'Thủy', 'みず', 'スイ', 'みず', 'nước', '💧', 'Dòng nước ở giữa, bọt bắn hai bên.', ['水曜日', 'すいようび', 'Thứ tư']],
      ['ki', '木', 'Mộc', 'き', 'モク, ボク', 'き', 'cây, gỗ', '🌳', 'Thân cây, cành ngang và rễ tỏa xuống.', ['木曜日', 'もくようび', 'Thứ năm']],
      ['kane', '金', 'Kim', 'かね', 'キン', 'かね', 'tiền, vàng', '💰', 'Vàng chôn dưới mái nhà.', ['金曜日', 'きんようび', 'Thứ sáu']],
      ['tsuchi', '土', 'Thổ', 'つち', 'ド, ト', 'つち', 'đất', '🌱', 'Mầm cây nhú lên khỏi mặt đất.', ['土曜日', 'どようび', 'Thứ bảy']],
      ['yama', '山', 'Sơn', 'やま', 'サン', 'やま', 'núi', '⛰️', 'Ba đỉnh núi, đỉnh giữa cao nhất.', ['富士山', 'ふじさん', 'Núi Phú Sĩ']],
      ['kawa', '川', 'Xuyên', 'かわ', 'セン', 'かわ', 'sông', '🏞️', 'Ba dòng nước chảy xuôi.', ['ナイル川', 'ナイルがわ', 'Sông Nile']],
      ['ta', '田', 'Điền', 'た', 'デン', 'た', 'ruộng', '🌾', 'Thửa ruộng chia bốn ô.', ['田中さん', 'たなかさん', 'Anh/chị Tanaka']],
      ['sora', '空', 'Không', 'そら', 'クウ', 'そら', 'bầu trời, trống', '🌌', 'Trên là cái hang, dưới là chữ “công” 工: khoảng trống mênh mông.', ['空気', 'くうき', 'Không khí']],
      ['ten', '天', 'Thiên', 'あま', 'テン', 'てん', 'trời', '🌤️', 'Một gạch nằm trên đầu người 大: bầu trời.', ['天気', 'てんき', 'Thời tiết']],
      ['ame', '雨', 'Vũ', 'あめ', 'ウ', 'あめ', 'mưa', '🌧️', 'Đám mây với bốn giọt mưa rơi.', ['大雨', 'おおあめ', 'Mưa to']],
      ['kiki', '気', 'Khí', '', 'キ', 'き', 'không khí, tinh thần', '💨', 'Hơi nước bốc lên từ nồi cơm.', ['元気', 'げんき', 'Khỏe mạnh']],
      ['hana', '花', 'Hoa', 'はな', 'カ', 'はな', 'hoa', '🌸', 'Bộ cỏ 艹 ở trên: cỏ biến hóa 化 thành hoa.', ['花見', 'はなみ', 'Ngắm hoa']],
      ['sakana', '魚', 'Ngư', 'さかな', 'ギョ', 'さかな', 'cá', '🐟', 'Đầu cá, vảy ở giữa, đuôi là bốn chấm.', ['金魚', 'きんぎょ', 'Cá vàng']],
    ],
  },
  {
    group: 'Con người và cơ thể', intro: 'Phần lớn là hình vẽ người và bộ phận cơ thể.',
    rows: [
      ['hito', '人', 'Nhân', 'ひと', 'ジン, ニン', 'ひと', 'người', '🚶', 'Một người đang bước, thấy rõ hai chân.', ['日本人', 'にほんじん', 'Người Nhật']],
      ['otoko', '男', 'Nam', 'おとこ', 'ダン, ナン', 'おとこ', 'đàn ông', '👨', 'Dùng sức 力 làm ruộng 田.', ['男の人', 'おとこ-の-ひと', 'Người đàn ông']],
      ['onna', '女', 'Nữ', 'おんな', 'ジョ', 'おんな', 'phụ nữ', '👩', 'Người phụ nữ ngồi bắt chéo chân.', ['女の人', 'おんな-の-ひと', 'Người phụ nữ']],
      ['ko', '子', 'Tử', 'こ', 'シ', 'こ', 'con, đứa trẻ', '👶', 'Em bé quấn tã, dang hai tay.', ['子ども', 'こども', 'Trẻ con']],
      ['chichi', '父', 'Phụ', 'ちち', 'フ', 'ちち', 'bố', '👨‍👧', 'Hai hàng lông mày và bộ ria bắt chéo của bố.', ['お父さん', 'おとうさん', 'Bố']],
      ['haha', '母', 'Mẫu', 'はは', 'ボ', 'はは', 'mẹ', '🤱', 'Người mẹ, hai chấm là bầu sữa.', ['お母さん', 'おかあさん', 'Mẹ']],
      ['tomo', '友', 'Hữu', 'とも', 'ユウ', 'とも', 'bạn', '🤝', 'Hai bàn tay đan vào nhau.', ['友だち', 'ともだち', 'Bạn bè']],
      ['watashi', '私', 'Tư', 'わたし', 'シ', 'わたし', 'tôi, riêng tư', '🙋', 'Lúa 禾 của mình, ôm về phía mình ム.', ['私たち', 'わたしたち', 'Chúng tôi']],
      ['na', '名', 'Danh', 'な', 'メイ', 'な', 'tên', '🏷️', 'Chiều tối 夕 không thấy mặt, phải dùng miệng 口 gọi tên.', ['名前', 'なまえ', 'Tên']],
      ['kuchi', '口', 'Khẩu', 'くち', 'コウ', 'くち', 'miệng', '👄', 'Cái miệng mở vuông.', ['入口', 'いりぐち', 'Lối vào']],
      ['me', '目', 'Mục', 'め', 'モク', 'め', 'mắt', '👁️', 'Con mắt dựng đứng, có tròng ở giữa.', ['目薬', 'めぐすり', 'Thuốc nhỏ mắt']],
      ['mimi', '耳', 'Nhĩ', 'みみ', 'ジ', 'みみ', 'tai', '👂', 'Vành tai với các nếp bên trong.', ['耳たぶ', 'みみたぶ', 'Dái tai']],
      ['te', '手', 'Thủ', 'て', 'シュ', 'て', 'tay', '✋', 'Bàn tay với các ngón xòe ra.', ['手紙', 'てがみ', 'Lá thư']],
      ['ashi', '足', 'Túc', 'あし', 'ソク', 'あし', 'chân', '🦶', 'Trên là đầu gối 口, dưới là bàn chân đang bước.', ['足音', 'あしおと', 'Tiếng bước chân']],
    ],
  },
  {
    group: 'Vị trí và phương hướng', intro: 'Rất hay gặp trên biển chỉ đường và trong nhà ga.',
    rows: [
      ['ue', '上', 'Thượng', 'うえ', 'ジョウ', 'うえ', 'trên', '⬆️', 'Vạch nằm phía trên mặt đất.', ['上手', 'じょうず', 'Giỏi']],
      ['shita', '下', 'Hạ', 'した', 'カ, ゲ', 'した', 'dưới', '⬇️', 'Vạch nằm phía dưới mặt đất.', ['地下鉄', 'ちかてつ', 'Tàu điện ngầm']],
      ['naka', '中', 'Trung', 'なか', 'チュウ', 'なか', 'trong, giữa', '🎯', 'Mũi tên xuyên qua chính giữa cái ô.', ['中国', 'ちゅうごく', 'Trung Quốc']],
      ['soto', '外', 'Ngoại', 'そと', 'ガイ', 'そと', 'ngoài', '🚪', 'Buổi tối 夕 ra ngoài đi bói ト.', ['外国', 'がいこく', 'Nước ngoài']],
      ['hidari', '左', 'Tả', 'ひだり', 'サ', 'ひだり', 'trái', '⬅️', 'Bàn tay cầm thước 工: tay trái giữ thước.', ['左手', 'ひだりて', 'Tay trái']],
      ['migi', '右', 'Hữu', 'みぎ', 'ウ, ユウ', 'みぎ', 'phải', '➡️', 'Bàn tay đưa cơm vào miệng 口: tay phải.', ['右手', 'みぎて', 'Tay phải']],
      ['mae', '前', 'Tiền', 'まえ', 'ゼン', 'まえ', 'trước', '⏮️', 'Hai cái sừng dẫn đường ở phía trước.', ['午前', 'ごぜん', 'Buổi sáng (AM)']],
      ['ato', '後', 'Hậu', 'あと, うし(ろ)', 'ゴ, コウ', 'あと', 'sau', '⏭️', 'Bước đi 彳 bị dây buộc chân nên tụt lại phía sau.', ['午後', 'ごご', 'Buổi chiều (PM)']],
      ['higashi', '東', 'Đông', 'ひがし', 'トウ', 'ひがし', 'đông', '🌅', 'Mặt trời 日 mọc sau thân cây 木.', ['東京', 'とうきょう', 'Tokyo']],
      ['nishi', '西', 'Tây', 'にし', 'セイ, サイ', 'にし', 'tây', '🌇', 'Con chim về tổ lúc mặt trời lặn.', ['西口', 'にしぐち', 'Cửa tây']],
      ['minami', '南', 'Nam', 'みなみ', 'ナン', 'みなみ', 'nam', '🌴', 'Căn nhà ấm áp có cây mọc trên mái.', ['南口', 'みなみぐち', 'Cửa nam']],
      ['kita', '北', 'Bắc', 'きた', 'ホク', 'きた', 'bắc', '🧭', 'Hai người ngồi tựa lưng nhau cho đỡ lạnh.', ['北海道', 'ほっかいどう', 'Hokkaido']],
    ],
  },
  {
    group: 'Thời gian', intro: 'Dùng để nói giờ, ngày và lịch hẹn.',
    rows: [
      ['toshi', '年', 'Niên', 'とし', 'ネン', 'とし', 'năm (thời gian)', '📅', 'Người gánh lúa về, mỗi năm một vụ.', ['来年', 'らいねん', 'Năm sau']],
      ['toki', '時', 'Thời', 'とき', 'ジ', 'とき', 'giờ, lúc', '⏰', 'Nhìn mặt trời 日 trên chùa 寺 để biết giờ.', ['時間', 'じかん', 'Thời gian']],
      ['fun', '分', 'Phân', 'わ(かる)', 'フン, ブン', 'ふん', 'phút, chia', '⏱️', 'Con dao 刀 chẻ đôi 八: chia ra.', ['分かる', 'わかる', 'Hiểu']],
      ['han', '半', 'Bán', 'なか(ば)', 'ハン', 'はん', 'một nửa', '🌗', 'Một nét dọc chẻ đôi mọi thứ.', ['半分', 'はんぶん', 'Một nửa']],
      ['ima', '今', 'Kim', 'いま', 'コン', 'いま', 'bây giờ', '👇', 'Dưới mái nhà, ngay lúc này.', ['今日', 'きょう', 'Hôm nay']],
      ['mai', '毎', 'Mỗi', '', 'マイ', 'まい', 'mỗi', '🔁', 'Mẹ 母 đội nón đi làm mỗi ngày.', ['毎日', 'まいにち', 'Mỗi ngày']],
      ['gogo', '午', 'Ngọ', '', 'ゴ', 'ご', 'giữa trưa', '🕛', 'Giờ Ngọ là giữa trưa.', ['午前', 'ごぜん', 'Buổi sáng (AM)']],
      ['shuu', '週', 'Chu', '', 'シュウ', 'しゅう', 'tuần', '🗓️', 'Đi 辶 hết một vòng 周 là một tuần.', ['今週', 'こんしゅう', 'Tuần này']],
      ['aida', '間', 'Gian', 'あいだ', 'カン', 'あいだ', 'khoảng giữa', '⛩️', 'Ánh mặt trời 日 lọt qua khe cổng 門.', ['一週間', 'いっしゅうかん', 'Một tuần lễ']],
      ['nani', '何', 'Hà', 'なに, なん', 'カ', 'なに', 'cái gì', '❓', 'Một người 亻 đặt câu hỏi: “cái gì đấy?”.', ['何時', 'なんじ', 'Mấy giờ']],
    ],
  },
  {
    group: 'Hành động', intro: 'Chữ Hán giữ nghĩa, phần đuôi hiragana cho biết thì của động từ.',
    rows: [
      ['iku', '行', 'Hành', 'い(く)', 'コウ', 'いく', 'đi', '🚶‍♂️', 'Vẽ một ngã tư đường.', ['銀行', 'ぎんこう', 'Ngân hàng']],
      ['kuru', '来', 'Lai', 'く(る)', 'ライ', 'くる', 'đến', '🌾', 'Cây lúa 木 trĩu hạt, mùa gặt đến.', ['来週', 'らいしゅう', 'Tuần sau']],
      ['miru', '見', 'Kiến', 'み(る)', 'ケン', 'みる', 'nhìn, xem', '👀', 'Con mắt 目 mọc chân đi xem khắp nơi.', ['見せる', 'みせる', 'Cho xem']],
      ['kiku', '聞', 'Văn', 'き(く)', 'ブン', 'きく', 'nghe, hỏi', '👂', 'Cái tai 耳 áp vào cổng 門.', ['新聞', 'しんぶん', 'Tờ báo']],
      ['taberu', '食', 'Thực', 'た(べる)', 'ショク', 'たべる', 'ăn', '🍚', 'Mái che trên đồ ăn ngon 良.', ['食べ物', 'たべもの', 'Đồ ăn']],
      ['nomu', '飲', 'Ẩm', 'の(む)', 'イン', 'のむ', 'uống', '🥤', 'Đồ ăn 食 cạnh người há miệng 欠.', ['飲み物', 'のみもの', 'Đồ uống']],
      ['yomu', '読', 'Độc', 'よ(む)', 'ドク', 'よむ', 'đọc', '📖', 'Lời 言 đem bán 売: đọc rao thành tiếng.', ['読み方', 'よみかた', 'Cách đọc']],
      ['kaku', '書', 'Thư', 'か(く)', 'ショ', 'かく', 'viết', '✍️', 'Bàn tay cầm bút phía trên tờ giấy 日.', ['図書館', 'としょかん', 'Thư viện']],
      ['hanasu', '話', 'Thoại', 'はな(す)', 'ワ', 'はなす', 'nói chuyện', '💬', 'Lời 言 đi qua cái lưỡi 舌.', ['電話', 'でんわ', 'Điện thoại']],
      ['iu', '言', 'Ngôn', 'い(う)', 'ゲン', 'いう', 'nói', '🗣️', 'Lời bay ra thành từng dòng từ cái miệng 口.', ['言葉', 'ことば', 'Từ ngữ']],
      ['kau', '買', 'Mãi', 'か(う)', 'バイ', 'かう', 'mua', '🛒', 'Giỏ lưới ở trên, vỏ sò 貝 (tiền xưa) ở dưới.', ['買い物', 'かいもの', 'Mua sắm']],
      ['deru', '出', 'Xuất', 'で(る), だ(す)', 'シュツ', 'でる', 'ra', '📤', 'Mầm cây vươn ra khỏi hố.', ['出口', 'でぐち', 'Lối ra']],
      ['hairu', '入', 'Nhập', 'はい(る), い(れる)', 'ニュウ', 'はいる', 'vào', '📥', 'Người cúi đầu chui vào cửa lều.', ['入る', 'はいる', 'Đi vào']],
      ['yasumu', '休', 'Hưu', 'やす(む)', 'キュウ', 'やすむ', 'nghỉ', '😴', 'Người 亻 tựa vào gốc cây 木.', ['休み', 'やすみ', 'Ngày nghỉ']],
      ['tatsu', '立', 'Lập', 'た(つ)', 'リツ', 'たつ', 'đứng', '🧍', 'Người đứng thẳng trên mặt đất.', ['国立', 'こくりつ', 'Quốc lập']],
      ['au', '会', 'Hội', 'あ(う)', 'カイ', 'あう', 'gặp', '👥', 'Mọi người tụ lại dưới một mái nhà.', ['会社', 'かいしゃ', 'Công ty']],
    ],
  },
  {
    group: 'Tính chất', intro: 'Các tính từ cơ bản, đọc với đuôi い.',
    rows: [
      ['ookii', '大', 'Đại', 'おお(きい)', 'ダイ, タイ', 'おおきい', 'to', '🙆', 'Người dang rộng hai tay: to thế này!', ['大学', 'だいがく', 'Đại học']],
      ['chiisai', '小', 'Tiểu', 'ちい(さい), こ', 'ショウ', 'ちいさい', 'nhỏ', '🤏', 'Ba nét chụm lại cho nhỏ.', ['小学校', 'しょうがっこう', 'Trường tiểu học']],
      ['takai', '高', 'Cao', 'たか(い)', 'コウ', 'たかい', 'cao, đắt', '🏯', 'Vẽ một tòa tháp nhiều tầng.', ['高校', 'こうこう', 'Trường cấp ba']],
      ['yasui', '安', 'An', 'やす(い)', 'アン', 'やすい', 'rẻ, yên ổn', '🏠', 'Người phụ nữ 女 dưới mái nhà: yên ổn.', ['安心', 'あんしん', 'An tâm']],
      ['atarashii', '新', 'Tân', 'あたら(しい)', 'シン', 'あたらしい', 'mới', '✨', 'Cầm rìu 斤 đốn cây 木, lộ ra thớ gỗ mới.', ['新年', 'しんねん', 'Năm mới']],
      ['furui', '古', 'Cổ', 'ふる(い)', 'コ', 'ふるい', 'cũ', '🪦', 'Mười 十 đời miệng 口 truyền lại.', ['中古', 'ちゅうこ', 'Đồ cũ']],
      ['nagai', '長', 'Trường', 'なが(い)', 'チョウ', 'ながい', 'dài', '💇', 'Người tóc dài bay trong gió.', ['社長', 'しゃちょう', 'Giám đốc']],
      ['shiroi', '白', 'Bạch', 'しろ(い)', 'ハク', 'しろい', 'trắng', '🤍', 'Mặt trời 日 có một tia sáng trắng trên đầu.', ['白い', 'しろい', 'Màu trắng']],
      ['ooi', '多', 'Đa', 'おお(い)', 'タ', 'おおい', 'nhiều', '🌛', 'Hai buổi tối 夕 chồng lên nhau: nhiều.', ['多分', 'たぶん', 'Có lẽ']],
      ['sukunai', '少', 'Thiểu', 'すく(ない), すこ(し)', 'ショウ', 'すくない', 'ít', '🫰', 'Đã nhỏ 小 còn bị cắt thêm một nét.', ['少し', 'すこし', 'Một chút']],
    ],
  },
  {
    group: 'Trường học và đời sống', intro: 'Ghép các chữ này lại là đọc được rất nhiều từ hằng ngày.',
    rows: [
      ['hon', '本', 'Bản', 'もと', 'ホン', 'ほん', 'sách, gốc', '📕', 'Cây 木 có vạch đánh dấu ở gốc rễ.', ['日本', 'にほん', 'Nhật Bản']],
      ['manabu', '学', 'Học', 'まな(ぶ)', 'ガク', 'まなぶ', 'học', '🎓', 'Mái trường che đứa trẻ 子 ngồi học.', ['学生', 'がくせい', 'Học sinh, sinh viên']],
      ['kou', '校', 'Hiệu', '', 'コウ', 'こう', 'trường', '🏫', 'Tòa nhà gỗ 木 nơi mọi người giao 交 lưu.', ['学校', 'がっこう', 'Trường học']],
      ['ikiru', '生', 'Sinh', 'い(きる), う(まれる)', 'セイ', 'いきる', 'sống, sinh ra', '🌿', 'Cây non mọc lên từ mặt đất 土.', ['先生', 'せんせい', 'Thầy cô giáo']],
      ['saki', '先', 'Tiên', 'さき', 'セン', 'さき', 'trước, đầu tiên', '🥇', 'Hai chân chạy trước mọi người.', ['先週', 'せんしゅう', 'Tuần trước']],
      ['go_lang', '語', 'Ngữ', 'かた(る)', 'ゴ', 'ご', 'ngôn ngữ', '🗨️', 'Bên trái là 言 (lời). Bên phải là năm 五 cái miệng 口 cùng nói.', ['日本語', 'にほんご', 'Tiếng Nhật']],
      ['kuni', '国', 'Quốc', 'くに', 'コク', 'くに', 'đất nước', '🗾', 'Viên ngọc 玉 được đường biên bao quanh.', ['国', 'くに', 'Đất nước']],
      ['sha', '社', 'Xã', 'やしろ', 'シャ', 'しゃ', 'công ty, đền', '🏢', 'Nơi thờ 礻 thần đất 土, sau này là chỗ đông người.', ['社員', 'しゃいん', 'Nhân viên công ty']],
      ['kuruma', '車', 'Xa', 'くるま', 'シャ', 'くるま', 'xe', '🚗', 'Cỗ xe nhìn từ trên xuống: hai bánh và trục.', ['電車', 'でんしゃ', 'Tàu điện']],
      ['den', '電', 'Điện', '', 'デン', 'でん', 'điện', '⚡', 'Mưa 雨 ở trên, tia sét ở dưới.', ['電気', 'でんき', 'Điện, đèn']],
      ['eki', '駅', 'Dịch', '', 'エキ', 'えき', 'nhà ga', '🚉', 'Trạm thay ngựa 馬 ngày xưa.', ['駅前', 'えきまえ', 'Trước nhà ga']],
      ['mise', '店', 'Điếm', 'みせ', 'テン', 'みせ', 'cửa hàng', '🏪', 'Mái hiên 广 che quầy hàng bên trong.', ['店員', 'てんいん', 'Nhân viên cửa hàng']],
      ['michi', '道', 'Đạo', 'みち', 'ドウ', 'みち', 'con đường', '🛣️', 'Cái đầu 首 dẫn bước chân 辶 đi trên đường.', ['水道', 'すいどう', 'Nước máy']],
    ],
  },
];

export const KANJI_SECTIONS = groups.map(({ group, intro }) => ({ group, intro }));

export const KANJI_DATA: Character[] = groups.flatMap(({ group, rows }) =>
  rows.map(([id, char, hanviet, kun, on, say, meaning, symbol, story, [word, kana, wordMeaning]]) => ({
    id: `kan_${id}`,
    char,
    say,
    romaji: toRomaji(say),
    type: 'kanji' as const,
    category: group,
    hanviet,
    kun,
    on,
    meaning,
    mnemonic: story,
    illustration: { concept: `${hanviet}: ${meaning}`, symbol },
    example: { word, kana: readSentence(kana).ja, romaji: readSentence(kana).romaji.toLowerCase(), meaning: wordMeaning },
  }))
);
