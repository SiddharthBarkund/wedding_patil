import { chromium } from "playwright-core";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto("http://127.0.0.1:5173", { waitUntil: "domcontentloaded" });
  await p.locator("h1").waitFor();
  await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync("screenshots", { recursive: true });
  let sections = p.locator(".invitation > section,.invitation > footer");
  for (let i = 0; i < (await sections.count()); i++) {
    await sections.nth(i).scrollIntoViewIfNeeded();
    await sections
      .nth(i)
      .screenshot({
        path: "screenshots/mobile-" + String(i + 1).padStart(2, "0") + ".jpg",
        type: "jpeg",
        quality: 80,
        timeout: 15000,
      });
  }
  for (const width of [320, 360, 390, 430, 768, 1440]) {
    await p.setViewportSize({ width, height: 850 });
    await p.evaluate(() => scrollTo(0, 0));
    if (
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)
    )
      throw Error("overflow " + width);
    await p.screenshot({ path: "screenshots/opening-" + width + ".jpg" });
  }
  await p.locator(".openAction button").click();
  await p.waitForFunction(() => window.scrollY > 100);
  await p.locator(".timeline summary").first().click();
  if (await p.locator("#gallery, .share, a[href='#gallery']").count()) throw Error("Removed section is visible");
  const scratch = p.locator(".scratch-surface");
  await scratch.scrollIntoViewIfNeeded();
  const box = await scratch.boundingBox();
  if (!box) throw Error("Scratch card is not visible");
  await p.mouse.move(box.x + 10, box.y + 35);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width - 10, box.y + 35);
  await p.mouse.up();
  await scratch.waitFor({ state: "visible" });
  await p.mouse.move(box.x + 10, box.y + 145);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width - 10, box.y + 145);
  await p.mouse.up();
  await scratch.waitFor({ state: "detached" });
  await p.getByText("आमच्या मामाच्या लग्नाला यायचं हंऽऽऽ! ❤️").waitFor();
  await p.goto("http://127.0.0.1:5173/admin", {
    waitUntil: "domcontentloaded",
  });
  await p.locator("[type=password]").waitFor();
  if (errors.length) throw Error(errors.join("\n"));
  console.log(
    "Checked phone invitation sections, six widths, opening, timeline, scratch card and admin entry.",
  );
} finally {
  await b.close();
}


