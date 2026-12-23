import { Character } from '../types';
import { toKatakana, toRomaji } from '../utils/kana';

/*
 * DỮ LIỆU HIRAGANA
 * ----------------
 * Muốn sửa mẹo nhớ hay từ ví dụ thì sửa ngay trong các dòng bên dưới.
 * Romaji của từ ví dụ được tự tính, bạn chỉ cần ghi [từ, nghĩa].
 */

export const HIRAGANA_GROUPS = {
  base: 'Bảng gốc 46 chữ',
  marks: 'Biến âm ゛ ゜',
  combo: 'Âm ghép ゃ ゅ ょ',
} as const;

type Example = [word: string, meaning: string, romaji?: string];

const make = (id: string, char: string, romaji: string, category: string, symbol: string, concept: string, mnemonic: string, ex?: Example): Character => ({
  id: `h_${id}`,
  char,
  // Đưa cho máy đọc bản katakana, vì は và へ đứng một mình dễ bị đọc thành "wa", "e"
  say: toKatakana(char),
  romaji,
  type: 'hiragana',
  category,
  mnemonic,
  illustration: { concept, symbol },
  example: ex && { word: ex[0], kana: ex[0], romaji: ex[2] ?? toRomaji(ex[0]), meaning: ex[1] },
});

/* ---------- 1. BẢNG GỐC ---------- */
const base: [string, string, string, string, string, string, Example][] = [
  ['a', 'あ', 'a', '🍎', 'Quả táo có cuống', 'Nét ngang là cuống lá, vòng xoắn bên dưới là quả táo (apple). Cắn một miếng: “A!”.', ['あめ', 'Cơn mưa']],
  ['i', 'い', 'i', '🥢', 'Hai que dựng cạnh nhau', 'Hai que đứng cạnh nhau, que trái dài hơn. Hai que là hai chữ “i”.', ['いぬ', 'Con chó']],
  ['u', 'う', 'u', '🙇', 'Người cúi gập lưng', 'Người cúi gập lưng, dấu nhỏ ở trên là cái nón. Lưng đau quá, kêu “ư…”.', ['うみ', 'Biển']],
  ['e', 'え', 'e', '🏃', 'Người chạy cho kịp tàu', 'Dấu nhỏ là cái đầu, bên dưới là hai chân đang sải bước: “Ê, chờ với!”.', ['えき', 'Nhà ga']],
  ['o', 'お', 'o', '⛳', 'Cú vung gậy golf', 'Người vung gậy, dấu phẩy bên phải là quả bóng bay đi: “Ồ!”.', ['おかね', 'Tiền']],

  ['ka', 'か', 'ka', '🥋', 'Cú đá karate', 'Người tung cú đá karate, dấu phẩy là mảnh ván vỡ văng ra.', ['かさ', 'Cái ô']],
  ['ki', 'き', 'ki', '🔑', 'Chìa khóa', 'Hai gạch ngang là răng của chìa khóa (key), phần cong bên dưới là tay cầm.', ['きっぷ', 'Vé tàu xe']],
  ['ku', 'く', 'ku', '🐦', 'Mỏ chim há sang phải', 'Cái mỏ chim đang há, kêu “cúc cu”.', ['くつ', 'Đôi giày']],
  ['ke', 'け', 'ke', '🛢️', 'Thùng bia có vòi', 'Nét trái là thành thùng bia (keg), phần bên phải là cái vòi rót.', ['けさ', 'Sáng nay']],
  ['ko', 'こ', 'ko', '🐟', 'Hai con cá koi', 'Hai con cá koi bơi vòng quanh nhau, một con trên, một con dưới.', ['こども', 'Trẻ con']],

  ['sa', 'さ', 'sa', '👋', 'Vẫy tay sayonara', 'Một cánh tay giơ ngang vẫy chào: “Sayonara!”. Chỉ có một gạch ngang, ít hơn き.', ['さくら', 'Hoa anh đào']],
  ['shi', 'し', 'shi', '🪝', 'Lưỡi câu', 'Lưỡi câu thả thẳng xuống rồi cong lên. Cá cắn câu, mình ra hiệu “shi…” cho im lặng.', ['しお', 'Muối']],
  ['su', 'す', 'su', '🥤', 'Ống hút xoắn', 'Ống hút có một vòng xoắn ở giữa, hút nghe “sụt”.', ['すし', 'Sushi']],
  ['se', 'せ', 'se', '🦷', 'Cái miệng có răng khểnh', 'Cái miệng há rộng, nét ngắn bên phải là chiếc răng: đang nói (say).', ['せんせい', 'Thầy cô giáo']],
  ['so', 'そ', 'so', '🪡', 'Đường khâu zigzag', 'Một sợi chỉ khâu zigzag không nhấc tay. May vá tiếng Anh là “sew”.', ['そら', 'Bầu trời']],

  ['ta', 'た', 'ta', 'ta', 'Chữ “ta” viết tắt', 'Bên trái là chữ t, bên phải là chữ a giản lược: “ta”.', ['たまご', 'Quả trứng']],
  ['chi', 'ち', 'chi', '5', 'Số 5', 'Trông như số 5. Chụp năm tấm hình, tấm nào cũng hô “chi…” (cheese).', ['ちず', 'Bản đồ']],
  ['tsu', 'つ', 'tsu', '🌊', 'Con sóng', 'Con sóng thần (tsunami) cuộn xuống.', ['つき', 'Mặt trăng']],
  ['te', 'て', 'te', '✋', 'Bàn tay chìa ra', 'Bàn tay khum lại chìa ra. て cũng chính là từ “tay”.', ['てがみ', 'Lá thư']],
  ['to', 'と', 'to', '🦶', 'Ngón chân giẫm gai', 'Ngón chân cái (toe) giẫm phải cái gai cắm ở trên.', ['とり', 'Con chim']],

  ['na', 'な', 'na', '🪢', 'Nút thắt', 'Vòng tròn bên dưới là nút thắt (knot), các nét trên là hai đầu dây.', ['なまえ', 'Tên']],
  ['ni', 'に', 'ni', '二', 'Số hai dựa tường', 'Bên phải là số hai (二, đọc “ni”), bên trái là bức tường để dựa.', ['にく', 'Thịt']],
  ['nu', 'ぬ', 'nu', '🍜', 'Sợi mì xoắn', 'Sợi mì (noodle) xoắn lại, cuối sợi có một vòng nhỏ.', ['ぬの', 'Vải']],
  ['ne', 'ね', 'ne', '🐈', 'Con mèo cuộn đuôi', 'Con mèo (neko) ngồi cạnh cây cột, đuôi cuộn thành vòng.', ['ねこ', 'Con mèo']],
  ['no', 'の', 'no', '🚫', 'Biển cấm', 'Vòng tròn có vạch chéo như biển cấm: “No!”.', ['のみもの', 'Đồ uống']],

  ['ha', 'は', 'ha', '😄', 'Cười rung bụng', 'Người đứng cạnh cột, cười “ha ha” đến mức cái bụng tròn rung lên.', ['はな', 'Bông hoa']],
  ['hi', 'ひ', 'hi', '😁', 'Miệng cười toe', 'Cái miệng cười kéo rộng tới mang tai: “hi hi”.', ['ひと', 'Người']],
  ['fu', 'ふ', 'fu', '🗻', 'Núi Phú Sĩ', 'Đỉnh ở giữa, hai sườn dốc hai bên: núi Phú Sĩ (Fuji).', ['ふゆ', 'Mùa đông']],
  ['he', 'へ', 'he', '⛰️', 'Ngọn đồi thấp', 'Một ngọn đồi thấp, leo lên tới đỉnh thì thở “hê…”.', ['へや', 'Căn phòng']],
  ['ho', 'ほ', 'ho', '🎅', 'Ông già Noel', 'Là は đội thêm một gạch làm mũ: ông già Noel cười “hô hô”.', ['ほし', 'Ngôi sao']],

  ['ma', 'ま', 'ma', '🤱', 'Mẹ ôm con', 'Hai gạch là vòng tay của mẹ (mama), vòng tròn bên dưới là em bé.', ['まち', 'Thành phố, khu phố']],
  ['mi', 'み', 'mi', '21', 'Số 21', 'Trông như số 21. Mi vừa tròn 21 tuổi.', ['みず', 'Nước']],
  ['mu', 'む', 'mu', '🐮', 'Con bò', 'Vòng tròn là mũi bò, nét phải là cái sừng cong: “mu…”.', ['むし', 'Côn trùng']],
  ['me', 'め', 'me', '👁️', 'Con mắt', 'Con mắt có tròng bên trong. め cũng chính là từ “mắt”.', ['めがね', 'Kính mắt']],
  ['mo', 'も', 'mo', '🎣', 'Lưỡi câu móc mồi', 'Lưỡi câu し móc thêm hai miếng mồi để được nhiều (more) cá hơn.', ['もり', 'Rừng']],

  ['ya', 'や', 'ya', '🐂', 'Đầu bò yak', 'Cái đầu bò yak với hai chiếc sừng chĩa lên.', ['やま', 'Ngọn núi']],
  ['yu', 'ゆ', 'yu', '🐠', 'Con cá quẫy', 'Con cá thân tròn, nét dọc là vây và đuôi đang quẫy.', ['ゆき', 'Tuyết']],
  ['yo', 'よ', 'yo', '🪀', 'Con yo-yo', 'Sợi dây thả xuống, cuối dây là con yo-yo tròn.', ['よる', 'Buổi tối']],

  ['ra', 'ら', 'ra', '🐰', 'Con thỏ ngồi', 'Dấu nhỏ ở trên là cái tai, bên dưới là lưng con thỏ (rabbit) đang ngồi.', ['らいねん', 'Năm sau']],
  ['ri', 'り', 'ri', '🏞️', 'Hai bờ sông', 'Hai nét là hai bờ của con sông (river), bờ phải dài hơn.', ['りんご', 'Quả táo']],
  ['ru', 'る', 'ru', '🌀', 'Đường có vòng cuối', 'Con đường ngoằn ngoèo, cuối đường quấn một vòng (loop).', ['はる', 'Mùa xuân']],
  ['re', 'れ', 're', '⚽', 'Người rê bóng', 'Người đứng cạnh cột, chân hất ra ngoài để “rê” bóng.', ['れきし', 'Lịch sử']],
  ['ro', 'ろ', 'ro', '🛣️', 'Con đường trống', 'Giống る nhưng cuối đường (road) để trống, không có vòng.', ['ろく', 'Số sáu']],

  ['wa', 'わ', 'wa', '😮', 'Bụng no tròn', 'Người đứng cạnh cột, bụng tròn căng: “Oa, no quá!”.', ['わたし', 'Tôi']],
  ['wo', 'を', 'o', '👉', 'Trợ từ chỉ đồ vật', 'Đọc là “o”. Chữ này chỉ làm trợ từ, đứng sau thứ được ăn, được uống, được làm.', ['みずをのむ', 'Uống nước', 'mizu o nomu']],
  ['n', 'ん', 'n', 'n', 'Chữ n viết tay', 'Y như chữ n viết tay nghiêng. Không bao giờ đứng đầu từ.', ['ほん', 'Quyển sách']],
];

