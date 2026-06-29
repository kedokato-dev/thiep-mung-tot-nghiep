/* ---------------------------------------------------------------------------
 * Hoạ tiết cho variant "engineer" (Kỹ sư phần mềm):
 *  - Icon SE nét mảnh (terminal, git, database, cloud, AI chip, …)
 *  - Hoạ tiết nền tech RẤT MỜ (grid / binary / nodes / circuit)
 *  - Nền cổng/trường ĐH Mở Hà Nội mờ phía sau (SchoolBackdrop)
 *  - Bóng sinh viên mặc lễ phục (GownStudent)
 * Tất cả SVG/text toạ độ tĩnh -> export-safe (html-to-image) & tất định
 * (không random/Date lúc render -> không hydration mismatch).
 * ------------------------------------------------------------------------- */

import type { SVGProps } from "react";
import type { EngineerPattern } from "@/lib/types";

/* ============================ Icon SE ============================ */
// Mặc định nét stroke, fill none, bo tròn — đồng bộ với icons.tsx hiện có.
function strokeProps(color: string): SVGProps<SVGSVGElement> {
  return {
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    xmlns: "http://www.w3.org/2000/svg",
  };
}

export function TerminalIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M6 9l3 3-3 3" />
      <line x1="12.5" y1="15" x2="16.5" y2="15" />
    </svg>
  );
}

export function GitBranchIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  );
}

export function DatabaseIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
    </svg>
  );
}

export function CloudIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.6A3.5 3.5 0 0 0 6.5 19h11z" />
    </svg>
  );
}

export function AiChipIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      <circle cx="12" cy="12" r="1.6" fill={color} stroke="none" />
    </svg>
  );
}

export function CodeBracketsIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <path d="M8 6l-5 6 5 6" />
      <path d="M16 6l5 6-5 6" />
      <line x1="14" y1="4" x2="10" y2="20" />
    </svg>
  );
}

export function MonitorIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

export function ApiArrowsIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <path d="M4 9h13l-3.5-3.5" />
      <path d="M20 15H7l3.5 3.5" />
    </svg>
  );
}

export function GearIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </svg>
  );
}

export function RocketIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...strokeProps(color)} {...props}>
      <path d="M5 13c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
      <path d="M12 15l-3-3a10 10 0 0 1 7-9 10 10 0 0 1-4 12z" />
      <circle cx="14.5" cy="9.5" r="1.4" />
    </svg>
  );
}

export function SparkleIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M12 2c.7 4.2 3 6.5 7 7-4 .7-6.3 3-7 7-.7-4-3-6.3-7-7 4-.7 6.3-3 7-7z" />
    </svg>
  );
}

/* ====================== Hoạ tiết nền tech (rất mờ) ====================== */

function GridPattern({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg className={className} aria-hidden xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="eng-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke={color} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#eng-grid)" />
    </svg>
  );
}

// Lưới số 0/1 tĩnh, tất định theo (hàng, cột).
const BINARY_ROWS = Array.from({ length: 30 }, (_, i) =>
  Array.from({ length: 56 }, (_, j) => {
    const v = i * 7 + j * 13 + ((i * j) % 5);
    if (v % 7 === 0) return " ";
    return v % 2 === 0 ? "0" : "1";
  }).join(""),
);

function BinaryField({ color, className = "" }: { color: string; className?: string }) {
  return (
    <div
      className={`overflow-hidden ${className}`}
      aria-hidden
      style={{
        fontFamily: "var(--font-jetbrains), monospace",
        fontSize: 13,
        lineHeight: 1.45,
        letterSpacing: "2px",
        color,
        whiteSpace: "pre",
      }}
    >
      {BINARY_ROWS.map((row, i) => (
        <div key={i}>{row}</div>
      ))}
    </div>
  );
}

// Mạng node full-bleed (gợi AI · data), nét thanh.
const NODES: [number, number][] = [
  [40, 50], [120, 30], [210, 70], [280, 40],
  [70, 130], [160, 150], [250, 120], [30, 220],
  [110, 250], [200, 230], [275, 270], [60, 330],
  [150, 350], [240, 340], [120, 410], [220, 400],
];
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 6],
  [4, 5], [5, 6], [4, 7], [5, 8], [6, 9], [9, 10], [7, 8],
  [8, 9], [7, 11], [8, 12], [9, 13], [11, 12], [12, 13],
  [11, 14], [12, 14], [13, 15], [14, 15],
];

