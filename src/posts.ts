import { getCollection } from "astro:content"

export async function getPosts() {
  return (await getCollection("posts")).sort(
    (a, b) =>
      b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id)
  )
}

export const postPath = (id: string) => `/${id}/`

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
})
export const formatDate = (date: Date) => dateFormat.format(date)
