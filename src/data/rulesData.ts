/*
 * DỮ LIỆU TRANG "QUY TẮC ĐỌC"
 * Muốn thêm từ, thêm cặp nghe thì copy một dòng có sẵn rồi sửa nội dung.
 */

import { QuizItem } from '../types';

export type RuleId = 'beat' | 'marks' | 'long' | 'stop' | 'combo' | 'n' | 'sounds' | 'special' | 'pitch' | 'loan' | 'lookalike' | 'read';

export interface Word {
  word: string;
  romaji: string;
  meaning: string;
}

export type Pair = [Word, Word];

export const w = (word: string, romaji: string, meaning: string): Word => ({ word, romaji, meaning });

export const RULES: { id: RuleId; sign: string; title: string }[] = [
  { id: 'beat', sign: '👏', title: 'Nhịp' },
  { id: 'marks', sign: 'ガ', title: 'Tenten, maru' },
  { id: 'long', sign: 'ー', title: 'Trường âm' },
  { id: 'stop', sign: 'ッ', title: 'Âm ngắt' },
  { id: 'combo', sign: 'ャ', title: 'Âm ghép' },
  { id: 'n', sign: 'ン', title: 'Âm mũi' },
  { id: 'sounds', sign: 'つ', title: 'Âm khó' },
  { id: 'special', sign: 'は', title: 'Đọc khác viết' },
  { id: 'pitch', sign: '⤵', title: 'Lên xuống giọng' },
  { id: 'loan', sign: 'ファ', title: 'Âm ngoại lai' },
  { id: 'lookalike', sign: 'シツ', title: 'Chữ dễ nhầm' },
  { id: 'read', sign: '読', title: 'Đọc từ thật' },
];

/* ---------- Nhịp ---------- */
export const BEAT_WORDS: Word[] = [
  w('さくら', 'sakura', 'Hoa anh đào'),
  w('にほん', 'nihon', 'Nhật Bản'),
  w('がっこう', 'gakkō', 'Trường học'),
  w('きょう', 'kyō', 'Hôm nay'),
];

const q = (question: string, options: string[], why: string): QuizItem => ({ question, options, correct: options[0], why });

export const BEAT_QUIZ: QuizItem[] = [
  q('とうきょう (Tokyo) có mấy nhịp?', ['4 nhịp', '2 nhịp', '3 nhịp', '5 nhịp'], 'と, う, きょ, う. Âm ghép きょ tính là một nhịp.'),
  q('コーヒー (cà phê) có mấy nhịp?', ['4 nhịp', '2 nhịp', '3 nhịp', '5 nhịp'], 'コ, ー, ヒ, ー. Mỗi dấu ー là một nhịp.'),
  q('きって (con tem) có mấy nhịp?', ['3 nhịp', '2 nhịp', '4 nhịp', '1 nhịp'], 'き, っ, て. Chữ っ im lặng nhưng vẫn tính một nhịp.'),
  q('しゃしん (bức ảnh) có mấy nhịp?', ['3 nhịp', '4 nhịp', '2 nhịp', '5 nhịp'], 'しゃ, し, ん. Chữ ん là một nhịp riêng.'),
];

/* ---------- Âm khó với người Việt ---------- */
export const SOUND_TIPS: { char: string; romaji: string; tip: string; example: Word }[] = [
  { char: 'つ', romaji: 'tsu', tip: 'Đầu lưỡi chạm chân răng rồi bật ra tiếng xì, như “ts” trong “cats”. Đừng đọc thành “chư” hay “xư”.', example: w('つき', 'tsuki', 'Mặt trăng') },
  { char: 'し', romaji: 'shi', tip: 'Như “sh” trong “she” nhưng môi không tròn. Nặng hơn “xi” của tiếng Việt.', example: w('しろ', 'shiro', 'Màu trắng') },
  { char: 'ふ', romaji: 'fu', tip: 'Thổi nhẹ qua hai môi như thổi nến. Răng không chạm môi như chữ “ph”.', example: w('ふゆ', 'fuyu', 'Mùa đông') },
  { char: 'ら', romaji: 'ra', tip: 'Đầu lưỡi chạm nhẹ vào lợi đúng một cái, nằm giữa “r” và “l”. Không rung lưỡi.', example: w('らいねん', 'rainen', 'Năm sau') },
  { char: 'ざ', romaji: 'za', tip: 'Như さ nhưng cổ họng rung, giống “z” tiếng Anh.', example: w('ざっし', 'zasshi', 'Tạp chí') },
  { char: 'や', romaji: 'ya', tip: 'Đọc lướt “i-a” thật nhanh. Đừng đọc thành “gia” hay “da”, dễ lẫn với じゃ.', example: w('やま', 'yama', 'Ngọn núi') },
];

