/*
 * Đổi kana sang romaji (kiểu Hepburn), để dữ liệu không phải gõ romaji bằng tay.
 * - Âm kéo dài ghi bằng gạch trên đầu: おう -> ō, ー -> ō. Riêng いい giữ là "ii", えい giữ là "ei".
 * - Trong câu, dấu "-" ngăn trợ từ: "わたし-は" -> "watashi wa". Dấu này không hiện ra màn hình.
 */
const ROWS: [string, string][] = [
  ['アイウエオ', 'a i u e o'], ['カキクケコ', 'ka ki ku ke ko'], ['サシスセソ', 'sa shi su se so'],
  ['タチツテト', 'ta chi tsu te to'], ['ナニヌネノ', 'na ni nu ne no'], ['ハヒフヘホ', 'ha hi fu he ho'],
  ['マミムメモ', 'ma mi mu me mo'], ['ヤユヨ', 'ya yu yo'], ['ラリルレロ', 'ra ri ru re ro'], ['ワヲン', 'wa o n'],
  ['ガギグゲゴ', 'ga gi gu ge go'], ['ザジズゼゾ', 'za ji zu ze zo'], ['ダヂヅデド', 'da ji zu de do'],
  ['バビブベボ', 'ba bi bu be bo'], ['パピプペポ', 'pa pi pu pe po'],
];
const MAP: Record<string, string> = {};
ROWS.forEach(([kana, ro]) => [...kana].forEach((c, i) => { MAP[c] = ro.split(' ')[i]; }));

const SMALL_Y: Record<string, string> = { ャ: 'a', ュ: 'u', ョ: 'o' };
const SMALL_V: Record<string, string> = { ァ: 'a', ィ: 'i', ゥ: 'u', ェ: 'e', ォ: 'o' };
const LOAN: Record<string, string> = { ウ: 'w', テ: 't', ト: 't', デ: 'd', ド: 'd' };
const MACRON: Record<string, string> = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };

export const toKatakana = (text: string) =>
  text.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));

export function toRomaji(kana: string): string {
  const chars = [...toKatakana(kana)];
  let out = '';
  let double = false;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const next = chars[i + 1];
    if (c === 'ー') { out = out.slice(0, -1) + (MACRON[out.slice(-1)] ?? ''); continue; }
    if (c === 'ッ') { double = true; continue; }
    let ro = MAP[c];
    if (!ro) { out += c; continue; }
    if (next && SMALL_Y[next]) {
      ro = ro.replace(/i$/, /^(sh|ch|j)/.test(ro) ? SMALL_Y[next] : `y${SMALL_Y[next]}`);
      i++;
    } else if (next && SMALL_V[next]) {
      ro = (LOAN[c] ?? ro.slice(0, -1)) + SMALL_V[next];
      i++;
    }
    if (double) { ro = (ro.startsWith('ch') ? 't' : ro[0]) + ro; double = false; }
    if (chars[i - 1] === 'ン' && /^[aiueoy]/.test(ro)) ro = `'${ro}`;
    out += ro;
  }
  return out.replace(/aa/g, 'ā').replace(/uu/g, 'ū').replace(/oo|ou/g, 'ō');
}

const PARTICLE: Record<string, string> = { は: 'wa', へ: 'e', を: 'o' };
const PUNCT: Record<string, string> = { '。': '.', '、': ',', '？': '?', '！': '!' };

// Câu viết có dấu "-" -> { ja: câu để hiện, romaji }
export function readSentence(source: string): { ja: string; romaji: string } {
  const romaji = source
    .split(/([\s\-。、？！]+)/)
    .map(part => {
      if (/^[\s\-。、？！]+$/.test(part)) {
        return [...part].map(c => PUNCT[c] ?? ' ').join('');
      }
      return PARTICLE[part] ?? toRomaji(part);
    })
    .join('')
    .replace(/([.,?!])(?=[^\s])/g, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();
  // Viết hoa đầu câu
  const upper = romaji.replace(/(^|[.?!] )(\p{L})/gu, (_, before, letter) => before + letter.toUpperCase());
  return { ja: source.replace(/-/g, ''), romaji: upper };
}
