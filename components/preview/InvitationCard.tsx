"use client";

import { forwardRef } from "react";
import type { InvitationData, Theme, FontOption } from "@/lib/types";
import { getThemeById } from "@/lib/themes";
import { getFontById, MONO_FONT } from "@/lib/fonts";
import { INLINE_PHOTO_STYLES, PHOTO_FRAME } from "@/lib/photoStyles";
import { formatDateTime, formatDeadline } from "@/lib/date";
import CardEffects from "./CardEffects";
import IllustratedContent from "./IllustratedContent";
import EngineerContent from "./EngineerContent";
import CardPhoto from "./CardPhoto";
import {
  CornerOrnament,
  FlourishDivider,
  LaurelCrest,
  Medallion,
  SaveTheDate,
} from "./decorations";
import {
  AiNetIcon,
  AndroidIcon,
  CircuitIcon,
  CornerBracket,
  MobileIcon,
  RobotIcon,
} from "./decorations-tech";
import {
  CalendarIcon,
  CapIcon,
  NoteIcon,
  PhoneIcon,
  PinIcon,
  ShirtIcon,
} from "./icons";
import type { ThemeMotif } from "@/lib/types";

// Icon header theo hoạ tiết chủ đề.
function MotifIcon({
  motif,
  ...props
}: { motif: ThemeMotif } & React.SVGProps<SVGSVGElement>) {
  switch (motif) {
    case "android":
      return <AndroidIcon {...props} />;
    case "ai":
      return <AiNetIcon {...props} />;
    case "circuit":
      return <CircuitIcon {...props} />;
    case "robot":
      return <RobotIcon {...props} />;
    default:
      return <CapIcon {...props} />;
  }
}

function isLightColor(hex: string) {
  const m = hex.replace("#", "");
  if (m.length < 6) return false;
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
}

const InvitationCard = forwardRef<HTMLDivElement, { data: InvitationData }>(
  function InvitationCard({ data }, ref) {
    const theme = getThemeById(data.themeId);
    const font = getFontById(data.fontId);
    const isGlow = data.effectId === "glow";
    const isBackground = data.photoStyle === "background";
    const isHero = data.photoStyle === "hero";
    const darkTheme = isLightColor(theme.colors.text);
    const isIllustrated = theme.variant === "illustrated";
    const scrim = darkTheme
      ? "linear-gradient(180deg, rgba(8,11,20,0.72), rgba(8,11,20,0.82))"
      : "linear-gradient(180deg, rgba(255,255,255,0.78), rgba(255,255,255,0.88))";
    // Vignette tạo chiều sâu cho classic/code. Style minh hoạ cần nền phẳng matte -> bỏ vignette + grain.
    const vignette = darkTheme
      ? `radial-gradient(90% 55% at 50% -5%, ${theme.colors.accentSoft}1f, transparent 60%), radial-gradient(140% 100% at 50% 12%, transparent 42%, rgba(0,0,0,0.5) 100%)`
      : `radial-gradient(90% 55% at 50% -5%, ${theme.colors.accentSoft}24, transparent 62%), radial-gradient(140% 100% at 50% 10%, transparent 55%, rgba(30,27,45,0.10) 100%)`;

    return (
      <div
        ref={ref}
        className={`relative isolate w-full overflow-hidden rounded-[28px] ${
          isGlow ? "fx-glow" : ""
        }`}
        style={{
          background: theme.colors.bg,
          color: theme.colors.text,
          fontFamily: font.cssVar,
          border: `1px solid ${theme.colors.border}`,
          boxShadow:
            "0 30px 60px -25px rgba(15,23,42,0.5), inset 0 1px 0 rgba(255,255,255,0.12)",
          ["--glow" as string]: theme.colors.accentSoft,
        }}
      >
        {/* Ảnh nền (style background) */}
        {isBackground && data.photo && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={data.photo}
              alt="Ảnh nền tốt nghiệp"
              className="photo-kenburns absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: scrim, opacity: data.bgOverlayOpacity ?? 1 }}
              aria-hidden
            />
          </>
        )}

        {/* Vân giấy + vignette — chiều sâu cho classic/code; tắt cho style minh hoạ (nền matte). */}
        {!isIllustrated && (
          <>
            <div className="card-grain pointer-events-none absolute inset-0" aria-hidden />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: vignette }}
              aria-hidden
            />
          </>
        )}

        <CardEffects
          effectId={data.effectId}
          accent={theme.colors.accent}
          accentSoft={theme.colors.accentSoft}
        />
        {/* Ảnh phủ đầu (hero) — render ở cấp gốc nên hiển thị trên MỌI theme */}
        {isHero && <HeroBanner data={data} theme={theme} />}
        {theme.variant === "illustrated" ? (
          <IllustratedContent data={data} theme={theme} font={font} />
        ) : theme.variant === "engineer" ? (
          <EngineerContent data={data} theme={theme} font={font} />
        ) : theme.variant === "code" ? (
          <CodeContent data={data} theme={theme} font={font} />
        ) : (
          <ClassicContent data={data} theme={theme} font={font} />
        )}
      </div>
    );
  },
);

