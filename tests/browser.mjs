// Run after npm run build. This checks the actual static demo and release file.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const errors = [];
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
const local = (name) => pathToFileURL(resolve(name)).href;
const site = process.env.GLASSIFY_SITE || local("index.html");
const offline = local("dist/Glassify.html");
function inspect(p) {
  p.on("pageerror", (err) => errors.push(err.message));
  p.setDefaultTimeout(12000);
}
try {
  const page = await browser.newPage({
    viewport: { width: 1320, height: 940 },
    locale: "en-US",
  });
  inspect(page);
  const demoRequests = [];
  page.on("request", (request) => {
    if (
      request.isNavigationRequest() &&
      request.url().includes("/examples/index.html")
    )
      demoRequests.push(request.url());
  });
  if (process.env.GLASSIFY_SITE) page.setDefaultTimeout(60000);
  await page.goto(site, { waitUntil: "domcontentloaded" });
  const scene = page.frameLocator("iframe");
  await scene.locator(".caption[data-glass-ready]").waitFor();
  assert.equal(demoRequests.length, 1);
  assert.match(demoRequests[0], /[?]lang=en$/);
  await scene.getByRole("radio", { name: "Day" }).click();
  await scene.locator("[data-time=day][aria-checked=true]").waitFor();
  await page.keyboard.press("ArrowRight");
  assert.equal(await scene.locator("#name").textContent(), "Northern Lights");
  await scene.getByRole("switch").click();
  await scene.locator("canvas").first().waitFor({ state: "detached" });
  assert.equal(await scene.locator("#times [aria-checked=true]").count(), 1);
  await scene.getByRole("switch").click();
  await scene.locator(".caption[data-glass-ready]").waitFor();
  await page.locator('a[href="#html"]').click();
  await page.locator("[data-mode=html][aria-pressed=true]").waitFor();
  assert(
    (await page.locator("#snippet").textContent()).includes(
      'data-glassify="button"',
    ),
  );
  await page.locator("[data-mode=react]").click();
  assert((await page.locator("#snippet").textContent()).includes("GlassCard"));
  const all = await page.locator("#options button").allTextContents();
  assert.equal(new Set(all).size, 21);
  execFileSync(process.execPath, [
    "skills/glassify/scripts/add-react.mjs",
    "output/smoke-ui",
    ...all,
    "--dry-run",
  ]);
  const item = page.getByRole("button", { name: "GlassCard", exact: true });
  await item.click();
  assert.match(await page.locator("#command").textContent(), /GlassCard/);
  await item.click();
  assert.doesNotMatch(
    await page.locator("#command").textContent(),
    /GlassCard/,
  );
  for (const width of [320, 390, 820, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
  }
  await page.locator("#lang").click();
  await page.locator("html[lang=zh-CN]").waitFor();
  await scene.getByText("桃色晨光").waitFor();
  assert.equal(demoRequests.length, 2);
  const single = await browser.newPage({ locale: "en-US" });
  inspect(single);
  const external = [];
  single.on("request", (req) => {
    if (/^https?:/.test(req.url())) external.push(req.url());
  });
  await single.context().setOffline(true);
  await single.goto(offline);
  await single.locator(".caption[data-glass-ready]").waitFor();
  await single.locator("#next").click();
  assert.equal(await single.locator("#name").textContent(), "Glacier Blue");
  await single.waitForFunction(
    () => document.querySelector("#landscape").naturalWidth === 1800,
  );
  assert(
    (await single.locator("#download").getAttribute("href")).startsWith(
      "data:image/webp;base64,",
    ),
  );
  await single.emulateMedia({ reducedMotion: "reduce" });
  await single.locator("canvas").first().waitFor({ state: "detached" });
  await single.locator("#next").click();
  assert.equal(await single.locator("#name").textContent(), "Northern Lights");
  assert.deepEqual(external, []);
  assert.deepEqual(errors, []);
  console.log(
    "Passed: glass controls, keyboard, 21 component choices, localization, small screens, standalone HTML and reduced motion.",
  );
} finally {
  await browser.close();
}
