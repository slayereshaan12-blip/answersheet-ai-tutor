# AnswerSheet AI Tutor

Student app that stores answer sheets, marks them against a chapter key, and explains the exact topic you missed.

## Run

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## What it does

- Scan: pick subject, chapter, and board, attach a photo, and save an analysis.
- Report: mistake type, severity, concept, worked solution, and similar questions.
- Vault: sheets stay in this browser (`localStorage`) until you delete them.
- Practice: drills only topics you have already missed.

Marking uses the built-in keys in `src/lib/curriculum.ts` (Math, Physics, Chemistry, Biology). It does not OCR arbitrary handwriting. Add a chapter there to extend the bank.
