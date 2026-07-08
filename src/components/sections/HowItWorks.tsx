import { Compass, TreePine, Play, Sparkles } from 'lucide-react'
import Reveal from '../Reveal'

const SANS = { fontFamily: '"Noto Serif", serif' }

const STEPS = [
  { no: '01', icon: Compass, title: 'Set your intention', copy: "Choose what you're protecting this time for — a project, a page, a single clear thought.", tint: 'var(--lavender)' },
  { no: '02', icon: TreePine, title: 'Choose your environment', copy: 'Pick the scene that matches your mood. The room around you changes to match.', tint: 'var(--sky)' },
  { no: '03', icon: Play, title: 'Enter the session', copy: "The world goes quiet. Notifications wait. It's just you and the work.", tint: 'var(--rose)' },
  { no: '04', icon: Sparkles, title: 'Reflect & track', copy: 'Close the loop with a short note, and watch presence quietly become a habit.', tint: 'var(--gold)' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="sec-how relative overflow-hidden scroll-mt-24 py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="uppercase tracking-[0.2em] text-xs" style={{ ...SANS, color: 'var(--lavender)' }}>
            The Practice
          </p>
          <h2 className="section-heading mt-5 text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-2xl" style={{ color: 'var(--paper)' }}>
            Four steps to a <em style={{ color: '#ebb18d' }}>quieter</em> mind.
          </h2>
        </Reveal>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          {/* Desktop connector line behind the numbers */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-0 right-0 top-[26px] h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--lavender) 18%, var(--rose) 50%, var(--gold) 82%, transparent 100%)',
              opacity: 0.45,
            }}
          />

          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 120}>
              <div className="flex flex-col items-start">
                <span
                  className="relative inline-block text-5xl leading-none px-2"
                  style={{ color: s.tint, background: 'var(--ink)' }}
                >
                  {s.no}
                </span>
                <s.icon className="mt-6 size-5" style={{ color: s.tint }} />
                <h3 className="mt-3 text-xl" style={{ color: 'var(--paper)' }}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ ...SANS, color: 'var(--muted)' }}>
                  {s.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
