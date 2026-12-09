import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Heart } from 'lucide-react'
import { LOVE_ROSES } from './fourYearsData.js'

const STAGE_STARS = [
  { id: 's1', top: '6%', left: '5%', size: '14px', delay: '0s' },
  { id: 's2', top: '12%', right: '7%', size: '16px', delay: '0.6s' },
  { id: 's3', bottom: '10%', left: '8%', size: '12px', delay: '1.1s' },
  { id: 's4', bottom: '8%', right: '6%', size: '15px', delay: '0.3s' },
  { id: 's5', top: '46%', left: '48%', size: '11px', delay: '0.9s' },
]

function RoseFramedPhoto({ rose, bloomed, active, burstKey }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Bright twinkling stars around bloomed/active rose frame */}
      {bloomed && (
        <>
          <span
            className="fy-star-sparkle"
            style={{ top: '-7px', right: '-5px', fontSize: active ? '16px' : '13px', animationDelay: '0s' }}
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="fy-star-sparkle"
            style={{ bottom: '12px', left: '-6px', fontSize: active ? '14px' : '11px', animationDelay: '0.7s' }}
            aria-hidden="true"
          >
            ✦
          </span>
          <span
            className="fy-star-sparkle"
            style={{ top: '12px', left: '-5px', fontSize: '10px', animationDelay: '1.2s' }}
            aria-hidden="true"
          >
            ✧
          </span>
        </>
      )}

      {/* Expanding golden bloom ring on tap / bloom */}
      {active && <span key={`ring-${burstKey}`} className="fy-rose-bloom-ring" aria-hidden="true" />}

      {/* Ornate Portrait Rose Frame with organic growing surge */}
      <motion.div
        className="fy-rose-photo-frame"
        initial={false}
        animate={{
          scale: active ? [0.9, 1.06, 1.02] : bloomed ? [0.88, 1.03, 1] : 0.92,
          y: active ? [6, -3, 0] : bloomed ? [6, -2, 0] : 2,
        }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="fy-rose-photo-inner">
          <img
            src={rose.image}
            alt={rose.label}
            className="fy-rose-photo-img"
          />
        </div>
      </motion.div>

      {/* Growing green stem beneath each rose frame */}
      <motion.div
        className="fy-rose-stem"
        animate={{
          height: bloomed ? 14 : 9,
          opacity: bloomed ? 0.95 : 0.65,
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        aria-hidden="true"
      />
    </div>
  )
}

export default function InteractiveLoveRoses({ revealedIds, onRevealRose, onRevealAll }) {
  const [selectedId, setSelectedId] = useState(LOVE_ROSES[0].id)
  const [burstKey, setBurstKey] = useState(0)

  const revealedSet = new Set(revealedIds || [])
  const activeRose = LOVE_ROSES.find((r) => r.id === selectedId) || LOVE_ROSES[0]
  const isAllBloomed = revealedSet.size === LOVE_ROSES.length

  const handleSelectRose = (roseId) => {
    setSelectedId(roseId)
    setBurstKey((k) => k + 1)
    onRevealRose(roseId)
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65 }}
    >
      <div className="fy-section-header">
        <span className="fy-section-eyebrow">Interactive Rose Garden ✨</span>
        <h2 className="fy-section-heading">
          4 Things I Love <em>About You</em>
        </h2>
        <p className="fy-section-desc">
          Tap each framed rose to watch it grow, bloom with starlight, and uncover a reason my heart belongs to you.
        </p>
      </div>

      <div className="fy-roses-stage">
        {/* Ambient bright stars on the stage */}
        {STAGE_STARS.map((star) => (
          <span
            key={star.id}
            className="fy-star-sparkle"
            style={{
              top: star.top,
              bottom: star.bottom,
              left: star.left,
              right: star.right,
              fontSize: star.size,
              animationDelay: star.delay,
            }}
            aria-hidden="true"
          >
            ✦
          </span>
        ))}

        {/* Left: 4 Framed Portrait Rose Cards */}
        <div className="fy-rose-garden">
          <div className="fy-rose-buttons-grid">
            {LOVE_ROSES.map((rose, index) => {
              const bloomed = revealedSet.has(rose.id)
              const active = selectedId === rose.id
              return (
                <motion.button
                  key={rose.id}
                  type="button"
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelectRose(rose.id)}
                  className={`fy-rose-node ${bloomed ? 'is-bloomed' : ''} ${active ? 'is-active' : ''}`}
                  style={{ animationDelay: `${index * 0.4}s` }}
                >
                  <RoseFramedPhoto
                    rose={rose}
                    bloomed={bloomed}
                    active={active}
                    burstKey={burstKey}
                  />

                  <span className="fy-rose-label">{rose.label}</span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: bloomed ? '#ffe8a3' : 'rgba(249,213,220,0.68)',
                      textShadow: bloomed ? '0 0 10px rgba(255, 232, 163, 0.55)' : 'none',
                    }}
                  >
                    {bloomed ? 'Bloomed ✦' : 'Tap to Bloom'}
                  </span>
                </motion.button>
              )
            })}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              gap: '0.75rem',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-elegant)',
                fontStyle: 'italic',
                fontSize: '1.02rem',
                color: '#ffe8a3',
              }}
            >
              {revealedSet.size} of 4 roses bloomed ✦
            </span>

            {!isAllBloomed && (
              <button
                type="button"
                onClick={() => {
                  onRevealAll()
                  setBurstKey((k) => k + 1)
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.48rem 1rem',
                  borderRadius: '999px',
                  background: 'linear-gradient(135deg, rgba(255, 232, 163, 0.25), rgba(212, 175, 55, 0.18))',
                  border: '1px solid rgba(255, 232, 163, 0.65)',
                  color: '#fff3c4',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  boxShadow: '0 0 16px rgba(255, 224, 130, 0.25)',
                }}
              >
                <Sparkles size={13} />
                <span>Bloom All Roses</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Active Rose Message Card with Framed Portrait Rose */}
        <div className="fy-rose-reveal-card" style={{ position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeRose.id}-${burstKey}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
            >
              <div className="fy-rose-reveal-header">
                <motion.div
                  className="fy-rose-preview-frame"
                  initial={{ scale: 0.72, rotate: -4, opacity: 0 }}
                  animate={{ scale: [0.72, 1.06, 1], rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <img
                    src={activeRose.image}
                    alt={activeRose.label}
                    className="fy-rose-preview-thumb"
                  />
                </motion.div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-elegant)',
                        fontSize: '0.92rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: '#ffe8a3',
                      }}
                    >
                      Rose {activeRose.number} • {activeRose.label}
                    </span>
                    <Heart size={18} color="#f4a7b9" fill={revealedSet.has(activeRose.id) ? '#f4a7b9' : 'none'} />
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: 'clamp(1.3rem, 2.5vw, 1.75rem)',
                      color: '#fdf8f2',
                      lineHeight: 1.25,
                      marginTop: '0.3rem',
                    }}
                  >
                    {activeRose.title}
                  </h3>
                </div>
              </div>

              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.72,
                  color: 'rgba(253, 248, 242, 0.9)',
                }}
              >
                {activeRose.text}
              </p>

              <p
                style={{
                  marginTop: '0.35rem',
                  paddingTop: '0.8rem',
                  borderTop: '1px solid rgba(255, 232, 163, 0.28)',
                  fontFamily: 'var(--font-elegant)',
                  fontStyle: 'italic',
                  fontSize: '1.22rem',
                  color: '#ffeaf0',
                }}
              >
                {activeRose.quote}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  )
}
