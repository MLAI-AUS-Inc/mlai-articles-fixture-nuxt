interface Post {
  slug: string
  title: string
  seoTitle: string
  description: string
  date: string
  updated: string
  topics: string[]
  author: { name: string; role: string; bio: string; link: string; picture: string }
  cover: { url: string; alt: string; caption: string; width: number; height: number } | null
}

const metadata = import.meta.glob<Post>('./posts/*/post.json', { eager: true, import: 'default' })
export const posts = Object.values(metadata).sort((a, b) => b.date.localeCompare(a.date))

export function formatDate(day: string) {
  return new Date(day).toLocaleDateString('en-AU', { dateStyle: 'long', timeZone: 'UTC' })
}
