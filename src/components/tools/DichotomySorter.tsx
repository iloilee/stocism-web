import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeftRight, Plus, Sparkles, X } from 'lucide-react';
import { sceneState } from '../../canvas/sceneState';

interface DichotomyItem {
  id: string;
  text: string;
  inControl: boolean;
}

const STORAGE_KEY = 'stoa_dichotomy_v1';

const SEED_ITEMS: DichotomyItem[] = [
  {
    id: 'seed-1',
    text: 'Thái độ điềm tĩnh và sự chuẩn bị chu đáo cho công việc ngày mai.',
    inControl: true,
  },
  {
    id: 'seed-2',
    text: 'Cách người khác đánh giá hay bàn tán sau lưng về quyết định của mình.',
    inControl: false,
  },
];

function loadItems(): DichotomyItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_ITEMS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return SEED_ITEMS;
  } catch {
    return SEED_ITEMS;
  }
}

export function DichotomySorter() {
  const [items, setItems] = useState<DichotomyItem[]>(loadItems);
  const [draft, setDraft] = useState('');
  const [targetControl, setTargetControl] = useState(true);
  const [isDissolving, setIsDissolving] = useState(false);
  const [releasedNote, setReleasedNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const inControlItems = items.filter((item) => item.inControl);
  const outControlItems = items.filter((item) => !item.inControl);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setItems((prev) => [
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, text, inControl: targetControl },
      ...prev,
    ]);
    setDraft('');
    setReleasedNote(null);
  };

  const toggleColumn = (id: string) => {
    if (isDissolving) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, inControl: !item.inControl } : item
      )
    );
  };

  const removeItem = (id: string) => {
    if (isDissolving) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReleaseOutside = () => {
    if (outControlItems.length === 0 || isDissolving) return;
    setIsDissolving(true);
    sceneState.dissolvePulse = 1.0;

    window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.inControl));
      setIsDissolving(false);
      setReleasedNote(
        'Những gì ngoài tầm kiểm soát đã tan vào bụi vàng. Chỉ giữ lại điều bạn có thể hành động.'
      );
    }, 900);
  };

  return (
    <div>
      <p className="mx-auto max-w-2xl text-center font-serif text-base text-limestone">
        Phân tách những bận tâm hiện tại theo nguyên lý Epictetus: đầu tư tâm lực vào cột
        bên trái, và học cách buông bỏ cột bên phải.
      </p>

      {/* Input Form */}
      <form
        onSubmit={handleAdd}
        className="basalt-surface mx-auto mt-8 flex max-w-3xl flex-col gap-3 p-4 sm:flex-row sm:items-center"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Nhập nỗi lo hoặc sự việc đang chiếm lấy tâm trí bạn..."
          className="flex-1 border border-bronze/20 bg-obsidian/80 px-4 py-2.5 font-serif text-sm text-alabaster placeholder:text-limestone/85 focus:border-bronze focus:outline-none"
        />

        <div className="flex items-center gap-2">
          <select
            aria-label="Phân loại ban đầu"
            value={targetControl ? 'in' : 'out'}
            onChange={(e) => setTargetControl(e.target.value === 'in')}
            className="border border-bronze/20 bg-obsidian/80 px-3 py-2.5 font-mono text-xs text-alabaster focus:border-bronze focus:outline-none"
          >
            <option value="in">Trong tầm kiểm soát</option>
            <option value="out">Ngoài tầm kiểm soát</option>
          </select>

          <button
            type="submit"
            className="inline-flex cursor-pointer items-center gap-1.5 border border-bronze/60 bg-bronze/15 px-4 py-2.5 font-mono text-xs tracking-wider text-torch uppercase transition-colors duration-300 hover:bg-bronze/25"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.25} />
            <span>Thêm</span>
          </button>
        </div>
      </form>

      {/* Two Columns */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {/* In Control */}
        <div className="basalt-surface p-6">
          <div className="flex items-center justify-between border-b border-bronze/20 pb-3">
            <h3 className="font-display text-2xl font-medium tracking-[0.08em] text-torch uppercase">
              Trong Tầm Kiểm Soát
            </h3>
            <span className="font-mono text-xs tabular-nums text-bronze">
              {inControlItems.length}
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] tracking-wider text-limestone uppercase">
            Ý chí · Hành động · Phẩm hạnh của chính ta
          </p>

          <ul className="mt-5 space-y-3">
            {inControlItems.length === 0 ? (
              <li className="border border-dashed border-bronze/15 p-5 text-center font-serif text-sm italic text-limestone">
                Chưa có kế hoạch hành động nào được ghi nhận.
              </li>
            ) : (
              inControlItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-3 border border-bronze/20 bg-obsidian/70 p-4"
                >
                  <span className="font-serif text-sm leading-relaxed text-alabaster">
                    {item.text}
                  </span>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleColumn(item.id)}
                      title="Chuyển sang Ngoài tầm kiểm soát"
                      className="cursor-pointer p-1 text-limestone transition-colors hover:text-bronze"
                    >
                      <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      title="Xóa"
                      className="cursor-pointer p-1 text-limestone transition-colors hover:text-alabaster"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.25} />
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Outside Control */}
        <div className="basalt-surface flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-bronze/15 pb-3">
              <h3 className="font-display text-2xl font-medium tracking-[0.08em] text-alabaster/80 uppercase">
                Ngoài Tầm Kiểm Soát
              </h3>
              <span className="font-mono text-xs tabular-nums text-limestone">
                {outControlItems.length}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] tracking-wider text-limestone uppercase">
              Quá khứ · Lời đồn · Kết quả ngoại cảnh
            </p>

            <ul className="mt-5 space-y-3">
              {outControlItems.length === 0 ? (
                <li className="border border-dashed border-bronze/15 p-5 text-center font-serif text-sm italic text-limestone">
                  {releasedNote ?? 'Tâm trí đang nhẹ nhàng — không còn gánh nặng ngoại cảnh.'}
                </li>
              ) : (
                outControlItems.map((item) => (
                  <li
                    key={item.id}
                    className={`flex items-start justify-between gap-3 border border-bronze/10 bg-obsidian/50 p-4 ${
                      isDissolving ? 'stoa-dissolve-item' : ''
                    }`}
                  >
                    <span className="font-serif text-sm leading-relaxed text-limestone">
                      {item.text}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleColumn(item.id)}
                        title="Chuyển sang Trong tầm kiểm soát"
                        className="cursor-pointer p-1 text-limestone transition-colors hover:text-bronze"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        title="Xóa"
                        className="cursor-pointer p-1 text-limestone transition-colors hover:text-alabaster"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.25} />
                      </button>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div className="mt-6 border-t border-bronze/15 pt-4 text-right">
            <button
              type="button"
              disabled={outControlItems.length === 0 || isDissolving}
              onClick={handleReleaseOutside}
              className="inline-flex cursor-pointer items-center gap-2 border border-bronze/50 bg-obsidian/80 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-torch uppercase transition-all duration-300 hover:border-torch hover:bg-bronze/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.25} />
              <span>Buông bỏ những gì ngoài tầm với</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
