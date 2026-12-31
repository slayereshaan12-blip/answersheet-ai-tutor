import type { BankItem, MistakeType, SubjectId } from "./curriculum";

export type PageFile = {
  name: string;
  kind: "image" | "pdf" | "other";
  dataUrl?: string;
};

export type Attempt = BankItem & { id: string };

export type AnalysisVersion = {
  id: string;
  createdAt: number;
  summary: string;
  attempts: Attempt[];
};

export type Sheet = {
  id: string;
  title: string;
  subjectId: SubjectId;
  board: string;
  exam: string;
  chapterId: string;
  folder: string;
  tags: string[];
  createdAt: number;
  pages: PageFile[];
  versions: AnalysisVersion[];
};

export type Plan = "free" | "pro";

export const MISTAKE_LABEL: Record<MistakeType, string> = {
  conceptual: "Conceptual error",
  calculation: "Calculation error",
  incomplete: "Incomplete answer",
  "wrong-formula": "Wrong formula",
  careless: "Careless mistake",
};

export const FREE_MONTHLY_SCANS = 4;
