"use client";

import { QUOTE_PRESETS } from "@/lib/quotes";
import { TextAreaField } from "@/components/ui/FormControls";

export default function QuotePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <TextAreaField
        label="Câu quote (tùy chọn)"
        value={value}
        onChange={onChange}
        placeholder='VD: AI hết limit thì không code 🤖'
        rows={2}
      />
      <div className="flex flex-col gap-1.5">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Gợi ý — bấm để chọn
        </p>
        <div className="flex flex-wrap gap-2">
          {QUOTE_PRESETS.map((q) => {
            const active = q === value;
            return (
              <button
                key={q}
                type="button"
                onClick={() => onChange(q)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? "border-pink-500 bg-pink-500 text-white shadow-sm"
                    : "border-pink-100 bg-white/70 text-slate-600 hover:border-pink-300"
                }`}
              >
                {q}
              </button>
            );
          })}
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="cursor-pointer rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-slate-400"
            >
              Xoá quote
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
