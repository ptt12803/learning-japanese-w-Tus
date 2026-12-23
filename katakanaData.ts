import { Character } from '../types';

/*
 * DỮ LIỆU KATAKANA
 * ----------------
 * Muốn sửa mẹo nhớ hay từ ví dụ thì sửa ngay trong các dòng bên dưới.
 * Cách đọc dùng dấu gạch trên đầu cho âm kéo dài: ā ī ū ē ō  (コーヒー = kōhī).
 */

// Bốn nhóm hiện trên trang Katakana
export const KATAKANA_GROUPS = {
  base: 'Bảng gốc 46 chữ',
  marks: 'Biến âm ゛ ゜',
  combo: 'Âm ghép ャ ュ ョ',
  loan: 'Âm ngoại lai',
} as const;

type Example = [word: string, romaji: string, meaning: string];

const make = (
  id: string,
  char: string,
  romaji: string,
  category: string,
  symbol: string,
  concept: string,
  mnemonic: string,
  example?: Example
): Character => ({
  id: `k_${id}`,
  char,
  romaji,
  type: 'katakana',
  category,
  mnemonic,
  illustration: { concept, symbol },
  example: example && { word: example[0], kana: example[0], romaji: example[1], meaning: example[2] },
});

/* ---------- 1. BẢNG GỐC ---------- */
// [id, chữ, cách đọc, hình, hình gợi nhớ, câu chuyện, [từ, cách đọc, nghĩa]]
const base: [string, string, string, string, string, string, Example?][] = [
  ['a', 'ア', 'a', '🏠', 'Góc mái nhà nhọn', 'Góc mái nhà nhọn, có cái ăng-ten thò xuống: “A”. Cách nhìn khác: nét gập phía trên là lưỡi rìu, nét cong bên dưới là cán. Rìu rơi trúng chân thì hét “A!”.', ['アイス', 'aisu', 'Kem']],
  ['i', 'イ', 'i', '🧍', 'Người đứng nghiêng', 'Một người đứng nghiêng, mảnh như cây kim. Đây cũng là bộ nhân đứng 亻 trong chữ Hán.', ['イヤホン', 'iyahon', 'Tai nghe']],
  ['u', 'ウ', 'u', '👒', 'Cái nón có chóp', 'Cái nón che đầu có chóp nhọn, cũng như mái nhà có ống khói: “u”.', ['ウイルス', 'uirusu', 'Vi-rút']],
  ['e', 'エ', 'e', '🪜', 'Cái thang', 'Bậc trên, bậc dưới, ở giữa là thanh đứng: cái thang chữ E. Cách nhìn khác: sàn trên, sàn dưới, dây cáp ở giữa: thang máy (elevator), chữ E đầu tiên.', ['エレベーター', 'erebētā', 'Thang máy']],
  ['o', 'オ', 'o', '🤸', 'Chữ thập có móc', 'Chữ thập có thêm cái móc, như người vung tay đá chân hét “Ố!”.', ['オレンジ', 'orenji', 'Quả cam']],

  ['ka', 'カ', 'ka', '🥋', 'か bỏ dấu phẩy', 'Giống か bỏ dấu phẩy, nét cứng như lưỡi dao, chém karate.', ['カメラ', 'kamera', 'Máy ảnh']],
  ['ki', 'キ', 'ki', '🔑', 'Chìa khóa hai răng', 'Là き bỏ phần cong bên dưới. Hai gạch ngang là hai răng của chìa khóa (key).', ['キウイ', 'kiui', 'Quả kiwi']],
  ['ku', 'ク', 'ku', '🐦', 'Mỏ chim quặp xuống', 'Cái mỏ chim quặp xuống, kêu “cúc cu”.', ['クッキー', 'kukkī', 'Bánh quy']],
  ['ke', 'ケ', 'ke', '✂️', 'Chữ K bị cắt', 'Chữ K bị cắt một nhát nên đứng nghiêng.', ['ケーキ', 'kēki', 'Bánh kem']],
  ['ko', 'コ', 'ko', '📦', 'Cái hộp mở nắp', 'Cái hộp mở nắp bên trái, có đúng hai góc vuông.', ['コーヒー', 'kōhī', 'Cà phê']],

  ['sa', 'サ', 'sa', '🔱', 'Cây ba chĩa', 'Cây ba chĩa, cũng là cái cào: cào đất nghe “sà sà”. Cách nhìn khác: giống bộ thảo 艹 (cỏ, rau) trong chữ Hán. Rau thì làm sa-lát.', ['サラダ', 'sarada', 'Sa-lát']],
  ['shi', 'シ', 'shi', '😏', 'Mặt cười, nét hất lên', 'Hai mắt xếp dọc bên trái, nụ cười hất từ DƯỚI lên. Ngược với ツ.', ['シール', 'shīru', 'Miếng dán, sticker']],
  ['su', 'ス', 'su', '⛷️', 'Người trượt dốc', 'Người trượt “suuu” xuống dốc, một chân duỗi ra sau.', ['スマホ', 'sumaho', 'Điện thoại thông minh']],
  ['se', 'セ', 'se', 'せ', 'せ viết góc cạnh', 'Giống せ hiragana nhưng góc cạnh và bớt một nét. Biết せ rồi thì được tặng luôn chữ này.', ['セール', 'sēru', 'Giảm giá']],
  ['so', 'ソ', 'so', '🪡', 'Nét rơi từ trên xuống', 'Nét dài rơi từ TRÊN xuống như sợi chỉ thả từ mũi kim (sew). Ngược với ン.', ['ソース', 'sōsu', 'Nước xốt']],

  ['ta', 'タ', 'ta', '🌇', 'ク thêm một gạch', 'Giống ク thêm một gạch trong bụng. Trông y như chữ Hán 夕 (buổi chiều): chiều rồi, “ta” về.', ['タクシー', 'takushī', 'Taxi']],
  ['chi', 'チ', 'chi', '⚓', 'Cái mỏ neo', 'Cái mỏ neo, cũng như số 7 có thêm một gạch. Cách nhìn khác: cổ động viên (cheerleader) dang ngang hai tay, đầu nghiêng: “chi!”.', ['チーズ', 'chīzu', 'Phô mai']],
  ['tsu', 'ツ', 'tsu', '🌊', 'Hai mắt rơi từ trên', 'Hai giọt nước xếp ngang ở trên, con sóng tsunami rơi từ TRÊN xuống. Ngược với シ.', ['ツアー', 'tsuā', 'Tour du lịch']],
  ['te', 'テ', 'te', '✋', 'Chữ T hai gạch', 'Chữ T có thêm một gạch trên đầu. “Te” là bàn tay. Cách nhìn khác: hai thanh ngang và một thân cột: ăng-ten của tivi (television).', ['テレビ', 'terebi', 'Tivi']],
  ['to', 'ト', 'to', 'T', 'Chữ T thiếu một nửa', 'Chữ T bị mất một nửa bên trái, cũng như cây đinh đóng trên tường. Cách nhìn khác: một thân dọc, một nhánh chìa sang phải để treo túi tote.', ['トマト', 'tomato', 'Cà chua']],

  ['na', 'ナ', 'na', '🔪', 'Con dao thái', 'Con dao thái (knife) có thêm một gạch ngang chắn tay.', ['ナイフ', 'naifu', 'Con dao']],
  ['ni', 'ニ', 'ni', '✌️', 'Hai gạch', 'Hai gạch là số hai. Số 2 tiếng Nhật viết 二 và cũng đọc “ni”.', ['テニス', 'tenisu', 'Quần vợt']],
  ['nu', 'ヌ', 'nu', '🍜', 'Đũa gắp mì', 'Đôi đũa bắt chéo gắp sợi mì (noodle).', ['ヌードル', 'nūdoru', 'Mì']],
  ['ne', 'ネ', 'ne', '🌲', 'Cây thông rậm rạp', 'Cây thông rậm rạp, chấm trên cùng là ngọn cây. Cách nhìn khác: chấm trên cùng là nút thắt, thân thả dọc, hai vạt xòe hai bên: cà vạt (necktie).', ['ネクタイ', 'nekutai', 'Cà vạt']],
  ['no', 'ノ', 'no', '🙅', 'Một nét chéo duy nhất', 'Một nét chéo duy nhất như gạch bỏ: “No!”.', ['ノート', 'nōto', 'Quyển vở']],

  ['ha', 'ハ', 'ha', '🦵', 'Hai chân dang ra', 'Hai chân dang ra, cũng như một ngọn núi nhỏ tách đôi. Cách nhìn khác: hai nét tách ra như hai nếp nhăn lúc cười “ha ha”. Cũng là số 八, đọc “hachi”.', ['ハム', 'hamu', 'Giăm bông']],
  ['hi', 'ヒ', 'hi', '🪑', 'Cái ghế', 'Cái ghế tựa nhìn nghiêng. Ngồi lên duỗi chân trước máy sưởi (heater).', ['ヒーター', 'hītā', 'Máy sưởi']],
  ['fu', 'フ', 'fu', '🗻', 'Sườn núi Phú Sĩ', 'Một nét gập như sườn núi Phú Sĩ (Fuji). Cách nhìn khác: mép trên và mép phải của lá cờ (flag) bị gió thổi “phù”.', ['フルーツ', 'furūtsu', 'Trái cây']],
  ['he', 'ヘ', 'he', '⛰️', 'Y hệt へ', 'Y hệt へ hiragana, một ngọn núi nhỏ. Học một được hai.', ['ヘルメット', 'herumetto', 'Mũ bảo hiểm']],
  ['ho', 'ホ', 'ho', '✝️', 'Thánh giá có hai chân', 'Cây thánh giá (holy) có hai chân chống hai bên.', ['ホテル', 'hoteru', 'Khách sạn']],

  ['ma', 'マ', 'ma', '🧵', 'Cuộn chỉ', 'Cuộn chỉ đang thả đầu dây, cũng như dấu phẩy có mái che. Cách nhìn khác: nét gập ôm lấy sống mũi, nét ngắn là quai bên dưới: khẩu trang (mask).', ['マスク', 'masuku', 'Khẩu trang']],
  ['mi', 'ミ', 'mi', '🐱', 'Ba sợi râu mèo', 'Ba gạch như số 3, là ba sợi râu của con mèo tên Mi.', ['ミルク', 'miruku', 'Sữa']],
  ['mu', 'ム', 'mu', '⛺', 'Túp lều', 'Túp lều nhìn từ phía trước, cũng như cái miệng đang há: “mu”. Cách nhìn khác: cái mõm bò nhìn nghiêng, kêu “mu…”.', ['ゲーム', 'gēmu', 'Trò chơi điện tử']],
  ['me', 'メ', 'me', '⚔️', 'Hai kiếm bắt chéo', 'Hai thanh kiếm bắt chéo thành dấu X. Cách nhìn khác: mắt nhân vật hoạt hình lúc choáng là hình chữ X. “Me” tiếng Nhật chính là mắt.', ['メール', 'mēru', 'Email']],
  ['mo', 'モ', 'mo', '🎣', 'も viết góc cạnh', 'Giống も viết góc cạnh: cái móc câu có hai miếng mồi, muốn thêm (more) cá.', ['メモ', 'memo', 'Ghi chú']],

  ['ya', 'ヤ', 'ya', '🎯', 'Phi tiêu phóng đi', 'Cái ná bắn phi tiêu phóng đi: “ya!”. Cách nhìn khác: là や hiragana bỏ dấu phẩy nhỏ ở trên và viết cho góc cạnh.', ['タイヤ', 'taiya', 'Lốp xe']],
  ['yu', 'ユ', 'yu', '🛁', 'Cái bồn tắm', 'Chữ U nằm nghiêng, như cái bồn tắm đặt trên nền nhà. Nước nóng tiếng Nhật là “yu”.', ['ユーチューブ', 'yūchūbu', 'YouTube']],
  ['yo', 'ヨ', 'yo', 'Ǝ', 'Chữ E quay ngược', 'Chữ E quay ngược, cũng như cái kệ ba ngăn: “Yo!”.', ['ヨガ', 'yoga', 'Yoga']],

  ['ra', 'ラ', 'ra', '🥣', 'Bát ramen bốc khói', 'Là フ thêm một vạch trên đầu: bát ramen có làn khói bay lên.', ['カラオケ', 'karaoke', 'Karaoke']],
  ['ri', 'リ', 'ri', '🎋', 'Hai nét sổ thẳng', 'Hai nét sổ thẳng như dòng sông (river). Gần như y hệt り.', ['リモコン', 'rimokon', 'Điều khiển từ xa']],
  ['ru', 'ル', 'ru', '🏃', 'Hai chân đang chạy', 'Chân trái duỗi ra sau, chân phải hất lên phía trước: đang chạy (run).', ['ルール', 'rūru', 'Quy tắc']],
  ['re', 'レ', 're', '✔️', 'Dấu tick', 'Một nét như dấu tick. “Rê” chuột vào ô rồi tick.', ['レモン', 'remon', 'Quả chanh vàng']],
  ['ro', 'ロ', 'ro', '🤖', 'Cái hộp vuông', 'Cái hộp vuông, cái miệng vuông, đúng là đầu robot.', ['ロボット', 'robotto', 'Robot']],

  ['wa', 'ワ', 'wa', '👄', 'Cái miệng mở', 'Cái miệng mở to, cũng như cái hộp thiếu đáy: “wa!”. Cách nhìn khác: là ウ bỏ ống khói. Trông như miệng ly rượu vang (wine) nhìn ngang.', ['ワイン', 'wain', 'Rượu vang']],
  ['wo', 'ヲ', 'o', 'を', 'Gần như không gặp', 'Bản katakana của を, đọc là “o”. Từ mượn không dùng chữ này, bạn chỉ cần nhận mặt.'],
  ['n', 'ン', 'n', '😉', 'Nháy một mắt', 'Một mắt nằm thấp bên trái, nụ cười hất từ dưới lên. Khác ソ ở hướng nét dài.', ['パン', 'pan', 'Bánh mì']],
];

