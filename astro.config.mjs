// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://sabi-portfolio.samadedeji75.workers.dev",
  output: "static",
  integrations: [sitemap()],
});
