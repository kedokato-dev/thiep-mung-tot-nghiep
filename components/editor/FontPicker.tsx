"use client";

import { FONT_OPTIONS } from "@/lib/fonts";

export default function FontPicker({
  fontId,
  onChange,
}: {
  fontId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
        Phông chữ
      </p>
      <div className="grid grid-cols-2 gap-2">
        {FONT_OPTIONS.map((f) => {
          const active = f.id === fontId;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onChange(f.id)}
              aria-pressed={active}
              className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${
                active
                  ? "border-pink-500 bg-pink-50 ring-2 ring-pink-200"
                  : "border-pink-100 bg-white/70 hover:border-pink-300"
              }`}
            >
              <span
                className="block text-lg leading-tight text-slate-800"
                style={{ fontFamily: f.cssVar }}
              >
                Tốt nghiệp
              </span>
              <span className="block text-[11px] text-slate-400">
                {f.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
