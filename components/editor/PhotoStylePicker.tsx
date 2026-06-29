"use client";

import type { PhotoStyleId } from "@/lib/types";
import { PHOTO_STYLES } from "@/lib/photoStyles";

export default function PhotoStylePicker({
  styleId,
  onChange,
}: {
  styleId: PhotoStyleId;
  onChange: (id: PhotoStyleId) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
        Kiểu hiển thị ảnh
      </p>
      <div className="flex flex-wrap gap-2">
        {PHOTO_STYLES.map((p) => {
          const active = p.id === styleId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              aria-pressed={active}
              title={p.description}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-pink-500 bg-pink-500 text-white shadow-sm"
                  : "border-pink-100 bg-white/70 text-slate-600 hover:border-pink-300"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
