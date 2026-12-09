import React, { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, PartyPopper, Sparkles, X } from 'lucide-react'
import './PhotoGallery.css'

const POLAROID_SLOTS = [
  {
    id: 'mem-01',
    defaultSrc: '/gallery/mem-01.jpg',
    label: 'Journey Together',
    note: 'Every ride beside you feels like an adventure ♥',
    objectPosition: 'center 20%',
    rotate: '-4.8deg',
    offsetY: '6px',
    tapeRotate: '-3deg',
  },
  {
    id: 'mem-02',
    defaultSrc: '/gallery/mem-02.jpg',
    label: 'Iconic Days',
    note: 'Standing proud and glowing under sunlit skies ✨',
    aspectRatio: '2 / 3',
    objectPosition: 'center 18%',
    rotate: '2.6deg',
    offsetY: '-8px',
    tapeRotate: '2deg',
  },
  {
    id: 'mem-03',
    defaultSrc: '/gallery/mem-03.jpg',
    label: 'Golden Stroll',
    note: 'Calm afternoons and your effortless grace 🌸',
    aspectRatio: '2 / 3',
    objectPosition: 'center 18%',
    rotate: '4.2deg',
    offsetY: '10px',
    tapeRotate: '-2deg',
  },
  {
    id: 'mem-04',
    defaultSrc: '/gallery/mem-04.jpg',
    label: 'Misty Mountains',
    note: 'Watching the clouds drift over quiet hills together',
    objectPosition: 'center 32%',
    rotate: '-3.8deg',
    offsetY: '0px',
    tapeRotate: '3deg',
  },
  {
    id: 'mem-05',
    defaultSrc: '/gallery/mem-05.jpg',
    label: 'Mountain Breeze',
    note: 'Cool air, peaceful views, and warm memories',
    objectPosition: 'center 22%',
    rotate: '2deg',
    offsetY: '14px',
    tapeRotate: '-1.5deg',
  },
  {
    id: 'mem-06',
    defaultSrc: '/gallery/mem-06.jpg',
    label: 'Snowy Grace',
    note: 'Snowy peaks behind my favorite smile in the world',
    aspectRatio: '3 / 4',
    objectPosition: 'center 25%',
    rotate: '-3.2deg',
    offsetY: '-4px',
    tapeRotate: '2.5deg',
  },
  {
    id: 'mem-07',
    defaultSrc: '/gallery/mem-07.jpg',
    label: 'Mountain Trail',
    note: 'High up in the snow-dusted valley, soaking it all in',
    aspectRatio: '3 / 4',
    objectPosition: 'center 40%',
    rotate: '4deg',
    offsetY: '8px',
    tapeRotate: '-2.5deg',
  },
  {
    id: 'mem-08',
    defaultSrc: '/gallery/mem-08.jpg',
    label: 'Snowfall Joy',
    note: 'Catching snowflakes and laughing like kids ♥',
    objectPosition: 'center 28%',
    rotate: '-4.4deg',
    offsetY: '-6px',
    tapeRotate: '2deg',
  },
  {
    id: 'mem-09',
    defaultSrc: '/gallery/mem-09.jpg',
    label: 'Pure Freedom',
    note: 'Arms wide open to the snow and every tomorrow',
    objectPosition: 'center 34%',
    rotate: '2.8deg',
    offsetY: '12px',
    tapeRotate: '-1.5deg',
  },
  {
    id: 'mem-10',
    defaultSrc: '/gallery/mem-10.jpg',
    label: 'Winter Laughter',
    note: 'Two hearts warm even in the deepest snow ❤️',
    objectPosition: 'center 32%',
    rotate: '-3deg',
    offsetY: '4px',
    tapeRotate: '3deg',
  },
  {
    id: 'mem-11',
    defaultSrc: '/gallery/mem-11.jpg',
    label: 'Sweetest Smile',
    note: 'Simply radiant — today, tomorrow, and always ✨',
    objectPosition: 'center 18%',
    rotate: '3.6deg',
    offsetY: '-4px',
    tapeRotate: '-2deg',
  },
  {
    id: 'mem-12',
    defaultSrc: '/gallery/mem-12.jpg',
    label: 'Pine Forest Walk',
    note: 'Warm smile glowing against the cool mountain woods',
    objectPosition: 'center 24%',
    rotate: '-3.8deg',
    offsetY: '8px',
    tapeRotate: '2deg',
  },
  {
    id: 'mem-13',
    defaultSrc: '/gallery/mem-13.jpg',
    label: 'Cozy Mirror Moment',
    note: 'Little candid pause during our mountain getaway',
    objectPosition: 'center 25%',
    rotate: '2.4deg',
    offsetY: '-6px',
    tapeRotate: '-2.5deg',
  },
  {
    id: 'mem-14',
    defaultSrc: '/gallery/mem-14.jpg',
    label: 'Qutub Minar Stroll',
    note: 'Walking beneath timeless arches under golden sun',
    objectPosition: 'center 22%',
    rotate: '4.1deg',
    offsetY: '10px',
    tapeRotate: '1.5deg',
  },
  {
    id: 'mem-15',
    defaultSrc: '/gallery/mem-15.jpg',
    label: 'Together in the Pines',
    note: 'Arm in arm down quiet pine-lined pathways ♥',
    objectPosition: 'center 22%',
    rotate: '-4.2deg',
    offsetY: '2px',
    tapeRotate: '-3deg',
  },
  {
    id: 'mem-16',
    defaultSrc: '/gallery/mem-16.jpg',
    label: 'Blue Skies & Dreams',
    note: 'Clear blue skies above and endless memories ahead',
    objectPosition: 'center 25%',
    rotate: '2.8deg',
    offsetY: '12px',
    tapeRotate: '2.5deg',
  },
  {
    id: 'mem-17',
    defaultSrc: '/gallery/mem-17.jpg',
    label: 'Little Bundle of Joy',
    note: 'Pure warmth, bright smiles, and festive cheer ❤️',
    objectPosition: 'center 22%',
    rotate: '-3deg',
    offsetY: '-4px',
    tapeRotate: '-1.5deg',
  },
  {
    id: 'mem-18',
    defaultSrc: '/gallery/mem-18.jpg',
    label: 'Birthday Sparkle',
    note: 'Wishing you a lifetime as bright as your birthday sparkler ✨',
    aspectRatio: '3 / 4',
    objectPosition: 'center 22%',
    rotate: '3.9deg',
    offsetY: '6px',
    tapeRotate: '2deg',
  },
  {
    id: 'mem-19',
    defaultSrc: '/gallery/mem-19.jpg',
    label: 'Cuddly Bear Hugs',
    note: 'Holding on tight with the sweetest gentle smile',
    objectPosition: 'center 20%',
    rotate: '-4.5deg',
    offsetY: '-6px',
    tapeRotate: '-2deg',
  },
  {
    id: 'mem-20',
    defaultSrc: '/gallery/mem-20.jpg',
    label: 'Shy Birthday Giggles',
    note: 'That unstoppable laugh that lights up my whole world ♥',
    aspectRatio: '4 / 3',
    objectPosition: 'center 24%',
    rotate: '2.5deg',
    offsetY: '10px',
    tapeRotate: '3deg',
  },
  {
    id: 'mem-21',
    defaultSrc: '/gallery/mem-21.jpg',
    label: 'Sweetest Cake Bite',
    note: 'Celebrating 3 years together and every sweet bite ahead',
    aspectRatio: '4 / 3',
    objectPosition: 'center 20%',
    rotate: '-3.4deg',
    offsetY: '0px',
    tapeRotate: '-2.5deg',
  },
  {
    id: 'mem-22',
    defaultSrc: '/gallery/mem-22.jpg',
    label: 'Quiet Reflection',
    note: 'Peaceful afternoon charm in every thoughtful glance',
    objectPosition: 'center 22%',
    rotate: '3.2deg',
    offsetY: '8px',
    tapeRotate: '1.5deg',
  },
  {
    id: 'mem-23',
    defaultSrc: '/gallery/mem-23.jpg',
    label: 'Mountain Queen',
    note: 'Radiant in traditional crimson and fresh mountain blooms 🌹',
    objectPosition: 'center 22%',
    rotate: '-2.8deg',
    offsetY: '-4px',
    tapeRotate: '-2deg',
  },
  {
    id: 'mem-24',
    defaultSrc: '/gallery/mem-24.jpg',
    label: 'Snowy Serenity',
    note: 'Looking up at snowy skies with the happiest glow ✨',
    objectPosition: 'center 26%',
    rotate: '3.4deg',
    offsetY: '6px',
    tapeRotate: '2deg',
  },
]

