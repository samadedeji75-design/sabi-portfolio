// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  redirects: { "/work/project-04": "/work/project-01" },
  site: "https://sabi-portfolio.samadedeji75.workers.dev",
  output: "static",
  integrations: [sitemap()],
});
