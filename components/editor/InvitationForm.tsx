"use client";

import type { InvitationData, AudienceType } from "@/lib/types";
import {
  FormSection,
  TextAreaField,
  TextField,
} from "@/components/ui/FormControls";
import ThemePicker from "./ThemePicker";
import FontPicker from "./FontPicker";
import EffectPicker from "./EffectPicker";
import PhotoUploader from "./PhotoUploader";
import PhotoStylePicker from "./PhotoStylePicker";
import QuotePicker from "./QuotePicker";

interface Props {
  data: InvitationData;
  update: <K extends keyof InvitationData>(
    key: K,
    value: InvitationData[K],
  ) => void;
  setAudience: (a: AudienceType) => void;
  setTheme: (id: string) => void;
}

export default function InvitationForm({
  data,
  update,
  setAudience,
  setTheme,
}: Props) {
  return (
    <div className="flex flex-col gap-3">
      <FormSection
        title="Tùy chỉnh giao diện"
        subtitle="Chọn nhóm người nhận, bảng màu, phông chữ và hiệu ứng"
      >
        <ThemePicker
          audience={data.audience}
          themeId={data.themeId}
          onAudienceChange={setAudience}
          onThemeChange={setTheme}
        />
        <FontPicker
          fontId={data.fontId}
          onChange={(id) => update("fontId", id)}
        />
        <EffectPicker
          effectId={data.effectId}
          onChange={(id) => update("effectId", id)}
        />
      </FormSection>

      <FormSection
        title="Ảnh của bạn"
        subtitle="Tải ảnh & chọn kiểu hiển thị trên thiệp"
      >
        <PhotoUploader
          photo={data.photo}
          photoOriginal={data.photoOriginal}
          photoCrop={data.photoCrop}
          photoStyle={data.photoStyle}
          update={update}
        />
        <PhotoStylePicker
          styleId={data.photoStyle}
          onChange={(id) => update("photoStyle", id)}
        />
        {data.photoStyle === "background" && (
          <div className="flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-700">Độ mờ nền</label>
              <span className="text-sm font-semibold text-pink-600">
                {Math.round((data.bgOverlayOpacity ?? 1) * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round((data.bgOverlayOpacity ?? 1) * 100)}
              onChange={(e) =>
                update("bgOverlayOpacity", Number(e.target.value) / 100)
              }
              className="w-full accent-pink-500"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>Thấy ảnh rõ</span>
              <span>Mờ hoàn toàn</span>
            </div>
          </div>
        )}
      </FormSection>

      <FormSection
        title="Câu quote vui"
        subtitle="Thêm câu quote dí dỏm ngành phần mềm (tùy chọn)"
      >
        <QuotePicker
          value={data.quote}
          onChange={(v) => update("quote", v)}
        />
      </FormSection>

      <FormSection
        title="Thông tin chính"
        subtitle="Các trường bắt buộc trên thiệp"
      >
        <TextField
          label="Tên của bạn (người mời)"
          value={data.hostName}
          onChange={(v) => update("hostName", v)}
          placeholder="VD: Nguyễn Minh Anh"
        />
        <TextField
          label="Trường đại học"
          value={data.university}
          onChange={(v) => update("university", v)}
          placeholder="VD: Trường Đại học Bách Khoa Hà Nội"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Chuyên ngành / Khoa"
            value={data.major}
            onChange={(v) => update("major", v)}
            placeholder="VD: Khoa CNTT"
          />
          <TextField
            label="Học vị"
            value={data.degree}
            onChange={(v) => update("degree", v)}
            placeholder="VD: Cử nhân, Kỹ sư"
          />
        </div>
        <TextField
          label="Ngày & giờ tổ chức lễ"
          type="datetime-local"
          value={data.ceremonyDate}
          onChange={(v) => update("ceremonyDate", v)}
        />
        <TextField
          label="Tên địa điểm"
          value={data.venueName}
          onChange={(v) => update("venueName", v)}
          placeholder="VD: Hội trường C2"
        />
        <TextField
          label="Địa chỉ cụ thể"
          value={data.venueAddress}
          onChange={(v) => update("venueAddress", v)}
          placeholder="VD: Số 1 Đại Cồ Việt, Hai Bà Trưng, Hà Nội"
        />
      </FormSection>

      <FormSection title="Lời mời" subtitle="Câu mời và người được mời">
        <TextField
          label="Câu mời trang trọng"
          value={data.greeting}
          onChange={(v) => update("greeting", v)}
          placeholder="VD: Trân trọng kính mời"
          hint="Đổi nhóm người nhận ở trên sẽ gợi ý câu mời phù hợp."
        />
        <TextField
          label="Tên người được mời (tùy chọn)"
          value={data.guestName}
          onChange={(v) => update("guestName", v)}
          placeholder="Để trống nếu gửi chung"
          hint="Điền khi muốn gửi riêng cho từng người."
        />
      </FormSection>

      <FormSection
        title="Liên hệ & RSVP"
        subtitle="Tùy chọn — xác nhận tham dự"
        defaultOpen={false}
      >
        <TextField
          label="Số điện thoại xác nhận"
          value={data.rsvpPhone}
          onChange={(v) => update("rsvpPhone", v)}
          placeholder="VD: 0901 234 567"
        />
        <TextField
          label="Hạn phản hồi (RSVP)"
          type="date"
          value={data.rsvpDeadline}
          onChange={(v) => update("rsvpDeadline", v)}
        />
      </FormSection>

      <FormSection
        title="Thông tin thực tế"
        subtitle="Dress code & ghi chú đặc biệt"
        defaultOpen={false}
      >
        <TextField
          label="Dress code (trang phục)"
          value={data.dressCode}
          onChange={(v) => update("dressCode", v)}
          placeholder="VD: Trang phục lịch sự"
        />
        <TextAreaField
          label="Ghi chú đặc biệt"
          value={data.notes}
          onChange={(v) => update("notes", v)}
          placeholder="VD: Có tiệc nhẹ và chụp hình lưu niệm sau buổi lễ."
        />
      </FormSection>
    </div>
  );
}
