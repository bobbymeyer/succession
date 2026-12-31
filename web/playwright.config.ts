import { defineConfig, devices } from "@playwright/test";

// Since Playwright 1.57, Chromium service-worker requests go through
// Playwright's own network layer, and with the context set offline the page's
// scripts fail to load even though public/sw.js has them cached, which a real
// browser serves. Opting out keeps tests/offline.spec.ts testing the browser.
process.env.PLAYWRIGHT_DISABLE_SERVICE_WORKER_NETWORK = "1";

// Runs against the production build, served the way GitHub Pages will serve
// it. `npm run build` first.
export default defineConfig({
  testDir: "tests",
  timeout: 180_000,
  use: { baseURL: "http://127.0.0.1:4173/", browserName: "chromium" },
  // The whole suite on a desktop, and again as two phones. Only Chromium is
  // installed where this runs, so the iPhone is Chromium wearing an iPhone 13's
  // screen, user agent and touch -- its layout and input, not Safari's engine.
  projects: [
    { name: "desktop" },
    { name: "iphone", use: { ...devices["iPhone 13"], browserName: "chromium" } },
    { name: "pixel", use: { ...devices["Pixel 7"], browserName: "chromium" } },
  ],
  webServer: [
    {
      command: "npx vite preview --port 4173 --strictPort --host 127.0.0.1",
      url: "http://127.0.0.1:4173/",
      reuseExistingServer: !process.env.CI,
    },
    {
      // Somebody else's site, for tests/embed.spec.ts: another origin
      // (localhost, not 127.0.0.1) serving whatever page the test writes.
      command: "node -e \"require('fs').mkdirSync('.embed-parent',{recursive:true})\" && python3 -m http.server 4174 --bind 127.0.0.1 --directory .embed-parent",
      url: "http://127.0.0.1:4174/",
      reuseExistingServer: !process.env.CI,
    },
    {
      // The site under /succession behind a proxy, for tests/proxy.spec.ts.
      command: "node tests/prefix-server.mjs",
      url: "http://127.0.0.1:4175/succession/",
      reuseExistingServer: !process.env.CI,
    },
  ],
});
