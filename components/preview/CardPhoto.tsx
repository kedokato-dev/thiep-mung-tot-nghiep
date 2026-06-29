import type { PhotoStyleId } from "@/lib/types";

interface Props {
  photo: string;
  style: PhotoStyleId;
  accent: string;
  soft: string;
  border: string;
  muted: string;
}

// Render ảnh cho các style nội tuyến: circle / arch / polaroid / framed.
// Nếu chưa có ảnh -> placeholder mờ để xem trước bố cục.
export default function CardPhoto({
  photo,
  style,
  accent,
  soft,
  border,
  muted,
}: Props) {
  const shapeClass =
    style === "circle"
      ? "rounded-full"
      : style === "arch"
        ? "photo-arch"
        : "rounded-2xl";

  const size =
    style === "circle"
      ? { width: 120, height: 120 }
      : style === "arch"
        ? { width: 140, height: 168 }
        : { width: 168, height: 130 };

  const inner = photo ? (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={photo}
      alt="Ảnh tốt nghiệp"
      className={`${shapeClass} object-cover`}
      style={{ ...size, boxShadow: `0 8px 24px -10px rgba(0,0,0,0.45)` }}
    />
  ) : (
    <div
      className={`${shapeClass} flex items-center justify-center text-center text-[11px]`}
      style={{
        ...size,
        border: `2px dashed ${border}`,
        color: muted,
        background: `${soft}1f`,
      }}
    >
      Ảnh của bạn
    </div>
  );

  if (style === "polaroid") {
    return (
      <div className="photo-polaroid" style={{ background: "#fff" }}>
        <div className="overflow-hidden rounded-[4px]">{inner}</div>
        <div className="h-5" />
      </div>
    );
  }

  // circle / arch / framed: vòng nhấn đôi + đổ bóng nhẹ quanh ảnh
  return (
    <div
      className={`${shapeClass} p-1`}
      style={{
        border: `1.5px solid ${accent}`,
        boxShadow: `0 0 0 5px ${soft}26, 0 0 0 6px ${accent}40, 0 14px 30px -14px rgba(0,0,0,0.45)`,
      }}
    >
      <div className={`${shapeClass} overflow-hidden`}>{inner}</div>
    </div>
  );
}