export const SOUND_PAIRS: Pair[] = [
  [w('すき', 'suki', 'Thích'), w('つき', 'tsuki', 'Mặt trăng')],
  [w('さる', 'saru', 'Con khỉ'), w('ざる', 'zaru', 'Cái rổ')],
  [w('ふた', 'futa', 'Cái nắp'), w('ぶた', 'buta', 'Con lợn')],
];

/* ---------- Đọc khác viết ---------- */
export const PARTICLE_READS: { char: string; normal: string; particle: string; example: Word }[] = [
  { char: 'は', normal: 'ha', particle: 'wa', example: w('わたしは がくせいです', 'watashi wa gakusei desu', 'Tôi là học sinh') },
  { char: 'へ', normal: 'he', particle: 'e', example: w('にほんへ いきます', 'nihon e ikimasu', 'Tôi đi Nhật') },
  { char: 'を', normal: 'o', particle: 'o', example: w('みずを のみます', 'mizu o nomimasu', 'Tôi uống nước') },
];

export const SILENT_WORDS: (Word & { heard: string })[] = [
  { ...w('です', 'desu', 'Là (cuối câu)'), heard: 'des' },
  { ...w('ます', 'masu', 'Đuôi động từ'), heard: 'mas' },
  { ...w('すき', 'suki', 'Thích'), heard: 's’ki' },
  { ...w('した', 'shita', 'Dưới'), heard: 'sh’ta' },
  { ...w('ひと', 'hito', 'Người'), heard: 'h’to' },
];

export const SPECIAL_QUIZ: QuizItem[] = [
  q('Trong ははは せんせいです (mẹ tôi là giáo viên), chữ は thứ ba đọc là gì?', ['wa', 'ha', 'ba', 'a'], 'はは là “mẹ”, đọc haha. Chữ は thứ ba là trợ từ nên đọc “wa”.'),
  q('へ trong がっこうへ いきます đọc là gì?', ['e', 'he', 'be', 'wa'], 'へ làm trợ từ đọc là “e”.'),
  q('へや (căn phòng) đọc là gì?', ['heya', 'eya', 'beya', 'waya'], 'Ở đây へ nằm trong một từ nên vẫn đọc “he”.'),
  q('です nghe ngoài đời thường giống:', ['des', 'desư kéo dài', 'đê-xu rõ hai tiếng', 'dét'], 'Âm u cuối câu gần như biến mất.'),
];

/* ---------- Lên xuống giọng ---------- */
// H là nhịp cao, L là nhịp thấp. "say" viết bằng kanji để máy đọc chọn đúng giọng.
export const PITCH_PAIRS: { word: string; say: string; pitch: string; meaning: string }[][] = [
  [{ word: 'はし', say: '箸', pitch: 'HL', meaning: 'Đôi đũa' }, { word: 'はし', say: '橋', pitch: 'LH', meaning: 'Cây cầu' }],
  [{ word: 'あめ', say: '雨', pitch: 'HL', meaning: 'Cơn mưa' }, { word: 'あめ', say: '飴', pitch: 'LH', meaning: 'Cái kẹo' }],
  [{ word: 'かき', say: '牡蠣', pitch: 'HL', meaning: 'Con hàu' }, { word: 'かき', say: '柿', pitch: 'LH', meaning: 'Quả hồng' }],
];


/* ---------- Tenten / maru ---------- */
export type Mark = 'none' | 'tenten' | 'maru';

