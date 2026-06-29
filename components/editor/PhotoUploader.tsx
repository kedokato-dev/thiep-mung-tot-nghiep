"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { InvitationData, PhotoCrop, PhotoStyleId } from "@/lib/types";
import { loadResizedImage, rebakeForAspect } from "@/lib/image";
import { getPhotoAspect } from "@/lib/photoStyles";
import CropModal from "./CropModal";

export default function PhotoUploader({
  photo,
  photoOriginal,
  photoCrop,
  photoStyle,
  update,
}: {
  photo: string;
  photoOriginal: string;
  photoCrop: PhotoCrop | null;
  photoStyle: PhotoStyleId;
  update: <K extends keyof InvitationData>(
    key: K,
    value: InvitationData[K],
  ) => void;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const [cropInitial, setCropInitial] = useState<PhotoCrop | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    setError("");
    setHint("");
    setBusy(true);
    try {
      const original = await loadResizedImage(file);
      setCropInitial(null); // ảnh mới -> cắt từ đầu
      setCropSrc(original);
    } catch {
      setError("Không đọc được ảnh. Vui lòng thử ảnh khác.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleCropConfirm({
    dataUrl,
    crop,
  }: {
    dataUrl: string;
    crop: PhotoCrop;
  }) {
    update("photo", dataUrl);
    if (cropSrc) update("photoOriginal", cropSrc);
    update("photoCrop", crop);
    setCropSrc(null);
    setCropInitial(null);
    setHint("");
  }

  function openEdit() {
    // Ưu tiên ảnh gốc; fallback ảnh đã bake (dữ liệu cũ / ảnh mẫu).
    const source = photoOriginal || photo;
    if (!source) return;
    setCropInitial(photoOriginal ? photoCrop : null);
    setCropSrc(source);
  }

  // Đổi kiểu ảnh -> tự khớp lại khung mới (giữ tâm focal), không cần tải lại.
  const prevStyle = useRef(photoStyle);
  useEffect(() => {
    const from = prevStyle.current;
    if (from === photoStyle) return;
    prevStyle.current = photoStyle;
    if (photoStyle === "none" || !photoOriginal || !photoCrop) return;

    let alive = true;
    rebakeForAspect(
      photoOriginal,
      photoCrop,
      getPhotoAspect(from),
      getPhotoAspect(photoStyle),
    )
      .then(({ dataUrl, crop }) => {
        if (!alive) return;
        update("photo", dataUrl);
        update("photoCrop", crop);
        setHint('Đã khớp lại khung — bấm "Chỉnh ảnh" để tinh chỉnh.');
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // Chỉ chạy khi đổi kiểu ảnh; các giá trị khác đọc từ closure hiện tại.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photoStyle]);

  // Dán ảnh từ clipboard (Ctrl/Cmd+V), bỏ qua khi đang gõ vào ô nhập liệu.
  useEffect(() => {
    function onPaste(e: ClipboardEvent) {
      const el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      const item = Array.from(e.clipboardData?.items ?? []).find((i) =>
        i.type.startsWith("image/"),
      );
      const file = item?.getAsFile();
      if (file) {
        e.preventDefault();
        void handleFile(file);
      }
    }
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    void handleFile(e.dataTransfer.files?.[0]);
  }

  function onDragOver(e: React.DragEvent) {
    e.preventDefault();
    if (!dragOver) setDragOver(true);
  }

  return (
    <>
      {cropSrc && (
        <CropModal
          key={cropSrc}
          src={cropSrc}
          aspect={getPhotoAspect(photoStyle)}
          round={photoStyle === "circle"}
          initialCrop={cropInitial}
          onConfirm={handleCropConfirm}
          onCancel={() => {
            setCropSrc(null);
            setCropInitial(null);
          }}
        />
      )}

      <div
        className="flex flex-col gap-2"
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={() => setDragOver(false)}
      >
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
            <div className="flex flex-1 flex-wrap gap-2">
              <button
                type="button"
                onClick={openEdit}
                className="cursor-pointer rounded-lg border border-pink-200 bg-white px-3 py-2 text-sm font-medium text-pink-600 transition-colors hover:bg-pink-50"
              >
                Chỉnh ảnh
              </button>
              <label
                htmlFor={id}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
              >
                Đổi ảnh
              </label>
              <button
                type="button"
                onClick={() => {
                  update("photo", "");
                  update("photoOriginal", "");
                  update("photoCrop", null);
                  setHint("");
                }}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100"
              >
                Xoá ảnh
              </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor={id}
            className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
              dragOver
                ? "border-pink-400 bg-pink-50"
                : "border-pink-200 bg-white/60 hover:border-pink-400 hover:bg-pink-50/60"
            }`}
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
              {busy ? "Đang xử lý ảnh…" : "Bấm, kéo-thả hoặc dán ảnh vào đây"}
            </span>
            <span className="text-xs text-slate-400">
              JPG, PNG — tự động làm nét, cắt đúng khung
            </span>
          </label>
        )}

        {hint && <p className="text-xs text-emerald-600">{hint}</p>}
        {error && <p className="text-xs text-rose-500">{error}</p>}
      </div>
    </>
  );
}
