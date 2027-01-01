import Link from 'next/link'
import Stories from '../components/Stories'
import { getAllPosts } from '../lib/posts'
import { fetchPage, readFields, VunoraSections } from '../lib/vunora'

export default async function Home() {
  const { data: cmsPage } = await fetchPage('home')
  const f = readFields(cmsPage)
  const posts = getAllPosts().slice(0, 2)
  const sections = {
    section: (f) => (
      /* vunora-anchor: fragment[0]/section[0] */
      <section className="hero">
        <img className="landscape" src={f.image_src_1 ?? '/lake.svg'} alt={f.image_alt_1 ?? 'The setting sun reflected in a mountain lake beyond a stand of fir trees'} />
        <div className="wrap">
          <div className="lead">
            <h1>{f.heading_1 ?? 'Take the long way home.'}</h1>
            <p>{f.para_1 ?? 'Field sketches and stories from the mountains, forests and tide pools of the Pacific Northwest.'}</p>
            <Link className="button" href="/blog">{f.text_1 ?? 'Open the journal'}</Link>
          </div>
        </div>
      </section>
    ),
    section_2: (f) => (
      /* vunora-anchor: fragment[0]/section[1] */
      <section className="wrap latest">
        <div className="section-head">
          <h2>{f.heading_2 ?? 'Recent stories'}</h2>
          <Link className="arrow" href="/blog">{f.text_2 ?? 'All stories'}</Link>
        </div>
        <Stories posts={posts} />
      </section>
    ),
  }
  return (
    <>
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2']} />
    </>
  )
}