export const MARK_ROWS: {
  sound: Record<Mark, string | null>;
  kata: Record<Mark, string | null>;
  hira: Record<Mark, string | null>;
  romaji: Record<Mark, string[] | null>;
}[] = [
  {
    sound: { none: 'k', tenten: 'g', maru: null },
    kata: { none: 'カキクケコ', tenten: 'ガギグゲゴ', maru: null },
    hira: { none: 'かきくけこ', tenten: 'がぎぐげご', maru: null },
    romaji: { none: ['ka', 'ki', 'ku', 'ke', 'ko'], tenten: ['ga', 'gi', 'gu', 'ge', 'go'], maru: null },
  },
  {
    sound: { none: 's', tenten: 'z', maru: null },
    kata: { none: 'サシスセソ', tenten: 'ザジズゼゾ', maru: null },
    hira: { none: 'さしすせそ', tenten: 'ざじずぜぞ', maru: null },
    romaji: { none: ['sa', 'shi', 'su', 'se', 'so'], tenten: ['za', 'ji', 'zu', 'ze', 'zo'], maru: null },
  },
  {
    sound: { none: 't', tenten: 'd', maru: null },
    kata: { none: 'タチツテト', tenten: 'ダヂヅデド', maru: null },
    hira: { none: 'たちつてと', tenten: 'だぢづでど', maru: null },
    romaji: { none: ['ta', 'chi', 'tsu', 'te', 'to'], tenten: ['da', 'ji', 'zu', 'de', 'do'], maru: null },
  },
  {
    sound: { none: 'h', tenten: 'b', maru: 'p' },
    kata: { none: 'ハヒフヘホ', tenten: 'バビブベボ', maru: 'パピプペポ' },
    hira: { none: 'はひふへほ', tenten: 'ばびぶべぼ', maru: 'ぱぴぷぺぽ' },
    romaji: { none: ['ha', 'hi', 'fu', 'he', 'ho'], tenten: ['ba', 'bi', 'bu', 'be', 'bo'], maru: ['pa', 'pi', 'pu', 'pe', 'po'] },
  },
];

export const MARK_PAIRS: Pair[] = [
  [w('かき', 'kaki', 'Quả hồng, con hàu'), w('かぎ', 'kagi', 'Chìa khóa')],
  [w('テスト', 'tesuto', 'Bài kiểm tra'), w('デスク', 'desuku', 'Bàn làm việc')],
  [w('バス', 'basu', 'Xe buýt'), w('パス', 'pasu', 'Vé, thẻ ra vào')],
];

/* ---------- Trường âm ---------- */
export const LONG_WORDS: Word[] = [
  w('コーヒー', 'kōhī', 'Cà phê'),
  w('ケーキ', 'kēki', 'Bánh kem'),
  w('スーパー', 'sūpā', 'Siêu thị'),
];

export const LONG_PAIRS: Pair[] = [
  [w('ビル', 'biru', 'Tòa nhà'), w('ビール', 'bīru', 'Bia')],
  [w('ちず', 'chizu', 'Bản đồ'), w('チーズ', 'chīzu', 'Phô mai')],
  [w('おばさん', 'obasan', 'Cô, dì'), w('おばあさん', 'obāsan', 'Bà')],
  [w('ゆき', 'yuki', 'Tuyết'), w('ゆうき', 'yūki', 'Lòng can đảm')],
  [w('ここ', 'koko', 'Ở đây'), w('こうこう', 'kōkō', 'Trường cấp ba')],
];

export const LONG_HIRAGANA: { after: string; add: string; example: Word; note?: string }[] = [
  { after: 'a', add: 'あ', example: w('おかあさん', 'okāsan', 'Mẹ') },
  { after: 'i', add: 'い', example: w('おにいさん', 'oniisan', 'Anh trai') },
  { after: 'u', add: 'う', example: w('くうき', 'kūki', 'Không khí') },
  { after: 'e', add: 'い', example: w('せんせい', 'sensei', 'Thầy cô'), note: 'Ngoại lệ thêm え: おねえさん (chị gái)' },
  { after: 'o', add: 'う', example: w('ありがとう', 'arigatō', 'Cảm ơn'), note: 'Ngoại lệ thêm お: おおきい (to), とおい (xa)' },
];

