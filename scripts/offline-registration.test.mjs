import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { chromium } from "@playwright/test";
import { dev, preview } from "astro";
import { offlinePolicy } from "../site.config.mjs";

const serverOptions = { server: { host: "127.0.0.1", port: 0 }, logLevel: "error" };

for (const mode of ["dev", "preview"]) {
  test(`offline registration on the Astro ${mode} server`, async (t) => {
    const server = mode === "dev" ? await dev(serverOptions) : await preview(serverOptions);
    t.after(() => server.stop());
    const port = mode === "dev" ? server.address.port : server.port;
    const origin = `http://127.0.0.1:${port}`;
    const browser = await chromium.launch();
    try {
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto(origin);
      await page.waitForSelector("html[data-search-hydrated='1']");
      if (mode === "dev") {
        // Let the startup registration's idle callback run if one was scheduled.
        await page.evaluate(() => new Promise((done) => requestIdleCallback(done)));
        assert.equal(await page.locator("html").getAttribute("data-offline-registration"), null);
        assert.equal(
          await page.evaluate(
            async () => (await navigator.serviceWorker.getRegistrations()).length,
          ),
          0,
        );
        return;
      }
      await page.waitForFunction(
        () => document.documentElement.dataset.offlineLifecycle === "active",
      );
      await page.reload();
      assert.equal(
        await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL),
        origin + "/" + offlinePolicy.workerFile,
      );
      await context.setOffline(true);
      const response = await page.goto(origin + "/posts/");
      assert.equal(response.status(), 200);
      assert.equal(response.fromServiceWorker(), true);
      assert.deepEqual(
        await response.body(),
        await readFile(new URL("../dist/posts/index.html", import.meta.url)),
      );
      await context.setOffline(false);
      assert.equal((await page.goto(origin + "/")).status(), 200);
    } finally {
      await browser.close();
    }
  });
}
