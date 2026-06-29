"use client";

import { useId, useRef, useState } from "react";
import { loadResizedImage } from "@/lib/image";

export default function PhotoUploader({
  photo,
  onChange,
}: {
  photo: string;
  onChange: (dataUrl: string) => void;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      const dataUrl = await loadResizedImage(file);
      onChange(dataUrl);
    } catch {
      setError("Không đọc được ảnh. Vui lòng thử ảnh khác.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {photo ? (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt="Ảnh đã chọn"
            className="h-16 w-16 rounded-xl object-cover ring-1 ring-pink-200"
          />
          <div className="flex flex-1 gap-2">
            <label
              htmlFor={id}
              className="cursor-pointer rounded-lg border border-pink-200 bg-white px-3 py-2 text-sm font-medium text-pink-600 transition-colors hover:bg-pink-50"
            >
              Đổi ảnh
            </label>
            <button
              type="button"
              onClick={() => onChange("")}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100"
            >
              Xoá ảnh
            </button>
          </div>
        </div>
      ) : (
        <label
          htmlFor={id}
          className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-pink-200 bg-white/60 px-4 py-6 text-center transition-colors hover:border-pink-400 hover:bg-pink-50/60"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-pink-400"
            aria-hidden
          >
            <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
            <circle cx="8.5" cy="9.5" r="1.8" />
            <path d="m4 17 5-4.5 4 3.2L17 11l3 3" />
          </svg>
          <span className="text-sm font-medium text-slate-600">
            {busy ? "Đang xử lý ảnh…" : "Bấm để tải ảnh lên"}
          </span>
          <span className="text-xs text-slate-400">JPG, PNG — tối đa ~1000px</span>
        </label>
      )}

      {error && <p className="text-xs text-rose-500">{error}</p>}
    </div>
  );
}
