import { ArrowRight, Instagram, Twitter, Youtube, Linkedin } from 'lucide-react'

const SANS = { fontFamily: '"Noto Serif", serif' }

const COLUMNS = [
  { heading: 'Product', links: ['Features', 'How It Works', 'Pricing', 'Download'] },
  { heading: 'Company', links: ['About', 'Manifesto', 'Careers', 'Press'] },
  { heading: 'Resources', links: ['Blog', 'Guides', 'Help Center', 'Community'] },
  { heading: 'Legal', links: ['Privacy', 'Terms', 'Cookies'] },
]

const SOCIAL = [Instagram, Twitter, Youtube, Linkedin]

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="sec-footer">
      <div
        className="h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--gold-soft), transparent)',
          opacity: 0.4,
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_2fr] gap-12">
          {/* Brand block */}
          <div>
            <span className="italic text-2xl" style={{ color: 'var(--paper)' }}>
              Lumora
            </span>
            <p className="mt-3 text-sm max-w-xs" style={{ ...SANS, color: 'var(--muted)' }}>
              Clarity in an endlessly noisy universe.
            </p>
            <div className="liquid-glass rounded-full mt-6 flex items-center p-1.5 max-w-xs">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent outline-none px-4 text-sm placeholder:opacity-60"
                style={{ ...SANS, color: 'var(--paper)' }}
              />
              <button
                aria-label="Subscribe"
                className="rounded-full p-2 transition-opacity hover:opacity-90"
                style={{ background: 'var(--gold)', color: 'var(--ink)' }}
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="uppercase tracking-[0.2em] text-xs" style={{ ...SANS, color: 'var(--faint)' }}>
                  {col.heading}
                </h4>
                <ul className="mt-4 flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm transition-colors"
                        style={{ ...SANS, color: 'var(--muted)' }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--paper)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Social row */}
        <div className="mt-12 flex gap-3">
          {SOCIAL.map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="liquid-glass rounded-full p-3 transition-colors"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
              aria-label="social link"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex items-center justify-between text-xs"
          style={{ ...SANS, color: 'var(--faint)', borderTop: '1px solid var(--faint)' }}
        >
          <span>© 2026 Lumora. Made with intention.</span>
          <button onClick={toTop} className="transition-colors hover:text-[var(--paper)]">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
