# Nihongo Visual

Trang học chữ cái tiếng Nhật: Hiragana, Katakana, Kanji, quy tắc đọc, trò chơi và ngữ pháp cơ bản.

Trang không cần API key và không có máy chủ. Mỗi lần có thay đổi trên nhánh `main`, GitHub tự dựng lại trang.

## Muốn sửa nội dung thì mở file nào

| Nội dung | File |
| --- | --- |
| Chữ Katakana, mẹo nhớ, từ ví dụ | `src/data/katakanaData.ts` |
| Tenten, trường âm, âm ngắt, âm ghép, chữ dễ nhầm | `src/data/rulesData.ts` |
| Chữ Hiragana | `src/data/hiraganaData.ts` |
| Chữ Kanji | `src/data/kanjiData.ts` |
| Bài ngữ pháp và trắc nghiệm | `src/data/grammarData.ts` |
| Bài tự thêm, hiện trên mọi máy | `public/bai-hoc-cua-minh.txt` |

## Chạy thử trên máy (cần Node.js)

```
npm install
npm run dev
```
