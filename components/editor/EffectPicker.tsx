"use client";

import { EFFECTS } from "@/lib/themes";

export default function EffectPicker({
  effectId,
  onChange,
}: {
  effectId: string;
  onChange: (id: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
        Hiệu ứng
      </p>
      <div className="flex flex-wrap gap-2">
        {EFFECTS.map((e) => {
          const active = e.id === effectId;
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => onChange(e.id)}
              aria-pressed={active}
              title={e.description}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-violet-500 bg-violet-500 text-white shadow-sm"
                  : "border-violet-100 bg-white/70 text-slate-600 hover:border-violet-300"
              }`}
            >
              {e.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
