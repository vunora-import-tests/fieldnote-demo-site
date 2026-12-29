import Link from 'next/link'

export const metadata = {
  title: 'About Fieldnote',
  description: 'How a shared sketchbook grew into a journal of walks in Washington and Oregon.',
}

export default function About() {
  return (
    <section className="wrap about">
      <div className="portrait">
        <img src="/forest.svg" alt="Late light slants across the footbridge beneath a canopy of old firs" />
      </div>
      <div className="essay">
        <h1>About Fieldnote</h1>
        <p>It started with a borrowed pencil and a very patient heron.</p>
        <p>We spent a wet afternoon beside a slough outside Olympia, trying to draw the same bird from opposite sides of a footbridge. Comparing our sketchbooks on the bus home, we could hardly believe we’d been on the same walk.</p>
        <h2>One walk, two notebooks</h2>
        <p>We still go out in pairs. One of us draws while the other writes down the sounds, the weather and whatever we missed the last time. We trade places on the way back.</p>
        <p>Fieldnote is where those notebooks meet. Our patch runs from the Oregon coast to the North Cascades, with plenty of stops close to home.</p>
        <Link className="arrow" href="/blog">Read our stories</Link>
      </div>
    </section>
  )
}
