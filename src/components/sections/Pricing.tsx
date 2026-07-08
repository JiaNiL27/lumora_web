import { useState } from 'react'
import { Check } from 'lucide-react'
import Reveal from '../Reveal'

const SANS = { fontFamily: '"Noto Serif", serif' }

type Tier = {
  name: string
  price: string
  period?: string
  note?: string
  descriptor: string
  features: string[]
  cta: string
  ctaSolid?: boolean
  popular?: boolean
}

const TIERS: Tier[] = [
  {
    name: 'Free',
    price: '$0',
    descriptor: 'For getting started.',
    features: [
      '3 focus sessions per day',
      '2 environments (Golden Hour, Quiet Dawn)',
      'Basic breathing exercises',
      'Streak tracking',
    ],
    cta: 'Start Free',
  },
  {
    name: 'Pro',
    price: '$8',
    period: '/month',
    note: 'billed annually',
    descriptor: 'For the daily practitioner.',
    features: [
      'Unlimited focus sessions',
      'All 4 environments + seasonal drops',
      'Full breathing & soundscape library',
      'Distraction Shield',
      'Advanced insights & session history',
    ],
    cta: 'Go Pro',
    ctaSolid: true,
    popular: true,
  },
  {
    name: 'Lifetime',
    price: '$149',
    period: 'once',
    descriptor: 'Pay once. Present forever.',
    features: [
      'Everything in Pro, forever',
      'Every future environment & feature',
      'Founding-member badge',
      'Priority support',
    ],
    cta: 'Get Lifetime',
  },
]

export default function Pricing() {
  const [selected, setSelected] = useState(TIERS.findIndex((t) => t.popular))

  return (
    <section id="pricing" className="sec-pricing relative overflow-hidden scroll-mt-24 py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="uppercase tracking-[0.2em] text-xs" style={{ ...SANS, color: 'var(--gold)' }}>
            Pricing
          </p>
          <h2 className="section-heading mt-5 text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-2xl mx-auto" style={{ color: 'var(--paper)' }}>
            Presence shouldn't <em style={{ color: '#ebb18d' }}>cost</em> the earth.
          </h2>
          <p className="mt-5 max-w-xl mx-auto leading-relaxed" style={{ ...SANS, color: 'var(--muted)' }}>
            Start free. Upgrade when the practice sticks. Own it forever if it becomes yours.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {TIERS.map((tier, i) => {
            const active = selected === i
            return (
              <Reveal key={tier.name} delay={i * 80} className="h-full">
                {/* Non-clipping wrapper: the card itself is overflow-hidden, so the
                    badge lives here (above it) and the active lift rides the wrapper. */}
                <div className={`relative h-full transition-transform duration-300 ${active ? 'md:-translate-y-4' : ''}`}>
                  {tier.popular && (
                    <span
                      className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] whitespace-nowrap"
                      style={{
                        ...SANS,
                        color: 'var(--moon)',
                        background: 'linear-gradient(135deg, #EEC48C 0%, #E3A06A 52%, #C8813F 100%)',
                        boxShadow:
                          '0 6px 16px -4px rgba(200, 129, 63, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
                      }}
                    >
                      Most Popular
                    </span>
                  )}

                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  onClick={() => setSelected(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelected(i)
                    }
                  }}
                  className={`relative liquid-glass rounded-3xl p-8 h-full flex flex-col cursor-pointer select-none outline-none transition-all duration-300 ${
                    active ? 'glass-gold' : 'glow-hover'
                  }`}
                >
                  <h3 className="text-2xl" style={{ color: 'var(--paper)' }}>
                    {tier.name}
                  </h3>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span
                      className="text-5xl transition-colors duration-300"
                      style={{ color: active ? 'var(--gold)' : 'var(--paper)' }}
                    >
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-sm" style={{ ...SANS, color: 'var(--muted)' }}>
                        {tier.period}
                      </span>
                    )}
                  </div>
                  {tier.note && (
                    <span className="text-xs" style={{ ...SANS, color: 'var(--faint)' }}>
                      ({tier.note})
                    </span>
                  )}

                  <p className="mt-3 text-sm" style={{ ...SANS, color: 'var(--muted)' }}>
                    {tier.descriptor}
                  </p>

                  <div className="my-6 h-px w-full" style={{ background: 'var(--faint)', opacity: 0.4 }} />

                  <ul className="flex flex-col gap-3 flex-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm" style={{ ...SANS, color: 'var(--muted)' }}>
                        <Check className="size-4 mt-0.5 shrink-0" style={{ color: 'var(--gold)' }} />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`mt-8 w-full rounded-full py-3 text-sm transition-all duration-300 ${
                      active ? 'hover:opacity-90' : 'liquid-glass hover:bg-white/5'
                    }`}
                    style={
                      active
                        ? { ...SANS, background: 'var(--gold)', color: 'var(--ink)' }
                        : {
                            ...SANS,
                            color: 'var(--paper)',
                            boxShadow: tier.name === 'Lifetime' ? 'inset 0 0 0 1px var(--gold-soft)' : undefined,
                          }
                    }
                  >
                    {tier.cta}
                  </button>
                </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs" style={{ ...SANS, color: 'var(--faint)' }}>
          Every plan includes a 14-day free trial. Cancel in a tap.
        </p>
      </div>
    </section>
  )
}
