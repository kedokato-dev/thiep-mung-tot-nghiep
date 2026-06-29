import {
  Be_Vietnam_Pro,
  Noto_Sans,
  Playfair_Display,
  Lora,
  Cormorant,
  Quicksand,
  Dancing_Script,
  JetBrains_Mono,
} from "next/font/google";
import type { FontOption } from "./types";

// Tất cả font đều bật subset "vietnamese" để hiển thị đầy đủ dấu tiếng Việt.

export const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const notoSans = Noto_Sans({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap",
});

export const playfair = Playfair_Display({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const lora = Lora({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

export const cormorant = Cormorant({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const quicksand = Quicksand({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const dancingScript = Dancing_Script({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

// JetBrains Mono không có subset tiếng Việt → chỉ dùng cho token ASCII (// const {}…)
// trong thiệp kiểu "code". Nội dung có dấu tiếng Việt vẫn dùng font khác.
export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Gộp tất cả biến font để gắn lên <body>.
export const fontVariables = [
  beVietnamPro.variable,
  notoSans.variable,
  playfair.variable,
  lora.variable,
  cormorant.variable,
  quicksand.variable,
  dancingScript.variable,
  jetbrainsMono.variable,
].join(" ");

// Biến CSS của font mono (dùng cho các token code).
export const MONO_FONT = "var(--font-jetbrains)";

// Danh sách font người dùng có thể chọn cho thiệp.
export const FONT_OPTIONS: FontOption[] = [
  {
    id: "be-vietnam",
    label: "Be Vietnam Pro",
    cssVar: "var(--font-be-vietnam)",
    category: "sans",
  },
  {
    id: "playfair",
    label: "Playfair Display",
    cssVar: "var(--font-playfair)",
    category: "serif",
  },
  {
    id: "cormorant",
    label: "Cormorant",
    cssVar: "var(--font-cormorant)",
    category: "serif",
  },
  {
    id: "lora",
    label: "Lora",
    cssVar: "var(--font-lora)",
    category: "serif",
  },
  {
    id: "quicksand",
    label: "Quicksand",
    cssVar: "var(--font-quicksand)",
    category: "sans",
  },
  {
    id: "dancing",
    label: "Dancing Script",
    cssVar: "var(--font-dancing)",
    category: "script",
  },
  {
    id: "jetbrains",
    label: "JetBrains Mono",
    cssVar: "var(--font-jetbrains)",
    category: "mono",
  },
];

export function getFontById(id: string): FontOption {
  return FONT_OPTIONS.find((f) => f.id === id) ?? FONT_OPTIONS[0];
}
