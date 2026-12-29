import Stories from '../../components/Stories'
import { getAllPosts } from '../../lib/posts'

export const metadata = {
  title: 'The journal',
  description: 'Read illustrated field notes on the Pacific Northwest, from the Olympic coast to the foothills of the Cascades.',
}

export default function Journal() {
  const posts = getAllPosts()
  return (
    <section className="wrap journal">
      <h1>The journal</h1>
      <p>Short reads from long walks.</p>
      <Stories posts={posts} />
    </section>
  )
}
