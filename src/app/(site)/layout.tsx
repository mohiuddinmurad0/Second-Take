import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource-variable/geist'
import './site.css'
import '../../components/discover/discover.css'

export const metadata: Metadata = {
  title: { default: 'Second Take', template: '%s | Second Take' },
  description: 'Film reviews from Second Take.',
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="site-shell header-content">
            <Link className="wordmark" href="/" prefetch={false}>Second Take</Link>
            <nav aria-label="Main">
              <Link href="/#discover-films" prefetch={false}>Films</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}
