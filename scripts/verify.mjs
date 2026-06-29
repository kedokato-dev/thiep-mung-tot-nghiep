import { chromium } from "playwright";

const SHOT = "/tmp/tn-shots";
import { mkdirSync } from "node:fs";
mkdirSync(SHOT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 1400 } });

const errors = [];
page.on("console", async (m) => {
  if (m.type() !== "error" && m.type() !== "warning") return;
  try {
    const parts = await Promise.all(m.args().map((a) => a.jsonValue().catch(() => "")));
    errors.push("CONSOLE: " + m.text() + "\n  ARGS: " + JSON.stringify(parts));
  } catch {
    errors.push("CONSOLE: " + m.text());
  }
});
page.on("pageerror", (e) => errors.push("PAGEERROR: " + (e.stack || e.message)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);
await page.screenshot({ path: `${SHOT}/01-default.png` });

// Chọn nhóm "Kỹ sư phần mềm"
try {
  await page.getByRole("button", { name: "Kỹ sư phần mềm" }).first().click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${SHOT}/02-engineer.png` });
} catch (e) {
  errors.push("CLICK engineer fail: " + e.message);
}

console.log("=== ERRORS (" + errors.length + ") ===");
for (const e of errors) console.log(e + "\n----");

await browser.close();
