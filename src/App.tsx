import { useMemo, useState } from "react";
import { BOARDS, SUBJECTS, findChapter, findSubject } from "./lib/curriculum";
import { buildVersion, newId, scansLeft, useVault } from "./lib/store";
import { FREE_MONTHLY_SCANS, MISTAKE_LABEL, type PageFile } from "./lib/types";

type View = "home" | "scan" | "vault" | "practice" | "sheet";

export function App() {
  const [view, setView] = useState<View>("home");
  const [sheetId, setSheetId] = useState<string | null>(null);
  const open = (id: string) => {
    setSheetId(id);
    setView("sheet");
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <button type="button" className="mr-2 font-display text-xl" onClick={() => setView("home")}>
            AnswerSheet
          </button>
          {(["home", "scan", "vault", "practice"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setView(item)}
              className={`rounded-full px-3 py-2 text-sm capitalize ${view === item ? "bg-primary text-primary-ink" : ""}`}
            >
              {item}
            </button>
          ))}
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">
        {view === "home" && <Home onOpen={open} />}
        {view === "scan" && <Scan onDone={open} />}
        {view === "vault" && <Vault onOpen={open} />}
        {view === "practice" && <Practice />}
        {view === "sheet" && sheetId && <Sheet id={sheetId} />}
      </main>
    </div>
  );
}

