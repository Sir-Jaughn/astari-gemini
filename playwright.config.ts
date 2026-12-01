import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: false,
  use: {
    baseURL: "http://127.0.0.1:5500",
    viewport: { width: 1440, height: 1000 },
  },
  webServer: {
    command: "node dev-server.cjs",
    url: "http://127.0.0.1:5500",
    reuseExistingServer: false,
  },
});
