import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "zfb-example-blog",
    compatibilityDate: "2024-12-01",
    workersDev: true,
    previewUrls: true,
    assets: { notFoundHandling: "404-page" },
    // Domains are managed in the Cloudflare dashboard, not by this deploy token.
  },
});
