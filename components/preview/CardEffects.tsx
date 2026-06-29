"use client";

import { useMemo } from "react";
import { MONO_FONT } from "@/lib/fonts";

interface CardEffectsProps {
  effectId: string;
  accent: string;
  accentSoft: string;
}

// Sinh tham số hạt theo công thức tất định (theo index) để SSR và client khớp nhau,
// tránh hydration mismatch mà vẫn trông ngẫu nhiên.
function buildParticles(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const left = ((i * 37 + 11) % 100) + (i % 3); // 0-103%
    const delay = ((i * 13) % 70) / 10; // 0-7s
    const duration = 6 + ((i * 7) % 60) / 10; // 6-12s
    const size = 6 + ((i * 5) % 12); // 6-18px
    const drift = ((i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 8)) | 0;
    return { left, delay, duration, size, drift, i };
  });
}

export default function CardEffects({
  effectId,
  accent,
  accentSoft,
}: CardEffectsProps) {
  const particles = useMemo(() => buildParticles(18), []);

  if (effectId === "none") return null;

  if (effectId === "aurora") {
    return (
      <div
        className="fx-aurora pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        aria-hidden
      />
    );
  }

  if (effectId === "glow") {
    // Glow được xử lý ở khung thiệp; ở đây không cần lớp hạt.
    return null;
  }

  if (effectId === "matrix") {
    return (
      <MatrixRain accent={accent} accentSoft={accentSoft} />
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      aria-hidden
    >
      {particles.map((p) => {
        const style: React.CSSProperties = {
          left: `${p.left}%`,
          width: p.size,
          height: p.size,
          animation: `floatDown ${p.duration}s linear ${p.delay}s infinite`,
          ["--drift" as string]: `${p.drift}px`,
        };

        if (effectId === "sparkle") {
          const dot = 2 + (p.i % 3); // 2-4px, tinh tế
          return (
            <span
              key={p.i}
              className="fx-particle"
              style={{
                ...style,
                width: dot,
                height: dot,
                animation: `twinkle ${2.4 + (p.i % 3)}s ease-in-out ${p.delay}s infinite`,
                top: `${(p.i * 53) % 100}%`,
                borderRadius: "999px",
                background: accentSoft,
                opacity: 0.7,
                boxShadow: `0 0 5px 1px ${accent}99`,
              }}
            />
          );
        }

        if (effectId === "confetti") {
          const colors = [accent, accentSoft, "#fde047", "#34d399", "#60a5fa"];
          return (
            <span
              key={p.i}
              className="fx-particle"
              style={{
                ...style,
                height: p.size * 0.55,
                borderRadius: "2px",
                background: colors[p.i % colors.length],
              }}
            />
          );
        }

        if (effectId === "matrix") return null; // xử lý riêng ở MatrixRain

        // petals — cánh hoa
        return (
          <span
            key={p.i}
            className="fx-particle"
            style={{
              ...style,
              borderRadius: "100% 0 100% 0",
              background: `linear-gradient(135deg, ${accentSoft}, ${accent})`,
              opacity: 0.85,
            }}
          />
        );
      })}
    </div>
  );
}

const GLYPHS = "01{}</>;=()[]#$_*+const.let".split("");

function MatrixRain({
  accent,
  accentSoft,
}: {
  accent: string;
  accentSoft: string;
}) {
  // 12 cột ký tự rơi, vị trí/tốc độ tất định theo index để tránh hydration mismatch.
  const cols = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const left = (i * 100) / 12 + 1;
        const duration = 5 + ((i * 7) % 50) / 10; // 5-10s
        const delay = ((i * 11) % 40) / 10; // 0-4s
        const len = 8 + (i % 6); // số ký tự
        const chars = Array.from(
          { length: len },
          (_, j) => GLYPHS[(i * 7 + j * 3) % GLYPHS.length],
        ).join("\n");
        return { left, duration, delay, chars, i };
      }),
    [],
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      aria-hidden
    >
      {cols.map((c) => (
        <span
          key={c.i}
          className="fx-matrix-col text-[11px] font-medium"
          style={{
            left: `${c.left}%`,
            fontFamily: MONO_FONT,
            color: c.i % 3 === 0 ? accentSoft : accent,
            opacity: 0.16,
            animation: `matrixFall ${c.duration}s linear ${c.delay}s infinite`,
          }}
        >
          {c.chars}
        </span>
      ))}
    </div>
  );
}
