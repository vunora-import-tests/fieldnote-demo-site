import Stories from '../../components/Stories'
import { getAllPosts } from '../../lib/posts'
import { fetchPage, readFields, VunoraSections } from '../../lib/vunora'

export const metadata = {
  title: 'The journal',
  description: 'Read illustrated field notes on the Pacific Northwest, from the Olympic coast to the foothills of the Cascades.',
}

export default async function Journal() {
  const { data: cmsPage } = await fetchPage('blog')
  const f = readFields(cmsPage)
  const posts = getAllPosts()
  const sections = {
    section: (f) => (
      /* vunora-anchor: section[0]/h1[0] */
      <h1>{f.heading_1 ?? 'The journal'}</h1>
    ),
    section_2: (f) => (
      /* vunora-anchor: section[0]/p[0] */
      <p>{f.para_1 ?? 'Short reads from long walks.'}</p>
    ),
    stories: (f) => (
      /* vunora-anchor: section[0]/stories[0] */
      <Stories posts={posts} />
    ),
  }
  return (
    <section className="wrap journal">
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2', 'stories']} />
    </section>
  )
}