const AMBIENT_HEARTS = [
  { top: '10%', left: '14%', size: '1.1rem', delay: '0s', char: '♥' },
  { top: '20%', right: '10%', size: '1.35rem', delay: '1.2s', char: '♡' },
  { top: '42%', left: '4%', size: '1.2rem', delay: '2.1s', char: '♥' },
  { top: '52%', right: '5%', size: '1.15rem', delay: '0.8s', char: '♥' },
  { top: '72%', left: '8%', size: '1rem', delay: '1.7s', char: '♡' },
  { top: '84%', right: '16%', size: '1.25rem', delay: '2.6s', char: '♥' },
]

const AMBIENT_PETALS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 9 + 5) % 94}%`,
  size: `${10 + (i % 4) * 3}px`,
  duration: `${11 + (i % 5) * 2.5}s`,
  delay: `${(i * 0.9) % 8}s`,
}))

const AMBIENT_SPARKLES = [
  { top: '16%', left: '28%', delay: '0.3s' },
  { top: '29%', right: '22%', delay: '1.4s' },
  { top: '61%', left: '15%', delay: '2.2s' },
  { top: '77%', right: '11%', delay: '0.9s' },
  { top: '44%', right: '18%', delay: '1.8s' },
]

const CONFETTI_COLORS = ['#e91e8c', '#d4af37', '#ffd166', '#ff758f', '#f48fb1', '#e67e22']

const AMBIENT_CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.7 + 3) % 96}%`,
  width: `${6 + (i % 3) * 3}px`,
  height: `${11 + (i % 4) * 3}px`,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  duration: `${8 + (i % 5) * 2.2}s`,
  delay: `${(i * 0.65) % 7}s`,
}))