/* ---------- Âm ngắt ---------- */
export const STOP_WORDS: Word[] = [
  w('ベッド', 'beddo', 'Giường'),
  w('クッキー', 'kukkī', 'Bánh quy'),
  w('チケット', 'chiketto', 'Vé'),
];

export const STOP_PAIRS: Pair[] = [
  [w('きて', 'kite', 'Đến đây'), w('きって', 'kitte', 'Con tem')],
  [w('おと', 'oto', 'Âm thanh'), w('おっと', 'otto', 'Chồng')],
  [w('かこ', 'kako', 'Quá khứ'), w('かっこ', 'kakko', 'Dấu ngoặc')],
  [w('さか', 'saka', 'Con dốc'), w('さっか', 'sakka', 'Nhà văn')],
];

/* ---------- Âm ghép ---------- */
export const COMBO_WORDS: Word[] = [
  w('シャツ', 'shatsu', 'Áo sơ mi'),
  w('ジュース', 'jūsu', 'Nước ép'),
  w('チョコ', 'choko', 'Sô-cô-la'),
];

export const COMBO_PAIRS: Pair[] = [
  [w('びよういん', 'biyōin', 'Tiệm làm tóc'), w('びょういん', 'byōin', 'Bệnh viện')],
  [w('じゆう', 'jiyū', 'Tự do'), w('じゅう', 'jū', 'Số mười')],
  [w('きやく', 'kiyaku', 'Điều khoản'), w('きゃく', 'kyaku', 'Khách')],
];

/* ---------- Âm mũi ---------- */
export const N_CASES: { when: string; sound: string; example: Word }[] = [
  { when: 'Trước hàng P, B, M', sound: 'm', example: w('さんぽ', 'sanpo', 'Đi dạo') },
  { when: 'Trước hàng K, G', sound: 'ng', example: w('りんご', 'ringo', 'Quả táo') },
  { when: 'Trước hàng T, D, N, R, Z', sound: 'n', example: w('みんな', 'minna', 'Mọi người') },
];

export const N_PAIRS: Pair[] = [
  [w('きねん', 'kinen', 'Kỷ niệm'), w('きんえん', 'kin’en', 'Cấm hút thuốc')],
];

/* ---------- Âm ngoại lai ---------- */
export const LOAN_SETS: { small: string; items: [char: string, romaji: string][]; example: Word }[] = [
  { small: 'フ + ァ ィ ェ ォ', items: [['ファ', 'fa'], ['フィ', 'fi'], ['フェ', 'fe'], ['フォ', 'fo']], example: w('カフェ', 'kafe', 'Quán cà phê') },
  { small: 'テ, デ + ィ', items: [['ティ', 'ti'], ['ディ', 'di']], example: w('パーティー', 'pātī', 'Bữa tiệc') },
  { small: 'ウ + ィ ェ ォ', items: [['ウィ', 'wi'], ['ウェ', 'we'], ['ウォ', 'wo']], example: w('ハロウィン', 'harowin', 'Halloween') },
  { small: 'シ, ジ, チ + ェ', items: [['シェ', 'she'], ['ジェ', 'je'], ['チェ', 'che']], example: w('チェック', 'chekku', 'Kiểm tra') },
];

