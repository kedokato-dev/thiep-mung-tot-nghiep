"use client";

import type { InvitationData, Theme, FontOption } from "@/lib/types";
import { formatDateTime, formatDeadline } from "@/lib/date";
import { INLINE_PHOTO_STYLES } from "@/lib/photoStyles";
import { MONO_FONT } from "@/lib/fonts";
import CardPhoto from "./CardPhoto";
import { PinIcon } from "./icons";
import { GradCapDiploma } from "./illustrations";
import {
  AiChipIcon,
  CloudIcon,
  CodeBracketsIcon,
  DatabaseIcon,
  GearIcon,
  GitBranchIcon,
  GownStudent,
  RocketIcon,
  SchoolBackdrop,
  SparkleIcon,
  TechPattern,
  TerminalIcon,
} from "./decorations-eng";

// Theme tối nếu màu chữ chính sáng (luma > 0.6).
function isDarkTheme(hex: string) {
  const m = hex.replace("#", "");
  if (m.length < 6) return false;
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}

export default function EngineerContent({
  data,
  theme,
  font,
}: {
  data: InvitationData;
  theme: Theme;
  font: FontOption;
}) {
  const c = theme.colors;
  const dark = isDarkTheme(c.text);
  const pattern = theme.pattern ?? "grid";
  const { time, day, month, year } = formatDateTime(data.ceremonyDate);
  const deadline = formatDeadline(data.rsvpDeadline);
  const headerYear = year || "2026";
  const compactDate = day ? `${day} Tháng ${month}, ${year}` : "Ngày tổ chức";

  const style = data.photoStyle;
  const hasInlinePhoto = INLINE_PHOTO_STYLES.includes(style);

  const seIcons = [TerminalIcon, GitBranchIcon, DatabaseIcon, CloudIcon, AiChipIcon];

  return (
    <div className="relative">
      {/* Nền cổng/trường mờ + hoạ tiết tech rất nhẹ */}
      <SchoolBackdrop dark={dark} />
      <TechPattern pattern={pattern} color={c.accent} className="opacity-[0.07]" />
      <GownStudent
        color={c.accent}
        className="pointer-events-none absolute bottom-0 left-2 h-44 w-28 opacity-[0.12]"
      />

      {/* Icon nhỏ ở góc */}
      <CodeBracketsIcon color={c.accent} className="pointer-events-none absolute left-3 top-3 h-5 w-5 opacity-30" />
      <SparkleIcon color={c.accentSoft} className="pointer-events-none absolute right-3.5 top-3.5 h-4 w-4 opacity-60" />
      <GearIcon color={c.accent} className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 opacity-25" />
      <RocketIcon color={c.accent} className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 opacity-25" />

      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{
          paddingLeft: "clamp(22px, 5vw, 40px)",
          paddingRight: "clamp(22px, 5vw, 40px)",
          paddingTop: "clamp(24px, 5vw, 42px)",
          paddingBottom: "clamp(40px, 7vw, 56px)",
        }}
      >
        {/* Mũ tốt nghiệp + cuộn bằng (bắt buộc) */}
        <GradCapDiploma
          ink={c.accent}
          ribbon={c.accent}
          tassel={c.accentSoft}
          canvas="#FBF7EC"
          className="h-[84px] w-[116px]"
        />

        {/* Kicker */}
        <div
          className="mt-1 flex items-center gap-2.5 text-[11px] font-semibold uppercase"
          style={{ color: c.accent, letterSpacing: "0.32em" }}
        >
          <span className="h-px w-7" style={{ background: `linear-gradient(90deg, transparent, ${c.accent})` }} aria-hidden />
          <span>Lễ Tốt Nghiệp · {headerYear}</span>
          <span className="h-px w-7" style={{ background: `linear-gradient(90deg, ${c.accent}, transparent)` }} aria-hidden />
        </div>

        {/* Ảnh nội tuyến */}
        {hasInlinePhoto && (
          <div className="mt-4">
            <CardPhoto
              photo={data.photo}
              style={style}
              accent={c.accent}
              soft={c.accentSoft}
              border={c.border}
              muted={c.muted}
            />
          </div>
        )}

        {/* Tên người tốt nghiệp */}
        <h1
          className="mt-4 text-[2.2rem] font-bold leading-[1.05] sm:text-[2.85rem]"
          style={{ fontFamily: font.cssVar, color: c.text }}
        >
          {data.hostName || "Tên của bạn"}
        </h1>

        {/* Học vị · ngành */}
        {(data.degree || data.major) && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5 text-sm">
            {data.degree && (
              <span className="font-semibold uppercase" style={{ color: c.accent, letterSpacing: "0.1em" }}>
                {data.degree}
              </span>
            )}
            {data.degree && data.major && <span style={{ color: c.muted }}>·</span>}
            {data.major && <span style={{ color: c.muted }}>{data.major}</span>}
          </div>
        )}
        {data.university && (
          <p className="mt-1 text-[15px] font-medium" style={{ color: c.text }}>
            {data.university}
          </p>
        )}

        {/* Dải chip kỹ năng SE */}
        <div
          className="mt-4 flex items-center gap-3.5 rounded-full px-4 py-2"
          style={{ background: c.panel, border: `1px solid ${c.border}` }}
        >
          {seIcons.map((Icon, i) => (
            <Icon key={i} color={c.accent} width={18} height={18} />
          ))}
        </div>

        {/* Divider */}
        <div className="my-5 flex items-center justify-center gap-2" aria-hidden>
          <span className="h-px w-10" style={{ background: c.accent, opacity: 0.45 }} />
          <span className="h-1.5 w-1.5 rotate-45" style={{ background: c.accent }} />
          <span className="h-px w-10" style={{ background: c.accent, opacity: 0.45 }} />
        </div>

        {/* Lời mời */}
        <p className="text-lg leading-tight sm:text-xl" style={{ fontFamily: font.cssVar, color: c.text }}>
          {data.greeting || "Thân mời"}
        </p>
        {data.guestName && (
          <p
            className="mt-1.5 inline-block pb-1 text-2xl font-semibold sm:text-[1.7rem]"
            style={{ fontFamily: font.cssVar, color: c.accent, borderBottom: `2px dashed ${c.accent}80` }}
          >
            {data.guestName}
          </p>
        )}
        <p className="mt-2 text-sm" style={{ color: c.muted }}>
          đến dự buổi lễ tốt nghiệp
        </p>

        {/* Ngày | Giờ */}
        <div className="mt-5 flex items-center justify-center gap-3 text-lg font-bold sm:text-xl" style={{ color: c.text }}>
          <span>{compactDate}</span>
          <span className="text-2xl font-light opacity-40">|</span>
          <span>{time || "--:--"}</span>
        </div>

        {/* Địa điểm */}
        <div className="mt-4 flex flex-col items-center">
          <div className="flex items-center justify-center gap-1.5">
            <span style={{ color: c.accent }}>
              <PinIcon width={16} height={16} />
            </span>
            <span className="text-base font-semibold" style={{ color: c.text }}>
              {data.venueName || "Tên địa điểm"}
            </span>
          </div>
          {data.venueAddress && (
            <p className="mt-0.5 text-sm" style={{ color: c.muted }}>
              {data.venueAddress}
            </p>
          )}
        </div>

        {/* Chi tiết */}
        {(data.dressCode || data.notes || data.rsvpPhone || deadline) && (
          <div className="mt-4 flex w-full max-w-[88%] flex-col items-center gap-1 text-sm" style={{ color: c.muted }}>
            {data.dressCode && (
              <p>
                <span style={{ color: c.accent }} className="font-medium">
                  Trang phục:{" "}
                </span>
                {data.dressCode}
              </p>
            )}
            {data.notes && <p className="italic">{data.notes}</p>}
            {(data.rsvpPhone || deadline) && (
              <p>
                <span style={{ color: c.accent }} className="font-medium">
                  Hồi âm:{" "}
                </span>
                {data.rsvpPhone}
                {data.rsvpPhone && deadline ? " · " : ""}
                {deadline ? `trước ${deadline}` : ""}
              </p>
            )}
          </div>
        )}

        {/* Quote vui — banner kiểu code comment */}
        {data.quote && (
          <div
            className="mt-6 w-full max-w-[92%] rounded-xl px-4 py-3 text-left"
            style={{ background: c.panel, border: `1px solid ${c.border}` }}
          >
            <span style={{ fontFamily: MONO_FONT, color: c.accent }}>{"// "}</span>
            <span className="italic" style={{ fontFamily: font.cssVar, color: c.text }}>
              {data.quote}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
