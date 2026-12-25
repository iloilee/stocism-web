import { useEffect, useState, type FormEvent } from 'react';
import { Download, Moon, Save, Sun, Trash2 } from 'lucide-react';

type JournalMode = 'morning' | 'evening';

interface JournalEntry {
  id: string;
  dateISO: string;
  mode: JournalMode;
  answers: [string, string, string];
  createdAt: string;
}

const STORAGE_KEY = 'stoa_journal_v1';

const PROMPTS: Record<
  JournalMode,
  { title: string; subtitle: string; questions: [string, string, string] }
> = {
  morning: {
    title: 'Nghi Thức Buổi Sáng · Premeditatio Malorum',
    subtitle: 'Chuẩn bị tâm thế trước khi bước vào thế giới ồn ào.',
    questions: [
      'Hôm nay ta có thể gặp những trở ngại, con người khó tính hay biến cố bất ngờ nào?',
      'Nguyên tắc Khắc Kỷ nào ta quyết tâm giữ vững dù hoàn cảnh xô đẩy?',
      'Việc quan trọng nhất nằm hoàn toàn trong tầm kiểm soát của ta hôm nay là gì?',
    ],
  },
  evening: {
    title: 'Nghi Thức Buổi Tối · Tự Vấn Ba Câu Hỏi',
    subtitle: 'Soi chiếu lại ngày vừa qua không phán xét, chỉ để sửa mình.',
    questions: [
      'Hôm nay ta đã làm tốt điều gì và giữ được phẩm hạnh ở khoảnh khắc nào?',
      'Ta đã sơ suất, nóng vội hay để ngoại cảnh chi phối tâm trí ở đâu?',
      'Ngày mai ta có thể điều chỉnh điều gì để sống điềm tĩnh và công chính hơn?',
    ],
  },
};

function getDefaultMode(): JournalMode {
  const hour = new Date().getHours();
  return hour >= 5 && hour < 16 ? 'morning' : 'evening';
}

