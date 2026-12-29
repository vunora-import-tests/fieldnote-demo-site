import Link from 'next/link'
import PostDate from './PostDate'

export default function Stories({ posts }) {
  if (!posts.length) return <p>Our next field note is in the works.</p>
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
