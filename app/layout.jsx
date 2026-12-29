import Link from 'next/link'
import './style.css'

export const metadata = {
  title: {
    default: 'Fieldnote | An illustrated journal of the Pacific Northwest',
    template: '%s | Fieldnote',
  },
  description: 'Field sketches and travel stories from the forests, mountains and coast of the Pacific Northwest.',
  robots: { index: false, follow: false },
  icons: { icon: '/mark.svg' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="mast wrap">
          <Link className="wordmark" href="/">
            <img src="/mark.svg" width="40" height="40" alt="" />
            Fieldnote
          </Link>
          <nav aria-label="Main">
            <Link href="/blog">Journal</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <Link className="wordmark" href="/">
              <img src="/mark.svg" width="34" height="34" alt="" />
              Fieldnote
            </Link>
            <p>An illustrated journal of the Pacific Northwest</p>
            <a href="#main">Back to top <span aria-hidden="true">↑</span></a>
          </div>
        </footer>
      </body>
    </html>
  )
}
