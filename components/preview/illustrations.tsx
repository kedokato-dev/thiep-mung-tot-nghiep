/* ---------------------------------------------------------------------------
 * Minh hoạ "pastel / boho thủ công" cho variant illustrated.
 * Tất cả là SVG nội tuyến, toạ độ tĩnh -> export-safe (html-to-image) và tất định
 * (không random/Date lúc render -> không hydration mismatch).
 * Phong cách: nét thanh, phẳng, vẽ tay hiện đại. KHÔNG nhũ/bóng/gradient kim loại.
 * ------------------------------------------------------------------------- */

/* ----------------------------- Lá (almond) ----------------------------- */
// Lá nằm ngang dài 24, hướng +x; dùng transform để đặt/xoay/scale.
function Leaf({
  x,
  y,
  rot,
  scale = 1,
  fill,
  stroke,
  vein = true,
}: {
  x: number;
  y: number;
  rot: number;
  scale?: number;
  fill?: string;
  stroke: string;
  vein?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <path
        d="M0 0 C8 -6 18 -6 24 0 C18 6 8 6 0 0 Z"
        fill={fill ?? "none"}
        stroke={stroke}
        strokeWidth={fill ? 0 : 1.4}
      />
      {vein && <path d="M2 0 H22" stroke={fill ? stroke : stroke} strokeWidth="1" opacity={fill ? 0.35 : 0.7} fill="none" />}
    </g>
  );
}

/* --------------------------- Cành lá (top-left) --------------------------- */
export function LeafBranch({
  ink,
  inkAlt,
  className = "",
}: {
  ink: string;
  inkAlt: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 130 170" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* thân cong */}
      <path d="M22 165 C8 120 26 74 72 30 C84 18 96 12 110 8" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
      {/* lá so le dọc thân */}
      <Leaf x={30} y={140} rot={-150} scale={0.95} fill={inkAlt} stroke={inkAlt} />
      <Leaf x={26} y={120} rot={150} scale={0.85} stroke={ink} />
      <Leaf x={34} y={104} rot={-138} scale={1} fill={ink} stroke={ink} />
      <Leaf x={40} y={86} rot={140} scale={0.8} stroke={ink} />
      <Leaf x={50} y={68} rot={-128} scale={1.05} fill={inkAlt} stroke={inkAlt} />
      <Leaf x={60} y={52} rot={132} scale={0.85} stroke={ink} />
      <Leaf x={74} y={36} rot={-118} scale={1} fill={ink} stroke={ink} />
      <Leaf x={90} y={24} rot={120} scale={0.8} stroke={ink} />
      <Leaf x={104} y={14} rot={-108} scale={0.95} fill={inkAlt} stroke={inkAlt} />
    </svg>
  );
}