/* ---------- 2. BIẾN ÂM ---------- */
// [id, chữ gốc, cách đọc gốc, chữ mới, cách đọc mới, từ ví dụ]
const marks: [string, string, string, string, string, Example?][] = [
  ['ga', 'カ', 'ka', 'ガ', 'ga', ['ガス', 'gasu', 'Khí ga']],
  ['gi', 'キ', 'ki', 'ギ', 'gi', ['ギター', 'gitā', 'Đàn ghi-ta']],
  ['gu', 'ク', 'ku', 'グ', 'gu', ['グラス', 'gurasu', 'Ly thủy tinh']],
  ['ge', 'ケ', 'ke', 'ゲ', 'ge', ['ゲーム', 'gēmu', 'Trò chơi điện tử']],
  ['go', 'コ', 'ko', 'ゴ', 'go', ['ゴルフ', 'gorufu', 'Môn golf']],
  ['za', 'サ', 'sa', 'ザ', 'za', ['ピザ', 'piza', 'Pizza']],
  ['ji', 'シ', 'shi', 'ジ', 'ji', ['オレンジ', 'orenji', 'Quả cam']],
  ['zu', 'ス', 'su', 'ズ', 'zu', ['チーズ', 'chīzu', 'Phô mai']],
  ['ze', 'セ', 'se', 'ゼ', 'ze', ['ゼリー', 'zerī', 'Thạch']],
  ['zo', 'ソ', 'so', 'ゾ', 'zo', ['リゾート', 'rizōto', 'Khu nghỉ dưỡng']],
  ['da', 'タ', 'ta', 'ダ', 'da', ['サラダ', 'sarada', 'Sa-lát']],
  ['di', 'チ', 'chi', 'ヂ', 'ji'],
  ['du', 'ツ', 'tsu', 'ヅ', 'zu'],
  ['de', 'テ', 'te', 'デ', 'de', ['デザート', 'dezāto', 'Món tráng miệng']],
  ['do', 'ト', 'to', 'ド', 'do', ['ドア', 'doa', 'Cửa']],
  ['ba', 'ハ', 'ha', 'バ', 'ba', ['バス', 'basu', 'Xe buýt']],
  ['bi', 'ヒ', 'hi', 'ビ', 'bi', ['ビール', 'bīru', 'Bia']],
  ['bu', 'フ', 'fu', 'ブ', 'bu', ['テーブル', 'tēburu', 'Cái bàn']],
  ['be', 'ヘ', 'he', 'ベ', 'be', ['ベッド', 'beddo', 'Giường']],
  ['bo', 'ホ', 'ho', 'ボ', 'bo', ['ボタン', 'botan', 'Nút bấm']],
  ['pa', 'ハ', 'ha', 'パ', 'pa', ['パスタ', 'pasuta', 'Mì Ý']],
  ['pi', 'ヒ', 'hi', 'ピ', 'pi', ['ピアノ', 'piano', 'Đàn piano']],
  ['pu', 'フ', 'fu', 'プ', 'pu', ['プリン', 'purin', 'Bánh flan']],
  ['pe', 'ヘ', 'he', 'ペ', 'pe', ['ペン', 'pen', 'Cái bút']],
  ['po', 'ホ', 'ho', 'ポ', 'po', ['スポーツ', 'supōtsu', 'Thể thao']],
];

