import Link from 'next/link'
import PostDate from './PostDate'
import { fetchSharedBlockServer, readSharedFields } from '../lib/vunora'

export default async function Stories({ posts }) {
  const sb = await fetchSharedBlockServer('83c31a25c5fbfb70')
  const f = readSharedFields(sb.data)
  if (!posts.length) return <p>{f.para_1 ?? 'Our next field note is in the works.'}</p>
  return (
    <div className="stories">
      {posts.map(post => (
        <article key={post.slug}>
          <Link className="story" href={`/blog/${post.slug}`}>
            <div className="print">
              <img src={post.coverImage || '/lake.svg'} alt={post.coverAlt || ''} />
            </div>
            <PostDate date={post.date} />
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </Link>
        </article>
      ))}
    </div>
  )
}
