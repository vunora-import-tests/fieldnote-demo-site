import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const postsDirectory = path.join(process.cwd(), 'content', 'posts')

export function getPostSlugs() {
  return fs.readdirSync(postsDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => name.replace(/\.md$/, ''))
}

export function getPost(slug) {
  const file = path.join(postsDirectory, `${slug}.md`)
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  return { ...data, coverImage: data.coverImage?.src, coverAlt: data.coverImage?.alt, slug, content }
}

export function getAllPosts() {
  return getPostSlugs().map(slug => getPost(slug))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}
