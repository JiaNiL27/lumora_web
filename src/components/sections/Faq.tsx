import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Reveal from '../Reveal'

const SANS = { fontFamily: '"Noto Serif", serif' }

const ITEMS = [
  { q: 'Do I need to be online?', a: 'Focus sessions and breathing work fully offline. Environments download once, then live on your device.' },
  { q: 'Which platforms is it on?', a: 'iOS, Android, macOS, and Windows, with your progress synced across all of them.' },
  { q: 'How is this different from a meditation app?', a: 'Lumora is built for doing focused work, not only resting — intention, environment, and a shield around real sessions.' },
  { q: 'Can I cancel anytime?', a: 'Yes. Monthly and annual plans cancel in one tap, and you keep access until the period ends.' },
  { q: 'What does Lifetime actually include?', a: 'A single payment for everything in Pro, plus every future feature and environment — forever.' },
  { q: 'Is my data private?', a: 'Your sessions and reflections stay yours. Nothing is sold or shared, and anything sensitive stays on-device.' },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="sec-faq relative overflow-hidden scroll-mt-24 py-24 md:py-32">
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="uppercase tracking-[0.2em] text-xs" style={{ ...SANS, color: 'var(--lavender)' }}>
            Questions
          </p>
          <h2 className="section-heading mt-5 text-3xl sm:text-4xl md:text-5xl leading-[1.15]" style={{ color: 'var(--paper)' }}>
            Answered, <em style={{ color: '#ebb18d' }}>gently.</em>
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3">
          {ITEMS.map((item, i) => {
            const open = openIndex === i
            return (
              <Reveal key={item.q} delay={i * 60}>
                <div className="liquid-glass rounded-2xl">
                  <button
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                  >
                    <span className="text-lg" style={{ color: 'var(--paper)' , ...SANS }}>
                      {item.q}
                    </span>
                    <ChevronDown
                      className="size-5 shrink-0 transition-transform duration-300"
                      style={{ color: 'var(--gold)', transform: open ? 'rotate(180deg)' : 'none' }}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-in-out"
                    style={{
                      gridTemplateRows: open ? '1fr' : '0fr',
                      opacity: open ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-sm leading-relaxed" style={{ ...SANS, color: 'var(--muted)' }}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
