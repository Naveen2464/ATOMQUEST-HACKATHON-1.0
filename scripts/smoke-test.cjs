const { chromium } = require("playwright");
const { pathToFileURL } = require("url");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  const messages = [];

  page.on("console", (msg) => messages.push(`${msg.type()}: ${msg.text()}`));
  page.on("pageerror", (err) => messages.push(`pageerror: ${err.message}`));

  await page.goto(pathToFileURL(path.resolve("index.html")).href);
  await page.evaluate(() => {
    localStorage.clear();
    location.reload();
  });
  await page.waitForLoadState("domcontentloaded");
  await page.waitForSelector(".page-title");

  const initial = await page.evaluate(() => ({
    title: document.title,
    pageTitle: document.querySelector(".page-title")?.textContent,
    metrics: [...document.querySelectorAll(".metric-value")].map((el) => el.textContent),
    overflow: document.documentElement.scrollWidth > window.innerWidth
  }));

  await page.click('[data-action="set-role"][data-role="manager"]');
  await page.waitForSelector("text=L1 Approval Queue");
  await page.click('[data-action="approve-sheet"][data-employee-id="EMP-102"]');
  await page.waitForTimeout(150);

  await page.click('[data-action="set-role"][data-role="employee"]');
  await page.waitForSelector("#quarterly-checkin");
  const afterApproval = await page.evaluate(() => ({
    status: document.querySelector(".status-pill")?.textContent,
    checkinRows: document.querySelectorAll(".checkin-row").length,
    overflow: document.documentElement.scrollWidth > window.innerWidth
  }));

  await page.click('[data-action="set-role"][data-role="admin"]');
  await page.waitForSelector("text=Goal Governance Command Center");
  await page.click('[data-action="set-admin-view"][data-view="analytics"]');
  await page.waitForSelector("text=QoQ Achievement Trend");
  await page.waitForTimeout(2800);
  const admin = await page.evaluate(() => ({
    analyticsPanels: document.querySelectorAll(".analytics-grid .panel").length,
    overflow: document.documentElement.scrollWidth > window.innerWidth
  }));

  await page.screenshot({ path: "artifacts/goalpilot-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 390, height: 900 });
  await page.waitForTimeout(200);

  const mobile = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth,
    title: document.querySelector(".page-title")?.textContent,
    panels: document.querySelectorAll(".panel").length
  }));

  await page.screenshot({ path: "artifacts/goalpilot-mobile.png", fullPage: true });
  await browser.close();

  console.log(JSON.stringify({ initial, afterApproval, admin, mobile, messages }, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
