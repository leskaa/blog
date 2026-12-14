import rss from "@astrojs/rss"
import type { APIRoute } from "astro"
import { experimental_AstroContainer as AstroContainer } from "astro/container"
import { render } from "astro:content"
import { getPosts, postPath } from "../posts"
import { siteMetadata, sitePath } from "../site.mjs"

export const GET: APIRoute = async ({ site }) => {
  const container = await AstroContainer.create()
  const posts = await getPosts()
  const items = await Promise.all(
    posts.map(async (post) => {
      const { Content } = await render(post)
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: postPath(post.id),
        content: await container.renderToString(Content),
      }
    })
  )

  return rss({
    title: siteMetadata.title,
    description: siteMetadata.description,
    site: new URL(sitePath(), site),
    items,
  })
}