/* ---------- Chữ dễ nhầm ---------- */
export const LOOKALIKES_KATA: { chars: [char: string, romaji: string, tip: string][]; trick: string }[] = [
  {
    chars: [['シ', 'shi', 'Hai chấm xếp dọc, nét dài hất từ dưới lên'], ['ツ', 'tsu', 'Hai chấm xếp ngang, nét dài đổ từ trên xuống']],
    trick: 'Nhìn các chấm thẳng hàng theo cạnh nào. Thẳng theo cạnh trái là シ, thẳng theo cạnh trên là ツ.',
  },
  {
    chars: [['ン', 'n', 'Chấm nằm ngang, nét dài hất từ dưới lên'], ['ソ', 'so', 'Chấm dựng đứng, nét dài đổ từ trên xuống']],
    trick: 'Cùng luật với cặp trên: ン là シ bớt một chấm, ソ là ツ bớt một chấm.',
  },
  {
    chars: [['ク', 'ku', 'Trong bụng trống'], ['ケ', 'ke', 'Gạch ngang thò ra ngoài bên phải'], ['タ', 'ta', 'Có một gạch trong bụng']],
    trick: 'Nhìn cái gạch: không có là ク, thò ra ngoài là ケ, nằm trong bụng là タ.',
  },
  {
    chars: [['フ', 'fu', 'Một nét gập'], ['ワ', 'wa', 'Thêm vạch dọc bên trái'], ['ウ', 'u', 'Thêm cả vạch trên đỉnh'], ['ラ', 'ra', 'フ có gạch ngang trên đầu']],
    trick: 'Xây dần từ フ: thêm vách trái được ワ, thêm ống khói được ウ.',
  },
  {
    chars: [['コ', 'ko', 'Hai gạch ngang dài bằng nhau'], ['ユ', 'yu', 'Gạch dưới dài, thò ra hai bên'], ['ヨ', 'yo', 'Có thêm gạch ở giữa']],
    trick: 'Đếm gạch ngang: ba gạch là ヨ. Hai gạch thì xem gạch dưới có thò ra không.',
  },
  {
    chars: [['ナ', 'na', 'Gạch ngang thẳng, thân cong xuống'], ['メ', 'me', 'Hai nét chéo cắt nhau'], ['ヌ', 'nu', 'フ có thêm nét chéo cắt qua'], ['ス', 'su', 'フ có chân chống, không cắt qua']],
    trick: 'ヌ và ス hay nhầm nhất: nét ngắn cắt qua thân là ヌ, chỉ chạm vào thân là ス.',
  },
  {
    chars: [['チ', 'chi', 'Nét trên nghiêng, thân xuyên qua gạch ngang'], ['テ', 'te', 'Nét trên nằm ngang, thân bắt đầu từ gạch dưới']],
    trick: 'Thân xuyên qua gạch ngang là チ, không xuyên là テ.',
  },
  {
    chars: [['マ', 'ma', 'Mũi nhọn chúc xuống'], ['ム', 'mu', 'Mũi nhọn chĩa lên']],
    trick: 'Hai chữ gần như lật ngược nhau: マ rộng ở trên, ム rộng ở dưới.',
  },
];

export const LOOKALIKES_HIRA: typeof LOOKALIKES_KATA = [
  {
    chars: [['さ', 'sa', 'Một gạch ngang, bụng phình sang trái'], ['き', 'ki', 'Hai gạch ngang'], ['ち', 'chi', 'Bụng phình sang phải như số 5']],
    trick: 'Đếm gạch: hai gạch là き. Một gạch thì xem bụng, quay phải như số 5 là ち.',
  },
  {
    chars: [['は', 'ha', 'Một gạch, thân thò lên trên'], ['ほ', 'ho', 'Hai gạch, thân không thò lên'], ['ま', 'ma', 'Không có cột bên trái']],
    trick: 'Có cột bên trái và một gạch là は, hai gạch là ほ. Mất cột là ま.',
  },
  {
    chars: [['ぬ', 'nu', 'Cuối nét có vòng nhỏ'], ['め', 'me', 'Cuối nét thả tự do']],
    trick: 'Sợi mì ぬ (noodle) có cuộn vòng ở cuối, con mắt め thì không.',
  },
  {
    chars: [['ね', 'ne', 'Đuôi cuộn thành vòng'], ['れ', 're', 'Đuôi hất ra ngoài'], ['わ', 'wa', 'Đuôi cong vào trong']],
    trick: 'Chỉ nhìn cái đuôi: mèo ね cuộn đuôi, れ đá ra ngoài, わ ôm bụng tròn.',
  },
  {
    chars: [['る', 'ru', 'Cuối có vòng'], ['ろ', 'ro', 'Cuối để trống']],
    trick: 'る có vòng (loop), ろ là con đường (road) trống.',
  },
  {
    chars: [['あ', 'a', 'Thân cong cắt qua vòng tròn'], ['お', 'o', 'Có dấu phẩy rời bên phải']],
    trick: 'Thấy quả bóng golf bay bên phải là お.',
  },
  {
    chars: [['い', 'i', 'Nét trái dài hơn'], ['り', 'ri', 'Nét phải dài hơn'], ['こ', 'ko', 'Hai nét nằm ngang']],
    trick: 'Hai nét đứng thì so độ dài: trái dài là い, phải dài là り.',
  },
  {
    chars: [['し', 'shi', 'Đứng thẳng rồi móc lên bên phải'], ['つ', 'tsu', 'Nằm ngang rồi cuộn xuống'], ['く', 'ku', 'Gấp góc nhọn']],
    trick: 'し đứng như lưỡi câu, つ nằm như con sóng, く nhọn như mỏ chim.',
  },
];

