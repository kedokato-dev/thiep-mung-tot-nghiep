import type { PhotoStyleOption, PhotoStyleId } from "./types";

export const PHOTO_STYLES: PhotoStyleOption[] = [
  { id: "none", label: "Không ảnh", description: "Thiệp không có ảnh" },
  {
    id: "circle",
    label: "Ảnh tròn",
    description: "Avatar tròn trên đỉnh, trang nhã",
  },
  {
    id: "arch",
    label: "Khung vòm",
    description: "Ảnh bo vòm kiểu thiệp cao cấp",
  },
  {
    id: "hero",
    label: "Ảnh phủ đầu",
    description: "Ảnh lớn full-width phía trên",
  },
  {
    id: "polaroid",
    label: "Polaroid",
    description: "Khung ảnh trắng hơi nghiêng, trẻ trung",
  },
  {
    id: "framed",
    label: "Khung đôi",
    description: "Ảnh chữ nhật bo góc, viền đôi",
  },
  {
    id: "background",
    label: "Ảnh nền",
    description: "Ảnh phủ toàn thiệp, chữ nổi trên nền",
  },
];

// Các style ảnh nằm "nội tuyến" giữa header và tên.
export const INLINE_PHOTO_STYLES: PhotoStyleId[] = [
  "circle",
  "arch",
  "polaroid",
  "framed",
];

// NGUỒN SỰ THẬT cho tỷ lệ khung ảnh. Cả CardPhoto (kích thước hiển thị) lẫn
// CropModal (tỷ lệ viewport + canvas bake) đều suy ra từ đây ⇒ tỷ lệ luôn khớp,
// nên ảnh cắt ra hiển thị đúng y như lúc căn (object-cover thành cắt 0px).
export const PHOTO_FRAME: Record<PhotoStyleId, { w: number; h: number }> = {
  none: { w: 1, h: 1 },
  circle: { w: 120, h: 120 }, // 1:1
  arch: { w: 140, h: 168 }, // 5:6 dọc
  polaroid: { w: 150, h: 150 }, // vuông kiểu polaroid thật
  framed: { w: 168, h: 126 }, // 4:3 ngang
  hero: { w: 460, h: 184 }, // 5:2 banner rộng (khớp khung preview tối đa 460px)
  background: { w: 360, h: 480 }, // 3:4 dọc, gần khung thẻ
};

export function getPhotoAspect(id: PhotoStyleId): number {
  const f = PHOTO_FRAME[id] ?? PHOTO_FRAME.none;
  return f.w / f.h;
}

export function getPhotoStyle(id: PhotoStyleId): PhotoStyleOption {
  return PHOTO_STYLES.find((p) => p.id === id) ?? PHOTO_STYLES[0];
}