function loadEntries(): JournalEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function InnerCitadelJournal() {
  const [mode, setMode] = useState<JournalMode>(getDefaultMode);
  const [answers, setAnswers] = useState<[string, string, string]>(['', '', '']);
  const [entries, setEntries] = useState<JournalEntry[]>(loadEntries);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const activePrompt = PROMPTS[mode];

  const handleAnswerChange = (index: 0 | 1 | 2, value: string) => {
    setAnswers((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string];
      next[index] = value;
      return next;
    });
    setSavedBanner(false);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (answers.every((a) => a.trim().length === 0)) return;

    const now = new Date();
    const newEntry: JournalEntry = {
      id: `${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
      dateISO: now.toISOString().slice(0, 10),
      mode,
      answers: [answers[0].trim(), answers[1].trim(), answers[2].trim()],
      createdAt: now.toLocaleString('vi-VN'),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setAnswers(['', '', '']);
    setSavedBanner(true);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  const handleExportMarkdown = () => {
    if (entries.length === 0) return;

    const lines: string[] = [
      '# NHẬT KÝ THÀNH TRÌ NỘI TÂM (STOA)',
      '',
      `Xuất ngày: ${new Date().toLocaleString('vi-VN')}`,
      '',
      '---',
      '',
    ];

    for (const entry of entries) {
      const p = PROMPTS[entry.mode];
      lines.push(`## ${entry.dateISO} — ${p.title}`);
      lines.push(`*Ghi nhận lúc: ${entry.createdAt}*`);
      lines.push('');
      p.questions.forEach((q, idx) => {
        lines.push(`**${idx + 1}. ${q}**`);
        lines.push(entry.answers[idx] || '_Chưa ghi chép._');
        lines.push('');
      });
      lines.push('---', '');
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `stoa-nhat-ky-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <p className="text-center font-serif text-base text-limestone">
        Không gian tự vấn riêng tư theo truyền thống Marcus Aurelius — 100% lưu giữ cục bộ trên
        trình duyệt của bạn, không gửi về bất kỳ máy chủ nào.
      </p>

      {/* Mode Switcher */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setMode('morning')}
          className={`inline-flex cursor-pointer items-center gap-2 border px-5 py-2.5 font-mono text-xs tracking-wider uppercase transition-colors duration-300 ${
            mode === 'morning'
              ? 'border-bronze bg-bronze/15 text-torch'
              : 'border-bronze/20 bg-obsidian/60 text-limestone hover:border-bronze/50 hover:text-alabaster'
          }`}
        >
          <Sun className="h-3.5 w-3.5" strokeWidth={1.25} />
          <span>Buổi Sáng · Chuẩn bị</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('evening')}
          className={`inline-flex cursor-pointer items-center gap-2 border px-5 py-2.5 font-mono text-xs tracking-wider uppercase transition-colors duration-300 ${
            mode === 'evening'
              ? 'border-bronze bg-bronze/15 text-torch'
              : 'border-bronze/20 bg-obsidian/60 text-limestone hover:border-bronze/50 hover:text-alabaster'
          }`}
        >
          <Moon className="h-3.5 w-3.5" strokeWidth={1.25} />
          <span>Buổi Tối · Tự vấn</span>
        </button>
      </div>

      {/* Journal Form */}
      <form onSubmit={handleSave} className="basalt-surface mt-8 p-6 sm:p-9">
        <div className="border-b border-bronze/15 pb-4">
          <h3 className="font-display text-2xl font-medium tracking-[0.08em] text-alabaster uppercase">
            {activePrompt.title}
          </h3>
          <p className="mt-1 font-serif text-sm italic text-limestone">
            {activePrompt.subtitle}
          </p>
        </div>

        <div className="mt-6 space-y-6">
          {activePrompt.questions.map((question, idx) => {
            const index = idx as 0 | 1 | 2;
            return (
              <div key={question}>
                <label className="block font-serif text-base text-alabaster/95">
                  <span className="mr-2 font-mono text-xs text-bronze">0{idx + 1}.</span>
                  {question}
                </label>
                <textarea
                  rows={3}
                  value={answers[index]}
                  onChange={(e) => handleAnswerChange(index, e.target.value)}
                  placeholder="Viết xuống suy ngẫm chân thực của bạn..."
                  className="mt-2.5 w-full resize-y border border-bronze/20 bg-obsidian/75 p-3.5 font-serif text-sm leading-relaxed text-alabaster placeholder:text-limestone/50 focus:border-bronze focus:outline-none"
                />
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-bronze/15 pt-5">
          <span className="font-mono text-xs text-bronze">
            {savedBanner ? 'Đã khắc ghi vào Thành Trì Nội Tâm.' : ''}
          </span>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={entries.length === 0}
              onClick={handleExportMarkdown}
              className="inline-flex cursor-pointer items-center gap-2 border border-bronze/25 bg-obsidian/70 px-4 py-2.5 font-mono text-xs tracking-wider text-alabaster uppercase transition-colors hover:border-bronze hover:text-torch disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.25} />
              <span>Xuất nhật ký (.md)</span>
            </button>

            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 border border-bronze/60 bg-bronze/15 px-5 py-2.5 font-mono text-xs tracking-wider text-torch uppercase transition-colors hover:bg-bronze/25"
            >
              <Save className="h-3.5 w-3.5" strokeWidth={1.25} />
              <span>Lưu trang viết</span>
            </button>
          </div>
        </div>
      </form>

      {/* Saved Entries History */}
      {entries.length > 0 && (
        <div className="mt-10 space-y-4">
          <p className="font-mono text-xs tracking-[0.22em] text-bronze uppercase">
            Lịch sử tự vấn ({entries.length})
          </p>

          {entries.map((entry) => {
            const prompt = PROMPTS[entry.mode];
            return (
              <article key={entry.id} className="basalt-surface p-6">
                <div className="flex items-center justify-between gap-4 border-b border-bronze/15 pb-3">
                  <div>
                    <span className="font-mono text-xs tracking-wider text-torch uppercase">
                      {entry.dateISO} · {entry.mode === 'morning' ? 'Buổi Sáng' : 'Buổi Tối'}
                    </span>
                    <span className="ml-3 font-mono text-[11px] text-limestone">
                      {entry.createdAt}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    title="Xóa bản ghi"
                    className="cursor-pointer p-1 text-limestone transition-colors hover:text-alabaster"
                  >
                    <Trash2 className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  {prompt.questions.map((q, idx) => {
                    const ans = entry.answers[idx];
                    if (!ans) return null;
                    return (
                      <div key={q}>
                        <p className="font-mono text-[11px] text-bronze/85">{q}</p>
                        <p className="mt-1 whitespace-pre-line font-serif text-sm leading-relaxed text-alabaster/90">
                          {ans}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
