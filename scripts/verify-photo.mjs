import { chromium } from "playwright";
const SHOT = "/tmp/tn-shots";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 1400 } });
const errors = [];
page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Kỹ sư phần mềm" }).first().click();
await page.waitForTimeout(500);

// Upload ảnh
await page.setInputFiles('input[type="file"]', "/tmp/test-photo.png");
await page.waitForTimeout(800);

async function pick(style, file) {
  await page.getByRole("button", { name: style, exact: true }).first().click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${SHOT}/${file}` });
  console.log("captured", file);
}

await pick("Ảnh tròn", "p-circle.png");
await pick("Khung vòm", "p-arch.png");
await pick("Polaroid", "p-polaroid.png");
await pick("Ảnh phủ đầu", "p-hero.png");

console.log("ERRORS:", errors.length, errors.join("; "));
await browser.close();
