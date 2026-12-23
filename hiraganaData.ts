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
  ['a', 'あ', 'a', '🙌', 'Chữ A dang tay', 'Chữ A điệu đà có thêm cái đuôi, dang tay hét “A!”. Cách nhìn khác: nét ngang là cuống lá, vòng xoắn bên dưới là quả táo (apple). Cắn một miếng: “A!”.', ['あめ', 'Cơn mưa']],
  ['i', 'い', 'i', '🥢', 'Hai cọng bún', 'Hai cọng bún dựng cạnh nhau, cọng trái dài hơn: “i i”.', ['いぬ', 'Con chó']],
  ['u', 'う', 'u', '🙇', 'Người cúi đầu chào', 'Người cúi gập đầu chào, cái đầu thò ra phía trên: “ưu”.', ['うみ', 'Biển']],
  ['e', 'え', 'e', '🦢', 'Con cò vươn cổ', 'Con cò vươn cổ kêu “ê!”. Nét gập phía trên là cái cổ. Cách nhìn khác: dấu nhỏ là cái đầu, bên dưới là hai chân đang sải bước: “Ê, chờ với!”.', ['えき', 'Nhà ga']],
  ['o', 'お', 'o', '⛳', 'Cú vung gậy golf', 'Người vung gậy golf hét “Ố!”, dấu phẩy bên phải là quả bóng bay đi.', ['おかね', 'Tiền']],

  ['ka', 'か', 'ka', '🥋', 'Người chặt karate', 'Người chặt tay karate, dấu phẩy là mảnh ván bay ra.', ['かさ', 'Cái ô']],
  ['ki', 'き', 'ki', '🔑', 'Chìa khóa treo lủng lẳng', 'Cái chìa khóa (key) treo lủng lẳng. Hai gạch ngang là răng khóa.', ['きっぷ', 'Vé tàu xe']],
  ['ku', 'く', 'ku', '🐦', 'Mỏ chim đang đớp', 'Cái mỏ chim há sang phải, đang đớp mồi: “cúc cu”.', ['くつ', 'Đôi giày']],
  ['ke', 'け', 'ke', '🐟', 'Con cá “kê” bơi', 'Chữ k ngả nghiêng, trông như con cá “kê” đang bơi. Cách nhìn khác: nét trái là thành thùng bia (keg), phần bên phải là cái vòi rót.', ['けさ', 'Sáng nay']],
  ['ko', 'こ', 'ko', '🐛', 'Hai con sâu cong', 'Hai con sâu cong cong nằm trên dưới: “co co”. Cách nhìn khác: hai con cá koi bơi vòng quanh nhau, một con trên, một con dưới.', ['こども', 'Trẻ con']],

  ['sa', 'さ', 'sa', '🎣', 'Lưỡi câu, cá “sa” xuống', 'Cái lưỡi câu thả xuống, con cá “sa” vào. Cách nhìn khác: một cánh tay giơ ngang vẫy chào: “Sayonara!”. Chỉ có một gạch ngang, ít hơn き.', ['さくら', 'Hoa anh đào']],
  ['shi', 'し', 'shi', '🪝', 'Móc câu cong', 'Cái móc câu cong lên, cũng là khóe miệng đang cười “shi…” (cheese).', ['しお', 'Muối']],
  ['su', 'す', 'su', '🌀', 'Lò xo xoắn', 'Cái lò xo xoắn một vòng ở giữa: “su”. Cách nhìn khác: ống hút có một vòng xoắn ở giữa, hút nghe “sụt”.', ['すし', 'Sushi']],
  ['se', 'せ', 'se', 'se', 'Chữ “se” bị gạch qua', 'Chữ “se” có một gạch ngang đâm xuyên qua. Cách nhìn khác: cái miệng há rộng, nét ngắn bên phải là chiếc răng: đang nói (say).', ['せんせい', 'Thầy cô giáo']],
  ['so', 'そ', 'so', '🪡', 'Đường khâu zigzag', 'Đường chỉ khâu vá zigzag, không nhấc tay. May vá tiếng Anh là “sew”.', ['そら', 'Bầu trời']],

  ['ta', 'た', 'ta', 't', 'Người vấp “tá”', 'Chữ t có thêm hai nét nhỏ, như người vấp chân kêu “tá!”. Cách nhìn khác: bên trái là chữ t, bên phải là chữ a giản lược: “ta”.', ['たまご', 'Quả trứng']],
  ['chi', 'ち', 'chi', '5', 'Số 5, cái tai nghe', 'Trông như số 5, cũng giống cái tai nghe. Chụp hình thì hô “chi…” (cheese).', ['ちず', 'Bản đồ']],
  ['tsu', 'つ', 'tsu', '🌊', 'Con sóng nằm ngang', 'Lưỡi câu nằm ngang, cũng là con sóng tsunami đang cuộn.', ['つき', 'Mặt trăng']],
  ['te', 'て', 'te', '✋', 'Cánh tay vươn ra', 'Cánh tay vươn ra. て cũng chính là từ “tay”.', ['てがみ', 'Lá thư']],
  ['to', 'と', 'to', '🦶', 'Đinh đâm ngón chân', 'Cái đinh đóng trúng ngón chân cái (toe), đau “tố!”.', ['とり', 'Con chim']],

  ['na', 'な', 'na', '🙏', 'Người quỳ cầu nguyện', 'Người quỳ chắp tay cầu nguyện: “na…”. Cách nhìn khác: vòng tròn bên dưới là nút thắt (knot), các nét trên là hai đầu dây.', ['なまえ', 'Tên']],
  ['ni', 'に', 'ni', '👫', 'Hai người ngồi cạnh nhau', 'Hai người ngồi cạnh nhau. Số hai tiếng Nhật cũng đọc “ni”. Cách nhìn khác: bên phải là số hai (二, đọc “ni”), bên trái là bức tường để dựa.', ['にく', 'Thịt']],
  ['nu', 'ぬ', 'nu', '🍜', 'Sợi mì xoắn', 'Sợi mì (noodle) xoắn lại, cuối sợi có một vòng nhỏ.', ['ぬの', 'Vải']],
  ['ne', 'ね', 'ne', '🐈', 'Con mèo cuộn đuôi', 'Con mèo kêu “meo” ngồi cạnh cây cột, đuôi cuộn tròn. Mèo là “neko”.', ['ねこ', 'Con mèo']],
  ['no', 'の', 'no', '🚫', 'Vòng xoáy, biển cấm', 'Một vòng xoáy như biển cấm: “NO!”.', ['のみもの', 'Đồ uống']],

  ['ha', 'は', 'ha', '🚩', 'Chữ h cầm lá cờ', 'Chữ h cầm lá cờ, cười “ha ha”. Cách nhìn khác: người đứng cạnh cột, cười “ha ha” đến mức cái bụng tròn rung lên.', ['はな', 'Bông hoa']],
  ['hi', 'ひ', 'hi', '😁', 'Nụ cười toe toét', 'Nụ cười toe toét kéo tới mang tai: “hi hi”.', ['ひと', 'Người']],
  ['fu', 'ふ', 'fu', '🗻', 'Núi Phú Sĩ', 'Đỉnh ở giữa, hai sườn dốc hai bên: núi Phú Sĩ (Fuji).', ['ふゆ', 'Mùa đông']],
  ['he', 'へ', 'he', '⛰️', 'Ngọn núi nhỏ', 'Một ngọn núi nhỏ, cũng như mũi tên chỉ lên. Leo tới đỉnh thở “hê…”.', ['へや', 'Căn phòng']],
  ['ho', 'ほ', 'ho', '🎅', 'Ông già Noel', 'Là は đội thêm một gạch làm mũ: ông già Noel cười “hô hô”.', ['ほし', 'Ngôi sao']],

  ['ma', 'ま', 'ma', '👩', 'Mẹ búi tóc', 'Mẹ (mama) buộc búi tóc sau gáy, vòng tròn bên dưới là búi tóc. Cách nhìn khác: hai gạch là vòng tay của mẹ (mama), vòng tròn bên dưới là em bé.', ['まち', 'Thành phố, khu phố']],
  ['mi', 'み', 'mi', '21', 'Số 21, con rắn uốn', 'Trông như số 21, cũng như con rắn uốn éo. Mi vừa tròn 21 tuổi.', ['みず', 'Nước']],
  ['mu', 'む', 'mu', '🐮', 'Con bò kêu “mu”', 'Con bò kêu “mu” (moo). Vòng tròn là mũi, nét phải là cái sừng cong.', ['むし', 'Côn trùng']],
  ['me', 'め', 'me', '👁️', 'Con mắt tròng xoáy', 'Con mắt có tròng xoáy bên trong. め cũng chính là từ “mắt”.', ['めがね', 'Kính mắt']],
  ['mo', 'も', 'mo', '🎣', 'Lưỡi câu móc mồi', 'Lưỡi câu し móc thêm hai miếng mồi để được nhiều (more) cá hơn.', ['もり', 'Rừng']],

  ['ya', 'や', 'ya', '🏹', 'Cái ná thun', 'Cái ná thun đang kéo căng, bắn “ya!”. Cách nhìn khác: cái đầu bò yak với hai chiếc sừng chĩa lên.', ['やま', 'Ngọn núi']],
  ['yu', 'ゆ', 'yu', '🐠', 'Con cá bơi uốn lượn', 'Con cá thân tròn bơi uốn lượn: “yu”.', ['ゆき', 'Tuyết']],
  ['yo', 'よ', 'yo', '🪀', 'Con yo-yo', 'Cái móc thả dây xuống, cuối dây là con “yo-yo”.', ['よる', 'Buổi tối']],

  ['ra', 'ら', 'ra', '🐰', 'Con thỏ vểnh tai', 'Con thỏ (rabbit) ngồi vểnh tai. Dấu nhỏ ở trên là cái tai.', ['らいねん', 'Năm sau']],
  ['ri', 'り', 'ri', '🌧️', 'Hai giọt mưa rơi', 'Hai giọt mưa rơi xuống thành dòng sông (river), giọt phải dài hơn.', ['りんご', 'Quả táo']],
  ['ru', 'る', 'ru', '➰', 'Đường vòng có nút thắt', 'Con đường ngoằn ngoèo, cuối đường có nút thắt (loop).', ['はる', 'Mùa xuân']],
  ['re', 'れ', 're', '🏃', 'Người đang chạy', 'Người đang chạy (run), chân hất ra ngoài. Cách nhìn khác: người đứng cạnh cột, chân hất ra ngoài để “rê” bóng.', ['れきし', 'Lịch sử']],
  ['ro', 'ろ', 'ro', '🛣️', 'Con đường không nút thắt', 'Giống る nhưng không có nút thắt: con đường (road) để trống.', ['ろく', 'Số sáu']],

  ['wa', 'わ', 'wa', '👋', 'Người vẫy tay chào', 'Người đứng cạnh cột vẫy tay chào: “wa!”. Cách nhìn khác: người đứng cạnh cột, bụng tròn căng: “Oa, no quá!”.', ['わたし', 'Tôi']],
  ['wo', 'を', 'o', '👉', 'Trợ từ chỉ đồ vật', 'Đọc là “o”. Chữ này chỉ làm trợ từ, đứng sau thứ được ăn, được uống, được làm.', ['みずをのむ', 'Uống nước', 'mizu o nomu']],
  ['n', 'ん', 'n', 'n', 'Cái móc khép câu', 'Y như chữ n viết tay, là cái móc khép lại cuối từ. Không bao giờ đứng đầu từ.', ['ほん', 'Quyển sách']],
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