const BOKEH_ORBS = [
  { top: '8%', left: '12%', size: '140px', bg: 'radial-gradient(circle, rgba(255, 222, 145, 0.42) 0%, transparent 70%)', delay: '0s' },
  { top: '14%', right: '10%', size: '170px', bg: 'radial-gradient(circle, rgba(255, 182, 198, 0.45) 0%, transparent 70%)', delay: '1.8s' },
  { top: '38%', left: '4%', size: '120px', bg: 'radial-gradient(circle, rgba(255, 232, 175, 0.36) 0%, transparent 70%)', delay: '3.1s' },
  { top: '52%', right: '6%', size: '155px', bg: 'radial-gradient(circle, rgba(255, 210, 140, 0.35) 0%, transparent 70%)', delay: '1.2s' },
  { top: '74%', left: '18%', size: '165px', bg: 'radial-gradient(circle, rgba(249, 174, 192, 0.4) 0%, transparent 70%)', delay: '2.5s' },
  { top: '82%', right: '20%', size: '130px', bg: 'radial-gradient(circle, rgba(255, 224, 150, 0.38) 0%, transparent 70%)', delay: '0.7s' },
]

const FAIRY_BULBS = [
  { x: 60, y: 42, color: '#ffe082', delay: '0s' },
  { x: 160, y: 66, color: '#ffb3c6', delay: '0.4s' },
  { x: 265, y: 74, color: '#ffe599', delay: '0.9s' },
  { x: 375, y: 62, color: '#ffd166', delay: '1.3s' },
  { x: 485, y: 38, color: '#ffb3c6', delay: '0.2s' },
  { x: 600, y: 40, color: '#ffe082', delay: '0.7s' },
  { x: 715, y: 64, color: '#ffd166', delay: '1.1s' },
  { x: 825, y: 74, color: '#ffb3c6', delay: '0.5s' },
  { x: 935, y: 64, color: '#ffe599', delay: '1.5s' },
  { x: 1040, y: 40, color: '#ffe082', delay: '0.8s' },
  { x: 1140, y: 32, color: '#ffd166', delay: '1.2s' },
]

