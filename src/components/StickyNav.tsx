import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Community', href: '#faq' }, // remapped: no Community section
]

const SANS = { fontFamily: '"Noto Serif", serif' }

export default function StickyNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        scrolled ? 'liquid-glass' : ''
      }`}
    >
      <nav className="flex items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="text-white italic text-xl sm:text-2xl">
          Lumora
        </a>

        {/* Desktop nav pill */}
        <div className="hidden md:flex items-center gap-6 liquid-glass rounded-full pl-6 pr-2 py-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/90 hover:text-white text-sm transition-colors"
              style={SANS}
            >
              {link.label}
            </a>
          ))}
          <button
            className="bg-white text-black text-sm rounded-full px-4 py-2 hover:bg-white/90 transition-colors"
            style={SANS}
          >
            Get Started
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden liquid-glass rounded-full p-3 text-white"
          aria-label="Open menu"
        >
          <div className="relative w-6 h-6">
            <Menu
              className={`absolute inset-0 transition-all duration-300 ${
                menuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <X
              className={`absolute inset-0 transition-all duration-300 ${
                menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-8 transition-opacity duration-500 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)' }}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-5 right-5 liquid-glass rounded-full p-3 text-white"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>

        {NAV_LINKS.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className={`text-white text-3xl transition-all duration-500 ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
              transitionDelay: `${100 + i * 50}ms`,
            }}
          >
            {link.label}
          </a>
        ))}

        <button
          onClick={() => setMenuOpen(false)}
          className={`bg-white text-black rounded-full px-8 py-3 transition-all duration-500 ${
            menuOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
          style={{
            ...SANS,
            transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
            transitionDelay: '300ms',
          }}
        >
          Get Started
        </button>
      </div>
    </header>
  )
}
