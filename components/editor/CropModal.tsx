"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PhotoCrop } from "@/lib/types";
import {
  bakeCrop,
  clampCropPos,
  coverScale,
  cropBoxTransform,
  defaultCrop,
  loadImage,
  viewportFor,
} from "@/lib/image";

// Khoảng đệm quanh khung crop để thấy phần ảnh bị cắt (kiểu Facebook).
const PAD = 28;

export default function CropModal({
  src,
  aspect,
  round = false,
  initialCrop,
  onConfirm,
  onCancel,
}: {
  src: string;
  aspect: number;
  round?: boolean; // khung tròn (cho kiểu Ảnh tròn)
  initialCrop?: PhotoCrop | null;
  onConfirm: (result: { dataUrl: string; crop: PhotoCrop }) => void;
  onCancel: () => void;
}) {
  const { viewW, viewH } = viewportFor(aspect); // = khung crop (frame)
  const stageW = viewW + PAD * 2;
  const stageH = viewH + PAD * 2;

  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [natW, setNatW] = useState(1);
  const [natH, setNatH] = useState(1);
  const [crop, setCrop] = useState<PhotoCrop>({
    scale: 1,
    x: 0,
    y: 0,
    rotation: 0,
  });
  const [dragActive, setDragActive] = useState(false);

  const dragging = useRef(false);
  const lastPtr = useRef({ x: 0, y: 0 });
  const pinchDist = useRef(0);
  const pinchScale = useRef(1);

  // Tải ảnh để biết kích thước gốc, rồi khởi tạo crop (khôi phục initialCrop nếu có).
  useEffect(() => {
    let alive = true;
    loadImage(src)
      .then((img) => {
        if (!alive) return;
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        setNatW(nw);
        setNatH(nh);
        if (initialCrop) {
          const rot = initialCrop.rotation;
          const minS = coverScale(nw, nh, rot, viewW, viewH);
          const scale = Math.max(initialCrop.scale, minS);
          const pos = clampCropPos(
            initialCrop.x,
            initialCrop.y,
            scale,
            nw,
            nh,
            rot,
            viewW,
            viewH,
          );
          setCrop({ scale, x: pos.x, y: pos.y, rotation: rot });
        } else {
          setCrop(defaultCrop(nw, nh, viewW, viewH));
        }
        setLoaded(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const minScale = coverScale(natW, natH, crop.rotation, viewW, viewH);
  const maxScale = minScale * 4;

  function setPos(x: number, y: number, scale = crop.scale, rotation = crop.rotation) {
    const pos = clampCropPos(x, y, scale, natW, natH, rotation, viewW, viewH);
    setCrop((c) => ({ ...c, x: pos.x, y: pos.y, scale, rotation }));
  }

  // Zoom quanh một điểm (fx, fy) trong hệ toạ độ KHUNG crop — giữ điểm đó cố định.
  function zoomAtPoint(fx: number, fy: number, rawScale: number) {
    const next = Math.min(maxScale, Math.max(minScale, rawScale));
    const imgX = (fx - crop.x) / crop.scale;
    const imgY = (fy - crop.y) / crop.scale;
    setPos(fx - imgX * next, fy - imgY * next, next);
  }

  // Chuyển toạ độ con trỏ (so với stage) về toạ độ KHUNG crop.
  function toFrame(e: { clientX: number; clientY: number }, el: HTMLElement) {
    const r = el.getBoundingClientRect();
    return { fx: e.clientX - r.left - PAD, fy: e.clientY - r.top - PAD };
  }

  function handlePointerDown(e: React.PointerEvent) {
    if (!loaded) return;
    dragging.current = true;
    setDragActive(true);
    lastPtr.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    e.preventDefault();
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    const dx = e.clientX - lastPtr.current.x;
    const dy = e.clientY - lastPtr.current.y;
    lastPtr.current = { x: e.clientX, y: e.clientY };
    setPos(crop.x + dx, crop.y + dy);
  }

  function handlePointerUp() {
    dragging.current = false;
    setDragActive(false);
  }

  function handleWheel(e: React.WheelEvent) {
    if (!loaded) return;
    const { fx, fy } = toFrame(e, e.currentTarget as HTMLElement);
    const factor = Math.exp(-e.deltaY * 0.0015);
    zoomAtPoint(fx, fy, crop.scale * factor);
  }

  function getTouchDist(e: React.TouchEvent) {
    const t = e.touches;
    if (t.length < 2) return 0;
    return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  }

  function handleTouchStart(e: React.TouchEvent) {
    if (e.touches.length === 2) {
      dragging.current = false;
      pinchDist.current = getTouchDist(e);
      pinchScale.current = crop.scale;
    }
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (e.touches.length === 2 && pinchDist.current > 0) {
      e.preventDefault();
      const mid = {
        clientX: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        clientY: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      };
      const { fx, fy } = toFrame(mid, e.currentTarget as HTMLElement);
      zoomAtPoint(fx, fy, pinchScale.current * (getTouchDist(e) / pinchDist.current));
    }
  }

  function stepZoom(delta: number) {
    zoomAtPoint(viewW / 2, viewH / 2, minScale * (zoomPct / 100 + delta));
  }

  function handleSlider(pct: number) {
    zoomAtPoint(viewW / 2, viewH / 2, minScale * pct);
  }

  function handleReset() {
    if (!loaded) return;
    setCrop(defaultCrop(natW, natH, viewW, viewH, crop.rotation));
  }

  function rotate(dir: 1 | -1) {
    if (!loaded) return;
    const rotation = ((((crop.rotation + dir * 90) % 360) + 360) % 360) as 0 | 90 | 180 | 270;
    setCrop(defaultCrop(natW, natH, viewW, viewH, rotation));
  }

  async function handleConfirm() {
    if (!loaded || saving) return;
    setSaving(true);
    try {
      const dataUrl = await bakeCrop(src, crop, aspect);
      onConfirm({ dataUrl, crop });
    } finally {
      setSaving(false);
    }
  }

  const zoomPct = loaded ? Math.round((crop.scale / minScale) * 100) : 100;
  const box = cropBoxTransform(crop, natW, natH, 1);
  const radius = round ? "9999px" : "10px";

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onCancel}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header (luôn hiện) */}
        <div className="shrink-0 px-5 pt-5 pb-3">
          <h2 className="text-base font-semibold text-slate-800">Cắt ảnh</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Kéo ảnh để di chuyển · cuộn chuột / chụm để phóng to · nhấn đúp để căn giữa
          </p>
        </div>

        {/* Phần giữa — cuộn được nếu màn hình thấp */}
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 pb-1">
          {/* Sân khấu kiểu Facebook: thấy cả ảnh, vùng ngoài khung bị làm tối */}
          <div className="flex justify-center">
            <div
              className="relative touch-none select-none overflow-hidden rounded-xl bg-slate-900"
              style={{ width: stageW, height: stageH, cursor: dragActive ? "grabbing" : "grab" }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              onWheel={handleWheel}
              onDoubleClick={handleReset}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
            >
              {loaded && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={src}
                  alt="Ảnh cần cắt"
                  draggable={false}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: box.width,
                    height: box.height,
                    // Bỏ giới hạn của Tailwind Preflight (img{max-width:100%}) — nếu không,
                    // khi phóng to, bề rộng bị kẹp còn cao thì không → ảnh bị méo.
                    maxWidth: "none",
                    maxHeight: "none",
                    transform: `translate(${PAD}px, ${PAD}px) ${box.transform}`,
                    transformOrigin: "0 0",
                    pointerEvents: "none",
                  }}
                />
              )}

              {/* Lớp phủ tối + "cửa sổ" crop sáng (spotlight) */}
              <div
                className="pointer-events-none absolute"
                style={{
                  left: PAD,
                  top: PAD,
                  width: viewW,
                  height: viewH,
                  borderRadius: radius,
                  boxShadow: "0 0 0 9999px rgba(0,0,0,0.5)",
                  outline: "2px solid rgba(255,255,255,0.92)",
                  outlineOffset: "-1px",
                }}
              />
              {/* Lưới rule-of-thirds (chỉ khung chữ nhật) */}
              {!round && (
                <div
                  className="pointer-events-none absolute"
                  style={{
                    left: PAD,
                    top: PAD,
                    width: viewW,
                    height: viewH,
                    borderRadius: radius,
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
                    backgroundSize: `${viewW / 3}px ${viewH / 3}px`,
                    backgroundPosition: `0 ${viewH / 3}px, ${viewW / 3}px 0`,
                    opacity: dragActive ? 1 : 0.5,
                    transition: "opacity 0.15s",
                  }}
                />
              )}

              {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-300">
                  Đang tải…
                </div>
              )}
            </div>
          </div>

          {/* Thanh zoom kiểu Facebook: nút − / slider / + */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => stepZoom(-0.15)}
              disabled={!loaded}
              aria-label="Thu nhỏ"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                <path d="M5 12h14" />
              </svg>
            </button>
            <input
              type="range"
              min={100}
              max={400}
              value={Math.min(400, Math.max(100, zoomPct))}
              onChange={(e) => handleSlider(Number(e.target.value) / 100)}
              className="h-1 flex-1 accent-pink-500"
              disabled={!loaded}
            />
            <button
              type="button"
              onClick={() => stepZoom(0.15)}
              disabled={!loaded}
              aria-label="Phóng to"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>

          {/* Xoay + reset */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => rotate(-1)}
                disabled={!loaded}
                aria-label="Xoay trái 90 độ"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                <RotateIcon dir="left" />
              </button>
              <button
                type="button"
                onClick={() => rotate(1)}
                disabled={!loaded}
                aria-label="Xoay phải 90 độ"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                <RotateIcon dir="right" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleReset}
              disabled={!loaded}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 disabled:opacity-50"
            >
              Căn giữa lại
            </button>
          </div>
        </div>

        {/* Footer (luôn hiện) */}
        <div className="flex shrink-0 gap-2 border-t border-slate-100 px-5 pb-5 pt-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
          >
            Huỷ
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!loaded || saving}
            className="flex-1 rounded-xl bg-pink-500 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pink-600 disabled:opacity-50"
          >
            {saving ? "Đang lưu…" : "Dùng ảnh này ✓"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function RotateIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      style={dir === "left" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M21 12a9 9 0 1 1-3-6.7" />
      <path d="M21 3v4h-4" />
    </svg>
  );
}
