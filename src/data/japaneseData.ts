import { Character, GrammarLesson, Badge } from '../types';

export const HIRAGANA_DATA: Character[] = [
  // --- Vowels ---
  {
    id: 'h_a',
    char: 'あ',
    romaji: 'a',
    type: 'hiragana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ あ trông như một quả Táo (Apple) tròn trĩnh màu đỏ có cuống dính trên cành.',
    illustration: { concept: 'Quả táo đỏ ngon lành', color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-300', iconName: 'Apple' },
    example: { word: 'あめ', kana: 'あめ', meaning: 'Cơn mưa', romaji: 'ame' }
  },
  {
    id: 'h_i',
    char: 'い',
    romaji: 'i',
    type: 'hiragana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ い là hai thanh kẹo màu sắc xếp song song (thanh dài bên trái, thanh ngắn bên phải).',
    illustration: { concept: 'Hai thanh kẹo dẻo', color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-300', iconName: 'Candy' },
    example: { word: 'いぬ', kana: 'いぬ', meaning: 'Con chó', romaji: 'inu' }
  },
  {
    id: 'h_u',
    char: 'う',
    romaji: 'u',
    type: 'hiragana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ う như một người đang khom lưng khuân vác chiếc bình cổ (Urn) rất nặng.',
    illustration: { concept: 'Người vác bình cổ nặng', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-300', iconName: 'UserRound' },
    example: { word: 'うみ', kana: 'うみ', meaning: 'Biển cả', romaji: 'umi' }
  },
  {
    id: 'h_e',
    char: 'え',
    romaji: 'e',
    type: 'hiragana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ え giống một chú chim Hải âu đang sải cánh bay lượn trên ngọn sóng.',
    illustration: { concept: 'Chim hải âu lướt sóng', color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-300', iconName: 'Bird' },
    example: { word: 'えき', kana: 'えき', meaning: 'Nhà ga', romaji: 'eki' }
  },
  {
    id: 'h_o',
    char: 'お',
    romaji: 'o',
    type: 'hiragana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ お trông như một người đang chơi Golf đã đánh quả bóng bay "On" lên bãi cỏ xanh.',
    illustration: { concept: 'Cú đánh golf lên lỗ', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-300', iconName: 'Milestone' },
    example: { word: 'おに', kana: 'おに', meaning: 'Quỷ dữ', romaji: 'oni' }
  },

  // --- K Row ---
  {
    id: 'h_ka',
    char: 'か',
    romaji: 'ka',
    type: 'hiragana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ か tựa như một võ sĩ Karate đang thực hiện cú đá chân dũng mãnh.',
    illustration: { concept: 'Cú đá võ thuật mạnh mẽ', color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-300', iconName: 'Swords' },
    example: { word: 'かさ', kana: 'かさ', meaning: 'Cái ô (dù)', romaji: 'kasa' }
  },
  {
    id: 'h_ki',
    char: 'き',
    romaji: 'ki',
    type: 'hiragana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ き vẽ lại chiếc chìa khóa (Key) vạn năng mở ra kho báu tri thức.',
    illustration: { concept: 'Chiếc chìa khóa cổ', color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-300', iconName: 'Key' },
    example: { word: 'きのこ', kana: 'きのこ', meaning: 'Cây nấm', romaji: 'kinoko' }
  },
  {
    id: 'h_ku',
    char: 'く',
    romaji: 'ku',
    type: 'hiragana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ く trông như cái mỏ chim Cúc cu (Cuckoo) đang hé mở kêu vang.',
    illustration: { concept: 'Mỏ chim cúc cu ca hát', color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-300', iconName: 'Music' },
    example: { word: 'くつ', kana: 'くつ', meaning: 'Đôi giày', romaji: 'kutsu' }
  },
  {
    id: 'h_ke',
    char: 'け',
    romaji: 'ke',
    type: 'hiragana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ け phác họa một Thùng rượu gỗ (Keg) được kê nghiêng vững chãi.',
    illustration: { concept: 'Thùng rượu vang tròn trịa', color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-300', iconName: 'CupSoda' },
    example: { word: 'けむり', kana: 'けむり', meaning: 'Khói bụi', romaji: 'kemuri' }
  },
  {
    id: 'h_ko',
    char: 'こ',
    romaji: 'こ',
    type: 'hiragana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ こ giống như hai khúc gỗ (Cops) xếp song song nằm ngang để sưởi ấm.',
    illustration: { concept: 'Cành cây xếp chồng dã ngoại', color: 'bg-amber-700/10 text-amber-700 dark:text-amber-400 border-amber-500', iconName: 'FlameKindling' },
    example: { word: 'こえ', kana: 'こえ', meaning: 'Giọng nói', romaji: 'koe' }
  },

  // --- S Row ---
  {
    id: 'h_sa',
    char: 'さ',
    romaji: 'sa',
    type: 'hiragana',
    category: 'S-Row (Hàng S)',
    mnemonic: 'Chữ さ giống một chiếc bảng hiệu chỉ đường màu xanh lá ở ngã tư.',
    illustration: { concept: 'Biển báo chỉ đường xanh', color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-300', iconName: 'Compass' },
    example: { word: 'sakura', kana: 'さくら', meaning: 'Hoa anh đào', romaji: 'sakura' }
  },
  {
    id: 'h_shi',
    char: 'し',
    romaji: 'shi',
    type: 'hiragana',
    category: 'S-Row (Hàng S)',
    mnemonic: 'Chữ し như chiếc Cần câu cá (Shi/She likes fishing) cong cong dưới nước.',
    illustration: { concept: 'Cần câu cá lấp lánh', color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-300', iconName: 'Anchor' },
    example: { word: 'shio', kana: 'しお', meaning: 'Muối', romaji: 'shio' }
  },

  // --- T Row ---
  {
    id: 'h_ta',
    char: 'た',
    romaji: 'ta',
    type: 'hiragana',
    category: 'T-Row (Hàng T)',
    mnemonic: 'Chữ た trông hệt như chữ viết tắt "ta" cách điệu vô cùng dễ nhớ.',
    illustration: { concept: 'Cây thánh giá nghiêng', color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-300', iconName: 'Type' },
    example: { word: 'tabemono', kana: 'たべもの', meaning: 'Thức ăn', romaji: 'tabemono' }
  },
  {
    id: 'h_tsu',
    char: 'つ',
    romaji: 'つ',
    type: 'hiragana',
    category: 'T-Row (Hàng T)',
    mnemonic: 'Chữ つ tựa như một Cơn sóng thần khổng lồ (Tsunami) đang cuộn trào.',
    illustration: { concept: 'Ngọn sóng cuộn trào', color: 'bg-blue-600/10 text-blue-600 dark:text-blue-400 border-blue-300', iconName: 'Waves' },
    example: { word: 'tsuki', kana: 'つき', meaning: 'Mặt trăng', romaji: 'tsuki' }
  },

  // --- Dakuten / Handakuon G, B, P series ---
  {
    id: 'h_ga',
    char: 'が',
    romaji: 'ga',
    type: 'hiragana',
    category: 'Dakuten (Biến âm G)',
    mnemonic: 'Chữ か thêm dấu "Tenten" (っ) biến thành が. Võ sĩ Karate ném thêm hai tiêu kiếm gỗ.',
    illustration: { concept: 'Võ sĩ dũng mãnh ném phi tiêu', color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-300', iconName: 'Swords' },
    example: { word: 'gakkou', kana: 'がっこう', meaning: 'Trường học', romaji: 'gakkou' }
  },
  {
    id: 'h_gi',
    char: 'ぎ',
    romaji: 'gi',
    type: 'hiragana',
    category: 'Dakuten (Biến âm G)',
    mnemonic: 'Chữ き thêm Tenten tạo thành ぎ. Chìa khóa vàng phát ra tia lửa phép thuật điện xẹt.',
    illustration: { concept: 'Chìa khóa sấm sét lấp lánh', color: 'bg-yellow-600/10 text-yellow-700 dark:text-yellow-400 border-yellow-500', iconName: 'Sparkles' },
    example: { word: 'ginkou', kana: 'ぎんこう', meaning: 'Ngân hàng', romaji: 'ginkou' }
  },
  {
    id: 'h_gu',
    char: 'ぐ',
    romaji: 'ぐ',
    type: 'hiragana',
    category: 'Dakuten (Biến âm G)',
    mnemonic: 'Chữ く thêm Tenten tạo thành ぐ. Chim cúc cu đeo kính râm cool ngầu.',
    illustration: { concept: 'Chim đeo kính sành điệu', color: 'bg-orange-600/10 text-orange-700 dark:text-orange-400 border-orange-500', iconName: 'Glasses' },
    example: { word: 'gumi', kana: 'ぐみ', meaning: 'Kẹo dẻo gấu', romaji: 'gumi' }
  },
  {
    id: 'h_ge',
    char: 'げ',
    romaji: 'ge',
    type: 'hiragana',
    category: 'Dakuten (Biến âm G)',
    mnemonic: 'Chữ け thêm Tenten tạo thành げ. Thùng gỗ có dán nhãn hai bông tuyết mát lạnh.',
    illustration: { concept: 'Thùng bia đá mát lạnh', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-300', iconName: 'Snowflake' },
    example: { word: 'genki', kana: 'げんき', meaning: 'Khỏe mạnh', romaji: 'genki' }
  },
  {
    id: 'h_go',
    char: 'ご',
    romaji: 'go',
    type: 'hiragana',
    category: 'Dakuten (Biến âm G)',
    mnemonic: 'Chữ こ thêm Tenten tạo thành ご. Hai khúc gỗ đang cháy rừng rực lấp lánh than hồng.',
    illustration: { concept: 'Bếp lửa dã ngoại hồng', color: 'bg-red-600/10 text-red-600 dark:text-red-400 border-red-500', iconName: 'Flame' },
    example: { word: 'gohan', kana: 'ごはん', meaning: 'Cơm / Bữa ăn', romaji: 'gohan' }
  },
  {
    id: 'h_ba',
    char: 'ば',
    romaji: 'ba',
    type: 'hiragana',
    category: 'Dakuten (Biến âm B)',
    mnemonic: 'Chữ は (ha) thêm Tenten biến thành ば. Chiếc lá xanh phát ra ánh hào quang chói lọi.',
    illustration: { concept: 'Lá cây lấp lánh sương mai', color: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-300', iconName: 'Leaf' },
    example: { word: 'banbi', kana: 'ばんび', meaning: 'Chú nai con', romaji: 'banbi' }
  },
  {
    id: 'h_pa',
    char: 'ぱ',
    romaji: 'pa',
    type: 'hiragana',
    category: 'Handakuon (Biến âm P)',
    mnemonic: 'Chữ は (ha) thêm dấu tròn nhỏ "Maru" (゜) tạo thành ぱ. Trông như chú chim đang ngậm quả bóng tròn (Pop).',
    illustration: { concept: 'Bóng bay màu sắc bay lơ lửng', color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-300', iconName: 'PartyPopper' },
    example: { word: 'pan', kana: 'ぱん', meaning: 'Bánh mì', romaji: 'pan' }
  }
];

export const KATAKANA_DATA: Character[] = [
  // --- Vowels ---
  {
    id: 'k_a',
    char: 'ア',
    romaji: 'a',
    type: 'katakana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ ア như góc nghiêng góc chữ A cứng cáp, dứt khoát không có gạch ngang.',
    illustration: { concept: 'Góc mái nhà chữ A', color: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-300', iconName: 'Triangle' },
    example: { word: 'アイス', kana: 'あいす', meaning: 'Kem', romaji: 'aisu' }
  },
  {
    id: 'k_i',
    char: 'イ',
    romaji: 'i',
    type: 'katakana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ イ giống bóng dáng một người (nhân - 人) đang đứng hiên ngang vững chãi.',
    illustration: { concept: 'Người đứng sừng sững', color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-300', iconName: 'UserCheck' },
    example: { word: 'インク', kana: 'いんく', meaning: 'Mực viết', romaji: 'inku' }
  },
  {
    id: 'k_u',
    char: 'ウ',
    romaji: 'ウ',
    type: 'katakana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ ウ giống mái nhà nhỏ che chở cho người thân ấm áp dưới trời đông.',
    illustration: { concept: 'Mái nhà tuyết ấm', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-300', iconName: 'Home' },
    example: { word: 'ウェブ', kana: 'うぇぶ', meaning: 'Mạng internet', romaji: 'webu' }
  },
  {
    id: 'k_e',
    char: 'エ',
    romaji: 'e',
    type: 'katakana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ エ trông giống như thanh dầm chữ I bằng thép khổng lồ nâng đỡ công trình.',
    illustration: { concept: 'Khung thép chữ I siêu bền', color: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-300', iconName: 'Hammer' },
    example: { word: 'エアコン', kana: 'えあこん', meaning: 'Điều hòa nhiệt độ', romaji: 'eakon' }
  },
  {
    id: 'k_o',
    char: 'オ',
    romaji: 'o',
    type: 'katakana',
    category: 'Vowels (Nguyên âm)',
    mnemonic: 'Chữ オ giống một nghệ sĩ đang múa kiếm điêu luyện dang tay giang chân sải dài.',
    illustration: { concept: 'Nghệ sĩ múa kiếm oai vệ', color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-300', iconName: 'Accessibility' },
    example: { word: 'オレンジ', kana: 'おれんじ', meaning: 'Quả cam', romaji: 'orenji' }
  },

  // --- K Row ---
  {
    id: 'k_ka',
    char: 'カ',
    romaji: 'ka',
    type: 'katakana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ カ giống y hệt chữ Hiragana か nhưng nét vẽ được giản lược góc cạnh, mạnh mẽ hơn.',
    illustration: { concept: 'Cánh tay uốn cong lực sĩ', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-300', iconName: 'BicepsFlexed' },
    example: { word: 'カメラ', kana: 'かめら', meaning: 'Máy ảnh', romaji: 'kamera' }
  },
  {
    id: 'k_ki',
    char: 'キ',
    romaji: 'キ',
    type: 'katakana',
    category: 'K-Row (Hàng K)',
    mnemonic: 'Chữ キ giống hai thanh kiếm sắt bắt chéo sắc sảo sắc lạnh.',
    illustration: { concept: 'Kiếm sắc bén giao nhau', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-300', iconName: 'Crosshair' },
    example: { word: 'ギター', kana: 'ぎたー', meaning: 'Đàn ghi-ta', romaji: 'gita-' }
  },

  // --- G, B, P series ---
  {
    id: 'k_ga',
    char: 'ガ',
    romaji: 'ga',
    type: 'katakana',
    category: 'Dakuten (Biến âm G)',
    mnemonic: 'Chữ カ thêm Tenten tạo thành ガ. Cánh tay lực sĩ đeo thêm hai vòng vàng quyền lực.',
    illustration: { concept: 'Băng đeo tay lấp lánh', color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-300', iconName: 'Award' },
    example: { word: 'ガス', kana: 'がす', meaning: 'Khí gas', romaji: 'gasu' }
  },
  {
    id: 'k_ba',
    char: 'バ',
    romaji: 'ba',
    type: 'katakana',
    category: 'Dakuten (Biến âm B)',
    mnemonic: 'Chữ ハ (ha) thêm Tenten tạo thành バ. Hai người bạn thân cùng vẫy tay hân hoan.',
    illustration: { concept: 'Hội ngộ hai người bạn', color: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-300', iconName: 'Users' },
    example: { word: 'バッグ', kana: 'ばっぐ', meaning: 'Cái túi xách', romaji: 'baggu' }
  },
  {
    id: 'k_pa',
    char: 'パ',
    romaji: 'pa',
    type: 'katakana',
    category: 'Handakuon (Biến âm P)',
    mnemonic: 'Chữ ハ (ha) thêm Maru tạo thành パ. Pháo hoa bắn nổ tung tạo thành những vòng tròn sắc màu.',
    illustration: { concept: 'Pháo hoa rực rỡ lễ hội', color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-300', iconName: 'Sparkles' },
    example: { word: 'パン', kana: 'ぱん', meaning: 'Bánh mì Tây', romaji: 'pan' }
  }
];

export const KANJI_DATA: Character[] = [
  {
    id: 'kan_yama',
    char: '山',
    romaji: 'yama',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 山 mô phỏng chân thực ba ngọn núi hùng vĩ xếp liền kề nhau: ngọn cao nhất ở giữa và hai ngọn thấp hai bên.',
    illustration: { concept: 'Ba ngọn núi trùng điệp sương mờ', color: 'bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 border-emerald-400', iconName: 'Mountain' },
    example: { word: '富士山', kana: 'ふじさん', meaning: 'Núi Phú Sĩ', romaji: 'fujisan' }
  },
  {
    id: 'kan_kawa',
    char: '川',
    romaji: 'kawa',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 川 phác họa ba dòng chảy mềm mại của con sông lớn đang xuôi dòng đổ ra đại dương.',
    illustration: { concept: 'Dòng sông xanh uốn lượn hiền hòa', color: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-400', iconName: 'Waves' },
    example: { word: '川くだり', kana: 'かわくだり', meaning: 'Đi thuyền trên sông', romaji: 'kawakudari' }
  },
  {
    id: 'kan_hi',
    char: '日',
    romaji: 'hi / nichi',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 日 khởi nguồn là một hình tròn đỏ rực có dấu chấm giữa thể hiện Mặt trời lấp lánh ban ngày, nay viết vuông vắn thành chữ nhật.',
    illustration: { concept: 'Mặt trời tỏa nắng ban mai rạng rỡ', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-400', iconName: 'Sun' },
    example: { word: '日本', kana: 'にほん', meaning: 'Nước Nhật Bản', romaji: 'nihon' }
  },
  {
    id: 'kan_tsuki',
    char: '月',
    romaji: 'tsuki / getsu',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 月 mô tả vầng trăng khuyết huyền ảo lung linh giữa bầu trời đêm có hai đám mây mờ che ngang.',
    illustration: { concept: 'Vầng trăng khuyết lãng mạn lơ lửng', color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-400', iconName: 'Moon' },
    example: { word: '一月', kana: 'いちがつ', meaning: 'Tháng một (Tháng Giêng)', romaji: 'ichigatsu' }
  },
  {
    id: 'kan_ki',
    char: '木',
    romaji: 'ki / moku',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 木 vẽ lại một cây cổ thụ sum suê: có tán lá ngang, thân đứng sừng sững và bộ rễ cắm sâu bám chặt lòng đất.',
    illustration: { concept: 'Cây sồi cổ thụ sum suê trĩu quả', color: 'bg-green-600/10 text-green-700 dark:text-green-400 border-green-500', iconName: 'Trees' },
    example: { word: '木曜日', kana: 'もくようび', meaning: 'Thứ Năm hàng tuần', romaji: 'mokuyoubi' }
  },
  {
    id: 'kan_hi_fire',
    char: '火',
    romaji: 'hi / ka',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 火 phác họa một đống củi khô đang bùng cháy rực rỡ dữ dội, tung ra những đốm lửa ấm áp rực rỡ.',
    illustration: { concept: 'Ngọn lửa trại rực cháy hoành tráng', color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-400', iconName: 'Flame' },
    example: { word: '火山', kana: 'かざん', meaning: 'Núi lửa đang hoạt động', romaji: 'kazan' }
  },
  {
    id: 'kan_mizu',
    char: '水',
    romaji: 'mizu / sui',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 水 minh họa một giọt nước tinh khiết rơi xuống tạo ra những tia nước bắn tung tóe tràn đầy sức sống.',
    illustration: { concept: 'Giọt nước tinh khiết trong lành', color: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-400', iconName: 'Droplet' },
    example: { word: 'お水', kana: 'おみず', meaning: 'Nước uống', romaji: 'omizu' }
  },
  {
    id: 'kan_hito',
    char: '人',
    romaji: 'hito / jin',
    type: 'kanji',
    category: 'Kanji Cơ Bản (N5)',
    mnemonic: 'Chữ 人 khắc họa dáng dấp một người đang bước đi nghiêng: hai chân nâng bước hướng về tương lai tươi sáng phía trước.',
    illustration: { concept: 'Dáng bước đi hiên ngang của con người', color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-400', iconName: 'User' },
    example: { word: '日本人', kana: 'にほんじん', meaning: 'Người Nhật Bản', romaji: 'nihonjin' }
  }
];

export const GRAMMAR_DATA: GrammarLesson[] = [
  {
    id: 'g_1',
    title: 'Bài 1: Cấu trúc câu cơ bản với は & です',
    level: 'N5 - Nhập môn',
    explanation: `Trong tiếng Nhật, cấu trúc cơ bản nhất để tự giới thiệu hoặc định nghĩa là:
    
    **A は B です (A wa B desu)** - nghĩa là **"A là B"**.
    
    - **A** là chủ ngữ của câu.
    - **は (đọc là wa)** là trợ từ biểu thị chủ đề chính của câu nói.
    - **B** là danh từ bổ trợ thông tin.
    - **です (desu)** đóng vai trò là động từ liên kết (tương đương "to be" hoặc "là" trong tiếng Việt), thể hiện sự lịch sự.
    
    *Mẹo ghi nhớ thị giác:* Hãy tưởng tượng **は** như một chiếc cầu kết nối chủ ngữ sang nội dung chính, và kết thúc bằng một nút thắt lịch sự là **です**!`,
    examples: [
      { japanese: 'わたしは がくせいです。', romaji: 'Watashi wa gakusei desu.', vietnamese: 'Tôi là học sinh.' },
      { japanese: 'これは ペンです。', romaji: 'Kore wa pen desu.', vietnamese: 'Cái này là bút mực.' },
      { japanese: 'あめは みずです。', romaji: 'Ame wa mizu desu.', vietnamese: 'Cơn mưa là nước.' }
    ],
    quiz: [
      {
        question: 'Điền vào chỗ trống để tạo câu "Tôi là người Việt Nam": わたし ___ ベトナムじんです。',
        options: ['が', 'は', 'を', 'に'],
        correctIndex: 1,
        explanation: 'Trợ từ "は" (đọc là "wa") đứng sau chủ ngữ "わたし" để biểu thị chủ đề.'
      },
      {
        question: 'Chọn câu viết đúng ngữ pháp giới thiệu "Kia là núi Phú Sĩ":',
        options: [
          'あれは ふじさん です。',
          'あれです ふじさん は。',
          'ふじさんは あれ です。',
          'あれは ふじさん ですか。'
        ],
        correctIndex: 0,
        explanation: 'Cấu trúc "Chủ ngữ (あれ) + は + Danh từ (ふじさん) + です" là chính xác nhất.'
      }
    ]
  },
  {
    id: 'g_2',
    title: 'Bài 2: Trợ từ sở hữu の (no)',
    level: 'N5 - Nhập môn',
    explanation: `Trợ từ **の (no)** dùng để liên kết hai danh từ, thể hiện mối quan hệ **sở hữu, thuộc về, hoặc bổ sung tính chất**:
    
    **A の B (A no B)** - nghĩa là **"B của A"** hoặc **"B thuộc về A"**.
    
    - Lưu ý: Thứ tự danh từ ngược lại hoàn toàn so với tiếng Việt. Danh từ đứng trước sở hữu danh từ đứng sau.
    - Ví dụ: "Sách của tôi" sẽ dịch là "Tôi (わたし) の Sách (ほん)" -> **わたしのほん**.
    
    *Mẹo ghi nhớ thị giác:* Hãy coi **の** như một chiếc móc khóa tròn xoe liên kết chặt chẽ tài sản **B** vào chủ nhân **A**!`,
    examples: [
      { japanese: 'わたしの がっこう。', romaji: 'Watashi no gakkou.', vietnamese: 'Trường học của tôi.' },
      { japanese: 'にほんの くるま。', romaji: 'Nihon no kuruma.', vietnamese: 'Xe hơi của Nhật Bản (xe Nhật).' },
      { japanese: 'ともだちの かさ。', romaji: 'Tomodachi no kasa.', vietnamese: 'Chiếc ô của bạn bè.' }
    ],
    quiz: [
      {
        question: 'Dịch cụm từ "Máy ảnh của tôi":',
        options: ['わたしのカメラ', 'カメラのわたし', 'わたしカメラ', 'わたしのカメラです'],
        correctIndex: 0,
        explanation: 'Cấu trúc "A no B" (B của A), tôi là "わたし", máy ảnh là "カメラ", kết hợp là "わたしのカメラ".'
      },
      {
        question: 'Câu "にほんの おちゃ" có nghĩa là gì?',
        options: ['Trà của Nhật Bản', 'Nước trà rất ngon', 'Tôi uống trà', 'Cốc trà của tôi'],
        correctIndex: 0,
        explanation: '"にほん" (Nhật Bản) kết hợp với "の" và "おちゃ" (Trà) dịch là "Trà của Nhật Bản".'
      }
    ]
  }
];

export const BADGES_DATA: Badge[] = [
  {
    id: 'badge_first_step',
    title: 'Khởi đầu vững chắc',
    description: 'Bắt đầu bài học đầu tiên trong hành trình chinh phục tiếng Nhật.',
    icon: 'Compass',
    color: 'from-sky-400 to-blue-500 shadow-sky-200 dark:shadow-none',
    requirement: 'Học ít nhất 1 chữ cái.'
  },
  {
    id: 'badge_hiragana_pro',
    title: 'Chiến thần Hiragana',
    description: 'Nắm vững toàn bộ các nguyên âm và hàng chữ cái Hiragana cơ bản.',
    icon: 'Award',
    color: 'from-pink-400 to-rose-500 shadow-rose-200 dark:shadow-none',
    requirement: 'Học 5 chữ cái Hiragana.'
  },
  {
    id: 'badge_katakana_pro',
    title: 'Chinh phục Katakana',
    description: 'Thành thạo các chữ cái Katakana dùng cho từ mượn tiếng nước ngoài.',
    icon: 'Sparkles',
    color: 'from-amber-400 to-orange-500 shadow-orange-200 dark:shadow-none',
    requirement: 'Học 5 chữ cái Katakana.'
  },
  {
    id: 'badge_kanji_novice',
    title: 'Nhà hiền triết Kanji',
    description: 'Hiểu sâu bản chất tượng hình của các chữ Hán tự sơ cấp siêu đẹp.',
    icon: 'Mountain',
    color: 'from-emerald-400 to-teal-500 shadow-emerald-200 dark:shadow-none',
    requirement: 'Học 3 chữ Kanji.'
  },
  {
    id: 'badge_quiz_master',
    title: 'Bậc thầy luyện tập',
    description: 'Vượt qua bài tập trắc nghiệm với số điểm tuyệt đối 100%.',
    icon: 'BrainCircuit',
    color: 'from-violet-400 to-purple-500 shadow-purple-200 dark:shadow-none',
    requirement: 'Đạt điểm tối đa trong bất kì bài tập nào.'
  },
  {
    id: 'badge_streak_hero',
    title: 'Ngọn lửa chăm chỉ',
    description: 'Duy trì học tập kiên trì, thắp sáng thói quen mỗi ngày.',
    icon: 'Flame',
    color: 'from-red-400 to-amber-500 shadow-red-200 dark:shadow-none',
    requirement: 'Có chuỗi streak học tập từ 1 ngày trở lên.'
  }
];
