import { useState } from 'react'

const VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4',
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4',
]

const LABELS = ['Golden Hour', 'Still Water', 'Deep Woods', 'Quiet Dawn']

// Bottom stats currently disabled (JSX commented out below); re-enable together.
// const STATS = [
//   '60+ Deep Sessions',
//   '12,000+ Creators',
//   '4.8 User Satisfaction',
//   'Intentional-First Design',
// ]

const OVERLAY_PNG =
  'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png'

const SANS = { fontFamily: '"Noto Serif", serif' }

export default function Hero() {
  const [activeVideo, setActiveVideo] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const isDark = activeVideo === 2 // "Deep Woods" → dark hero content

  const switchVideo = (i: number) => {
    if (i === activeVideo || isTransitioning) return
    setActiveVideo(i)
    setIsTransitioning(true)
    setTimeout(() => setIsTransitioning(false), 1000)
  }

  const contentColor = isDark ? '#182C41' : '#ffffff'

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background video layer */}
      {VIDEOS.map((src, i) => (
        <video
          key={src}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            i === activeVideo ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Transparent PNG overlay (z-1) */}
      <img
        src={OVERLAY_PNG}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover animate-train-bob pointer-events-none"
        style={{ zIndex: 1 }}
      />

      {/* Content layer (z-2). Nav lives in the sticky StickyNav above the page. */}
      <div className="relative flex flex-col h-full pt-20" style={{ zIndex: 2 }}>
        {/* Hero content */}
        <div className="flex flex-col items-center text-center px-5 mt-6 sm:mt-10">
          {/* Badge */}
          <div
            className="liquid-glass rounded-full px-5 py-2 text-sm transition-colors duration-700"
            style={{ ...SANS, color: contentColor }}
          >
            Over 10,000 minds already finding their clarity
          </div>

          {/* Heading */}
          <h1
            className="mt-6 text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] max-w-4xl transition-colors duration-700"
            style={{ color: contentColor }}
          >
            Clarity in an Endlessly
            <br />
            Noisy Universe
          </h1>

          {/* Subtext */}
          <p
            className="mt-6 max-w-xl leading-relaxed text-base transition-colors duration-700"
            style={{ ...SANS, color: contentColor }}
          >
            Rise above the chaos of pings, infinite scrolling, and relentless demands. Discover how
            to protect your presence and create with intention.
          </p>

          {/* Email input */}
          <div className="liquid-glass rounded-full mt-8 flex items-center p-1.5 w-full max-w-[320px] sm:max-w-sm transition-colors duration-700">
            <input
              type="email"
              placeholder="Your Best Email"
              className="flex-1 bg-transparent outline-none px-4 text-sm placeholder:opacity-60"
              style={{ ...SANS, color: contentColor }}
            />
            <button
              className="bg-white text-black text-sm rounded-full px-4 py-2 whitespace-nowrap hover:bg-white/90 transition-colors"
              style={SANS}
            >
              Get Early Access
            </button>
          </div>

          {/* Video switcher */}
          <div className="flex items-center gap-5 sm:gap-8 mt-8">
            {LABELS.map((label, i) => (
              <button
                key={label}
                onClick={() => switchVideo(i)}
                className={`text-sm pb-1 border-b-2 transition-all duration-700 ${
                  i === activeVideo
                    ? 'border-current opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-80'
                }`}
                style={{ ...SANS, color: contentColor }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Bottom stats */}
        {/* <div
          className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 pb-6 text-white/70 text-xs sm:text-sm"
          style={SANS}
        >
          {STATS.map((stat, i) => (
            <span key={stat} className="flex items-center gap-3">
              {stat}
              {i < STATS.length - 1 && <span className="hidden sm:inline text-white/30">|</span>}
            </span>
          ))}
        </div> */}
      </div>
    </section>
  )
}
