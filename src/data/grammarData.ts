import { Lesson, Line, QuizItem } from '../types';
import { readSentence } from '../utils/kana';

/*
 * DỮ LIỆU NGỮ PHÁP
 * ----------------
 * Trong câu ví dụ, dấu "-" ngăn trợ từ để romaji tách chữ: 'わたし-は' đọc "watashi wa". Dấu này không hiện ra.
 * Trong trắc nghiệm, lựa chọn ĐẦU TIÊN luôn là đáp án đúng. Lên trang nó tự xáo thứ tự.
 */
type Src = [ja: string, vi: string, romaji?: string];
type Q = [question: string, options: string[], why: string];

const line = ([ja, vi, romaji]: Src): Line => {
  const read = readSentence(ja);
  return { ja: read.ja, romaji: romaji ?? read.romaji, vi };
};
const word = (src: Src): Line => {
  const l = line(src);
  return { ...l, romaji: src[2] ?? l.romaji.toLowerCase() };
};
const quiz = (items: Q[]): QuizItem[] => items.map(([question, options, why]) => ({ question, options, correct: options[0], why }));

interface Source {
  id: string; group: string; title: string; summary: string; pattern: string; points: string[];
  words?: Src[]; examples: Src[]; note?: string; quiz: Q[];
}

const sources: Source[] = [
  /* ================= NỀN TẢNG ================= */
  {
    id: 'g_hello', group: 'Nền tảng', title: 'Câu chào dùng được ngay',
    summary: 'Học thuộc cả cụm trước, chưa cần hiểu ngữ pháp. Đây là những câu bạn dùng ngay từ ngày đầu.',
    pattern: 'すみません + điều muốn hỏi',
    points: [
      '**すみません** dùng cho ba việc: xin lỗi nhẹ, gọi nhân viên, và cảm ơn khi làm phiền ai đó.',
      '**おはよう** nói với bạn bè. Với người lớn tuổi hoặc cấp trên, thêm **ございます**.',
      'Trước khi ăn nói **いただきます**, ăn xong nói **ごちそうさまでした**.',
    ],
    words: [
      ['おはようございます', 'Chào buổi sáng (lịch sự)', 'ohayō gozaimasu'], ['こんにちは', 'Xin chào (ban ngày)', 'konnichiwa'],
      ['こんばんは', 'Chào buổi tối', 'konbanwa'], ['ありがとうございます', 'Cảm ơn (lịch sự)', 'arigatō gozaimasu'],
      ['すみません', 'Xin lỗi, cho hỏi'], ['おねがいします', 'Nhờ bạn, làm ơn'],
      ['いただきます', 'Mời cả nhà (trước khi ăn)'], ['ごちそうさまでした', 'Cảm ơn vì bữa ăn', 'gochisōsama deshita'],
      ['はじめまして', 'Rất vui được gặp (lần đầu)'], ['さようなら', 'Tạm biệt (khi lâu mới gặp lại)'],
    ],
    examples: [
      ['すみません、トイレ-は どこ-です-か。', 'Xin lỗi, nhà vệ sinh ở đâu ạ?'],
      ['コーヒー-を おねがいします。', 'Cho tôi cà phê.'],
      ['はじめまして。リン-です。', 'Rất vui được gặp. Tôi là Linh.'],
    ],
    note: 'こんにちは và こんばんは viết bằng は nhưng đọc là “wa”.',
    quiz: [
      ['Muốn gọi nhân viên trong quán, bạn nói gì?', ['すみません', 'さようなら', 'いただきます', 'はじめまして'], 'すみません dùng để gọi người khác một cách lịch sự.'],
      ['Trước khi ăn, người Nhật nói gì?', ['いただきます', 'ごちそうさまでした', 'こんばんは', 'おねがいします'], 'いただきます nói trước khi ăn, ごちそうさまでした nói sau khi ăn.'],
      ['こんにちは đọc thế nào?', ['konnichiwa', 'konnichiha', 'konichiwa', 'konnichipa'], 'Chữ は ở cuối đọc là “wa”, và ん chiếm trọn một nhịp nên có hai chữ n.'],
    ],
  },
  {
    id: 'g_1', group: 'Nền tảng', title: 'A là B: は … です',
    summary: 'Câu đầu tiên ai cũng học. Dùng để giới thiệu tên, nghề, quốc tịch, đồ vật.',
    pattern: 'A は B です。  →  A là B.',
    points: [
      '**は** báo “tôi đang nói về A”. Viết là は nhưng đọc là “wa”.',
      '**です** đứng cuối câu, làm câu lịch sự.',
      'Phủ định: đổi です thành **じゃ ありません** (không phải là).',
      'Đã rõ đang nói về ai thì người Nhật bỏ luôn phần “A は”.',
    ],
    examples: [
      ['わたし-は がくせい-です。', 'Tôi là học sinh.'],
      ['あね-は いしゃ-です。', 'Chị tôi là bác sĩ.'],
      ['わたし-は にほんじん-じゃ ありません。', 'Tôi không phải người Nhật.'],
    ],
    note: 'Giới thiệu bản thân thì không thêm さん vào tên mình. さん chỉ dùng cho người khác.',
    quiz: [
      ['Điền trợ từ: わたし ___ ベトナムじんです。', ['は', 'を', 'に', 'の'], 'は đánh dấu chủ đề “tôi”.'],
      ['“Tôi không phải học sinh” là câu nào?', ['がくせいじゃ ありません。', 'がくせい ません。', 'がくせい です。', 'がくせい でした。'], 'Phủ định của です là じゃ ありません.'],
      ['Chữ は trong わたしは đọc là gì?', ['wa', 'ha', 'a', 'ba'], 'Khi làm trợ từ, は luôn đọc là “wa”.'],
    ],
  },
  {
    id: 'g_2', group: 'Nền tảng', title: 'Của ai, thuộc về đâu: の',
    summary: 'Nối hai danh từ. Thứ tự ngược với tiếng Việt: chủ nhân đứng trước.',
    pattern: 'A の B  →  B của A',
    points: [
      'Đọc ngược từ sau ra trước: わたし の ほん là “sách của tôi”.',
      'Không chỉ là sở hữu: **にほんごの ほん** là sách tiếng Nhật, **にほんの くるま** là xe Nhật.',
      'Nối được nhiều lần: わたしの ともだちの なまえ là “tên của bạn của tôi”.',
    ],
    examples: [
      ['わたし-の かばん-です。', 'Là túi của tôi.'],
      ['にほん-の くるま-です。', 'Là xe Nhật.'],
      ['ともだち-の なまえ-は ゆき-です。', 'Tên của bạn tôi là Yuki.'],
    ],
    quiz: [
      ['“Máy ảnh của tôi” là gì?', ['わたしの カメラ', 'カメラの わたし', 'わたしは カメラ', 'わたしを カメラ'], 'Chủ nhân đứng trước の, đồ vật đứng sau.'],
      ['にほんごの せんせい nghĩa là gì?', ['Giáo viên tiếng Nhật', 'Tiếng Nhật của giáo viên', 'Giáo viên và tiếng Nhật', 'Học tiếng Nhật'], 'Đọc ngược: せんせい (giáo viên) của にほんご (tiếng Nhật).'],
      ['Điền trợ từ: これは ともだち ___ かさです。', ['の', 'は', 'を', 'か'], 'Ô của bạn: ともだちの かさ.'],
    ],
  },
  {
    id: 'g_ka', group: 'Nền tảng', title: 'Hỏi có phải không: か, và “cũng”: も',
    summary: 'Thêm một chữ か vào cuối là câu kể thành câu hỏi. Không đảo trật tự.',
    pattern: 'A は B です か。\nA も B です。',
    points: [
      '**か** ở cuối câu là dấu hỏi. Đọc lên giọng ở か.',
      'Trả lời: **はい** (vâng), **いいえ** (không). Nói thêm **そうです** là “đúng vậy”.',
      '**も** thay chỗ は để nói “cũng”. Không viết はも.',
    ],
    examples: [
      ['がくせい-です-か。', 'Bạn là học sinh à?'],
      ['はい、そう-です。', 'Vâng, đúng vậy.'],
      ['わたし-も がくせい-です。', 'Tôi cũng là học sinh.'],
    ],
    note: 'Hạn chế nói あなた (bạn). Người Nhật gọi tên kèm さん, hoặc bỏ hẳn chủ ngữ.',
    quiz: [
      ['Biến にほんじんです thành câu hỏi:', ['にほんじんですか。', 'かにほんじんです。', 'ですにほんじんか。', 'にほんじんもです。'], 'Chỉ cần thêm か vào cuối câu.'],
      ['“Yuki cũng là học sinh” là câu nào?', ['ゆきさんも がくせいです。', 'ゆきさんはも がくせいです。', 'ゆきさんの がくせいです。', 'ゆきさんか がくせいです。'], 'も thay hẳn chỗ của は.'],
      ['Ai đó hỏi đúng về bạn, bạn đáp:', ['はい、そうです。', 'いいえ、そうです。', 'はい、じゃ ありません。', 'すみません。'], 'はい đi với そうです.'],
    ],
  },
  {
    id: 'g_kore', group: 'Nền tảng', title: 'Cái này, cái đó, cái kia: これ それ あれ',
    summary: 'Chọn từ theo khoảng cách tới người nói và người nghe.',
    pattern: 'これ / それ / あれ は B です。\nこの + danh từ',
    points: [
      '**これ**: gần tôi. **それ**: gần bạn. **あれ**: xa cả hai. **どれ**: cái nào.',
      'Có danh từ đi kèm thì đổi đuôi: **この ほん**, **その ほん**, **あの ほん**, **どの ほん**.',
      'Hỏi “cái gì” là **なんですか**.',
    ],
    examples: [
      ['これ-は なん-です-か。', 'Cái này là cái gì?'],
      ['それ-は わたし-の かさ-です。', 'Cái đó là ô của tôi.'],
      ['この ほん-は おもしろい-です。', 'Quyển sách này hay.'],
    ],
    note: 'Không nói “これ ほん”. これ đứng một mình, この mới đi với danh từ.',
    quiz: [
      ['Chỉ vào đồ trên tay người nghe, bạn dùng:', ['それ', 'これ', 'あれ', 'どれ'], 'それ dùng cho vật ở gần người nghe.'],
      ['“Quyển sách này” là gì?', ['この ほん', 'これ ほん', 'これは ほん', 'ほん この'], 'Có danh từ đi kèm thì dùng この.'],
      ['Hỏi “cái kia là cái gì?”:', ['あれは なんですか。', 'あのは なんですか。', 'あれは どこですか。', 'あれも なんです。'], 'あれ đứng một mình làm chủ đề, なんですか là hỏi “cái gì”.'],
    ],
  },
  {
    id: 'g_koko', group: 'Nền tảng', title: 'Ở đây, ở đó, ở đâu: ここ そこ どこ',
    summary: 'Cùng luật khoảng cách như これ, それ, あれ, nhưng để chỉ nơi chốn.',
    pattern: 'Nơi chốn は どこですか。',
    points: [
      '**ここ** ở đây, **そこ** ở đó, **あそこ** ở đằng kia, **どこ** ở đâu.',
      'Mẹo nhớ: ko là gần tôi, so là gần bạn, a là xa, do là hỏi. Áp dụng cho cả これ, この, ここ.',
      'Bản lịch sự hơn: **こちら, そちら, あちら, どちら**.',
    ],
    examples: [
      ['トイレ-は どこ-です-か。', 'Nhà vệ sinh ở đâu?'],
      ['えき-は あそこ-です。', 'Nhà ga ở đằng kia.'],
      ['ここ-は としょかん-です。', 'Đây là thư viện.'],
    ],
    quiz: [
      ['Hỏi đường ra ga:', ['えきは どこですか。', 'えきは なんですか。', 'えきは だれですか。', 'えきは これですか。'], 'どこ là “ở đâu”.'],
      ['“Ở đằng kia” (xa cả hai người) là:', ['あそこ', 'ここ', 'そこ', 'どこ'], 'Nhóm “a” chỉ thứ ở xa cả hai.'],
      ['Từ nào thuộc nhóm “gần người nói”?', ['ここ', 'そこ', 'あの', 'それ'], 'Các từ bắt đầu bằng ko là gần người nói.'],
    ],
  },
  {
    id: 'g_wh', group: 'Nền tảng', title: 'Bảy từ để hỏi',
    summary: 'Đặt từ để hỏi vào đúng chỗ của câu trả lời, rồi thêm か ở cuối.',
    pattern: '… từ để hỏi … か。',
    points: [
      'Tiếng Nhật không đưa từ để hỏi lên đầu câu, giống tiếng Việt: “bạn ăn **gì**?”.',
      '**なに** đọc thành **なん** khi đứng trước です và từ đếm: なんですか, なんじ.',
      'Từ để hỏi làm chủ ngữ thì đi với **が**, không đi với は: だれ**が** きますか.',
    ],
    words: [
      ['なに / なん', 'Cái gì', 'nani / nan'], ['だれ', 'Ai'], ['どこ', 'Ở đâu'], ['いつ', 'Khi nào'],
      ['いくら', 'Bao nhiêu tiền'], ['どう', 'Thế nào'], ['どうして', 'Tại sao'],
    ],
    examples: [
      ['いつ いきます-か。', 'Khi nào bạn đi?'],
      ['だれ-が きます-か。', 'Ai đến?'],
      ['なに-を たべます-か。', 'Bạn ăn gì?'],
    ],
    quiz: [
      ['Điền từ: ___ が きますか。 (Ai đến?)', ['だれ', 'どこ', 'いつ', 'なに'], 'だれ là “ai”.'],
      ['Điền trợ từ: だれ ___ きますか。', ['が', 'は', 'を', 'の'], 'Từ để hỏi làm chủ ngữ luôn đi với が.'],
      ['どうして nghĩa là gì?', ['Tại sao', 'Thế nào', 'Khi nào', 'Ở đâu'], 'どう là “thế nào”, どうして là “tại sao”.'],
    ],
  },

  /* ================= SỐ VÀ THỜI GIAN ================= */
  {
    id: 'g_num', group: 'Số và thời gian', title: 'Số đếm và hỏi giá',
    summary: 'Thuộc 1 đến 10 là ghép được gần hết. Hỏi giá chỉ cần một câu.',
    pattern: 'これは いくらですか。\nsố + えんです。',
    points: [
      'Ghép như tiếng Việt: 11 là **じゅういち** (mười một), 20 là **にじゅう** (hai mươi).',
      '4, 7, 9 có hai cách đọc: よん/し, なな/しち, きゅう/く. Khi đếm tiền dùng よん, なな, きゅう.',
      'Mấy số biến âm phải nhớ: 300 **さんびゃく**, 600 **ろっぴゃく**, 800 **はっぴゃく**, 3.000 **さんぜん**, 8.000 **はっせん**.',
      '10.000 là **いちまん**. Tiếng Nhật đếm theo “vạn”, nên 100.000 là じゅうまん (mười vạn).',
    ],
    words: [
      ['いち', '1'], ['に', '2'], ['さん', '3'], ['よん / し', '4', 'yon / shi'], ['ご', '5'], ['ろく', '6'],
      ['なな / しち', '7', 'nana / shichi'], ['はち', '8'], ['きゅう / く', '9', 'kyū / ku'], ['じゅう', '10'],
      ['ひゃく', '100'], ['せん', '1.000'], ['いちまん', '10.000'],
    ],
    examples: [
      ['これ-は いくら-です-か。', 'Cái này bao nhiêu tiền?'],
      ['さんびゃく-えん-です。', '300 yên.'],
      ['コーヒー-を ふたつ ください。', 'Cho tôi hai cà phê.'],
    ],
    note: 'Gọi món dùng cách đếm riêng: ひとつ (một), ふたつ (hai), みっつ (ba).',
    quiz: [
      ['300 đọc là gì?', ['さんびゃく', 'さんひゃく', 'さんぴゃく', 'さんせん'], '300 biến âm thành びゃく, còn 600 và 800 là ぴゃく.'],
      ['25 đọc là gì?', ['にじゅうご', 'じゅうにご', 'ごじゅうに', 'にご'], 'Hai mươi lăm: に + じゅう + ご.'],
      ['Hỏi giá thế nào?', ['いくらですか。', 'なんですか。', 'いつですか。', 'どこですか。'], 'いくら là “bao nhiêu tiền”.'],
    ],
  },
  {
    id: 'g_time', group: 'Số và thời gian', title: 'Giờ giấc và ngày trong tuần',
    summary: 'Số + じ là giờ. Thêm に để nói “vào lúc”.',
    pattern: 'số + じ に + động từ\nA から B まで',
    points: [
      'Ba giờ đặc biệt: 4 giờ **よじ**, 7 giờ **しちじ**, 9 giờ **くじ**.',
      'Rưỡi là **はん**: しちじはん là 7 giờ rưỡi.',
      'Giờ và thứ cụ thể thì cần **に**. Các từ きょう, あした, まいにち, いま thì không thêm に.',
      '**から** là “từ”, **まで** là “đến”.',
    ],
    words: [
      ['げつようび', 'Thứ hai'], ['かようび', 'Thứ ba'], ['すいようび', 'Thứ tư'], ['もくようび', 'Thứ năm'],
      ['きんようび', 'Thứ sáu'], ['どようび', 'Thứ bảy'], ['にちようび', 'Chủ nhật'],
      ['きのう', 'Hôm qua'], ['きょう', 'Hôm nay'], ['あした', 'Ngày mai'],
    ],
    examples: [
      ['いま なんじ-です-か。', 'Bây giờ là mấy giờ?'],
      ['しちじ-に おきます。', 'Tôi dậy lúc 7 giờ.'],
      ['くじ-から ごじ-まで はたらきます。', 'Tôi làm việc từ 9 giờ đến 5 giờ.'],
    ],
    quiz: [
      ['4 giờ đọc là gì?', ['よじ', 'しじ', 'よんじ', 'ようじ'], '4 giờ là よじ, trường hợp riêng cần nhớ.'],
      ['Câu nào đúng?', ['あした いきます。', 'あしたに いきます。', 'あしたを いきます。', 'あしたの いきます。'], 'あした không đi với に.'],
      ['Điền từ: くじ ___ ごじ まで はたらきます。', ['から', 'に', 'まで', 'は'], 'から là “từ”, まで là “đến”.'],
    ],
  },

  /* ================= ĐỘNG TỪ ================= */
  {
    id: 'g_masu', group: 'Động từ', title: 'Động từ lịch sự: ます',
    summary: 'Chỉ có bốn đuôi. Không chia theo người, nên tôi, bạn, họ đều dùng chung.',
    pattern: 'ます ・ ません ・ ました ・ ませんでした',
    points: [
      '**たべます**: ăn, sẽ ăn. **たべません**: không ăn.',
      '**たべました**: đã ăn. **たべませんでした**: đã không ăn.',
      'Tiếng Nhật không có thì tương lai riêng. ます dùng cho cả thói quen lẫn việc sắp làm.',
      'Động từ luôn đứng cuối câu.',
    ],
    words: [
      ['たべます', 'Ăn'], ['のみます', 'Uống'], ['いきます', 'Đi'], ['きます', 'Đến'], ['かえります', 'Về nhà'],
      ['みます', 'Xem, nhìn'], ['ききます', 'Nghe, hỏi'], ['よみます', 'Đọc'], ['かきます', 'Viết'], ['かいます', 'Mua'],
      ['します', 'Làm'], ['べんきょう-します', 'Học'],
    ],
    examples: [
      ['まいにち コーヒー-を のみます。', 'Ngày nào tôi cũng uống cà phê.'],
      ['きのう にほんご-を べんきょう-しました。', 'Hôm qua tôi đã học tiếng Nhật.'],
      ['あさごはん-を たべません。', 'Tôi không ăn sáng.'],
    ],
    quiz: [
      ['“Đã uống” là gì?', ['のみました', 'のみます', 'のみません', 'のみませんでした'], 'Quá khứ khẳng định là ました.'],
      ['“Hôm qua tôi không đi” là câu nào?', ['きのう いきませんでした。', 'きのう いきません。', 'きのう いきました。', 'きのう いきます。'], 'Quá khứ phủ định là ませんでした.'],
      ['Động từ đứng ở đâu trong câu?', ['Cuối câu', 'Đầu câu', 'Sau chủ ngữ', 'Trước tân ngữ'], 'Tiếng Nhật chốt câu bằng động từ.'],
    ],
  },
  {
    id: 'g_wo', group: 'Động từ', title: 'Làm gì, ở đâu, bằng gì: を và で',
    summary: 'を chỉ thứ bị tác động. で chỉ nơi làm hoặc phương tiện.',
    pattern: 'nơi chốn で  +  đồ vật を  +  động từ',
    points: [
      '**を** (đọc “o”) đứng sau thứ được ăn, uống, mua, xem.',
      '**で** thứ nhất: nơi diễn ra hành động. カフェ**で** のみます là uống ở quán.',
      '**で** thứ hai: bằng phương tiện, công cụ. バス**で** là bằng xe buýt.',
    ],
    examples: [
      ['カフェ-で コーヒー-を のみます。', 'Tôi uống cà phê ở quán.'],
      ['バス-で いきます。', 'Tôi đi bằng xe buýt.'],
      ['はし-で たべます。', 'Tôi ăn bằng đũa.'],
    ],
    quiz: [
      ['Điền trợ từ: ほん ___ よみます。', ['を', 'で', 'に', 'は'], 'Sách là thứ được đọc nên dùng を.'],
      ['Điền trợ từ: うち ___ べんきょうします。', ['で', 'を', 'の', 'か'], 'Nơi diễn ra việc học: で.'],
      ['でんしゃで いきます nghĩa là gì?', ['Đi bằng tàu điện', 'Đi đến tàu điện', 'Mua tàu điện', 'Đi cùng tàu điện'], 'で ở đây chỉ phương tiện.'],
    ],
  },
  {
    id: 'g_ni', group: 'Động từ', title: 'Đi đâu, với ai: に, へ và と',
    summary: 'Đích đến dùng に hoặc へ. Người đi cùng dùng と.',
    pattern: 'người と  +  nơi đến に/へ  +  いきます',
    points: [
      '**に** và **へ** đều chỉ nơi đến, ở mức cơ bản thay nhau được. へ làm trợ từ đọc là “e”.',
      'Ba động từ hay đi cùng: **いきます** (đi), **きます** (đến), **かえります** (về).',
      '**と** là “cùng với”. Đi một mình thì nói **ひとりで**.',
    ],
    examples: [
      ['あした にほん-へ いきます。', 'Ngày mai tôi đi Nhật.'],
      ['ともだち-と えいが-を みます。', 'Tôi xem phim với bạn.'],
      ['うち-に かえります。', 'Tôi về nhà.'],
    ],
    note: 'Phân biệt に và で: đi tới nơi nào thì dùng に, làm gì ở nơi nào thì dùng で.',
    quiz: [
      ['Điền trợ từ: がっこう ___ いきます。', ['に', 'で', 'を', 'と'], 'Trường là đích đến nên dùng に (hoặc へ).'],
      ['Chữ へ làm trợ từ đọc là gì?', ['e', 'he', 'be', 'pe'], 'へ làm trợ từ đọc là “e”.'],
      ['“Đi với mẹ” là gì?', ['ははと いきます', 'ははで いきます', 'ははを いきます', 'ははに いきます'], 'と là “cùng với”.'],
    ],
  },
  {
    id: 'g_aru', group: 'Động từ', title: 'Có, ở: あります và います',
    summary: 'Đồ vật và cây cối dùng あります. Người và con vật dùng います.',
    pattern: 'nơi chốn に  +  A が あります / います。',
    points: [
      '**あります** cho thứ không tự di chuyển. **います** cho người, con vật.',
      'Chỉ vị trí: danh từ + の + **うえ** (trên), **した** (dưới), **なか** (trong), **まえ** (trước), **となり** (bên cạnh).',
      'Cũng dùng để nói sở hữu: じかんが あります là “tôi có thời gian”.',
    ],
    examples: [
      ['つくえ-の うえ-に ほん-が あります。', 'Trên bàn có quyển sách.'],
      ['へや-に ねこ-が います。', 'Trong phòng có con mèo.'],
      ['じかん-が ありません。', 'Tôi không có thời gian.'],
    ],
    quiz: [
      ['Điền từ: いぬが ___。', ['います', 'あります', 'です', 'します'], 'Chó là con vật nên dùng います.'],
      ['Điền từ: コンビニが ___。', ['あります', 'います', 'きます', 'たべます'], 'Cửa hàng là vật nên dùng あります.'],
      ['“Trong túi” là gì?', ['かばんの なか', 'かばんの うえ', 'なかの かばん', 'かばんの した'], 'なか là “trong”, danh từ đứng trước の.'],
    ],
  },
  {
    id: 'g_masen', group: 'Động từ', title: 'Rủ rê: ませんか và ましょう',
    summary: 'Muốn rủ nhẹ nhàng thì dùng ませんか. Đã đồng ý rồi thì ましょう.',
    pattern: 'động từ bỏ ます + ませんか / ましょう',
    points: [
      '**いきませんか**: bạn đi cùng không? Người nghe dễ từ chối nên lịch sự.',
      '**いきましょう**: mình đi thôi! Dùng khi cả hai đã muốn đi.',
      'Hay đi với **いっしょに** (cùng nhau).',
      'Từ chối khéo: **ちょっと…** rồi bỏ lửng. Người Nhật hiểu ngay là không tiện.',
    ],
    examples: [
      ['いっしょに いきません-か。', 'Đi cùng nhau không?'],
      ['いい-です-ね。いきましょう。', 'Hay đấy. Đi thôi.'],
      ['すみません、あした-は ちょっと…', 'Xin lỗi, mai thì hơi…', 'Sumimasen, ashita wa chotto…'],
    ],
    quiz: [
      ['Rủ bạn ăn một cách nhẹ nhàng:', ['たべませんか。', 'たべません。', 'たべました。', 'たべますか、です。'], 'ませんか là lời rủ, có thêm か ở cuối.'],
      ['“Mình về thôi” là gì?', ['かえりましょう。', 'かえりません。', 'かえりました。', 'かえりますか。'], 'ましょう là “nào, mình cùng…”.'],
      ['Ai đó đáp あしたは ちょっと… nghĩa là:', ['Từ chối khéo', 'Đồng ý ngay', 'Hỏi mấy giờ', 'Đến muộn một chút'], 'ちょっと bỏ lửng là cách từ chối lịch sự.'],
    ],
  },

  /* ================= TÍNH TỪ ================= */
  {
    id: 'g_adj', group: 'Tính từ', title: 'Hai loại tính từ: い và な',
    summary: 'Nhìn đuôi để biết loại. Hai loại khác nhau ở cách nối danh từ và cách phủ định.',
    pattern: 'おおきい いぬ\nしずかな まち',
    points: [
      'Tính từ **い** nối thẳng: **おおきい** いぬ (con chó to).',
      'Tính từ **な** cần thêm な khi đứng trước danh từ: **しずかな** まち (thành phố yên tĩnh). Đứng cuối câu thì bỏ な.',
      'Phủ định loại い: bỏ い thêm **くない**: おおき**くない**です. Loại な: しずか**じゃ ありません**.',
      '**いい** (tốt) đổi bất quy tắc: phủ định là **よくない**.',
    ],
    words: [
      ['おおきい', 'To'], ['ちいさい', 'Nhỏ'], ['たかい', 'Cao, đắt'], ['やすい', 'Rẻ'], ['あつい', 'Nóng'], ['さむい', 'Lạnh (thời tiết)'],
      ['おいしい', 'Ngon'], ['おもしろい', 'Hay, thú vị'], ['しずか(な)', 'Yên tĩnh', 'shizuka (na)'], ['きれい(な)', 'Đẹp, sạch', 'kirei (na)'], ['ゆうめい(な)', 'Nổi tiếng', 'yūmei (na)'],
    ],
    examples: [
      ['おおきい いぬ-です-ね。', 'Con chó to nhỉ.'],
      ['しずか-な まち-です。', 'Là một thành phố yên tĩnh.'],
      ['この みせ-は たかくない-です。', 'Quán này không đắt.'],
    ],
    note: 'きれい và ゆうめい kết thúc bằng い nhưng là tính từ な. Nói きれいな はな, không nói きれい はな.',
    quiz: [
      ['“Bông hoa đẹp” là gì?', ['きれいな はな', 'きれい はな', 'きれいの はな', 'きれく はな'], 'きれい là tính từ な.'],
      ['Phủ định của おいしいです:', ['おいしくないです', 'おいしいじゃ ありません', 'おいしいくないです', 'おいしないです'], 'Bỏ い, thêm くない.'],
      ['Phủ định của いいです:', ['よくないです', 'いくないです', 'いいくないです', 'いいじゃないです'], 'いい chuyển thành よ khi biến đổi.'],
    ],
  },
  {
    id: 'g_adjpast', group: 'Tính từ', title: 'Tính từ ở quá khứ',
    summary: 'Kể lại cảm nhận: vui quá, lạnh quá. Loại い tự đổi đuôi, loại な đổi です.',
    pattern: 'さむい → さむかったです\nしずか → しずかでした',
    points: [
      'Loại い: bỏ い thêm **かった**, rồi です: たのし**かった**です.',
      'Loại な và danh từ: đổi です thành **でした**.',
      'いいです thành **よかったです**, câu rất hay dùng, nghĩa là “may quá, tốt quá”.',
    ],
    examples: [
      ['きのう-は さむかった-です。', 'Hôm qua lạnh.'],
      ['りょこう-は たのしかった-です。', 'Chuyến du lịch rất vui.'],
      ['テスト-は かんたん-でした。', 'Bài kiểm tra dễ.'],
    ],
    note: 'Không nói さむいでした. Đây là lỗi rất hay gặp.',
    quiz: [
      ['“Đã rất ngon” là gì?', ['おいしかったです', 'おいしいでした', 'おいしでした', 'おいしくでした'], 'Loại い: bỏ い thêm かった.'],
      ['Quá khứ của しずかです:', ['しずかでした', 'しずかったです', 'しずかかったです', 'しずかいでした'], 'Loại な đổi です thành でした.'],
      ['よかったです là quá khứ của:', ['いいです', 'やすいです', 'よるです', 'ようです'], 'いい biến đổi thành よかった.'],
    ],
  },
  {
    id: 'g_yori', group: 'Tính từ', title: 'So sánh: より và いちばん',
    summary: 'Không cần đổi tính từ như tiếng Anh. Chỉ thêm より hoặc いちばん.',
    pattern: 'A は B より + tính từ\n～で A が いちばん + tính từ',
    points: [
      '**より** đứng sau thứ bị đem ra so: にほん**より** là “so với Nhật”.',
      '**いちばん** là “nhất”, đứng ngay trước tính từ.',
      'Hỏi chọn một trong hai: A と B と **どちらが** すきですか. Trả lời: A **の ほうが** すきです.',
    ],
    examples: [
      ['ベトナム-は にほん-より あつい-です。', 'Việt Nam nóng hơn Nhật.'],
      ['おちゃ-の ほう-が すき-です。', 'Tôi thích trà hơn.'],
      ['くだもの-で りんご-が いちばん すき-です。', 'Trong các loại quả, tôi thích táo nhất.'],
    ],
    quiz: [
      ['ひこうきは でんしゃより はやいです nghĩa là gì?', ['Máy bay nhanh hơn tàu điện', 'Tàu điện nhanh hơn máy bay', 'Máy bay nhanh nhất', 'Máy bay và tàu điện đều nhanh'], 'より đứng sau thứ bị so, tức là tàu điện.'],
      ['Điền từ: すしが ___ すきです。 (thích nhất)', ['いちばん', 'より', 'ほう', 'どちら'], 'いちばん là “nhất”.'],
      ['Từ “hơn” trong “nóng hơn Nhật” đặt ở đâu?', ['Sau にほん: にほんより', 'Trước にほん: よりにほん', 'Sau あつい: あついより', 'Cuối câu: ですより'], 'より luôn đứng sau thứ bị so.'],
    ],
  },

  /* ================= Ý MUỐN ================= */
  {
    id: 'g_suki', group: 'Sở thích và mong muốn', title: 'Thích, giỏi, hiểu: … が すきです',
    summary: 'Mấy từ này đi với が, không đi với を.',
    pattern: 'A が すき / じょうず / わかります',
    points: [
      '**すきです** thích, **きらいです** ghét, **じょうずです** giỏi, **へたです** kém, **わかります** hiểu.',
      'すき là tính từ な, không phải động từ. Vì vậy dùng が và です.',
      'Rất thích: **だいすき**. Ghét nhẹ nhàng hơn: **あまり すきじゃ ありません** (không thích lắm).',
    ],
    examples: [
      ['ねこ-が すき-です。', 'Tôi thích mèo.'],
      ['にほんご-が すこし わかります。', 'Tôi hiểu một chút tiếng Nhật.'],
      ['うた-が じょうず-です-ね。', 'Bạn hát hay nhỉ.'],
    ],
    note: 'じょうず dùng để khen người khác, không tự khen mình. Nói về mình thì dùng とくいです (là thế mạnh của tôi).',
    quiz: [
      ['Điền trợ từ: いぬ ___ すきです。', ['が', 'を', 'に', 'で'], 'すき đi với が.'],
      ['Khen ai đó giỏi thì nói:', ['じょうずですね。', 'へたですね。', 'きらいですね。', 'わかりますね。'], 'じょうず là giỏi, ね làm câu thân thiện.'],
      ['すき thuộc loại từ nào?', ['Tính từ な', 'Động từ', 'Trợ từ', 'Tính từ い'], 'すき là tính từ な nên đi với です.'],
    ],
  },
  {
    id: 'g_tai', group: 'Sở thích và mong muốn', title: 'Muốn có, muốn làm: ほしい và たい',
    summary: 'Muốn một thứ thì ほしい. Muốn làm một việc thì たい.',
    pattern: 'A が ほしいです\nđộng từ bỏ ます + たいです',
    points: [
      '**ほしいです** đi với danh từ: みずが ほしいです (muốn có nước).',
      '**たいです** gắn vào động từ: いきます bỏ ます, thêm たい thành **いきたいです**.',
      'Phủ định như tính từ い: いきた**くない**です (không muốn đi).',
    ],
    examples: [
      ['あたらしい くつ-が ほしい-です。', 'Tôi muốn có đôi giày mới.'],
      ['にほん-へ いきたい-です。', 'Tôi muốn đi Nhật.'],
      ['きょう-は なに-も したくない-です。', 'Hôm nay tôi chẳng muốn làm gì.'],
    ],
    note: 'Mời khách uống nước thì hỏi のみますか hoặc いかがですか. Hỏi のみたいですか nghe hơi sỗ sàng.',
    quiz: [
      ['“Tôi muốn ăn sushi” là câu nào?', ['すしが たべたいです。', 'すしが たべるです。', 'すしが たべほしいです。', 'すしが たべますたいです。'], 'Bỏ ます, thêm たい: たべたい.'],
      ['Muốn có một chiếc xe:', ['くるまが ほしいです。', 'くるまが たいです。', 'くるまを します。', 'くるまで ほしいです。'], 'Đi với danh từ thì dùng ほしい.'],
      ['“Không muốn đi” là gì?', ['いきたくないです', 'いきたいません', 'いきませんたい', 'いきほしくないです'], 'たい đổi như tính từ い: たくない.'],
    ],
  },

  /* ================= THỂ TE ================= */
  {
    id: 'g_te', group: 'Thể て và thể ない', title: 'Thể て: nhờ ai làm gì',
    summary: 'Thể て mở ra rất nhiều mẫu câu. Bắt đầu với câu nhờ vả: ～て ください.',
    pattern: 'động từ thể て + ください  →  xin hãy…',
    points: [
      '**Nhóm 2** (dễ nhất): bỏ ます thêm て. たべます → たべ**て**, みます → み**て**.',
      '**Nhóm 3** (chỉ hai từ): します → **して**, きます → **きて**.',
      '**Nhóm 1**, nhìn âm trước ます: い, ち, り → **って** (かいます → かって).',
      '**Nhóm 1**: み, び, に → **んで** (のみます → のんで).',
      '**Nhóm 1**: き → **いて** (かきます → かいて), ぎ → **いで** (およぎます → およいで), し → **して** (はなします → はなして).',
      'Ngoại lệ duy nhất: いきます → **いって**.',
    ],
    examples: [
      ['ちょっと まって ください。', 'Chờ một chút nhé.'],
      ['なまえ-を かいて ください。', 'Hãy viết tên vào.'],
      ['もう いちど いって ください。', 'Xin nói lại một lần nữa.'],
    ],
    note: 'いって có thể là của いきます (đi), いいます (nói). Nhìn cả câu để hiểu.',
    quiz: [
      ['Thể て của のみます:', ['のんで', 'のみて', 'のって', 'のいて'], 'Âm み trước ます đổi thành んで.'],
      ['Thể て của たべます:', ['たべて', 'たべって', 'たんで', 'たべいて'], 'Nhóm 2 chỉ cần bỏ ます thêm て.'],
      ['Thể て của いきます:', ['いって', 'いいて', 'いきて', 'いんで'], 'Đây là ngoại lệ: いって, không phải いいて.'],
    ],
  },
  {
    id: 'g_teiru', group: 'Thể て và thể ない', title: 'Đang làm, được phép, cấm',
    summary: 'Ba mẫu nối vào thể て mà bạn gặp mỗi ngày.',
    pattern: '～て います\n～ても いいです\n～ては いけません',
    points: [
      '**～て います**: đang làm. たべて います là “đang ăn”.',
      '～て います còn chỉ trạng thái kéo dài: けっこんして います (đã kết hôn), すんで います (đang sống ở).',
      '**～ても いいですか**: tôi… có được không?',
      '**～ては いけません**: không được làm.',
    ],
    examples: [
      ['いま ごはん-を たべて います。', 'Bây giờ tôi đang ăn cơm.'],
      ['しゃしん-を とって-も いい-です-か。', 'Tôi chụp ảnh được không?'],
      ['ここ-で たばこ-を すって-は いけません。', 'Không được hút thuốc ở đây.'],
    ],
    quiz: [
      ['Xin phép vào phòng:', ['はいっても いいですか。', 'はいっては いけません。', 'はいって います。', 'はいって ください。'], '～ても いいですか là xin phép.'],
      ['よんで います nghĩa là gì?', ['Đang đọc', 'Hãy đọc', 'Đã đọc', 'Không được đọc'], '～て います là đang làm.'],
      ['Biển ghi “cấm” dùng mẫu nào?', ['～ては いけません', '～ても いいです', '～て ください', '～て います'], 'いけません là “không được”.'],
    ],
  },
  {
    id: 'g_nai', group: 'Thể て và thể ない', title: 'Thể ない: xin đừng',
    summary: 'Thể ない là dạng “không” thân mật, và là gốc của câu “xin đừng…”.',
    pattern: 'động từ thể ない + で ください  →  xin đừng…',
    points: [
      '**Nhóm 2**: bỏ ます thêm ない. たべます → たべ**ない**.',
      '**Nhóm 1**: đổi âm i thành âm a rồi thêm ない. かきます → か**か**ない, のみます → の**ま**ない.',
      'Nếu âm đó là い thì đổi thành わ: かいます → か**わ**ない.',
      '**Nhóm 3**: します → **しない**, きます → **こない**.',
    ],
    examples: [
      ['しんぱい-しないで ください。', 'Đừng lo.'],
      ['ここ-に はいらないで ください。', 'Xin đừng vào đây.'],
      ['わすれないで ください。', 'Xin đừng quên.'],
    ],
    quiz: [
      ['Thể ない của のみます:', ['のまない', 'のみない', 'のめない', 'のむない'], 'Nhóm 1: み đổi thành ま.'],
      ['Thể ない của かいます (mua):', ['かわない', 'かあない', 'かいない', 'かない'], 'Âm い đổi thành わ.'],
      ['“Xin đừng chụp ảnh” là câu nào?', ['しゃしんを とらないで ください。', 'しゃしんを とって ください。', 'しゃしんを とりません。', 'しゃしんを とっても いいです。'], '～ないで ください là “xin đừng”.'],
    ],
  },
  {
    id: 'g_ta', group: 'Thể て và thể ない', title: 'Đã từng: ～たことが あります',
    summary: 'Kể về trải nghiệm. Thể た làm y hệt thể て, chỉ đổi て thành た.',
    pattern: 'động từ thể た + ことが あります',
    points: [
      'Biết thể て là biết luôn thể た: いって → **いった**, たべて → **たべた**, のんで → **のんだ**.',
      'Chưa từng: đổi あります thành **ありません**.',
      'Mẫu này nói về trải nghiệm trong đời, không dùng cho việc mới làm hôm qua.',
    ],
    examples: [
      ['にほん-へ いった こと-が あります。', 'Tôi đã từng đi Nhật.'],
      ['すし-を たべた こと-が あります-か。', 'Bạn từng ăn sushi chưa?'],
      ['ふじさん-に のぼった こと-が ありません。', 'Tôi chưa từng leo núi Phú Sĩ.'],
    ],
    quiz: [
      ['Thể た của のみます:', ['のんだ', 'のんた', 'のみた', 'のった'], 'のんで đổi で thành だ.'],
      ['“Chưa từng xem” là gì?', ['みたことが ありません', 'みることが ありません', 'みたことが あります', 'みませんことが あります'], 'Thể た + ことが ありません.'],
      ['Hỏi “bạn từng đến đây chưa?”:', ['ここに きたことが ありますか。', 'ここに きますか。', 'ここに きて ください。', 'ここに きました。'], 'Hỏi trải nghiệm thì dùng ～たことが ありますか.'],
    ],
  },

  /* ================= NỐI CÂU ================= */
  {
    id: 'g_kara', group: 'Nối câu', title: 'Vì, nhưng, rồi thì: から, が, そして',
    summary: 'Ghép hai ý thành một câu dài hơn, nghe tự nhiên hơn hẳn.',
    pattern: 'lý do から、kết quả\nA が、B',
    points: [
      '**から** đứng **sau** lý do: あついです**から** là “vì nóng”. Ngược vị trí với chữ “vì” tiếng Việt.',
      '**が** đứng cuối vế đầu là “nhưng”. Bản thân mật là **けど**.',
      '**そして** (và rồi) mở đầu câu mới, nối ý cùng chiều.',
    ],
    examples: [
      ['あつい-です-から、みず-を のみます。', 'Vì nóng nên tôi uống nước.'],
      ['にほんご-は むずかしい-です-が、おもしろい-です。', 'Tiếng Nhật khó nhưng thú vị.'],
      ['この みせ-は やすい-です。そして、おいしい-です。', 'Quán này rẻ. Và ngon nữa.'],
    ],
    note: 'から sau thời gian, nơi chốn là “từ” (くじから). から sau một câu là “vì”.',
    quiz: [
      ['Điền từ: さむいです ___、うちに います。 (vì lạnh)', ['から', 'が', 'まで', 'そして'], 'から đứng sau lý do.'],
      ['Điền từ: たかいです ___、おいしいです。 (đắt nhưng ngon)', ['が', 'から', 'を', 'に'], 'が nối hai ý trái ngược.'],
      ['やすいですから、かいます nghĩa là gì?', ['Vì rẻ nên tôi mua', 'Rẻ nhưng tôi không mua', 'Mua xong thấy rẻ', 'Từ chỗ rẻ tôi mua'], 'Phần đứng trước から là lý do.'],
    ],
  },
];

export const GRAMMAR_LESSONS: Lesson[] = sources.map(s => ({
  id: s.id,
  group: s.group,
  title: s.title,
  summary: s.summary,
  pattern: s.pattern,
  points: s.points,
  words: (s.words ?? []).map(word),
  examples: s.examples.map(line),
  note: s.note,
  quiz: quiz(s.quiz),
}));
