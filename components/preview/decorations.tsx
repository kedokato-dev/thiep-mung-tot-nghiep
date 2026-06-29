/* ---------------------------------------------------------------------------
 * Hoạ tiết thiệp — phong cách "thiệp khắc" (engraved) + ép nhũ (foil).
 * Mọi hiệu ứng nhũ dùng <linearGradient> trong SVG hoặc gradient trên thanh kẻ
 * để export (html-to-image) luôn ra đúng — KHÔNG dùng background-clip:text.
 * Toạ độ SVG được làm tròn 2 chữ số để SSR/client khớp (tránh hydration mismatch).
 * ------------------------------------------------------------------------- */

const round = (n: number) => Math.round(n * 100) / 100;

/* Gradient nhũ dùng lại trong nhiều SVG. id phải duy nhất theo từng emblem. */
function FoilDef({ id, soft, accent }: { id: string; soft: string; accent: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0.85" y2="1">
        <stop offset="0" stopColor={soft} />
        <stop offset="0.45" stopColor={accent} />
        <stop offset="0.7" stopColor={soft} />
        <stop offset="1" stopColor={accent} />
      </linearGradient>
    </defs>
  );
}

/* Một nhánh nguyệt quế: các lá xếp dọc cung tròn, to dần ở giữa. */
function laurelBranch(side: 1 | -1) {
  const N = 11;
  const cxC = 60;
  const cyC = 64;
  const r = 39;
  const leaves: { cx: number; cy: number; rot: number; rx: number; ry: number }[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1); // 0 (đỉnh) -> 1 (đáy)
    const angDeg = 78 - t * 156; // 78° -> -78°, hở phần đỉnh
    const ang = (angDeg * Math.PI) / 180;
    const cx = cxC + side * Math.cos(ang) * r;
    const cy = cyC - Math.sin(ang) * r;
    const tangent = (Math.atan2(cy - cyC, cx - cxC) * 180) / Math.PI;
    const grow = 0.55 + 0.85 * Math.sin(Math.PI * t); // nhỏ ở 2 đầu, to ở giữa
    leaves.push({
      cx: round(cx),
      cy: round(cy),
      rot: round(tangent + 90 + side * 12),
      rx: round(6.2 * grow),
      ry: round(2.4 * grow),
    });
  }
  return leaves;
}

/* Emblem: mũ tốt nghiệp lồng trong vòng nguyệt quế ép nhũ — dùng ở đỉnh thiệp. */
export function LaurelCrest({
  accent,
  soft,
  className = "",
}: {
  accent: string;
  soft: string;
  className?: string;
}) {
  const right = laurelBranch(1);
  const left = laurelBranch(-1);
  const id = "foil-crest";
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <FoilDef id={id} soft={soft} accent={accent} />
      <g fill={`url(#${id})`}>
        {[...right, ...left].map((l, i) => (
          <ellipse
            key={i}
            cx={l.cx}
            cy={l.cy}
            rx={l.rx}
            ry={l.ry}
            transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
          />
        ))}
        {/* hạt nối hai nhánh ở đáy */}
        <circle cx="60" cy="105" r="2.4" />
      </g>

      {/* Mũ tốt nghiệp */}
      <g>
        <path
          d="M60 41 L84 54 L60 67 L36 54 Z"
          fill={`url(#${id})`}
          stroke={accent}
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
        <path
          d="M46 58 V67 Q60 76 74 67 V58"
          fill="none"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="56" r="2" fill={accent} />
        <path
          d="M60 56 L79 56 L79 71"
          fill="none"
          stroke={accent}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="79" cy="73" r="2.6" fill={`url(#${id})`} stroke={accent} strokeWidth="0.6" />
      </g>
    </svg>
  );
}

/* Vòng huy hiệu đôi chứa icon (dùng cho chủ đề tech thay cho nguyệt quế). */
export function Medallion({
  accent,
  soft,
  children,
}: {
  accent: string;
  soft: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className="relative flex h-[70px] w-[70px] items-center justify-center rounded-full"
      style={{
        border: `1.5px solid ${accent}`,
        boxShadow: `inset 0 0 0 4px ${soft}1f, 0 6px 18px -10px ${accent}`,
        background: `radial-gradient(circle at 50% 30%, ${soft}26, transparent 70%)`,
      }}
    >
      <span
        className="absolute inset-[6px] rounded-full"
        style={{ border: `1px solid ${accent}59` }}
        aria-hidden
      />
      <span style={{ color: accent }}>{children}</span>
    </span>
  );
}

/* Góc khung kiểu khắc — đường cong filigree + chấm nhũ. */
export function CornerOrnament({
  accent,
  soft,
  className = "",
}: {
  accent: string;
  soft: string;
  className?: string;
}) {
  const id = "foil-corner";
  return (
    <svg
      viewBox="0 0 56 56"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <FoilDef id={id} soft={soft} accent={accent} />
      <path
        d="M4 30 C4 14 14 4 30 4"
        stroke={`url(#${id})`}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M11 30 C11 19 19 11 30 11"
        stroke={accent}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* vân lá nhỏ ở đầu góc */}
      <path
        d="M4 30 c11 0 17 -5 19 -14 c1.5 7 -3.5 13.5 -11 14.5 c4 1 7.5 4 8.5 9 c-7 -1 -12 -5.5 -16.5 -9.5"
        fill={`url(#${id})`}
        opacity="0.9"
      />
      <circle cx="30" cy="6.5" r="1.7" fill={accent} />
      <circle cx="6.5" cy="30" r="1.7" fill={accent} />
    </svg>
  );
}

