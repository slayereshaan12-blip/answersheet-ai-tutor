import { create } from "zustand";
import { persist } from "zustand/middleware";
import { findChapter } from "./curriculum";
import type { AnalysisVersion, PageFile, Plan, Sheet } from "./types";
import { FREE_MONTHLY_SCANS } from "./types";

type State = {
  sheets: Sheet[];
  plan: Plan;
  scans: { month: string; count: number };
  addSheet: (sheet: Sheet) => void;
  addVersion: (sheetId: string, version: AnalysisVersion) => void;
  updateSheet: (sheetId: string, patch: Partial<Pick<Sheet, "folder" | "tags" | "title" | "exam">>) => void;
  removeSheet: (sheetId: string) => void;
  setPlan: (plan: Plan) => void;
  canScan: () => boolean;
  recordScan: () => void;
};

function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${d.getMonth() + 1}`;
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export function buildVersion(subjectId: string, chapterId: string): AnalysisVersion {
  const chapter = findChapter(subjectId, chapterId);
  const attempts = chapter.items.map((item) => ({ ...item, id: uid("q") }));
  const wrong = attempts.filter((a) => a.wasWrong);
  const earned = attempts.reduce((sum, a) => sum + (a.wasWrong ? 0 : a.marks), 0);
  const total = attempts.reduce((sum, a) => sum + a.marks, 0);
  const topics = [...new Set(wrong.map((w) => w.topic))];
  return {
    id: uid("v"),
    createdAt: Date.now(),
    summary:
      wrong.length === 0
        ? `Full marks on ${chapter.name}.`
        : `${wrong.length} mistake${wrong.length === 1 ? "" : "s"} in ${chapter.name}. Weak spots: ${topics.join(", ")}. Score ${earned}/${total}.`,
    attempts,
  };
}

const seedA = buildVersion("math", "quadratic");
const seedB = buildVersion("physics", "motion");
seedA.createdAt = Date.now() - 1000 * 60 * 60 * 24 * 12;
seedB.createdAt = Date.now() - 1000 * 60 * 60 * 24 * 3;

const SEED: Sheet[] = [
  {
    id: "sheet_seed_math",
    title: "Unit test — quadratics",
    subjectId: "math",
    board: "CBSE",
    exam: "Class 10 unit test",
    chapterId: "quadratic",
    folder: "School",
    tags: ["algebra", "unit-test"],
    createdAt: seedA.createdAt,
    pages: [{ name: "page-1.jpg", kind: "image" }],
    versions: [seedA],
  },
  {
    id: "sheet_seed_phy",
    title: "Motion worksheet",
    subjectId: "physics",
    board: "JEE",
    exam: "Weekly drill",
    chapterId: "motion",
    folder: "JEE",
    tags: ["kinematics"],
    createdAt: seedB.createdAt,
    pages: [{ name: "worksheet.pdf", kind: "pdf" }],
    versions: [seedB],
  },
];

export const useVault = create<State>()(
  persist(
    (set, get) => ({
      sheets: SEED,
      plan: "free",
      scans: { month: monthKey(), count: 2 },
      addSheet: (sheet) => set((s) => ({ sheets: [sheet, ...s.sheets] })),
      addVersion: (sheetId, version) =>
        set((s) => ({
          sheets: s.sheets.map((sheet) =>
            sheet.id === sheetId ? { ...sheet, versions: [...sheet.versions, version] } : sheet,
          ),
        })),
      updateSheet: (sheetId, patch) =>
        set((s) => ({
          sheets: s.sheets.map((sheet) => (sheet.id === sheetId ? { ...sheet, ...patch } : sheet)),
        })),
      removeSheet: (sheetId) => set((s) => ({ sheets: s.sheets.filter((sheet) => sheet.id !== sheetId) })),
      setPlan: (plan) => set({ plan }),
      canScan: () => {
        const { plan, scans } = get();
        if (plan === "pro") return true;
        const month = monthKey();
        const count = scans.month === month ? scans.count : 0;
        return count < FREE_MONTHLY_SCANS;
      },
      recordScan: () =>
        set((s) => {
          const month = monthKey();
          const count = s.scans.month === month ? s.scans.count : 0;
          return { scans: { month, count: count + 1 } };
        }),
    }),
    { name: "answersheet-vault-v1" },
  ),
);

export function newId(prefix: string) {
  return uid(prefix);
}

export function scansLeft(plan: Plan, scans: { month: string; count: number }) {
  if (plan === "pro") return Infinity;
  const count = scans.month === monthKey() ? scans.count : 0;
  return Math.max(0, FREE_MONTHLY_SCANS - count);
}

export type { PageFile };
