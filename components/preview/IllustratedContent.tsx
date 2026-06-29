"use client";

import type { InvitationData, Theme, FontOption, IllustratedColors } from "@/lib/types";
import { formatDateTime, formatDeadline } from "@/lib/date";
import { INLINE_PHOTO_STYLES } from "@/lib/photoStyles";
import { MONO_FONT } from "@/lib/fonts";
import CardPhoto from "./CardPhoto";
import { PinIcon } from "./icons";
import {
  BerrySprig,
  BlobField,
  FernOutline,
  GradCapDiploma,
  LeafBranch,
  TechConstellation,
  TechSparkles,
} from "./illustrations";

const FALLBACK_ILLUS: IllustratedColors = {
  canvas: "#FFFFFF",
  blobs: ["#F7E3D6", "#FBEAE0", "#EAD9CE"],
  ink: "#5B7BA5",
  inkAlt: "#C8633F",
  ribbon: "#D88BA6",
  tassel: "#E0A23C",
};

export default function IllustratedContent({
  data,
  theme,
  font,
}: {
  data: InvitationData;
  theme: Theme;
  font: FontOption;
}) {
  const c = theme.colors;
  const il = c.illus ?? FALLBACK_ILLUS;
  const { time, day, month, year } = formatDateTime(data.ceremonyDate);
  const deadline = formatDeadline(data.rsvpDeadline);
  const headerYear = year || "2026";
  const compactDate = day ? `${day} Tháng ${month}, ${year}` : "Ngày tổ chức";

  const style = data.photoStyle;
  const hasInlinePhoto = INLINE_PHOTO_STYLES.includes(style);
  const isTech = !!theme.motif && theme.motif !== "graduation";

  return (
    <div className="relative">
      <BlobField blobs={il.blobs} ink={il.ink} />

      {isTech ? (
        /* Mạng lưới node + ánh sao — chủ đề kỹ sư phần mềm */
        <>
          <TechConstellation
            ink={il.ink}
            node={il.inkAlt}
            canvas={il.canvas}
            className="pointer-events-none absolute left-0 top-0 h-36 w-32 -translate-x-3 -translate-y-3"
          />
          <TechConstellation
            ink={il.ink}
            node={il.inkAlt}
            canvas={il.canvas}
            className="pointer-events-none absolute right-0 top-0 h-32 w-28 -translate-y-2 translate-x-3 -scale-x-100 opacity-90"
          />
          <TechConstellation
            ink={il.ink}
            node={il.inkAlt}
            canvas={il.canvas}
            className="pointer-events-none absolute bottom-0 left-0 h-28 w-24 -translate-x-3 translate-y-3 -scale-y-100 opacity-75"
          />
          <TechConstellation
            ink={il.ink}
            node={il.inkAlt}
            canvas={il.canvas}
            className="pointer-events-none absolute bottom-0 right-0 h-36 w-28 translate-x-3 translate-y-3 -scale-100 opacity-90"
          />
          <TechSparkles
            color={il.ink}
            accent={il.inkAlt}
            className="pointer-events-none absolute left-5 top-[34%] h-11 w-11 opacity-80"
          />
          <TechSparkles
            color={il.inkAlt}
            accent={il.ink}
            className="pointer-events-none absolute right-6 top-[44%] h-9 w-9 -scale-x-100 opacity-70"
          />
        </>
      ) : (
        /* Hoạ tiết thực vật ở các góc */
        <>
          <LeafBranch
            ink={il.ink}
            inkAlt={il.inkAlt}
            className="pointer-events-none absolute left-0 top-0 h-36 w-24 -translate-x-2 -translate-y-2"
          />
          <LeafBranch
            ink={il.ink}
            inkAlt={il.inkAlt}
            className="pointer-events-none absolute right-0 top-0 h-28 w-20 -translate-y-1 translate-x-2 -scale-x-100 opacity-90"
          />
          <FernOutline
            ink={il.ink}
            className="pointer-events-none absolute bottom-0 left-0 h-24 w-16 -translate-x-3 translate-y-3 opacity-55"
          />
          <BerrySprig
            ink={il.ink}
            berry={il.inkAlt}
            className="pointer-events-none absolute bottom-0 right-0 h-24 w-20 translate-x-3 translate-y-3 opacity-90"
          />
        </>
      )}

      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{
          paddingLeft: "clamp(22px, 5vw, 40px)",
          paddingRight: "clamp(22px, 5vw, 40px)",
          paddingTop: "clamp(22px, 5vw, 40px)",
          paddingBottom: "clamp(44px, 7vw, 60px)",
        }}
      >
        {/* Mũ + cuộn bằng */}
        <GradCapDiploma
          ink={il.ink}
          ribbon={il.ribbon}
          tassel={il.tassel}
          canvas={il.canvas}
          className="h-[88px] w-[120px]"
        />

        {/* Kicker */}
        <div
          className="mt-1 flex items-center gap-2.5 text-[11px] font-semibold uppercase"
          style={{ color: il.ink, letterSpacing: "0.3em" }}
        >
          <span className="h-px w-6" style={{ background: il.ink, opacity: 0.5 }} aria-hidden />
          <span>Lễ Tốt Nghiệp · {headerYear}</span>
          <span className="h-px w-6" style={{ background: il.ink, opacity: 0.5 }} aria-hidden />
        </div>

        {/* Ảnh nội tuyến (tuỳ chọn) */}
        {hasInlinePhoto && (
          <div className="mt-4">
            <CardPhoto
              photo={data.photo}
              style={style}
              accent={il.ink}
              soft={il.blobs[1] ?? il.blobs[0]}
              border={c.border}
              muted={c.muted}
            />
          </div>
        )}

        {/* Tên người tốt nghiệp — tiêu đề lớn nhất */}
        <h1
          className="mt-3 text-[2.3rem] font-bold leading-[1.04] sm:text-[3rem]"
          style={{ fontFamily: font.cssVar, color: il.ink }}
        >
          {data.hostName || "Tên của bạn"}
        </h1>

        {/* Học vị · ngành */}
        {(data.degree || data.major) && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-sm">
            {data.degree && (
              <span className="font-semibold" style={{ color: il.inkAlt }}>
                {data.degree}
              </span>
            )}
            {data.degree && data.major && (
              <span style={{ color: c.muted }}>·</span>
            )}
            {data.major && <span style={{ color: c.muted }}>{data.major}</span>}
          </div>
        )}
        {data.university && (
          <p className="mt-0.5 text-[15px] font-medium" style={{ color: c.text }}>
            {data.university}
          </p>
        )}

        {/* Divider hữu cơ nhỏ */}
        <div className="my-5 flex items-center justify-center gap-2" aria-hidden>
          <span className="h-px w-10" style={{ background: il.ink, opacity: 0.4 }} />
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: il.inkAlt }} />
          <span className="h-px w-10" style={{ background: il.ink, opacity: 0.4 }} />
        </div>

        {/* Lời mời */}
        <p className="text-xl leading-tight" style={{ fontFamily: font.cssVar, color: c.text }}>
          {data.greeting || "Thân mời"}
        </p>
        {data.guestName && (
          <p
            className="mt-1.5 inline-block pb-1 text-2xl font-semibold sm:text-[1.7rem]"
            style={{
              fontFamily: font.cssVar,
              color: il.ink,
              borderBottom: `2px dashed ${il.ink}80`,
            }}
          >
            {data.guestName}
          </p>
        )}
        <p className="mt-2 text-sm" style={{ color: c.muted }}>
          đến dự buổi lễ tốt nghiệp
        </p>

        {/* Ngày | Giờ */}
        <div
          className="mt-5 flex items-center justify-center gap-3 text-lg font-bold sm:text-xl"
          style={{ color: il.ink }}
        >
          <span>{compactDate}</span>
          <span className="text-2xl font-light opacity-50">|</span>
          <span>{time || "--:--"}</span>
        </div>

        {/* Địa điểm */}
        <div className="mt-4 flex flex-col items-center">
          <div className="flex items-center justify-center gap-1.5">
            <span style={{ color: il.inkAlt }}>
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
          <div className="mt-4 flex w-full max-w-[86%] flex-col items-center gap-1 text-sm" style={{ color: c.muted }}>
            {data.dressCode && (
              <p>
                <span style={{ color: il.inkAlt }} className="font-medium">
                  Trang phục:{" "}
                </span>
                {data.dressCode}
              </p>
            )}
            {data.notes && <p className="italic">{data.notes}</p>}
            {(data.rsvpPhone || deadline) && (
              <p>
                <span style={{ color: il.inkAlt }} className="font-medium">
                  Hồi âm:{" "}
                </span>
                {data.rsvpPhone}
                {data.rsvpPhone && deadline ? " · " : ""}
                {deadline ? `trước ${deadline}` : ""}
              </p>
            )}
          </div>
        )}

        {/* Quote vui */}
        {data.quote && (
          <div
            className="mt-5 w-full max-w-[90%] rounded-xl px-4 py-2.5 text-left"
            style={{ background: c.panel, border: `1px solid ${c.border}` }}
          >
            <span style={{ fontFamily: MONO_FONT, color: il.ink }}>{"// "}</span>
            <span className="italic" style={{ fontFamily: font.cssVar, color: c.text }}>
              {data.quote}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
