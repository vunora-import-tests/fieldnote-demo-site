import Link from 'next/link'
import Stories from '../components/Stories'
import { getAllPosts } from '../lib/posts'

export default function Home() {
  const posts = getAllPosts().slice(0, 2)
  return (
    <>
      <section className="hero">
        <img className="landscape" src="/lake.svg" alt="The setting sun reflected in a mountain lake beyond a stand of fir trees" />
        <div className="wrap">
          <div className="lead">
            <h1>Take the long way home.</h1>
            <p>Field sketches and stories from the mountains, forests and tide pools of the Pacific Northwest.</p>
            <Link className="button" href="/blog">Open the journal</Link>
          </div>
        </div>
      </section>
      <section className="wrap latest">
        <div className="section-head">
          <h2>Recent stories</h2>
          <Link className="arrow" href="/blog">All stories</Link>
        </div>
        <Stories posts={posts} />
      </section>
    </>
  )
}
