import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';

const TOTAL_YEARS = 80;
const WEEKS_PER_YEAR = 52;
const TOTAL_WEEKS = TOTAL_YEARS * WEEKS_PER_YEAR; // 4,160 weeks
const STORAGE_KEY = 'stoa_birthdate_v1';
const DEFAULT_BIRTHDATE = '2004-10-21';
const LEGACY_DEFAULT_BIRTHDATE = '1996-01-01';

function loadBirthdate(): string {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved || saved === LEGACY_DEFAULT_BIRTHDATE) {
      return DEFAULT_BIRTHDATE;
    }
    return saved;
  } catch {
    return DEFAULT_BIRTHDATE;
  }
}

export function MementoMoriGrid() {
  const [birthdate, setBirthdate] = useState<string>(loadBirthdate);
  const [hoverInfo, setHoverInfo] = useState<{
    year: number;
    week: number;
    status: string;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, birthdate);
    } catch {
      // Ignore storage errors
    }
  }, [birthdate]);

  const stats = useMemo(() => {
    const birth = new Date(`${birthdate}T00:00:00`);
    const now = new Date();
    if (Number.isNaN(birth.getTime())) {
      return { lived: 0, remaining: TOTAL_WEEKS, percent: 0 };
    }
    const diffMs = Math.max(0, now.getTime() - birth.getTime());
    const lived = Math.min(
      TOTAL_WEEKS,
      Math.floor(diffMs / (1000 * 60 * 60 * 24 * 7))
    );
    const remaining = Math.max(0, TOTAL_WEEKS - lived);
    const percent = Math.min(100, (lived / TOTAL_WEEKS) * 100);
    return { lived, remaining, percent };
  }, [birthdate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cols = WEEKS_PER_YEAR;
    const rows = TOTAL_YEARS;
    const cell = 10;
    const gap = 3;
    const pad = 6;
    const logicalW = pad * 2 + cols * (cell + gap) - gap;
    const logicalH = pad * 2 + rows * (cell + gap) - gap;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = logicalW * dpr;
    canvas.height = logicalH * dpr;

    let rafId = 0;

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, logicalW, logicalH);

      const pulse = reduced ? 0.85 : 0.55 + 0.45 * Math.sin(now * 0.0032);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const x = pad + c * (cell + gap);
          const y = pad + r * (cell + gap);

          if (idx < stats.lived) {
            ctx.fillStyle = 'rgba(200, 169, 106, 0.72)';
            ctx.fillRect(x, y, cell, cell);
          } else if (idx === stats.lived && stats.lived < TOTAL_WEEKS) {
            ctx.fillStyle = `rgba(230, 194, 122, ${0.45 + pulse * 0.55})`;
            ctx.fillRect(x - 1, y - 1, cell + 2, cell + 2);
          } else {
            ctx.strokeStyle = 'rgba(200, 169, 106, 0.18)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
          }
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [stats.lived]);

  const handleCanvasMove = (e: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cols = WEEKS_PER_YEAR;
    const rows = TOTAL_YEARS;
    const cell = 10;
    const gap = 3;
    const pad = 6;
    const logicalW = pad * 2 + cols * (cell + gap) - gap;
    const logicalH = pad * 2 + rows * (cell + gap) - gap;

    const scaleX = logicalW / rect.width;
    const scaleY = logicalH / rect.height;
    const x = (e.clientX - rect.left) * scaleX - pad;
    const y = (e.clientY - rect.top) * scaleY - pad;

    const col = Math.floor(x / (cell + gap));
    const row = Math.floor(y / (cell + gap));
    if (col < 0 || col >= cols || row < 0 || row >= rows) {
      setHoverInfo(null);
      return;
    }
    const idx = row * cols + col;
    const status =
      idx < stats.lived
        ? 'Đã đi qua'
        : idx === stats.lived
          ? 'Tuần hiện tại'
          : 'Phía trước';
    setHoverInfo({ year: row + 1, week: col + 1, status });
  };

  return (
    <div>
      <p className="mx-auto max-w-2xl text-center font-serif text-base text-limestone">
        Một đời người 80 năm tương ứng đúng <span className="font-mono text-bronze">4.160</span> tuần.
        Mỗi ô đá nhỏ dưới đây là một tuần lễ không bao giờ quay lại.
      </p>

      {/* Controls & Stats */}
      <div className="basalt-surface mx-auto mt-8 grid max-w-4xl gap-6 p-6 md:grid-cols-4 md:items-center">
        <div>
          <label
            htmlFor="memento-birthdate"
            className="block whitespace-nowrap font-mono text-[11px] tracking-[0.14em] text-limestone uppercase"
          >
            Ngày sinh của bạn
          </label>
          <input
            id="memento-birthdate"
            type="date"
            value={birthdate}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(e) => setBirthdate(e.target.value)}
            className="mt-2 w-full border border-bronze/25 bg-obsidian/80 px-3 py-2 font-mono text-xs text-alabaster focus:border-bronze focus:outline-none"
          />
        </div>

        <div className="text-center md:border-l md:border-bronze/15 md:pl-4">
          <p className="whitespace-nowrap font-mono text-[11px] tracking-[0.14em] text-limestone uppercase">
            Tuần đã sống
          </p>
          <p className="mt-1 font-mono text-2xl tabular-nums text-bronze">
            {stats.lived.toLocaleString('vi-VN')}
          </p>
        </div>

        <div className="text-center md:border-l md:border-bronze/15 md:pl-4">
          <p className="whitespace-nowrap font-mono text-[11px] tracking-[0.14em] text-limestone uppercase">
            Tuần còn lại
          </p>
          <p className="mt-1 font-mono text-2xl tabular-nums text-alabaster">
            {stats.remaining.toLocaleString('vi-VN')}
          </p>
        </div>

        <div className="text-center md:border-l md:border-bronze/15 md:pl-4">
          <p className="whitespace-nowrap font-mono text-[11px] tracking-[0.14em] text-limestone uppercase">
            Hành trình đã qua
          </p>
          <p className="mt-1 font-mono text-2xl tabular-nums text-torch">
            {stats.percent.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* 4,160 Weeks Canvas */}
      <div className="basalt-surface mx-auto mt-8 max-w-4xl p-5 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-wider text-limestone uppercase">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-bronze/75" /> Đã qua
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 bg-torch" /> Tuần này
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 border border-bronze/30" /> Còn lại
            </span>
          </div>

          <span className="min-h-[1rem] text-bronze">
            {hoverInfo
              ? `Năm thứ ${hoverInfo.year} · Tuần ${hoverInfo.week} (${hoverInfo.status})`
              : 'Di chuột lên lưới để xem từng tuần'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <canvas
            ref={canvasRef}
            onMouseMove={handleCanvasMove}
            onMouseLeave={() => setHoverInfo(null)}
            className="mx-auto block h-auto w-full max-w-[685px] cursor-crosshair"
            aria-label="Lịch Memento Mori 4.160 tuần cuộc đời"
          />
        </div>

        <blockquote className="mt-6 border-t border-bronze/15 pt-5 text-center font-serif text-sm italic text-limestone">
          “Không phải ta có quá ít thời gian để sống, mà là ta đã lãng phí quá nhiều thời gian ấy.”
          <span className="mt-1 block font-mono text-[11px] not-italic tracking-wider text-bronze uppercase">
            Seneca · De Brevitate Vitae (Bàn về sự ngắn ngủi của đời người)
          </span>
        </blockquote>
      </div>
    </div>
  );
}
