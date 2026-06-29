export type AudienceType =
  | "formal"
  | "family"
  | "friends"
  | "siblings"
  | "colleagues"
  | "engineer";

export interface InvitationData {
  // Thông tin bắt buộc
  hostName: string; // Tên người mời (bạn)
  university: string; // Tên trường đại học
  major: string; // Chuyên ngành / Khoa
  degree: string; // Học vị (Cử nhân, Kỹ sư...)
  ceremonyDate: string; // Ngày giờ tổ chức lễ (datetime-local string)
  venueName: string; // Tên địa điểm
  venueAddress: string; // Địa chỉ cụ thể

  // Nội dung lời mời
  greeting: string; // Câu mời trang trọng
  guestName: string; // Tên người được mời (tùy chọn)

  // Liên hệ (tùy chọn)
  rsvpPhone: string; // SĐT xác nhận tham dự
  rsvpDeadline: string; // Hạn RSVP (date string)

  // Thông tin thực tế (tùy chọn)
  dressCode: string; // Dress code
  notes: string; // Ghi chú đặc biệt

  // Ảnh cá nhân
  photo: string; // data URL ảnh ĐÃ cắt + đúng tỷ lệ khung (rỗng nếu chưa có)
  photoOriginal: string; // data URL ảnh gốc đã resize (giữ để cắt lại; rỗng nếu chưa có)
  photoCrop: PhotoCrop | null; // thông số cắt để bake lại / chỉnh lại không phá huỷ
  photoStyle: PhotoStyleId;
  bgOverlayOpacity: number; // 0–1, chỉ dùng khi photoStyle="background"

  // Tùy chỉnh hiển thị
  audience: AudienceType;
  themeId: string;
  fontId: string;
  effectId: string;

  // Câu quote vui hiển thị ở chân thiệp (rỗng = ẩn). Dùng cho nhóm Kỹ sư phần mềm.
  quote: string;
}

// Thông số cắt ảnh (theo hệ toạ độ viewport của CropModal). Lưu cùng ảnh gốc
// để mở lại đúng vị trí và bake lại khi đổi tỷ lệ khung.
export interface PhotoCrop {
  scale: number; // hệ số phóng đại so với ảnh gốc
  x: number; // dịch ngang ảnh trong viewport (px, ≤ 0)
  y: number; // dịch dọc ảnh trong viewport (px, ≤ 0)
  rotation: 0 | 90 | 180 | 270; // góc xoay
}

export type PhotoStyleId =
  | "none"
  | "circle"
  | "arch"
  | "hero"
  | "polaroid"
  | "framed"
  | "background";

export interface PhotoStyleOption {
  id: PhotoStyleId;
  label: string;
  description: string;
}

// Màu cú pháp cho thiệp kiểu "code editor".
export interface SyntaxColors {
  keyword: string; // const, function...
  func: string; // tên định danh
  string: string; // giá trị chuỗi
  comment: string; // dòng chú thích //
  punct: string; // dấu { } : ;
}

// Màu cho thiệp kiểu "minh hoạ pastel" (illustrated/boho).
export interface IllustratedColors {
  canvas: string; // nền giữa sạch (cream/white)
  blobs: string[]; // 2–3 màu khối blob pastel ở góc
  ink: string; // mực minh hoạ chính (nét lá/mũ) — vd dusty blue
  inkAlt: string; // mực phụ (lá/quả nhấn) — vd terracotta
  ribbon: string; // màu nơ trên cuộn bằng
  tassel: string; // màu tua mũ — vd gold
}

export interface ThemeColors {
  bg: string; // nền thiệp (có thể là gradient)
  panel: string; // lớp panel/glass bên trong
  accent: string; // màu nhấn (đường kẻ, icon)
  accentSoft: string; // màu nhấn nhạt
  text: string; // màu chữ chính
  muted: string; // màu chữ phụ
  border: string; // màu viền
  syntax?: SyntaxColors; // chỉ dùng cho variant "code"
  illus?: IllustratedColors; // chỉ dùng cho variant "illustrated"
}

export type CardVariant = "classic" | "code" | "illustrated" | "engineer";

// Hoạ tiết nền tech (rất mờ) cho variant "engineer".
export type EngineerPattern = "grid" | "binary" | "nodes" | "circuit";

// Hoạ tiết trang trí chủ đề (icon header + watermark + góc).
export type ThemeMotif =
  | "graduation" // vòng nguyệt quế (mặc định)
  | "android" // robot Android (Mobile)
  | "ai" // mạng nơ-ron AI
  | "circuit" // mạch điện
  | "robot"; // robot

export interface Theme {
  id: string;
  label: string; // tên hiển thị tiếng Việt
  audience: AudienceType;
  description: string;
  colors: ThemeColors;
  defaultFontId: string;
  defaultEffectId: string;
  variant?: CardVariant; // mặc định "classic"
  motif?: ThemeMotif; // mặc định "graduation"
  pattern?: EngineerPattern; // chỉ variant "engineer" — hoạ tiết nền tech
}

export interface FontOption {
  id: string;
  label: string;
  cssVar: string; // biến CSS do next/font tạo ra
  category: "sans" | "serif" | "script" | "mono";
}

export interface EffectOption {
  id: string;
  label: string;
  description: string;
}

export interface AudienceOption {
  id: AudienceType;
  label: string;
  defaultGreeting: string;
  defaultThemeId: string;
}