/* ---------- 3. ÂM GHÉP ---------- */
const combo: [string, string, string, Example?][] = [
  ['kya', 'キャ', 'kya', ['キャンプ', 'kyanpu', 'Cắm trại']],
  ['kyu', 'キュ', 'kyu', ['バーベキュー', 'bābekyū', 'Tiệc nướng BBQ']],
  ['kyo', 'キョ', 'kyo', ['トーキョー', 'tōkyō', 'Tokyo (viết kiểu biển hiệu)']],
  ['sha', 'シャ', 'sha', ['シャツ', 'shatsu', 'Áo sơ mi']],
  ['shu', 'シュ', 'shu', ['シュート', 'shūto', 'Cú sút bóng']],
  ['sho', 'ショ', 'sho', ['ショップ', 'shoppu', 'Cửa hàng']],
  ['cha', 'チャ', 'cha', ['チャンス', 'chansu', 'Cơ hội']],
  ['chu', 'チュ', 'chu', ['シチュー', 'shichū', 'Món hầm']],
  ['cho', 'チョ', 'cho', ['チョコ', 'choko', 'Sô-cô-la']],
  ['nya', 'ニャ', 'nya', ['ニャー', 'nyā', 'Tiếng mèo kêu']],
  ['nyu', 'ニュ', 'nyu', ['ニュース', 'nyūsu', 'Tin tức']],
  ['nyo', 'ニョ', 'nyo', ['ニョッキ', 'nyokki', 'Mì gnocchi']],
  ['hya', 'ヒャ', 'hya'],
  ['hyu', 'ヒュ', 'hyu', ['ヒューズ', 'hyūzu', 'Cầu chì']],
  ['hyo', 'ヒョ', 'hyo'],
  ['mya', 'ミャ', 'mya', ['ミャンマー', 'myanmā', 'Nước Myanmar']],
  ['myu', 'ミュ', 'myu', ['ミュージック', 'myūjikku', 'Âm nhạc']],
  ['myo', 'ミョ', 'myo'],
  ['rya', 'リャ', 'rya', ['リャマ', 'ryama', 'Lạc đà không bướu']],
  ['ryu', 'リュ', 'ryu', ['リュック', 'ryukku', 'Ba lô']],
  ['ryo', 'リョ', 'ryo'],
  ['gya', 'ギャ', 'gya', ['ギャラリー', 'gyararī', 'Phòng tranh']],
  ['gyu', 'ギュ', 'gyu', ['レギュラー', 'regyurā', 'Cỡ thường, loại thường']],
  ['gyo', 'ギョ', 'gyo', ['ギョーザ', 'gyōza', 'Bánh xếp gyoza']],
  ['ja', 'ジャ', 'ja', ['ジャム', 'jamu', 'Mứt']],
  ['ju', 'ジュ', 'ju', ['ジュース', 'jūsu', 'Nước ép']],
  ['jo', 'ジョ', 'jo', ['ジョギング', 'jogingu', 'Chạy bộ']],
  ['bya', 'ビャ', 'bya'],
  ['byu', 'ビュ', 'byu', ['インタビュー', 'intabyū', 'Phỏng vấn']],
  ['byo', 'ビョ', 'byo'],
  ['pya', 'ピャ', 'pya'],
  ['pyu', 'ピュ', 'pyu', ['コンピューター', 'konpyūtā', 'Máy tính']],
  ['pyo', 'ピョ', 'pyo', ['ピョンピョン', 'pyonpyon', 'Nhảy tưng tưng']],
];

