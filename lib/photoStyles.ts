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

export function getPhotoStyle(id: PhotoStyleId): PhotoStyleOption {
  return PHOTO_STYLES.find((p) => p.id === id) ?? PHOTO_STYLES[0];
}