function NodeNetwork({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 440"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke={color} strokeWidth="1">
        {EDGES.map(([a, b], i) => (
          <line key={i} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
        ))}
      </g>
      <g fill={color}>
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 3.4 : 2.2} />
        ))}
      </g>
    </svg>
  );
}

function CircuitTrace({ color, className = "" }: { color: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 440"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke={color}
      strokeWidth="1.2"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 40H80V110H160V60H250" />
      <path d="M30 200H110V150H210V230H290" />
      <path d="M10 320H90V270H180V360H270" />
      <path d="M40 430V360H140V410H240V340" />
      <path d="M260 40V120H200" />
      <g fill={color} stroke="none">
        <circle cx="80" cy="110" r="3" />
        <circle cx="160" cy="60" r="3" />
        <circle cx="110" cy="150" r="3" />
        <circle cx="210" cy="230" r="3" />
        <circle cx="90" cy="270" r="3" />
        <circle cx="180" cy="360" r="3" />
        <circle cx="140" cy="410" r="3" />
        <circle cx="250" cy="60" r="3" />
        <circle cx="290" cy="230" r="3" />
      </g>
      <g fill="none">
        <rect x="150" y="195" width="24" height="24" rx="3" />
        <rect x="70" y="95" width="22" height="22" rx="3" />
      </g>
    </svg>
  );
}

// Điều phối: chọn hoạ tiết nền theo pattern. Lớp ngoài đặt độ mờ.
export function TechPattern({
  pattern,
  color,
  className = "",
}: {
  pattern: EngineerPattern;
  color: string;
  className?: string;
}) {
  const cls = `pointer-events-none absolute inset-0 h-full w-full ${className}`;
  switch (pattern) {
    case "binary":
      return <BinaryField color={color} className={cls} />;
    case "nodes":
      return <NodeNetwork color={color} className={cls} />;
    case "circuit":
      return <CircuitTrace color={color} className={cls} />;
    case "grid":
    default:
      return <GridPattern color={color} className={cls} />;
  }
}

/* =================== Nền cổng/trường ĐH Mở Hà Nội mờ =================== */
export function SchoolBackdrop({
  dark,
  className = "",
}: {
  dark: boolean;
  className?: string;
}) {
  // Scrim nặng ở trên (vùng chữ), nhạt dần xuống dưới để toà nhà "ló" ra phía chân thiệp.
  const scrim = dark
    ? "linear-gradient(180deg, rgba(8,11,20,0.94) 0%, rgba(8,11,20,0.82) 55%, rgba(8,11,20,0.66) 100%)"
    : "linear-gradient(180deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 55%, rgba(255,255,255,0.62) 100%)";
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/school-hou.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          objectPosition: "center bottom",
          filter: "blur(2.5px)",
          opacity: dark ? 0.55 : 0.6,
          transform: "scale(1.05)",
        }}
      />
      <div className="absolute inset-0" style={{ background: scrim }} />
    </div>
  );
}

/* ================== Bóng sinh viên mặc lễ phục (mảnh) ================== */
export function GownStudent({
  color,
  className = "",
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 130" className={className} fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg">
      {/* mũ cử nhân */}
      <polygon points="22,20 40,12 58,20 40,28" fill={color} opacity="0.9" />
      <path d="M33 25v6c0 2 14 2 14 0v-6" stroke={color} strokeWidth="1.4" />
      <path d="M58 20l1 12" stroke={color} strokeWidth="1.2" />
      <circle cx="59" cy="34" r="1.8" fill={color} />
      {/* đầu */}
      <circle cx="40" cy="40" r="6.5" stroke={color} strokeWidth="1.6" />
      {/* lễ phục (gown) */}
      <path
        d="M30 48c-6 4-12 14-13 70h46c-1-56-7-66-13-70-2 3-4 4-10 4s-8-1-10-4z"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* dải stole */}
      <path d="M35 49l-3 60M45 49l3 60" stroke={color} strokeWidth="1.2" opacity="0.8" />
    </svg>
  );
}
