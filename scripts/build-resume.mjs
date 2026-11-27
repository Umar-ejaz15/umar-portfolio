// Builds public/resume/Umer-Ejaz-Resume.pdf from resume/resume.html and checks it is one page.
// Usage: npm run resume   (needs: npm i -D playwright && npx playwright install chromium)
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { mkdirSync, readFileSync } from "node:fs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = resolve(root, "resume/resume.html");
const out = resolve(root, "public/resume/Umer-Ejaz-Resume.pdf");
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(src).href);
await page.pdf({ path: out, format: "Letter", printBackground: true, preferCSSPageSize: true });
await browser.close();

const pages = (readFileSync(out, "latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log(`Wrote ${out} (${pages} page${pages === 1 ? "" : "s"})`);
if (pages !== 1) {
  console.error("Resume is longer than one page. Trim resume/resume.html.");
  process.exit(1);
}