/* Divider filigree ở giữa: kẻ nhũ + sprig lá nhỏ + viên kim cương. */
export function FlourishDivider({
  accent,
  soft,
}: {
  accent: string;
  soft: string;
}) {
  return (
    <div className="my-5 flex w-full items-center justify-center gap-2.5" aria-hidden>
      <span
        className="h-px max-w-[120px] flex-1"
        style={{ background: `linear-gradient(90deg, transparent, ${accent})` }}
      />
      <Diamond color={accent} size={4} />
      <svg width="46" height="16" viewBox="0 0 46 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <FoilDef id="foil-sprig" soft={soft} accent={accent} />
        <g fill={`url(#foil-sprig)`}>
          {/* sprig đối xứng: 2 lá mỗi bên + chấm giữa */}
          {[-1, 1].map((s) => (
            <g key={s}>
              <ellipse cx={23 + s * 8} cy="8" rx="6" ry="2.1" transform={`rotate(${s * 22} ${23 + s * 8} 8)`} />
              <ellipse cx={23 + s * 15} cy="8" rx="4.4" ry="1.7" transform={`rotate(${s * 18} ${23 + s * 15} 8)`} />
            </g>
          ))}
          <circle cx="23" cy="8" r="2.1" />
        </g>
      </svg>
      <Diamond color={accent} size={4} />
      <span
        className="h-px max-w-[120px] flex-1"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
      />
    </div>
  );
}

function Diamond({ color, size = 5 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 6 6" fill={color} aria-hidden>
      <rect x="0" y="0" width="6" height="6" transform="rotate(45 3 3)" />
    </svg>
  );
}

/* Con dấu monogram — vòng đôi chứa chữ cái đầu của tên. */
export function Monogram({
  name,
  accent,
  soft,
  fontFamily,
}: {
  name: string;
  accent: string;
  soft: string;
  fontFamily: string;
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(-2)
    .join("")
    .toUpperCase();

  return (
    <div
      className="relative flex h-16 w-16 items-center justify-center rounded-full"
      style={{
        border: `1.5px solid ${accent}`,
        boxShadow: `0 0 0 5px ${soft}26`,
        background: `radial-gradient(circle at 50% 35%, ${soft}24, transparent 72%)`,
      }}
    >
      <span
        className="absolute inset-[5px] rounded-full"
        style={{ border: `1px solid ${accent}66` }}
        aria-hidden
      />
      <span className="text-xl font-bold leading-none" style={{ color: accent, fontFamily }}>
        {initials || "TN"}
      </span>
    </div>
  );
}

/* Khối ngày kiểu "save the date" — 3 ô chia bởi kẻ dọc, viền trên/dưới nhũ. */
export function SaveTheDate({
  weekday,
  day,
  monthYear,
  time,
  accent,
  soft,
  text,
  muted,
}: {
  weekday: string;
  day: string;
  monthYear: string;
  time: string;
  accent: string;
  soft: string;
  text: string;
  muted: string;
}) {
  return (
    <div className="w-full">
      {/* Nhãn nhỏ + kẻ nhũ */}
      <div className="mb-3 flex items-center justify-center gap-2.5">
        <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, transparent, ${soft})` }} />
        <span
          className="text-[10px] font-semibold uppercase"
          style={{ color: accent, letterSpacing: "0.32em" }}
        >
          Cử hành lễ
        </span>
        <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${soft}, transparent)` }} />
      </div>

      <div
        className="grid grid-cols-[1fr_auto_1fr] items-center"
        style={{ borderTop: `1px solid ${soft}`, borderBottom: `1px solid ${soft}` }}
      >
        {/* Thứ */}
        <div className="px-2 py-3 text-right">
          <p className="text-[10px] font-semibold uppercase" style={{ color: accent, letterSpacing: "0.18em" }}>
            Ngày
          </p>
          <p className="mt-0.5 text-sm font-medium leading-tight" style={{ color: text }}>
            {weekday || "—"}
          </p>
        </div>

        {/* Số ngày lớn */}
        <div
          className="flex flex-col items-center px-4 py-2"
          style={{ borderLeft: `1px solid ${soft}`, borderRight: `1px solid ${soft}` }}
        >
          <span className="text-[44px] font-bold leading-none tracking-tight" style={{ color: accent }}>
            {day || "--"}
          </span>
          <span className="mt-1 text-[11px] font-medium" style={{ color: muted }}>
            {monthYear}
          </span>
        </div>

        {/* Giờ */}
        <div className="px-2 py-3 text-left">
          <p className="text-[10px] font-semibold uppercase" style={{ color: accent, letterSpacing: "0.18em" }}>
            Thời gian
          </p>
          <p className="mt-0.5 text-sm font-medium leading-tight" style={{ color: text }}>
            {time || "--:--"}
          </p>
        </div>
      </div>
    </div>
  );
}
