import type { InvitationData } from "./types";

export const DEFAULT_INVITATION: InvitationData = {
  hostName: "Nguyễn Minh Anh",
  university: "Trường Đại học Mở Hà Nội",
  major: "Công nghệ Thông tin",
  degree: "Kỹ sư Phần mềm",
  ceremonyDate: "2026-08-15T09:00",
  venueName: "Hội trường lớn",
  venueAddress: "Nhà B101, 96 Định Công, Hoàng Mai, Hà Nội",

  greeting: "Trân trọng kính mời",
  guestName: "",

  rsvpPhone: "0901 234 567",
  rsvpDeadline: "2026-08-10",

  dressCode: "Trang phục lịch sự",
  notes: "Có tiệc nhẹ và chụp hình lưu niệm sau buổi lễ.",

  photo: "/sample-me.jpg",
  photoOriginal: "",
  photoCrop: null,
  photoStyle: "circle",
  bgOverlayOpacity: 1,

  audience: "engineer",
  themeId: "engineer-navy-gold",
  fontId: "be-vietnam",
  effectId: "sparkle",

  quote: 'git commit -m "Tốt nghiệp rồi!" 🎓',
};

export const STORAGE_KEY = "thiep-tot-nghiep:v1";
