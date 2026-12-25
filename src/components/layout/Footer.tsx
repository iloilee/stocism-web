import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export function Footer() {
  const [audioOn, setAudioOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  const toggleAmbientSound = async () => {
    if (audioOn) {
      if (gainRef.current && ctxRef.current) {
        const now = ctxRef.current.currentTime;
        gainRef.current.gain.cancelScheduledValues(now);
        gainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.4);
      }
      window.setTimeout(() => {
        ctxRef.current?.close().catch(() => {});
        ctxRef.current = null;
        gainRef.current = null;
      }, 450);
      setAudioOn(false);
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Generate 4 seconds of soft brown noise (temple wind)
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.4;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 320;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.2);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
      setAudioOn(true);
    } catch {
      setAudioOn(false);
    }
  };

  return (
    <footer className="relative z-10 border-t border-bronze/15 bg-obsidian/90 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-mono text-xs tracking-[0.28em] text-bronze uppercase">
            MEMENTO MORI · AMOR FATI
          </p>
          <p className="mt-2 font-serif text-sm text-limestone">
            STOA — Thành Trì Nội Tâm · Dữ liệu thực hành được lưu giữ riêng tư trên thiết bị của bạn.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAmbientSound}
          aria-pressed={audioOn}
          className="inline-flex cursor-pointer items-center gap-2.5 border border-bronze/25 bg-basalt/80 px-4 py-2 font-mono text-xs tracking-wider text-alabaster uppercase transition-colors duration-300 hover:border-bronze hover:text-torch"
        >
          {audioOn ? (
            <Volume2 className="h-4 w-4 text-torch" strokeWidth={1.25} />
          ) : (
            <VolumeX className="h-4 w-4 text-limestone" strokeWidth={1.25} />
          )}
          <span>{audioOn ? 'Tắt gió đền' : 'Âm thanh tĩnh'}</span>
        </button>
      </div>
    </footer>
  );
}