/* Banner ảnh phủ đầu — dùng chung cho mọi variant (classic/engineer/illustrated/code). */
function HeroBanner({ data, theme }: { data: InvitationData; theme: Theme }) {
  const c = theme.colors;
  if (data.photo) {
    return (
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${PHOTO_FRAME.hero.w} / ${PHOTO_FRAME.hero.h}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={data.photo}
          alt="Ảnh tốt nghiệp"
          className="photo-kenburns h-full w-full object-cover"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20"
          style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.35))" }}
          aria-hidden
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[3px]"
          style={{ background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)` }}
        />
      </div>
    );
  }
  return (
    <div
      className="flex w-full items-center justify-center text-sm"
      style={{
        aspectRatio: `${PHOTO_FRAME.hero.w} / ${PHOTO_FRAME.hero.h}`,
        background: `${c.accentSoft}26`,
        color: c.muted,
      }}
    >
      Ảnh phủ đầu — tải ảnh của bạn
    </div>
  );
}

/* ----------------------------- Classic layout ----------------------------- */

function ClassicContent({
  data,
  theme,
  font,
}: {
  data: InvitationData;
  theme: Theme;
  font: FontOption;
}) {
  const c = theme.colors;
  const { time, weekday, day, monthYear, year } = formatDateTime(data.ceremonyDate);
  const deadline = formatDeadline(data.rsvpDeadline);
  const headerYear = year || "2026";

  const style = data.photoStyle;
  const hasInlinePhoto = INLINE_PHOTO_STYLES.includes(style);
  const isHero = style === "hero";
  const showFrame = !isHero;
  const motif = theme.motif ?? "graduation";
  const isTech = motif !== "graduation";

  return (
    <>
      <div style={{ padding: "clamp(24px, 5vw, 44px)" }}>
        {showFrame && (
          <>
            {/* Khung khắc đôi */}
            <div
              className="pointer-events-none absolute inset-3 rounded-[20px]"
              style={{ border: `1px solid ${c.border}` }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-[14px] rounded-[14px]"
              style={{ border: `1px solid ${c.accent}33` }}
              aria-hidden
            />
            {[
              "left-3.5 top-3.5",
              "right-3.5 top-3.5 -scale-x-100",
              "bottom-3.5 left-3.5 -scale-y-100",
              "bottom-3.5 right-3.5 -scale-100",
            ].map((pos, i) =>
              isTech ? (
                <CornerBracket
                  key={i}
                  color={c.accent}
                  className={`pointer-events-none absolute h-7 w-7 opacity-70 ${pos}`}
                />
              ) : (
                <CornerOrnament
                  key={i}
                  accent={c.accent}
                  soft={c.accentSoft}
                  className={`pointer-events-none absolute h-9 w-9 ${pos}`}
                />
              ),
            )}
          </>
        )}

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Emblem đỉnh thiệp */}
          <div className="mb-2">
            {isTech ? (
              <Medallion accent={c.accent} soft={c.accentSoft}>
                <MotifIcon motif={motif} width={34} height={34} color={c.accent} />
              </Medallion>
            ) : (
              <LaurelCrest accent={c.accent} soft={c.accentSoft} className="h-[76px] w-[76px]" />
            )}
          </div>

          {/* Kicker */}
          <div
            className="flex items-center gap-2.5 text-[11px] font-semibold uppercase"
            style={{ color: c.accent, letterSpacing: "0.34em" }}
          >
            <span
              className="h-px w-7"
              style={{ background: `linear-gradient(90deg, transparent, ${c.accent})` }}
              aria-hidden
            />
            <span>Lễ Tốt Nghiệp · {headerYear}</span>
            <span
              className="h-px w-7"
              style={{ background: `linear-gradient(90deg, ${c.accent}, transparent)` }}
              aria-hidden
            />
          </div>

          {/* Ảnh nội tuyến */}
          {hasInlinePhoto && (
            <div className="mt-5">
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

          <p
            className="mt-6 text-[15px] italic"
            style={{ fontFamily: font.cssVar, color: c.muted }}
          >
            {data.greeting || "Trân trọng kính mời"}
          </p>

          {data.guestName && (
            <p
              className="mt-1.5 text-2xl leading-tight sm:text-[1.7rem]"
              style={{ fontFamily: font.cssVar, color: c.accent }}
            >
              {data.guestName}
            </p>
          )}

          <p
            className="mt-4 text-[11px] font-medium uppercase"
            style={{ color: c.muted, letterSpacing: "0.22em" }}
          >
            đến dự Lễ Tốt Nghiệp của
          </p>

          {/* Tên người tốt nghiệp */}
          <h1
            className="mt-2 text-[2.1rem] font-bold leading-[1.05] sm:text-[2.75rem]"
            style={{ fontFamily: font.cssVar, color: c.text }}
          >
            {data.hostName || "Tên của bạn"}
          </h1>

          {/* Học vị · ngành */}
          {(data.degree || data.major) && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              {data.degree && (
                <span
                  className="text-[12px] font-semibold uppercase"
                  style={{ color: c.accent, letterSpacing: "0.16em" }}
                >
                  {data.degree}
                </span>
              )}
              {data.degree && data.major && (
                <span
                  className="inline-block h-1 w-1 rotate-45"
                  style={{ background: c.accent }}
                  aria-hidden
                />
              )}
              {data.major && (
                <span className="text-sm" style={{ color: c.muted }}>
                  {data.major}
                </span>
              )}
            </div>
          )}
          {data.university && (
            <p className="mt-1 text-base font-semibold" style={{ color: c.text }}>
              {data.university}
            </p>
          )}

          {isTech && (
            <div
              className="mt-3.5 flex items-center gap-3 rounded-full px-4 py-1.5"
              style={{ background: c.panel, border: `1px solid ${c.border}` }}
            >
              <MobileIcon width={18} height={18} color={c.accent} />
              <AndroidIcon width={18} height={18} color={c.accent} />
              <AiNetIcon width={18} height={18} color={c.accent} />
              <CircuitIcon width={18} height={18} color={c.accent} />
              <RobotIcon width={18} height={18} color={c.accent} />
            </div>
          )}

          <FlourishDivider accent={c.accent} soft={c.accentSoft} />

          {/* Ngày giờ kiểu save-the-date */}
          <SaveTheDate
            weekday={weekday}
            day={day}
            monthYear={monthYear || "Tháng — · ----"}
            time={time}
            accent={c.accent}
            soft={c.accentSoft}
            text={c.text}
            muted={c.muted}
          />

          {/* Địa điểm */}
          <div className="mt-5 flex flex-col items-center">
            <span
              className="text-[10px] font-semibold uppercase"
              style={{ color: c.accent, letterSpacing: "0.28em" }}
            >
              Địa điểm
            </span>
            <div className="mt-1.5 flex items-center justify-center gap-1.5">
              <span style={{ color: c.accent }}>
                <PinIcon width={16} height={16} />
              </span>
              <span className="text-base font-semibold" style={{ color: c.text }}>
                {data.venueName || "Tên địa điểm"}
              </span>
            </div>
            {data.venueAddress && (
              <p className="mt-1 text-sm" style={{ color: c.muted }}>
                {data.venueAddress}
              </p>
            )}
          </div>

          {(data.dressCode || data.notes || data.rsvpPhone || deadline) && (
            <>
              <div
                className="mx-auto my-5 h-px w-24"
                style={{ background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)` }}
                aria-hidden
              />
              <div className="flex w-full flex-col items-center gap-2 text-sm">
                {data.dressCode && (
                  <DetailLine icon={<ShirtIcon width={15} height={15} />} accent={c.accent}>
                    <span style={{ color: c.muted }}>Trang phục</span>
                    <span style={{ color: c.muted }}> · </span>
                    <span style={{ color: c.text }}>{data.dressCode}</span>
                  </DetailLine>
                )}
                {data.notes && (
                  <DetailLine icon={<NoteIcon width={15} height={15} />} accent={c.accent}>
                    <span className="italic" style={{ color: c.text }}>
                      {data.notes}
                    </span>
                  </DetailLine>
                )}
                {(data.rsvpPhone || deadline) && (
                  <DetailLine icon={<PhoneIcon width={15} height={15} />} accent={c.accent}>
                    {data.rsvpPhone && (
                      <span style={{ color: c.text }}>Hồi âm: {data.rsvpPhone}</span>
                    )}
                    {data.rsvpPhone && deadline && (
                      <span style={{ color: c.muted }}> · </span>
                    )}
                    {deadline && (
                      <span style={{ color: c.muted }}>trước {deadline}</span>
                    )}
                  </DetailLine>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function DetailLine({
  icon,
  accent,
  children,
}: {
  icon: React.ReactNode;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-center gap-2 text-center leading-snug">
      <span className="shrink-0" style={{ color: accent }}>
        {icon}
      </span>
      <span>{children}</span>
    </div>
  );
}

/* ------------------------- Code editor layout ------------------------- */

function CodeContent({
  data,
  theme,
  font,
}: {
  data: InvitationData;
  theme: Theme;
  font: FontOption;
}) {
  const c = theme.colors;
  const s = c.syntax ?? {
    keyword: c.accent,
    func: c.accent,
    string: c.accentSoft,
    comment: c.muted,
    punct: c.muted,
  };
  const { time, date } = formatDateTime(data.ceremonyDate);
  const deadline = formatDeadline(data.rsvpDeadline);
  const year = data.ceremonyDate
    ? new Date(data.ceremonyDate).getFullYear()
    : "20XX";
  const mono = { fontFamily: MONO_FONT } as const;
  const viFont = { fontFamily: font.cssVar } as const;
  const showAvatar = data.photoStyle !== "none" && data.photoStyle !== "background";

  return (
    <div className="relative z-10 flex flex-col">
      <div
        className="flex items-center gap-2 px-4 py-2.5 sm:px-5"
        style={{ borderBottom: `1px solid ${c.border}`, background: c.panel }}
      >
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full" style={{ background: "#FF5F56" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#FFBD2E" }} />
          <span className="h-3 w-3 rounded-full" style={{ background: "#27C93F" }} />
        </span>
        <span className="flex-1 truncate text-center text-xs" style={{ ...mono, color: c.muted }}>
          graduation.tsx
        </span>
        <span className="text-xs font-semibold" style={{ ...mono, color: c.accent }}>
          {"</>"}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 px-5 py-6 text-[13px] leading-relaxed sm:px-7 sm:text-sm">
        {/* Avatar kiểu profile */}
        {showAvatar && (
          <div className="mb-2 flex items-center gap-3">
            <div
              className="overflow-hidden rounded-xl"
              style={{ border: `2px solid ${c.accent}`, boxShadow: `0 0 0 4px ${c.accentSoft}22` }}
            >
              {data.photo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={data.photo}
                  alt="Ảnh tốt nghiệp"
                  className="h-20 w-20 object-cover"
                />
              ) : (
                <div
                  className="flex h-20 w-20 items-center justify-center text-center text-[10px]"
                  style={{ color: c.muted, background: `${c.accentSoft}1f` }}
                >
                  Ảnh của bạn
                </div>
              )}
            </div>
            <span style={{ ...mono, color: s.comment }} className="text-xs">
              {"// profile.jpg"}
            </span>
          </div>
        )}

        <span style={{ ...mono, color: s.comment }}>
          {"// Lễ tốt nghiệp · build "}
          {year}
        </span>

        <span className="mt-2" style={{ ...viFont, color: c.muted }}>
          {data.greeting || "Trân trọng kính mời"}
        </span>

        {data.guestName && (
          <span style={{ ...viFont, color: c.text }}>
            <span style={{ ...mono, color: c.accent }}>❯ </span>
            {data.guestName}
          </span>
        )}

        <h1
          className="mt-1 text-3xl font-bold leading-tight sm:text-[2.5rem]"
          style={{ ...viFont, color: s.string }}
        >
          {data.hostName || "Tên của bạn"}
          <span className="blink-cursor ml-1" style={{ color: c.accent }}>
            ▌
          </span>
        </h1>

        <div className="mt-3 flex flex-col" style={mono}>
          <span>
            <Tok color={s.keyword}>const</Tok>{" "}
            <Tok color={s.func}>graduate</Tok>{" "}
            <Tok color={s.punct}>= {"{"}</Tok>
          </span>
          <CodeProp k="degree" value={data.degree || "Kỹ sư Phần mềm"} s={s} viFont={viFont} />
          <CodeProp k="major" value={data.major || "Khoa CNTT"} s={s} viFont={viFont} />
          <CodeProp k="school" value={data.university || "Trường Đại học"} s={s} viFont={viFont} />
          <Tok color={s.punct}>{"}"}</Tok>
        </div>

        <span className="mt-3" style={{ ...mono, color: s.comment }}>
          {"// thông tin buổi lễ"}
        </span>

        <div className="mt-1 flex flex-col gap-2">
          <CodeRow icon={<CalendarIcon width={16} height={16} />} accent={c.accent}>
            <span style={{ ...viFont, color: c.text }}>
              {date || "Ngày tổ chức"}
              {time ? ` · ${time}` : ""}
            </span>
          </CodeRow>
          <CodeRow icon={<PinIcon width={16} height={16} />} accent={c.accent}>
            <span style={{ ...viFont, color: c.text }} className="font-medium">
              {data.venueName || "Tên địa điểm"}
            </span>
            {data.venueAddress && (
              <span style={{ ...viFont, color: c.muted }} className="block text-xs">
                {data.venueAddress}
              </span>
            )}
          </CodeRow>
        </div>
      </div>

      {(data.rsvpPhone || deadline || data.dressCode || data.notes) && (
        <div
          className="flex flex-col gap-1.5 px-5 py-4 text-xs sm:px-7"
          style={{ borderTop: `1px solid ${c.border}`, background: c.panel }}
        >
          {data.rsvpPhone && (
            <span style={{ ...mono, color: c.text }}>
              <Tok color={c.accent}>$</Tok> rsvp --confirm {data.rsvpPhone}
            </span>
          )}
          {deadline && (
            <CodeComment s={s} viFont={viFont}>
              hạn phản hồi: {deadline}
            </CodeComment>
          )}
          {data.dressCode && (
            <CodeComment s={s} viFont={viFont}>
              dress code: {data.dressCode}
            </CodeComment>
          )}
          {data.notes && (
            <CodeComment s={s} viFont={viFont}>
              {data.notes}
            </CodeComment>
          )}
        </div>
      )}
    </div>
  );
}

function Tok({ color, children }: { color: string; children: React.ReactNode }) {
  return <span style={{ color }}>{children}</span>;
}

function CodeProp({
  k,
  value,
  s,
  viFont,
}: {
  k: string;
  value: string;
  s: NonNullable<Theme["colors"]["syntax"]>;
  viFont: React.CSSProperties;
}) {
  return (
    <span className="pl-5">
      <Tok color={s.func}>{k.padEnd(7)}</Tok>
      <Tok color={s.punct}>: </Tok>
      <Tok color={s.string}>&quot;</Tok>
      <span style={{ ...viFont, color: s.string }}>{value}</span>
      <Tok color={s.string}>&quot;</Tok>
      <Tok color={s.punct}>,</Tok>
    </span>
  );
}

function CodeRow({
  icon,
  accent,
  children,
}: {
  icon: React.ReactNode;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 shrink-0" style={{ color: accent }}>
        {icon}
      </span>
      <div className="leading-snug">{children}</div>
    </div>
  );
}

function CodeComment({
  s,
  viFont,
  children,
}: {
  s: NonNullable<Theme["colors"]["syntax"]>;
  viFont: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <span style={{ color: s.comment }}>
      <span style={{ fontFamily: MONO_FONT }}>{"// "}</span>
      <span style={viFont}>{children}</span>
    </span>
  );
}

export default InvitationCard;
