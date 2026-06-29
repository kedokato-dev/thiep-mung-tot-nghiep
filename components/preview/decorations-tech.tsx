import type { SVGProps } from "react";

/* Mascot Android — đầu robot Android (mảng Mobile). Mắt khoét bằng fillRule evenodd. */
export function AndroidIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill={color} xmlns="http://www.w3.org/2000/svg" {...props}>
      <line x1="28" y1="22" x2="23" y2="13" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1="52" y1="22" x2="57" y2="13" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path
        fillRule="evenodd"
        d="M18 40 a22 22 0 0 1 44 0 V60 a3 3 0 0 1 -3 3 H21 a3 3 0 0 1 -3 -3 Z
           M28.4 34 a2.6 2.6 0 1 0 5.2 0 a2.6 2.6 0 1 0 -5.2 0
           M46.4 34 a2.6 2.6 0 1 0 5.2 0 a2.6 2.6 0 1 0 -5.2 0"
      />
    </svg>
  );
}

/* Mạng nơ-ron AI — các node nối với nhau. */
export function AiNetIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  const l1 = [24, 40, 56];
  const l2 = [18, 40, 62];
  const l3 = [32, 48];
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <g stroke={color} strokeWidth="1.4" opacity="0.55">
        {l1.map((y1, i) =>
          l2.map((y2, j) => <line key={`a${i}${j}`} x1="16" y1={y1} x2="40" y2={y2} />),
        )}
        {l2.map((y1, i) =>
          l3.map((y2, j) => <line key={`b${i}${j}`} x1="40" y1={y1} x2="64" y2={y2} />),
        )}
      </g>
      <g fill={color}>
        {l1.map((y, i) => <circle key={`n1${i}`} cx="16" cy={y} r="3.6" />)}
        {l2.map((y, i) => <circle key={`n2${i}`} cx="40" cy={y} r="3.6" />)}
        {l3.map((y, i) => <circle key={`n3${i}`} cx="64" cy={y} r="3.6" />)}
      </g>
    </svg>
  );
}

/* Mạch điện — chip ở giữa, trace toả ra các node. */
export function CircuitIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="30" y="30" width="20" height="20" rx="3" />
      <path d="M40 30V18M40 50v12M30 40H18M50 40h12M33 30l-8-8M47 50l8 8" />
      <g fill={color} stroke="none">
        <circle cx="40" cy="16" r="2.6" />
        <circle cx="40" cy="64" r="2.6" />
        <circle cx="16" cy="40" r="2.6" />
        <circle cx="64" cy="40" r="2.6" />
        <circle cx="24" cy="21" r="2.4" />
        <circle cx="56" cy="59" r="2.4" />
      </g>
    </svg>
  );
}

/* Robot — đầu robot vuông bo góc, ăng-ten, mắt & miệng. */
export function RobotIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill={color} xmlns="http://www.w3.org/2000/svg" {...props}>
      <line x1="40" y1="22" x2="40" y2="13" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="11" r="3" />
      <path
        fillRule="evenodd"
        d="M16 30 a6 6 0 0 1 6 -6 H58 a6 6 0 0 1 6 6 V56 a6 6 0 0 1 -6 6 H22 a6 6 0 0 1 -6 -6 Z
           M28 40 a3.4 3.4 0 1 0 6.8 0 a3.4 3.4 0 1 0 -6.8 0
           M45.2 40 a3.4 3.4 0 1 0 6.8 0 a3.4 3.4 0 1 0 -6.8 0"
      />
      <rect x="31" y="50" width="18" height="3" rx="1.5" />
    </svg>
  );
}

/* Điện thoại di động — dùng trong dải hoạ tiết. */
export function MobileIcon({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 80 80" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="26" y="12" width="28" height="56" rx="6" />
      <line x1="36" y1="60" x2="44" y2="60" />
    </svg>
  );
}

/* Góc khung kiểu tech — bracket + node, thay cho filigree hoa văn. */
export function CornerBracket({ color = "currentColor", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4 18 V8 a4 4 0 0 1 4 -4 H18" />
      <circle cx="7" cy="7" r="2" fill={color} stroke="none" />
    </svg>
  );
}
