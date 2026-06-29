"use client";

import type { AudienceType } from "@/lib/types";
import { AUDIENCES, themesForAudience } from "@/lib/themes";

export default function ThemePicker({
  audience,
  themeId,
  onAudienceChange,
  onThemeChange,
}: {
  audience: AudienceType;
  themeId: string;
  onAudienceChange: (a: AudienceType) => void;
  onThemeChange: (id: string) => void;
}) {
  const themes = themesForAudience(audience);

  return (
    <div className="flex flex-col gap-4">
      {/* Nhóm đối tượng */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
          Gửi cho nhóm
        </p>
        <div className="flex flex-wrap gap-2">
          {AUDIENCES.map((a) => {
            const active = a.id === audience;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => onAudienceChange(a.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "border-pink-500 bg-pink-500 text-white shadow-sm"
                    : "border-pink-100 bg-white/70 text-slate-600 hover:border-pink-300"
                }`}
              >
                {a.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Theme của nhóm đã chọn */}
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
          Bảng màu thiệp
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {themes.map((t) => {
            const active = t.id === themeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onThemeChange(t.id)}
                aria-pressed={active}
                className={`group cursor-pointer overflow-hidden rounded-xl border text-left transition-all ${
                  active
                    ? "border-pink-500 ring-2 ring-pink-200"
                    : "border-pink-100 hover:border-pink-300"
                }`}
              >
                <span
                  className="block h-12 w-full"
                  style={{ background: t.colors.bg }}
                >
                  <span className="flex h-full items-center justify-center gap-1.5">
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ background: t.colors.accent }}
                    />
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ background: t.colors.accentSoft }}
                    />
                  </span>
                </span>
                <span className="block px-2.5 py-1.5">
                  <span className="block text-xs font-semibold text-slate-700">
                    {t.label}
                  </span>
                  <span className="block truncate text-[11px] text-slate-400">
                    {t.description}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