/* ---------- 2. BIẾN ÂM ---------- */
const marks: [string, string, string, string, string, Example][] = [
  ['ga', 'か', 'ka', 'が', 'ga', ['がっこう', 'Trường học']],
  ['gi', 'き', 'ki', 'ぎ', 'gi', ['ぎんこう', 'Ngân hàng']],
  ['gu', 'く', 'ku', 'ぐ', 'gu', ['かぐ', 'Đồ nội thất']],
  ['ge', 'け', 'ke', 'げ', 'ge', ['げんき', 'Khỏe mạnh']],
  ['go', 'こ', 'ko', 'ご', 'go', ['ごはん', 'Cơm, bữa ăn']],
  ['za', 'さ', 'sa', 'ざ', 'za', ['ひざ', 'Đầu gối']],
  ['ji', 'し', 'shi', 'じ', 'ji', ['じかん', 'Thời gian']],
  ['zu', 'す', 'su', 'ず', 'zu', ['みず', 'Nước']],
  ['ze', 'せ', 'se', 'ぜ', 'ze', ['かぜ', 'Gió']],
  ['zo', 'そ', 'so', 'ぞ', 'zo', ['かぞく', 'Gia đình']],
  ['da', 'た', 'ta', 'だ', 'da', ['ともだち', 'Bạn bè']],
  ['di', 'ち', 'chi', 'ぢ', 'ji', ['はなぢ', 'Chảy máu cam']],
  ['du', 'つ', 'tsu', 'づ', 'zu', ['つづく', 'Tiếp tục']],
  ['de', 'て', 'te', 'で', 'de', ['でんわ', 'Điện thoại']],
  ['do', 'と', 'to', 'ど', 'do', ['まど', 'Cửa sổ']],
  ['ba', 'は', 'ha', 'ば', 'ba', ['ばんごはん', 'Bữa tối']],
  ['bi', 'ひ', 'hi', 'び', 'bi', ['へび', 'Con rắn']],
  ['bu', 'ふ', 'fu', 'ぶ', 'bu', ['ぶた', 'Con lợn']],
  ['be', 'へ', 'he', 'べ', 'be', ['べんきょう', 'Việc học']],
  ['bo', 'ほ', 'ho', 'ぼ', 'bo', ['ぼうし', 'Cái mũ']],
  ['pa', 'は', 'ha', 'ぱ', 'pa', ['かんぱい', 'Cạn ly!']],
  ['pi', 'ひ', 'hi', 'ぴ', 'pi', ['えんぴつ', 'Bút chì']],
  ['pu', 'ふ', 'fu', 'ぷ', 'pu', ['てんぷら', 'Tempura']],
  ['pe', 'へ', 'he', 'ぺ', 'pe', ['ぺこぺこ', 'Đói meo']],
  ['po', 'ほ', 'ho', 'ぽ', 'po', ['さんぽ', 'Đi dạo']],
];

