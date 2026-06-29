// Tiện ích xử lý ảnh cho luồng upload → cắt (CropModal) → bake → hiển thị.
//
// Mô hình hình học (dùng CHUNG cho preview CSS và bake canvas):
//  - Viewport cắt có kích thước viewW × viewH (suy ra từ tỷ lệ khung).
//  - Ảnh (sau khi xoay) được vẽ ở kích thước hiển thị = effW*scale × effH*scale,
//    đặt sao cho góc trên-trái khung bao của nó nằm tại (crop.x, crop.y) trong viewport.
//  - Cùng một công thức transform được dùng cho preview (k=1) và cho canvas bake
//    (k = bakeW/viewW). Vì chỉ có scale đều + xoay 90°, ảnh KHÔNG bao giờ bị méo.

import type { PhotoCrop } from "./types";

const MAX_EDGE = 1600; // cạnh dài tối đa của ẢNH GỐC giữ lại để cắt/zoom còn nét
const QUALITY = 0.85;

// Kích thước hộp viewport cắt tối đa (px). Cố định để toạ độ crop nhất quán giữa các lần mở.
export const CROP_VIEW_MAX = 300;

/** Tính viewport cắt theo tỷ lệ khung, gói trong hộp tối đa CROP_VIEW_MAX. */
export function viewportFor(aspect: number, max = CROP_VIEW_MAX) {
  if (aspect >= 1) return { viewW: max, viewH: Math.round(max / aspect) };
  return { viewW: Math.round(max * aspect), viewH: max };
}

/** Kích thước ảnh "hiệu dụng" sau khi xoay (90°/270° hoán đổi rộng/cao). */
function effectiveDims(natW: number, natH: number, rotation: number) {
  return rotation % 180 === 0
    ? { effW: natW, effH: natH }
    : { effW: natH, effH: natW };
}

/** Scale tối thiểu để ảnh (đã xoay) luôn phủ kín viewport (cover). */
export function coverScale(
  natW: number,
  natH: number,
  rotation: number,
  viewW: number,
  viewH: number,
) {
  const { effW, effH } = effectiveDims(natW, natH, rotation);
  return Math.max(viewW / effW, viewH / effH);
}

/** Kẹp vị trí pan để ảnh không hở mép viewport. */
export function clampCropPos(
  x: number,
  y: number,
  scale: number,
  natW: number,
  natH: number,
  rotation: number,
  viewW: number,
  viewH: number,
) {
  const { effW, effH } = effectiveDims(natW, natH, rotation);
  const w = effW * scale;
  const h = effH * scale;
  return {
    x: Math.max(viewW - w, Math.min(0, x)),
    y: Math.max(viewH - h, Math.min(0, y)),
  };
}

/** Crop mặc định: căn giữa + cover. */
export function defaultCrop(
  natW: number,
  natH: number,
  viewW: number,
  viewH: number,
  rotation: 0 | 90 | 180 | 270 = 0,
): PhotoCrop {
  const scale = coverScale(natW, natH, rotation, viewW, viewH);
  const { effW, effH } = effectiveDims(natW, natH, rotation);
  return {
    scale,
    x: (viewW - effW * scale) / 2,
    y: (viewH - effH * scale) / 2,
    rotation,
  };
}

/**
 * Công thức transform CHUNG cho preview & bake.
 * Trả về kích thước (trước xoay) và chuỗi transform CSS.
 * Lưu ý: phần tử áp transform PHẢI đặt transform-origin: 0 0.
 */
export function cropBoxTransform(
  crop: PhotoCrop,
  natW: number,
  natH: number,
  k = 1,
) {
  const w = natW * crop.scale * k; // kích thước hiển thị trước khi xoay
  const h = natH * crop.scale * k;
  const { effW, effH } = effectiveDims(natW, natH, crop.rotation);
  const effDispW = effW * crop.scale * k;
  const effDispH = effH * crop.scale * k;
  const cx = crop.x * k + effDispW / 2; // tâm ảnh sau khi đặt khung bao tại (x,y)
  const cy = crop.y * k + effDispH / 2;
  return {
    width: w,
    height: h,
    transform: `translate(${cx}px, ${cy}px) rotate(${crop.rotation}deg) translate(${-w / 2}px, ${-h / 2}px)`,
  };
}