function Home({ onOpen }: { onOpen: (id: string) => void }) {
  const sheets = useVault((s) => s.sheets);
  const counts = new Map<string, number>();
  for (const sheet of sheets) {
    const latest = sheet.versions.at(-1);
    for (const attempt of latest?.attempts ?? []) {
      if (!attempt.wasWrong) continue;
      const name = findChapter(sheet.subjectId, sheet.chapterId).name;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  return (
    <section>
      <h1 className="text-4xl">Learn the miss, not just the mark.</h1>
      <p className="mt-2 max-w-xl text-muted">Sheets stay in this browser until you delete them.</p>
      <ul className="mt-6 grid gap-3">
        {[...counts.entries()].map(([name, count]) => (
          <li key={name} className="flex justify-between rounded-2xl border border-line bg-card px-4 py-3">
            <span>{name}</span>
            <span>{count} misses</span>
          </li>
        ))}
      </ul>
      <ul className="mt-6 grid gap-3">
        {sheets.map((sheet) => (
          <li key={sheet.id}>
            <button type="button" className="w-full rounded-2xl border border-line bg-card p-4 text-left" onClick={() => onOpen(sheet.id)}>
              <h2 className="text-xl">{sheet.title}</h2>
              <p className="text-sm text-muted">{sheet.versions.at(-1)?.summary}</p>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Scan({ onDone }: { onDone: (id: string) => void }) {
  const addSheet = useVault((s) => s.addSheet);
  const recordScan = useVault((s) => s.recordScan);
  const canScan = useVault((s) => s.canScan);
  const plan = useVault((s) => s.plan);
  const setPlan = useVault((s) => s.setPlan);
  const scans = useVault((s) => s.scans);
  const [subjectId, setSubjectId] = useState(SUBJECTS[0].id);
  const subject = SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0];
  const [chapterId, setChapterId] = useState(subject.chapters[0].id);
  const [title, setTitle] = useState("Friday test");
  const [board, setBoard] = useState<(typeof BOARDS)[number]>("CBSE");
  const [pages, setPages] = useState<PageFile[]>([]);
  const [error, setError] = useState("");

  return (
    <form
      className="grid gap-3 rounded-2xl border border-line bg-card p-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!canScan()) {
          setError(`Free plan allows ${FREE_MONTHLY_SCANS} analyses a month.`);
          return;
        }
        const id = newId("sheet");
        recordScan();
        addSheet({
          id,
          title,
          subjectId,
          board,
          exam: "Class test",
          chapterId,
          folder: "School",
          tags: ["practice"],
          createdAt: Date.now(),
          pages,
          versions: [buildVersion(subjectId, chapterId)],
        });
        onDone(id);
      }}
    >
      <h1 className="text-3xl">Scan a sheet</h1>
      <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Title" />
      <select className="field" value={subjectId} onChange={(e) => {
        const id = e.target.value as typeof subjectId;
        setSubjectId(id);
        setChapterId(SUBJECTS.find((s) => s.id === id)!.chapters[0].id);
      }}>
        {SUBJECTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <select className="field" value={chapterId} onChange={(e) => setChapterId(e.target.value)}>
        {subject.chapters.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <select className="field" value={board} onChange={(e) => setBoard(e.target.value as typeof board)}>
        {BOARDS.map((b) => <option key={b}>{b}</option>)}
      </select>
      <input className="field" type="file" accept="image/*" onChange={(e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setPages([{ name: file.name, kind: "image", dataUrl: String(reader.result) }]);
        reader.readAsDataURL(file);
      }} />
      {error && <p className="text-danger">{error}</p>}
      <button type="submit" className="rounded-full bg-primary px-5 py-3 text-primary-ink">Analyse</button>
      <p className="text-sm text-muted">{plan === "pro" ? "Pro" : `${scansLeft(plan, scans)} free scans left.`}</p>
      <button type="button" className="text-sm text-primary" onClick={() => setPlan(plan === "pro" ? "free" : "pro")}>
        {plan === "pro" ? "Use free plan" : "Unlock Pro on this device"}
      </button>
      <style>{`.field{width:100%;border:1px solid var(--color-line);background:var(--color-paper);border-radius:.7rem;padding:.7rem;font:inherit;color:inherit}`}</style>
    </form>
  );
}

function Vault({ onOpen }: { onOpen: (id: string) => void }) {
  const sheets = useVault((s) => s.sheets);
  const removeSheet = useVault((s) => s.removeSheet);
  const [q, setQ] = useState("");
  const list = sheets.filter((s) => s.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <section>
      <h1 className="text-4xl">Vault</h1>
      <input className="mt-3 w-full rounded-xl border border-line bg-card px-3 py-2" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" />
      <ul className="mt-4 grid gap-3">
        {list.map((sheet) => (
          <li key={sheet.id} className="flex items-start justify-between rounded-2xl border border-line bg-card p-4">
            <button type="button" className="text-left" onClick={() => onOpen(sheet.id)}>
              <h2 className="text-xl">{sheet.title}</h2>
              <p className="text-sm text-muted">{findSubject(sheet.subjectId).name} · {sheet.folder}</p>
            </button>
            <button type="button" className="text-sm text-danger" onClick={() => removeSheet(sheet.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Sheet({ id }: { id: string }) {
  const sheet = useVault((s) => s.sheets.find((item) => item.id === id));
  const [open, setOpen] = useState<string | null>(null);
  if (!sheet) return <p>Missing sheet.</p>;
  const version = sheet.versions.at(-1)!;
  const chapter = findChapter(sheet.subjectId, sheet.chapterId);
  return (
    <section>
      <h1 className="text-4xl">{sheet.title}</h1>
      <p className="mt-2">{version.summary}</p>
      <ul className="mt-4 grid gap-3">
        {version.attempts.map((attempt) => (
          <li key={attempt.id} className={`rounded-2xl border bg-card p-4 ${attempt.wasWrong ? "border-danger" : "border-ok"}`}>
            <button type="button" className="w-full text-left" onClick={() => setOpen(open === attempt.id ? null : attempt.id)}>
              <h2 className="text-xl">Q{attempt.number} · {attempt.topic}</h2>
              <p className="text-sm">{attempt.wasWrong ? `${MISTAKE_LABEL[attempt.type]} · ${attempt.severity}` : "Correct"} · {chapter.name}</p>
            </button>
            {open === attempt.id && (
              <div className="mt-3 grid gap-2">
                <p>{attempt.prompt}</p>
                <p><strong>You wrote: </strong>{attempt.studentWrote}</p>
                <p>{attempt.whyWrong}</p>
                <p>{attempt.concept}</p>
                <p>{attempt.working}</p>
                {attempt.practice.map((q) => (
                  <p key={q.prompt} className="rounded-xl bg-paper p-2 text-sm">{q.prompt} — {q.answer}</p>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Practice() {
  const sheets = useVault((s) => s.sheets);
  const items = useMemo(() => sheets.flatMap((sheet) => {
    const latest = sheet.versions.at(-1);
    return (latest?.attempts ?? []).filter((a) => a.wasWrong).flatMap((a) => a.practice.map((q) => ({ ...q, topic: a.topic })));
  }), [sheets]);
  return (
    <section>
      <h1 className="text-4xl">Practice</h1>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li key={item.prompt} className="rounded-2xl border border-line bg-card p-4">
            <p className="text-sm text-muted">{item.topic} · level {item.difficulty}</p>
            <p>{item.prompt}</p>
            <p className="text-sm">Answer: {item.answer}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
