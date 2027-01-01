import Link from 'next/link'
import './style.css'
import { fetchSharedBlockServer, readSharedFields } from '../lib/vunora'
import { VunoraSiteCode } from './vunora-site-code'

export const metadata = {
  title: {
    default: 'Fieldnote | An illustrated journal of the Pacific Northwest',
    template: '%s | Fieldnote',
  },
  description: 'Field sketches and travel stories from the forests, mountains and coast of the Pacific Northwest.',
  robots: { index: false, follow: false },
  icons: { icon: '/mark.svg' },
}

export default async function RootLayout({ children }) {
  const sb = await fetchSharedBlockServer('01c5c8c5714f4fcc')
  const f = readSharedFields(sb.data)
  return (
    <html lang="en">
      <body>
        <VunoraSiteCode slot="head" />
        <a className="skip" href="#main">Skip to content</a>
        <header className="mast wrap">
          <Link className="wordmark" href="/">
            <img src={f.image_src_1 ?? '/mark.svg'} width="40" height="40" alt="" />
            {f.text_1 ?? 'Fieldnote'}
          </Link>
          <nav aria-label={f.nav_aria_label_1 ?? 'Main'}>
            <Link href="/blog">{f.text_2 ?? 'Journal'}</Link>
            <Link href="/about">{f.text_3 ?? 'About'}</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <Link className="wordmark" href="/">
              <img src={f.image_src_2 ?? '/mark.svg'} width="34" height="34" alt="" />
              {f.text_4 ?? 'Fieldnote'}
            </Link>
            <p>{f.para_1 ?? 'An illustrated journal of the Pacific Northwest'}</p>
            <a href="#main">{f.link_label_2 ?? 'Back to top'} <span aria-hidden="true">↑</span></a>
          </div>
        </footer>
        <VunoraSiteCode slot="body-end" />
      </body>
    </html>
  )
}
