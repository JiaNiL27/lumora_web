import { Timer, AudioLines, Target, ShieldCheck, Flame, Wind } from 'lucide-react'
import Reveal from '../Reveal'

const SANS = { fontFamily: '"Noto Serif", serif' }

const FEATURES = [
  { icon: Timer, title: 'Focus Sessions', copy: 'Deep-work timers that guard a block of time and hold the door shut.', tint: 'var(--gold)' },
  { icon: AudioLines, title: 'Living Environments', copy: 'Golden Hour, Still Water, Deep Woods, Quiet Dawn — cinematic scenes with matching soundscapes.', tint: 'var(--rose)' },
  { icon: Target, title: 'Intention Setting', copy: "Name what you're here to do before you begin, so the session has a point.", tint: 'var(--lavender)' },
  { icon: ShieldCheck, title: 'Distraction Shield', copy: 'Silence pings and hide the feeds automatically the moment a session starts.', tint: 'var(--sky)' },
  { icon: Flame, title: 'Gentle Streaks', copy: 'Progress that rewards showing up, not grinding — presence over pressure.', tint: 'var(--peach)' },
  { icon: Wind, title: 'Guided Breathing', copy: 'Reset your nervous system in ninety seconds, between sessions or whenever the noise creeps in.', tint: 'var(--lavender)' },
]

export default function Features() {
  return (
    <section id="features" className="sec-features relative overflow-hidden scroll-mt-24 py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="uppercase tracking-[0.2em] text-xs" style={{ ...SANS, color: 'var(--gold)' }}>
            What's Inside
          </p>
          <h2 className="section-heading mt-5 text-3xl sm:text-4xl md:text-5xl leading-[1.15] max-w-2xl" style={{ color: 'var(--paper)' }}>
            Everything you need to return to <em style={{ color: '#ebb18d' }}>yourself.</em>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed" style={{ ...SANS, color: 'var(--muted)' }}>
            Six tools, one intention — protecting your presence so you can create without the pull of
            everything else.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="liquid-glass glow-hover rounded-3xl p-6 md:p-8 h-full">
                <div
                  className="liquid-glass rounded-2xl size-11 flex items-center justify-center"
                  style={{ background: `color-mix(in srgb, ${f.tint} 14%, transparent)` }}
                >
                  <f.icon className="size-5" style={{ color: f.tint }} />
                </div>
                <h3 className="mt-5 text-xl md:text-2xl" style={{ color: 'var(--paper)' }}>
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ ...SANS, color: 'var(--muted)' }}>
                  {f.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
