import { BellRing, Infinity as InfinityIcon, Clock } from 'lucide-react'
import Reveal from '../Reveal'

const SANS = { fontFamily: '"Noto Serif", serif' }

const CHIPS = [
  { icon: BellRing, num: '94 pings a day', label: 'the average interruption count', tint: 'var(--rose)' },
  { icon: InfinityIcon, num: '2.5 hours lost', label: 'daily, to the infinite scroll', tint: 'var(--lavender)' },
  { icon: Clock, num: '0 minutes', label: 'that were truly, deliberately yours', tint: 'var(--gold)' },
]

export default function Noise() {
  return (
    <section className="sec-noise relative overflow-hidden py-24 md:py-32">
      {/* Slow-drifting gold glow adds gentle motion over the dreamy base */}
      <div
        aria-hidden="true"
        className="animate-gold-drift pointer-events-none absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: 'var(--gold)', opacity: 0.06 }}
      />

      <div className="relative mx-auto max-w-6xl px-6 flex flex-col items-center text-center">
        <Reveal>
          <p
            className="uppercase tracking-[0.2em] text-xs"
            style={{ ...SANS, color: 'var(--gold)' }}
          >
            The Modern Condition
          </p>
          <h2
            className="section-heading mt-5 text-3xl sm:text-4xl md:text-6xl leading-[1.15] max-w-3xl mx-auto"
            style={{ color: 'var(--paper)' }}
          >
            Your attention is the most <em style={{ color: '#ebb18d' }}>contested</em> space on earth.
          </h2>
          <p
            className="mt-6 max-w-xl mx-auto leading-relaxed text-base md:text-lg"
            style={{ ...SANS, color: 'var(--muted)' }}
          >
            Every app was built to win it. Notifications, feeds, and endless demands compete for the
            one thing you can never make more of. Lumora is the quiet answer — a place to take your
            attention back and spend it on purpose.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full max-w-3xl justify-center">
          {CHIPS.map((chip, i) => (
            <Reveal key={chip.num} delay={100 + i * 100} className="flex-1">
              <div className="liquid-glass rounded-2xl px-5 py-4 flex items-center gap-4 text-left w-full h-full">
                <chip.icon className="size-6 shrink-0" style={{ color: chip.tint }} />
                <div>
                  <div className="text-xl" style={{ color: 'var(--paper)' }}>
                    {chip.num}
                  </div>
                  <div className="text-xs" style={{ ...SANS, color: 'var(--muted)' }}>
                    {chip.label}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