function FairyLightCanopy() {
  return (
    <svg
      viewBox="0 0 1200 115"
      preserveAspectRatio="none"
      className="pg-fairy-canopy"
      aria-hidden="true"
    >
      <defs>
        <filter id="pgBulbHalo" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M0,12 Q250,104 540,26 T1200,18"
        fill="none"
        stroke="rgba(162, 102, 74, 0.35)"
        strokeWidth="2"
      />
      <path
        d="M0,24 Q320,88 620,30 T1200,28"
        fill="none"
        stroke="rgba(212, 165, 95, 0.28)"
        strokeWidth="1.5"
      />
      {FAIRY_BULBS.map((bulb, idx) => (
        <g key={idx} className="pg-fairy-bulb" style={{ animationDelay: bulb.delay }}>
          <circle cx={bulb.x} cy={bulb.y} r="14" fill={bulb.color} opacity="0.28" filter="url(#pgBulbHalo)" />
          <circle cx={bulb.x} cy={bulb.y} r="5.5" fill={bulb.color} filter="url(#pgBulbHalo)" />
          <circle cx={bulb.x} cy={bulb.y} r="2.4" fill="#fffef5" />
        </g>
      ))}
    </svg>
  )
}

function CornerRoses({ className, flip = false }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      aria-hidden="true"
      style={flip ? { transform: 'rotate(180deg)' } : undefined}
    >
      <g fill="#6d8b64" opacity="0.88">
        <ellipse cx="78" cy="36" rx="28" ry="12" transform="rotate(-24 78 36)" />
        <ellipse cx="112" cy="48" rx="22" ry="10" transform="rotate(14 112 48)" />
        <ellipse cx="38" cy="112" rx="26" ry="11" transform="rotate(-68 38 112)" />
        <ellipse cx="86" cy="96" rx="25" ry="11" transform="rotate(36 86 96)" />
      </g>
      <g fill="#8aa87e" opacity="0.82">
        <ellipse cx="128" cy="24" rx="20" ry="8" transform="rotate(-12 128 24)" />
        <ellipse cx="26" cy="144" rx="20" ry="8" transform="rotate(-82 26 144)" />
      </g>

      <g transform="translate(56, 56)">
        <circle cx="0" cy="0" r="34" fill="#d94e67" />
        <path d="M-26,-6 C-28,-28 8,-34 24,-18 C34,-2 24,26 2,28 C-20,30 -30,14 -26,-6 Z" fill="#e56b81" />
        <path d="M-18,-10 C-12,-24 16,-22 20,-4 C24,14 2,24 -12,16 C-22,10 -22,-2 -18,-10 Z" fill="#f0899c" />
        <path d="M-10,-6 C-6,-16 12,-14 13,-2 C14,10 -2,14 -9,8 C-14,3 -12,-2 -10,-6 Z" fill="#c93652" />
        <circle cx="1" cy="0" r="6" fill="#9e1f38" />
      </g>

      <g transform="translate(114, 30) scale(0.7)">
        <circle cx="0" cy="0" r="26" fill="#e67387" />
        <path d="M-18,-8 C-14,-22 14,-20 18,-4 C20,14 -2,22 -14,14 Z" fill="#f497a7" />
        <circle cx="1" cy="0" r="8" fill="#c9445d" />
      </g>

      <g transform="translate(30, 114) scale(0.66)">
        <circle cx="0" cy="0" r="24" fill="#d94e67" />
        <path d="M-16,-6 C-12,-20 12,-18 16,-2 C18,12 -2,20 -12,12 Z" fill="#f08397" />
        <circle cx="0" cy="0" r="7" fill="#a82740" />
      </g>

      <ellipse cx="145" cy="70" rx="9" ry="5" fill="#e9758a" opacity="0.72" transform="rotate(32 145 70)" />
      <ellipse cx="64" cy="142" rx="8" ry="4.5" fill="#f092a3" opacity="0.75" transform="rotate(-18 64 142)" />
    </svg>
  )
}

