# Thiệp Mời Tốt Nghiệp

Web app tạo **thiệp mời lễ tốt nghiệp đại học**: điền thông tin, xem trước trực tiếp, tùy chỉnh theme theo nhóm người nhận, đổi phông chữ & hiệu ứng, rồi **tải về dạng ảnh PNG hoặc PDF**. Hoạt động hoàn toàn phía client — không cần server, không cần đăng nhập.

## Tính năng

- **Editor 2 cột**: form bên trái, xem trước realtime bên phải (trên mobile chuyển thành tab _Soạn thảo / Xem trước_).
- **Đầy đủ trường thiệp**: thông tin chính (tên, trường, khoa, học vị, ngày giờ, địa điểm), lời mời (câu mời + tên người được mời), liên hệ/RSVP, dress code & ghi chú.
- **Đa theme theo nhóm đối tượng**: Trang trọng, Người thân, Bạn bè, Anh/Chị/Em, Đồng nghiệp — mỗi nhóm có câu mời gợi ý và bảng màu riêng.
- **Tùy chỉnh phông chữ** (đều hỗ trợ tiếng Việt) và **hiệu ứng** (lấp lánh, cánh hoa rơi, pháo giấy, viền sáng, gradient động).
- **Tải PNG / PDF** độ phân giải cao; hiệu ứng động tự tắt khi export để ảnh sắc nét.
- **Tự lưu** vào `localStorage` — không mất dữ liệu khi tải lại trang.

## Công nghệ

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- `next/font/google` (subset tiếng Việt)
- `html-to-image` + `jspdf` cho xuất ảnh/PDF

## Chạy dự án

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build production
npm run lint     # kiểm tra lint
```

## Cấu trúc thư mục

```
app/                      # layout, page, globals.css (font + hiệu ứng)
components/
  EditorShell.tsx         # khung editor: header, tab mobile, export, toast
  editor/                 # InvitationForm + ThemePicker / FontPicker / EffectPicker
  preview/                # InvitationCard (đích export) + CardEffects + icons
  ui/                     # FormControls (TextField, TextAreaField, FormSection)
hooks/useInvitation.ts    # state + persist localStorage
lib/                      # types, themes, fonts, defaults, export
```

## Thiết kế

Hệ thiết kế tham khảo skill **ui-ux-pro-max**: phong cách Liquid Glass, bảng màu hồng `#DB2777` + vàng gold `#CA8A04`, cặp font Be Vietnam Pro + Noto Sans.