/* --------------------------- Cành quả mọng --------------------------- */
export function BerrySprig({
  ink,
  berry,
  className = "",
}: {
  ink: string;
  berry: string;
  className?: string;
}) {
  const berries: [number, number, number][] = [
    [70, 30, 7],
    [92, 48, 8],
    [76, 64, 6.5],
    [100, 78, 7],
  ];
  return (
    <svg viewBox="0 0 130 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* thân chính + nhánh tới quả */}
      <path d="M18 140 C30 104 44 70 64 36 C70 26 78 18 88 12" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M50 70 L70 32 M62 52 L92 50 M58 62 L78 66 M70 64 L100 80" stroke={ink} strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
      {/* lá */}
      <Leaf x={40} y={96} rot={-150} scale={0.95} fill={ink} stroke={ink} />
      <Leaf x={34} y={78} rot={150} scale={0.8} stroke={ink} />
      {/* quả mọng */}
      {berries.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={berry} />
          <circle cx={cx - r * 0.32} cy={cy - r * 0.32} r={r * 0.22} fill="#ffffff" opacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

/* ----------------------- Dương xỉ (chỉ nét, mảnh) ----------------------- */
export function FernOutline({
  ink,
  className = "",
}: {
  ink: string;
  className?: string;
}) {
  // lá kép kiểu lông chim: thân cong + các lá chét ngắn 2 bên.
  const leaflets = [];
  for (let i = 0; i < 9; i++) {
    const t = i / 9;
    const px = 24 + t * 56;
    const py = 150 - t * 132;
    const len = 16 * (1 - t * 0.6);
    leaflets.push(
      <g key={i}>
        <line x1={px} y1={py} x2={px - len} y2={py - len * 0.5} stroke={ink} strokeWidth="1" strokeLinecap="round" />
        <line x1={px} y1={py} x2={px + len * 0.7} y2={py - len * 0.7} stroke={ink} strokeWidth="1" strokeLinecap="round" />
      </g>,
    );
  }
  return (
    <svg viewBox="0 0 110 160" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M24 152 C26 110 50 64 84 16" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
      {leaflets}
    </svg>
  );
}

/* ===== Hoạ tiết tech (chủ đề Kỹ sư phần mềm) — mạng lưới node + ánh sao ===== */

// Mạng lưới node (constellation/graph) — gợi AI · data · kết nối, nét thanh thoát.
const CONSTELLATION_NODES: [number, number, "dot" | "accent" | "ring" | "halo"][] = [
  [26, 30, "ring"],
  [54, 16, "dot"],
  [40, 56, "accent"],
  [80, 40, "halo"],
  [64, 78, "dot"],
  [106, 64, "ring"],
  [34, 96, "dot"],
  [92, 102, "accent"],
  [60, 116, "dot"],
  [116, 30, "dot"],
];
const CONSTELLATION_EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 4], [3, 9], [3, 5],
  [4, 6], [4, 7], [5, 7], [6, 8], [8, 7], [4, 8], [5, 9],
];

export function TechConstellation({
  ink,
  node,
  canvas,
  className = "",
}: {
  ink: string;
  node: string;
  canvas: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 140 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* cạnh nối */}
      <g stroke={ink} strokeWidth="1" opacity="0.38">
        {CONSTELLATION_EDGES.map(([a, b], i) => (
          <line
            key={i}
            x1={CONSTELLATION_NODES[a][0]}
            y1={CONSTELLATION_NODES[a][1]}
            x2={CONSTELLATION_NODES[b][0]}
            y2={CONSTELLATION_NODES[b][1]}
          />
        ))}
      </g>
      {/* node */}
      {CONSTELLATION_NODES.map(([x, y, type], i) => {
        if (type === "halo")
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="9" fill={node} opacity="0.14" />
              <circle cx={x} cy={y} r="3" fill={node} />
            </g>
          );
        if (type === "ring")
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill={canvas} stroke={node} strokeWidth="1.4" />
              <circle cx={x} cy={y} r="1.3" fill={node} />
            </g>
          );
        if (type === "accent")
          return <circle key={i} cx={x} cy={y} r="2.8" fill={node} />;
        return <circle key={i} cx={x} cy={y} r="2.1" fill={ink} />;
      })}
    </svg>
  );
}

// Ánh sao lấp lánh (sparkle 4 cánh) — rải nhẹ tạo cảm giác "digital".
function Sparkle({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M7 0 C7.7 4 10 6.3 14 7 C10 7.7 7.7 10 7 14 C6.3 10 4 7.7 0 7 C4 6.3 6.3 4 7 0 Z"
      fill={color}
    />
  );
}

export function TechSparkles({
  color,
  accent,
  className = "",
}: {
  color: string;
  accent: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 56 56" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <g opacity="0.9">
        <Sparkle x={6} y={10} s={1.1} color={accent} />
        <Sparkle x={34} y={4} s={0.7} color={color} />
        <Sparkle x={26} y={32} s={0.55} color={color} />
      </g>
      <circle cx={46} cy={34} r={2.1} fill={accent} opacity="0.8" />
      <circle cx={16} cy={46} r={1.6} fill={color} opacity="0.7" />
    </svg>
  );
}