/** Kích thước canvas bake theo tỷ lệ khung, cạnh dài = longEdge. */
function bakeSize(aspect: number, longEdge: number) {
  return aspect >= 1
    ? { bakeW: longEdge, bakeH: Math.round(longEdge / aspect) }
    : { bakeW: Math.round(longEdge * aspect), bakeH: longEdge };
}

/** Vẽ vùng cắt ra canvas (hình chữ nhật → hình chữ nhật, cùng tỷ lệ ⇒ không méo). */
function drawBaked(
  img: HTMLImageElement,
  crop: PhotoCrop,
  aspect: number,
  longEdge: number,
  isPng: boolean,
): string {
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  const { viewW } = viewportFor(aspect);
  const { bakeW, bakeH } = bakeSize(aspect, longEdge);
  const k = bakeW / viewW;

  const canvas = document.createElement("canvas");
  canvas.width = bakeW;
  canvas.height = bakeH;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const w = natW * crop.scale * k;
  const h = natH * crop.scale * k;
  const { effW, effH } = effectiveDims(natW, natH, crop.rotation);
  const cx = crop.x * k + (effW * crop.scale * k) / 2;
  const cy = crop.y * k + (effH * crop.scale * k) / 2;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((crop.rotation * Math.PI) / 180);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();

  return canvas.toDataURL(isPng ? "image/png" : "image/jpeg", 0.9);
}

/** Bake ảnh cắt từ data URL gốc theo crop + tỷ lệ khung. */
export async function bakeCrop(
  src: string,
  crop: PhotoCrop,
  aspect: number,
  longEdge = 1200,
): Promise<string> {
  const img = await loadImage(src);
  return drawBaked(img, crop, aspect, longEdge, src.startsWith("data:image/png"));
}

/**
 * Khi đổi kiểu ảnh (đổi tỷ lệ khung): giữ tâm focal, tính lại cover cho tỷ lệ mới,
 * rồi bake lại. Trả về cả ảnh đã bake lẫn crop mới để lưu state.
 */
export async function rebakeForAspect(
  src: string,
  prevCrop: PhotoCrop | null,
  prevAspect: number,
  newAspect: number,
  longEdge = 1200,
): Promise<{ dataUrl: string; crop: PhotoCrop }> {
  const img = await loadImage(src);
  const natW = img.naturalWidth;
  const natH = img.naturalHeight;
  const prev = viewportFor(prevAspect);
  const next = viewportFor(newAspect);

  const base =
    prevCrop ?? defaultCrop(natW, natH, prev.viewW, prev.viewH);
  const rot = base.rotation;

  // Điểm focal (tâm viewport cũ) trong hệ toạ độ ảnh hiệu dụng.
  const focalX = (prev.viewW / 2 - base.x) / base.scale;
  const focalY = (prev.viewH / 2 - base.y) / base.scale;

  const minS = coverScale(natW, natH, rot, next.viewW, next.viewH);
  const scale = Math.max(base.scale, minS);
  const pos = clampCropPos(
    next.viewW / 2 - focalX * scale,
    next.viewH / 2 - focalY * scale,
    scale,
    natW,
    natH,
    rot,
    next.viewW,
    next.viewH,
  );
  const crop: PhotoCrop = { scale, x: pos.x, y: pos.y, rotation: rot };
  const dataUrl = drawBaked(
    img,
    crop,
    newAspect,
    longEdge,
    src.startsWith("data:image/png"),
  );
  return { dataUrl, crop };
}

// Đọc file ảnh, downscale cạnh dài về tối đa MAX_EDGE, xuất data URL.
// Đây là ẢNH GỐC giữ lại để cắt/zoom (độ phân giải cao hơn ảnh bake hiển thị).
export async function loadResizedImage(file: File): Promise<string> {
  const dataUrl = await readAsDataURL(file);
  const img = await loadImage(dataUrl);

  const { width, height } = img;
  const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return dataUrl; // fallback: dùng ảnh gốc
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, w, h);

  // Nếu ảnh có alpha (PNG) thì giữ PNG, ngược lại nén JPEG cho nhẹ.
  const isPng = file.type === "image/png";
  return canvas.toDataURL(isPng ? "image/png" : "image/jpeg", QUALITY);
}

function readAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Không tải được ảnh"));
    img.src = src;
  });
}