/* ---------- 3. ÂM GHÉP ---------- */
const combo: [string, string, string, Example?][] = [
  ['kya', 'きゃ', 'kya', ['きゃく', 'Khách']], ['kyu', 'きゅ', 'kyu', ['きゅう', 'Số chín']], ['kyo', 'きょ', 'kyo', ['きょう', 'Hôm nay']],
  ['sha', 'しゃ', 'sha', ['しゃしん', 'Bức ảnh']], ['shu', 'しゅ', 'shu', ['しゅみ', 'Sở thích']], ['sho', 'しょ', 'sho', ['しょくじ', 'Bữa ăn']],
  ['cha', 'ちゃ', 'cha', ['おちゃ', 'Trà']], ['chu', 'ちゅ', 'chu', ['ちゅうい', 'Chú ý']], ['cho', 'ちょ', 'cho', ['ちょっと', 'Một chút']],
  ['nya', 'にゃ', 'nya', ['こんにゃく', 'Thạch konjac']], ['nyu', 'にゅ', 'nyu', ['ぎゅうにゅう', 'Sữa bò']], ['nyo', 'にょ', 'nyo', ['にょうぼう', 'Vợ']],
  ['hya', 'ひゃ', 'hya', ['ひゃく', 'Một trăm']], ['hyu', 'ひゅ', 'hyu', ['ひゅうひゅう', 'Tiếng gió rít']], ['hyo', 'ひょ', 'hyo', ['ひょう', 'Con báo']],
  ['mya', 'みゃ', 'mya', ['みゃく', 'Mạch đập']], ['myu', 'みゅ', 'myu'], ['myo', 'みょ', 'myo', ['みょうじ', 'Họ (trong họ tên)']],
  ['rya', 'りゃ', 'rya', ['りゃく', 'Viết tắt, lược bớt']], ['ryu', 'りゅ', 'ryu', ['りゅう', 'Con rồng']], ['ryo', 'りょ', 'ryo', ['りょこう', 'Du lịch']],
  ['gya', 'ぎゃ', 'gya', ['ぎゃく', 'Ngược lại']], ['gyu', 'ぎゅ', 'gyu', ['ぎゅうにく', 'Thịt bò']], ['gyo', 'ぎょ', 'gyo', ['きんぎょ', 'Cá vàng']],
  ['ja', 'じゃ', 'ja', ['じゃがいも', 'Khoai tây']], ['ju', 'じゅ', 'ju', ['じゅう', 'Số mười']], ['jo', 'じょ', 'jo', ['じょうず', 'Giỏi']],
  ['bya', 'びゃ', 'bya', ['さんびゃく', 'Ba trăm']], ['byu', 'びゅ', 'byu', ['びゅうびゅう', 'Tiếng gió thổi mạnh']], ['byo', 'びょ', 'byo', ['びょういん', 'Bệnh viện']],
  ['pya', 'ぴゃ', 'pya', ['ろっぴゃく', 'Sáu trăm']], ['pyu', 'ぴゅ', 'pyu', ['ぴゅうぴゅう', 'Tiếng gió vi vút']], ['pyo', 'ぴょ', 'pyo', ['ぴょんぴょん', 'Nhảy tưng tưng']],
];