/* --------------------- Mũ tốt nghiệp + cuộn bằng --------------------- */
export function GradCapDiploma({
  ink,
  ribbon,
  tassel,
  canvas,
  className = "",
}: {
  ink: string;
  ribbon: string;
  tassel: string;
  canvas: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 170 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      {/* gạch & chấm "tung mũ" */}
      <g stroke={ink} strokeWidth="2" strokeLinecap="round" opacity="0.75">
        <line x1="26" y1="20" x2="22" y2="10" />
        <line x1="40" y1="14" x2="38" y2="4" />
        <line x1="54" y1="16" x2="55" y2="6" />
      </g>

      {/* Cuộn bằng (đặt sau mũ, nghiêng) */}
      <g transform="rotate(-20 128 78)">
        <ellipse cx="106" cy="80" rx="4.5" ry="9" fill={canvas} stroke={ink} strokeWidth="2" />
        <rect x="106" y="71" width="44" height="18" rx="3" fill={canvas} stroke={ink} strokeWidth="2" />
        <ellipse cx="150" cy="80" rx="4.5" ry="9" fill={canvas} stroke={ink} strokeWidth="2" />
        <line x1="114" y1="76" x2="142" y2="76" stroke={ink} strokeWidth="1" opacity="0.5" />
        <line x1="114" y1="84" x2="142" y2="84" stroke={ink} strokeWidth="1" opacity="0.5" />
        {/* nơ */}
        <polygon points="128,80 116,73 116,87" fill={ribbon} />
        <polygon points="128,80 140,73 140,87" fill={ribbon} />
        <circle cx="128" cy="80" r="3.4" fill={ribbon} />
      </g>

      {/* Mũ cử nhân */}
      <path d="M44 56 C44 64 86 64 86 56 L86 70 C86 79 44 79 44 70 Z" fill={ink} opacity="0.78" />
      <polygon points="20,50 65,33 110,50 65,67" fill={ink} />
      {/* sheen nhẹ trên board */}
      <polygon points="20,50 65,33 65,45 26,52" fill="#ffffff" opacity="0.12" />
      {/* núm + tua */}
      <circle cx="65" cy="50" r="3.2" fill={tassel} />
      <path d="M65 50 C84 55 103 47 105 53 L108 80" stroke={tassel} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M103 79 q5 -3 10 0 l-1.4 9 q-3.6 2.2 -7.2 0 z" fill={tassel} />
      <g stroke={tassel} strokeWidth="1.4" strokeLinecap="round">
        <line x1="105" y1="88" x2="105" y2="93" />
        <line x1="108" y1="88" x2="108" y2="93" />
        <line x1="111" y1="88" x2="111" y2="93" />
      </g>
    </svg>
  );
}

/* ------------------------- Khối blob hữu cơ nền ------------------------- */
const BLOB_PATHS = [
  "M55 14 C99 0 156 12 180 52 C202 90 196 150 150 178 C108 203 38 196 14 142 C-6 96 8 30 55 14 Z",
  "M48 22 C92 4 150 16 176 60 C198 98 188 156 138 180 C92 202 30 188 12 134 C-4 86 6 38 48 22 Z",
  "M60 18 C104 6 158 22 178 64 C196 102 186 152 142 176 C100 198 40 190 18 140 C0 96 16 30 60 18 Z",
];

function Blob({
  variant = 0,
  fill,
  opacity = 1,
  className = "",
}: {
  variant?: number;
  fill: string;
  opacity?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <path d={BLOB_PATHS[variant % BLOB_PATHS.length]} fill={fill} opacity={opacity} />
    </svg>
  );
}

// Nền blob phủ góc thiệp + vài đường lượn mảnh. blobs[0..2] từ sáng -> đậm dần.
export function BlobField({
  blobs,
  ink,
}: {
  blobs: string[];
  ink: string;
}) {
  const b0 = blobs[0] ?? "#F7E3D6";
  const b1 = blobs[1] ?? b0;
  const b2 = blobs[2] ?? b1;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden>
      {/* góc trên phải — lớp */}
      <Blob variant={0} fill={b0} className="absolute -right-24 -top-28 h-72 w-72" />
      <Blob variant={1} fill={b1} opacity={0.85} className="absolute -right-10 -top-16 h-44 w-44" />
      {/* trên trái */}
      <Blob variant={2} fill={b1} opacity={0.8} className="absolute -left-24 -top-16 h-56 w-56" />
      {/* dưới trái — lớp */}
      <Blob variant={1} fill={b0} className="absolute -bottom-24 -left-24 h-72 w-72" />
      <Blob variant={2} fill={b2} opacity={0.85} className="absolute -bottom-12 -left-10 h-44 w-44" />
      {/* dưới phải */}
      <Blob variant={0} fill={b1} opacity={0.85} className="absolute -bottom-20 -right-20 h-64 w-64" />

      {/* đường lượn mảnh — chỉ ở mép trên, tránh đè chữ */}
      <svg className="absolute inset-x-0 top-0 h-32 w-full" preserveAspectRatio="none" viewBox="0 0 400 100" aria-hidden>
        <path d="M-10 60 C80 24 150 92 250 56 C330 28 380 64 410 48" stroke={ink} strokeWidth="1.1" fill="none" opacity="0.16" />
      </svg>
    </div>
  );
}

/* ----------------------- Chấm/nét rải trang trí ----------------------- */
export function DotScatter({
  color,
  className = "",
}: {
  color: string;
  className?: string;
}) {
  const dots: [number, number, number][] = [
    [10, 8, 2],
    [22, 4, 2],
    [16, 18, 1.6],
    [32, 12, 1.8],
    [6, 26, 1.6],
  ];
  return (
    <svg viewBox="0 0 44 32" className={className} aria-hidden>
      {dots.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={color} opacity="0.7" />
      ))}
    </svg>
  );
}
