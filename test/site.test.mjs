import assert from "node:assert/strict"
import { readFileSync, statSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"
import { siteMetadata } from "../src/site.mjs"

const publicDir = fileURLToPath(new URL("../dist/", import.meta.url))
const siteUrl = new URL(process.env.SITE_URL ?? "http://localhost:4321")
const basePath = siteUrl.pathname.replace(/\/?$/, "/")
const postPath = "1-30-2020/"
const postTitle = "Hosting Side Projects for Free"
const postDescription =
  "Students should not be limited by the costs of cloud hosting when determining what projects they want to build. Here are some ways to host your next side project without paying for anything."

const read = (file) => readFileSync(path.join(publicDir, file), "utf8")

function tags(html, tag) {
  return Array.from(
    html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi")),
    ([text]) =>
      Object.fromEntries(
        Array.from(text.matchAll(/([\w:-]+)="([^"]*)"/g), ([, key, value]) => [
          key.toLowerCase(),
          value,
        ])
      )
  )
}

for (const [file, title, description] of [
  ["index.html", "All posts", siteMetadata.description],
  ["404.html", "404: Not Found", siteMetadata.description],
  [`${postPath}index.html`, postTitle, postDescription],
]) {
  test(`${file} exposes page and social metadata in HTML`, () => {
    const html = read(file)
    const [, head] = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/)
    assert.equal(tags(html, "html")[0].lang, "en")
    assert.deepEqual(
      Array.from(
        head.matchAll(/<title\b[^>]*>([^<]*)<\/title>/g),
        (match) => match[1]
      ),
      [`${title} | ${siteMetadata.title}`]
    )

    const meta = tags(head, "meta")
    for (const [attribute, key, value] of [
      ["name", "description", description],
      ["property", "og:title", title],
      ["property", "og:description", description],
      ["property", "og:type", "website"],
      ["name", "twitter:card", "summary"],
      ["name", "twitter:creator", siteMetadata.author],
      ["name", "twitter:title", title],
      ["name", "twitter:description", description],
    ]) {
      assert.deepEqual(
        meta
          .filter((tag) => tag[attribute] === key)
          .map((tag) => tag.content.replace(/\s+/g, " ")),
        [value],
        key
      )
    }
  })
}

test("the home page advertises an RSS feed with an absolute post permalink", () => {
  const feed = tags(read("index.html"), "link").find(
    (tag) => tag.rel === "alternate" && tag.type === "application/rss+xml"
  )
  assert.equal(feed?.href, `${basePath}rss.xml`)
  assert.ok(
    tags(read("index.html"), "a").some(
      (tag) => tag.href === `${basePath}${postPath}`
    )
  )
  assert.ok(
    tags(read(`${postPath}index.html`), "a").some(
      (tag) => tag.href === basePath
    )
  )
  const rss = read("rss.xml")
  const item = rss
    .match(/<item>[\s\S]*?<\/item>/g)
    ?.find((entry) => entry.includes(postTitle))
  assert.ok(item, "RSS contains the published post")
  const permalink = new URL(`${basePath}${postPath}`, siteUrl).href
  assert.ok(item.includes(`<link>${permalink}</link>`), "RSS item link")
  assert.ok(item.includes(`>${permalink}</guid>`), "RSS item GUID")
  assert.match(item, /<content:encoded>[\s\S]*?A critical part of your resume/)
})

test("portrait variants are published and the post retains its Markdown image", () => {
  const images = tags(read("index.html"), "img")
  const portrait = images.find(
    (image) => image.alt === siteMetadata.author && image.src
  )
  assert.ok(portrait, "the portrait renders even without JavaScript")
  const sources = portrait.srcset
    .split(",")
    .map((variant) => variant.trim().split(/\s+/)[0])
  assert.ok(
    sources.some((src) => src !== portrait.src),
    "the portrait has an alternate source for higher-density screens"
  )
  for (const src of new Set([portrait.src, ...sources])) {
    assert.ok(src.startsWith(basePath), src)
    assert.ok(
      statSync(path.join(publicDir, src.slice(basePath.length))).size > 0,
      src
    )
  }

  const markdownImage = tags(read(`${postPath}index.html`), "img").find(
    (image) => image.alt === "AWS Lambda"
  )
  assert.match(markdownImage?.src, /^https:\/\/d1\.awsstatic\.com\/.*\.png$/)
})