/* ---------- 4. ÂM NGOẠI LAI ---------- */
const loan: [string, string, string, Example][] = [
  ['fa', 'ファ', 'fa', ['ソファ', 'sofa', 'Ghế sofa']],
  ['fi', 'フィ', 'fi', ['フィリピン', 'firipin', 'Nước Philippines']],
  ['fe', 'フェ', 'fe', ['カフェ', 'kafe', 'Quán cà phê']],
  ['fo', 'フォ', 'fo', ['フォーク', 'fōku', 'Cái nĩa']],
  ['ti', 'ティ', 'ti', ['パーティー', 'pātī', 'Bữa tiệc']],
  ['dhi', 'ディ', 'di', ['メロディー', 'merodī', 'Giai điệu']],
  ['tu', 'トゥ', 'tu', ['タトゥー', 'tatū', 'Hình xăm']],
  ['dhu', 'ドゥ', 'du', ['ヒンドゥー', 'hindū', 'Hindu']],
  ['wi', 'ウィ', 'wi', ['ハロウィン', 'harowin', 'Halloween']],
  ['we', 'ウェ', 'we', ['ウェブ', 'webu', 'Trang web']],
  ['who', 'ウォ', 'wo', ['ウォッカ', 'wokka', 'Rượu vodka']],
  ['she', 'シェ', 'she', ['シェフ', 'shefu', 'Đầu bếp']],
  ['je', 'ジェ', 'je', ['ジェット', 'jetto', 'Máy bay phản lực']],
  ['che', 'チェ', 'che', ['チェック', 'chekku', 'Kiểm tra']],
];

