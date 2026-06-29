import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

// Đợi font web tải xong để ảnh export không bị mất dấu / sai font.
async function waitForFonts() {
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      // bỏ qua nếu trình duyệt không hỗ trợ
    }
  }
}

interface RenderOptions {
  pixelRatio?: number;
}

async function renderToPng(
  node: HTMLElement,
  { pixelRatio = 3 }: RenderOptions = {},
): Promise<string> {
  await waitForFonts();
  // Chụp 2 lần: lần đầu để trình duyệt nạp font/ảnh vào cache, lần sau cho kết quả ổn định.
  await toPng(node, { pixelRatio, cacheBust: true });
  return toPng(node, { pixelRatio, cacheBust: true });
}

function triggerDownload(dataUrl: string, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function exportToPng(node: HTMLElement, filename: string) {
  const dataUrl = await renderToPng(node, { pixelRatio: 3 });
  triggerDownload(dataUrl, `${filename}.png`);
}

export async function exportToPdf(node: HTMLElement, filename: string) {
  const dataUrl = await renderToPng(node, { pixelRatio: 3 });

  const { width, height } = node.getBoundingClientRect();
  const orientation = width >= height ? "landscape" : "portrait";

  const pdf = new jsPDF({
    orientation,
    unit: "px",
    format: [width, height],
  });

  pdf.addImage(dataUrl, "PNG", 0, 0, width, height);
  pdf.save(`${filename}.pdf`);
}

export function slugifyFilename(name: string): string {
  const base = name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return base || "thiep-moi-tot-nghiep";
}