export const HIRAGANA_DATA: Character[] = [
  ...base.map(([id, char, romaji, symbol, concept, story, ex]) => make(id, char, romaji, HIRAGANA_GROUPS.base, symbol, concept, story, ex)),
  ...marks.map(([id, from, fromRo, char, romaji, ex]) => {
    const maru = 'ぱぴぷぺぽ'.includes(char);
    const mark = maru ? '゜' : '゛';
    const same = char === 'ぢ' ? ' Đọc giống hệt じ, ít gặp hơn nhiều.' : char === 'づ' ? ' Đọc giống hệt ず, ít gặp hơn nhiều.' : '';
    return make(id, char, romaji, HIRAGANA_GROUPS.marks, `${from}${mark}`, `${from} + ${mark}`,
      `Vẫn là ${from} (${fromRo}), thêm ${maru ? 'vòng tròn maru' : 'hai chấm tenten'} thì đọc thành “${romaji}”.${same}`, ex);
  }),
  ...combo.map(([id, char, romaji, ex]) => make(id, char, romaji, HIRAGANA_GROUPS.combo, `${char[0]}+${char[1]}`, `${char[0]} + ${char[1]} nhỏ`,
    `Chữ ${char[0]} đi với ${char[1]} viết nhỏ, đọc liền một nhịp thành “${romaji}”.${ex ? '' : ' Âm này gần như không gặp trong hiragana.'}`, ex)),
];
