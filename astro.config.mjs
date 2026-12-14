import { defineConfig } from "astro/config"

const url = new URL(process.env.SITE_URL ?? "http://localhost:4321")

export default defineConfig({
  site: url.origin,
  base: url.pathname,
  publicDir: "./static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
})
