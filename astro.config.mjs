// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// TODO (Phase 9): replace https://example.pages.dev with the real domain.
export default defineConfig({
  site: "https://example.pages.dev",
  output: "static",
  integrations: [sitemap()],
});