const isMaru = (char: string) => 'パピプペポ'.includes(char);

export const KATAKANA_DATA: Character[] = [
  ...base.map(([id, char, romaji, symbol, concept, story, ex]) =>
    make(id, char, romaji, KATAKANA_GROUPS.base, symbol, concept, story, ex)
  ),
  ...marks.map(([id, from, fromRo, char, romaji, ex]) => {
    const mark = isMaru(char) ? '゜' : '゛';
    const name = isMaru(char) ? 'vòng tròn maru' : 'hai chấm tenten';
    const rare = ex ? '' : ` Đọc giống hệt ${romaji === 'ji' ? 'ジ' : 'ズ'} và gần như không gặp trong katakana, chỉ cần nhận mặt.`;
    return make(id, char, romaji, KATAKANA_GROUPS.marks, `${from}${mark}`, `${from} + ${mark}`,
      `Vẫn là ${from} (${fromRo}), thêm ${name} thì đọc thành “${romaji}”.${rare}`, ex);
  }),
  ...combo.map(([id, char, romaji, ex]) =>
    make(id, char, romaji, KATAKANA_GROUPS.combo, `${char[0]}+${char[1]}`, `${char[0]} + ${char[1]} nhỏ`,
      `Chữ ${char[0]} đi với ${char[1]} viết nhỏ, đọc liền một nhịp thành “${romaji}”.${ex ? '' : ' Âm này hiếm gặp trong từ mượn.'}`, ex)
  ),
  ...loan.map(([id, char, romaji, ex]) =>
    make(id, char, romaji, KATAKANA_GROUPS.loan, `${char[0]}+${char[1]}`, `${char[0]} + ${char[1]} nhỏ`,
      `Tiếng Nhật gốc không có âm “${romaji}”, nên người ta ghép ${char[0]} với ${char[1]} viết nhỏ để ghi từ nước ngoài.`, ex)
  ),
];