/* ---------- Đọc từ thật ---------- */
export const REAL_WORDS_KATA: { place: string; words: Word[] }[] = [
  {
    place: 'Quán cà phê',
    words: [
      w('コーヒー', 'kōhī', 'Cà phê'),
      w('カフェラテ', 'kaferate', 'Cà phê latte'),
      w('アイスティー', 'aisutī', 'Trà đá'),
      w('チーズケーキ', 'chīzukēki', 'Bánh phô mai'),
      w('サンドイッチ', 'sandoitchi', 'Bánh sandwich'),
      w('メニュー', 'menyū', 'Thực đơn'),
    ],
  },
  {
    place: 'Đi đường',
    words: [
      w('コンビニ', 'konbini', 'Cửa hàng tiện lợi'),
      w('トイレ', 'toire', 'Nhà vệ sinh'),
      w('エスカレーター', 'esukarētā', 'Thang cuốn'),
      w('タクシー', 'takushī', 'Taxi'),
      w('チケット', 'chiketto', 'Vé'),
      w('ホテル', 'hoteru', 'Khách sạn'),
    ],
  },
  {
    place: 'Điện thoại, công việc',
    words: [
      w('インターネット', 'intānetto', 'Internet'),
      w('ダウンロード', 'daunrōdo', 'Tải xuống'),
      w('パスワード', 'pasuwādo', 'Mật khẩu'),
      w('ファイル', 'fairu', 'Tập tin'),
      w('キャンセル', 'kyanseru', 'Hủy'),
      w('ベトナム', 'betonamu', 'Việt Nam'),
    ],
  },
];

export const REAL_WORDS_HIRA: typeof REAL_WORDS_KATA = [
  {
    place: 'Chào hỏi',
    words: [
      w('ありがとう', 'arigatō', 'Cảm ơn'),
      w('おはよう', 'ohayō', 'Chào buổi sáng'),
      w('すみません', 'sumimasen', 'Xin lỗi, cho hỏi'),
      w('さようなら', 'sayōnara', 'Tạm biệt'),
      w('いただきます', 'itadakimasu', 'Mời cả nhà (trước khi ăn)'),
      w('おやすみ', 'oyasumi', 'Chúc ngủ ngon'),
    ],
  },
  {
    place: 'Ăn uống',
    words: [
      w('ごはん', 'gohan', 'Cơm, bữa ăn'),
      w('おちゃ', 'ocha', 'Trà'),
      w('ぎゅうにゅう', 'gyūnyū', 'Sữa bò'),
      w('たまご', 'tamago', 'Trứng'),
      w('さかな', 'sakana', 'Cá'),
      w('おいしい', 'oishii', 'Ngon'),
    ],
  },
  {
    place: 'Người quanh mình',
    words: [
      w('かぞく', 'kazoku', 'Gia đình'),
      w('おかあさん', 'okāsan', 'Mẹ'),
      w('おとうさん', 'otōsan', 'Bố'),
      w('ともだち', 'tomodachi', 'Bạn bè'),
      w('せんせい', 'sensei', 'Thầy cô giáo'),
      w('こども', 'kodomo', 'Trẻ con'),
    ],
  },
];
