import Link from 'next/link'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getPostSlugs, getPost } from '../../../lib/posts'
import PostDate from '../../../components/PostDate'
import { fetchSharedBlockServer, readSharedFields } from '../../../lib/vunora'

export const dynamicParams = false

export function generateStaticParams() {
  return getPostSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  if (!getPostSlugs().includes(slug)) notFound()
  const post = getPost(slug)
  return { title: post.title, description: post.excerpt }
}

export default async function Article({ params }) {
  const sb = await fetchSharedBlockServer('c7a6e3c9b3b51454')
  const f = readSharedFields(sb.data)
  const { slug } = await params
  if (!getPostSlugs().includes(slug)) notFound()
  const post = getPost(slug)
  return (
    <article className="wrap article">
      <header>
        <div className="story-meta">
          <PostDate date={post.date} />
          {Array.isArray(post.tags) && post.tags.length > 0 && (
            <ul aria-label={f.ul_aria_label_1 ?? 'Tags'}>
              {post.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          )}
        </div>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>
      </header>
      {post.coverImage && <img className="cover" src={post.coverImage} alt={post.coverAlt || ''} />}
      <div className="essay">
        <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>{post.content}</ReactMarkdown>
        <Link href="/blog" className="arrow">{f.text_1 ?? 'More from the journal'}</Link>
      </div>
    </article>
  )
}
