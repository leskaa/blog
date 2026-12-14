import { defineConfig } from "astro/config"

export default defineConfig({
  site: process.env.SITE_URL ?? "http://localhost:4321",
  publicDir: "./static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
})
