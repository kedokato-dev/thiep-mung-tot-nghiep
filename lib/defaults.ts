import type { InvitationData } from "./types";

export const DEFAULT_INVITATION: InvitationData = {
  hostName: "Nguyễn Minh Anh",
  university: "Trường Đại học Bách Khoa Hà Nội",
  major: "Khoa Công nghệ Thông tin",
  degree: "Cử nhân",
  ceremonyDate: "2026-08-15T09:00",
  venueName: "Hội trường C2",
  venueAddress: "Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội",

  greeting: "Trân trọng kính mời",
  guestName: "",

  rsvpPhone: "0901 234 567",
  rsvpDeadline: "2026-08-10",

  dressCode: "Trang phục lịch sự",
  notes: "Có tiệc nhẹ và chụp hình lưu niệm sau buổi lễ.",

  photo: "",
  photoStyle: "none",

  audience: "formal",
  themeId: "formal-bloom",
  fontId: "playfair",
  effectId: "none",
};

export const STORAGE_KEY = "thiep-tot-nghiep:v1";
