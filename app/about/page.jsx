import Link from 'next/link'
import { fetchPage, readFields, VunoraSections } from '../../lib/vunora'

export const metadata = {
  title: 'About Fieldnote',
  description: 'How a shared sketchbook grew into a journal of walks in Washington and Oregon.',
}

export default async function About() {
  const { data: cmsPage } = await fetchPage('about')
  const f = readFields(cmsPage)
  const sections = {
    section: (f) => (
      /* vunora-anchor: section[0]/div[0] */
      <div className="portrait">
        <img src={f.image_src_1 ?? '/forest.svg'} alt={f.image_alt_1 ?? 'Late light slants across the footbridge beneath a canopy of old firs'} />
      </div>
    ),
    section_2: (f) => (
      /* vunora-anchor: section[0]/div[1] */
      <div className="essay">
        <h1>{f.heading_1 ?? 'About Fieldnote'}</h1>
        <p>{f.para_1 ?? 'It started with a borrowed pencil and a very patient heron.'}</p>
        <p>{f.para_2 ?? 'We spent a wet afternoon beside a slough outside Olympia, trying to draw the same bird from opposite sides of a footbridge. Comparing our sketchbooks on the bus home, we could hardly believe we’d been on the same walk.'}</p>
        <h2>{f.heading_2 ?? 'One walk, two notebooks'}</h2>
        <p>{f.para_3 ?? 'We still go out in pairs. One of us draws while the other writes down the sounds, the weather and whatever we missed the last time. We trade places on the way back.'}</p>
        <p>{f.para_4 ?? 'Fieldnote is where those notebooks meet. Our patch runs from the Oregon coast to the North Cascades, with plenty of stops close to home.'}</p>
        <Link className="arrow" href="/blog">{f.text_1 ?? 'Read our stories'}</Link>
      </div>
    ),
  }
  return (
    <section className="wrap about">
      <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'section_2']} />
    </section>
  )
}
