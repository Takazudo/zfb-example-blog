import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "zfb-example-blog",
    compatibilityDate: "2024-12-01",
    workersDev: true,
    previewUrls: true,
    assets: { notFoundHandling: "404-page" },
    // Keep the old host live until the new domain is verified.
    domains: ["zfb-example-blog.zudolab.dev", "zfb-example-blog.takazudomodular.com"],
  },
});