function SatinRibbonAccent() {
  return (
    <svg viewBox="0 0 180 110" className="pg-decor-bottom-left" aria-hidden="true">
      <path
        d="M14,92 C36,44 74,24 94,48 C110,68 78,94 60,76 C44,60 66,24 106,30 C134,34 152,60 168,86"
        fill="none"
        stroke="#b81d38"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M14,92 C36,44 74,24 94,48 C110,68 78,94 60,76 C44,60 66,24 106,30 C134,34 152,60 168,86"
        fill="none"
        stroke="#e64964"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}

/**
 * Launches a dual-side confetti & gold-sparkle burst on a fixed overlay canvas.
 */
function useCelebrationBursts(canvasRef) {
  const particlesRef = useRef([])
  const rafRef = useRef(null)

  const runLoop = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      rafRef.current = null
      return
    }
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      rafRef.current = null
      return
    }

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const nextParticles = []
    for (const p of particlesRef.current) {
      p.x += p.vx
      p.y += p.vy
      p.vy += p.gravity
      p.vx *= 0.992
      p.rot += p.vRot
      p.alpha -= p.decay

      if (p.alpha <= 0 || p.y > canvas.height + 30) continue
      nextParticles.push(p)

      ctx.save()
      ctx.globalAlpha = Math.max(0, p.alpha)
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.color

      if (p.shape === 'circle') {
        ctx.beginPath()
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2)
        ctx.fill()
      } else if (p.shape === 'star') {
        ctx.beginPath()
        for (let s = 0; s < 4; s++) {
          const angle = (s * Math.PI) / 2
          ctx.lineTo(Math.cos(angle) * p.size, Math.sin(angle) * p.size)
          ctx.lineTo(Math.cos(angle + Math.PI / 4) * (p.size * 0.36), Math.sin(angle + Math.PI / 4) * (p.size * 0.36))
        }
        ctx.closePath()
        ctx.fill()
      } else {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.55)
      }
      ctx.restore()
    }

    particlesRef.current = nextParticles
    if (nextParticles.length > 0) {
      rafRef.current = requestAnimationFrame(runLoop)
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      rafRef.current = null
    }
  }, [canvasRef])

  const triggerBurst = useCallback(() => {
    const w = window.innerWidth
    const h = window.innerHeight
    const shapes = ['rect', 'rect', 'circle', 'star']
    const origins = [
      { x: w * 0.14, y: h * 0.28, dir: 1 },
      { x: w * 0.86, y: h * 0.28, dir: -1 },
      { x: w * 0.5, y: h * 0.18, dir: 0 },
    ]

    for (const origin of origins) {
      const count = origin.dir === 0 ? 34 : 38
      for (let i = 0; i < count; i++) {
        const speed = 4 + Math.random() * 7.5
        const angle =
          origin.dir === 0
            ? Math.random() * Math.PI * 2
            : (origin.dir === 1 ? -0.35 : Math.PI + 0.35) + (Math.random() - 0.5) * 1.15
        particlesRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.5,
          gravity: 0.16 + Math.random() * 0.08,
          size: 6 + Math.random() * 7,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          alpha: 0.95,
          decay: 0.0055 + Math.random() * 0.004,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        })
      }
    }

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(runLoop)
    }
  }, [runLoop])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return triggerBurst
}

/**
 * Chapter 5 scrapbook Polaroid collage with Celebration Mode background, fairy lights,
 * confetti bursts, full-object photo framing, and interactive lightbox viewer.
 */
export default function PhotoGalleryScreen({ updateUserState, advance, config }) {
  const recipientName = config?.recipientName || 'Payal'
  const canvasRef = useRef(null)

  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [celebrationMode, setCelebrationMode] = useState(true)

  const triggerBurst = useCelebrationBursts(canvasRef)

  useEffect(() => {
    updateUserState?.({ galleryCompleted: true })
    const timer = setTimeout(() => {
      triggerBurst()
    }, 280)
    return () => clearTimeout(timer)
  }, [triggerBurst])

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') setLightboxIndex((idx) => (idx + 1) % POLAROID_SLOTS.length)
      if (e.key === 'ArrowLeft') setLightboxIndex((idx) => (idx - 1 + POLAROID_SLOTS.length) % POLAROID_SLOTS.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex])

  const handleCelebrateClick = () => {
    if (!celebrationMode) setCelebrationMode(true)
    triggerBurst()
  }

  const activeLightboxSlot = lightboxIndex !== null ? POLAROID_SLOTS[lightboxIndex] : null

  return (
    <div className={`pg-root ${celebrationMode ? 'is-celebrating' : ''}`}>
      <div className="pg-paper-grain" aria-hidden="true" />

      {/* Festive Bokeh Orbs & Top Fairy-Light Canopy */}
      {celebrationMode && (
        <>
          <div className="pg-bokeh-layer" aria-hidden="true">
            {BOKEH_ORBS.map((orb, idx) => (
              <div
                key={idx}
                className="pg-bokeh-orb"
                style={{
                  top: orb.top,
                  left: orb.left,
                  right: orb.right,
                  width: orb.size,
                  height: orb.size,
                  background: orb.bg,
                  animationDelay: orb.delay,
                }}
              />
            ))}
          </div>
          <FairyLightCanopy />
        </>
      )}

      {/* Botanical scrapbook corners & satin ribbon */}
      <CornerRoses className="pg-decor-top-left" />
      <CornerRoses className="pg-decor-bottom-right" flip />
      <SatinRibbonAccent />

      {/* Celebration Canvas Overlay */}
      <canvas ref={canvasRef} className="pg-celebration-canvas" aria-hidden="true" />

      {/* Floating hearts, petals, confetti & sparkles */}
      <div className="pg-ambient-hearts" aria-hidden="true">
        {AMBIENT_HEARTS.map((heart, idx) => (
          <span
            key={`h-${idx}`}
            className="pg-doodle-heart"
            style={{
              top: heart.top,
              left: heart.left,
              right: heart.right,
              fontSize: heart.size,
              animationDelay: heart.delay,
            }}
          >
            {heart.char}
          </span>
        ))}
        {AMBIENT_PETALS.map((petal) => (
          <div
            key={`p-${petal.id}`}
            className="pg-petal"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
            }}
          />
        ))}
        {celebrationMode &&
          AMBIENT_CONFETTI.map((conf) => (
            <div
              key={`c-${conf.id}`}
              className="pg-confetti-ribbon"
              style={{
                left: conf.left,
                width: conf.width,
                height: conf.height,
                background: conf.color,
                animationDuration: conf.duration,
                animationDelay: conf.delay,
              }}
            />
          ))}
        {AMBIENT_SPARKLES.map((sp, idx) => (
          <span
            key={`s-${idx}`}
            className="pg-sparkle"
            style={{
              top: sp.top,
              left: sp.left,
              right: sp.right,
              animationDelay: sp.delay,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <div className="pg-stage">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="pg-top-pills"
        >
          <button
            type="button"
            className="pg-celebrate-btn"
            onClick={handleCelebrateClick}
          >
            <PartyPopper size={14} />
            <span>Celebrate!</span>
            <Sparkles size={13} />
          </button>
        </motion.div>

        {/* Torn-edge cream paper banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: -1.6 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="pg-title-paper"
        >
          <h1 className="pg-title-script">
            <span>Our Memories</span>
            <span className="pg-title-heart" aria-hidden="true">♡</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="pg-subtitle"
        >
          Every journey feels beautiful when you are with me
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="pg-quote-highlight"
        >
          <span>✨</span>
          <span>Tumhara saath ho toh zindagi ka har raasta khoobsurat lagta hai</span>
          <span style={{ color: '#c83750' }}>♥</span>
        </motion.div>

        {/* Staggered Centered Polaroid Collage */}
        <div className="pg-collage-grid">
          {POLAROID_SLOTS.map((slot, index) => (
            <motion.div
              key={slot.id}
              className="pg-polaroid-slot"
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setLightboxIndex(index)
                  }
                }}
                aria-label={slot.label}
                className="pg-polaroid-card"
                style={{
                  transform: `rotate(${slot.rotate}) translateY(${slot.offsetY})`,
                }}
              >
                <div
                  className="pg-washi-tape"
                  style={{ transform: `translateX(-50%) rotate(${slot.tapeRotate})` }}
                  aria-hidden="true"
                />

                <div
                  className="pg-photo-frame"
                  style={{ aspectRatio: slot.aspectRatio || '9 / 16' }}
                >
                  <img
                    src={slot.defaultSrc}
                    alt={slot.label}
                    className="pg-photo-img"
                  />
                </div>

                <div className="pg-polaroid-footer">{slot.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Torn-Paper Love Note & Continue CTA */}
        <div className="pg-bottom-row">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="pg-quote-note"
          >
            <div
              className="pg-washi-tape"
              style={{ top: '-11px', width: '56px', transform: 'translateX(-50%) rotate(1.5deg)' }}
              aria-hidden="true"
            />
            <p className="pg-quote-text">
              Every moment with you is special <span style={{ color: '#c83750' }}>♥</span>
            </p>
          </motion.div>

          <button
            type="button"
            className="pg-continue-btn"
            onClick={() => {
              updateUserState?.({ galleryCompleted: true })
              advance('letter')
            }}
          >
            <span>Continue to Love Letter</span>
            <span>💌 →</span>
          </button>
        </div>
      </div>

      {/* Clean Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxSlot && (
          <motion.div
            className="pg-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              className="pg-lightbox-polaroid"
              initial={{ scale: 0.88, opacity: 0, rotate: -2 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="pg-lightbox-close"
                aria-label="Close photo preview"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={16} />
              </button>

              <img
                src={activeLightboxSlot.defaultSrc}
                alt={activeLightboxSlot.label}
                className="pg-lightbox-img"
              />

              <div className="pg-lightbox-caption">{activeLightboxSlot.label}</div>
              <div className="pg-lightbox-sub">{activeLightboxSlot.note}</div>

              <div className="pg-lightbox-toolbar">
                <button
                  type="button"
                  className="pg-lightbox-nav"
                  onClick={() =>
                    setLightboxIndex((idx) => (idx - 1 + POLAROID_SLOTS.length) % POLAROID_SLOTS.length)
                  }
                >
                  <ChevronLeft size={15} />
                  <span>Prev</span>
                </button>

                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#7c3b49' }}>
                  {lightboxIndex + 1} / {POLAROID_SLOTS.length}
                </span>

                <button
                  type="button"
                  className="pg-lightbox-nav"
                  onClick={() => setLightboxIndex((idx) => (idx + 1) % POLAROID_SLOTS.length)}
                >
                  <span>Next</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
