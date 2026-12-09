import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, RotateCcw, X, Calendar, Heart } from 'lucide-react'
import { INITIAL_YEARS, LOVE_ROSES } from './fourYearsData.js'
import OurLoveStoryPoster from './OurLoveStoryPoster.jsx'
import YearMemoryDetail from './YearMemoryDetail.jsx'
import InteractiveLoveRoses from './InteractiveLoveRoses.jsx'
import FourPromisesSection from './FourPromisesSection.jsx'
import './FourYears.css'

const STORAGE_KEY_V2 = 'payal_four_years_memories_v16'
const STORAGE_KEY_V1 = 'payal_four_years_memories_v15'

const PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 13 + 4) % 96}%`,
  size: `${11 + (i % 4) * 4}px`,
  duration: `${10 + (i % 5) * 2.5}s`,
  delay: `${(i * 0.7) % 7}s`,
}))

const HEARTS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  size: `${13 + (i % 3) * 5}px`,
  duration: `${11 + (i % 4) * 3}s`,
  delay: `${(i * 1.1) % 8}s`,
}))

function mergeWithDefaults(savedYears) {
  return INITIAL_YEARS.map((defaultYear) => {
    const saved = savedYears.find((y) => y.id === defaultYear.id)
    if (!saved || !Array.isArray(saved.memories)) return defaultYear

    const savedById = new Map(saved.memories.map((m) => [m.id, m]))
    const mergedDefaultSlots = defaultYear.memories.map((slot) => {
      const old = savedById.get(slot.id)
      return old && old.photo && old.photo.startsWith('data:') ? { ...slot, photo: old.photo } : slot
    })
    const defaultIds = new Set(defaultYear.memories.map((m) => m.id))
    const extraCustomSlots = saved.memories.filter((m) => !defaultIds.has(m.id))

    return {
      ...defaultYear,
      memories: [...mergedDefaultSlots, ...extraCustomSlots],
    }
  })
}

function loadStoredYears() {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2)
    if (rawV2) {
      const parsed = JSON.parse(rawV2)
      if (Array.isArray(parsed) && parsed.length === 4) {
        return parsed
      }
    }
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1)
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1)
      if (Array.isArray(parsedV1) && parsedV1.length === 4) {
        return mergeWithDefaults(parsedV1)
      }
    }
  } catch {}
  return INITIAL_YEARS
}

export default function FourYearsScreen({ config, updateUserState, advance }) {
  const recipientName = config?.recipientName || 'Payal'
  const yearRefs = useRef({})

  const [years, setYears] = useState(loadStoredYears)
  const [highlightedYearId, setHighlightedYearId] = useState(INITIAL_YEARS[0].id)
  const [revealedRoseIds, setRevealedRoseIds] = useState([LOVE_ROSES[0].id])
  const [lightboxItem, setLightboxItem] = useState(null)
  const [storageWarning, setStorageWarning] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(years))
      setStorageWarning('')
    } catch {
      setStorageWarning('Browser storage is full — newest large photos may not persist after refresh.')
    }
  }, [years])

  useEffect(() => {
    if (!lightboxItem) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxItem])

  const handleJumpToYear = (yearId) => {
    setHighlightedYearId(yearId)
    const el = yearRefs.current[yearId]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleUpdateMemory = (yearId, memoryId, updates) => {
    setYears((prev) =>
      prev.map((year) => {
        if (year.id !== yearId) return year
        return {
          ...year,
          memories: year.memories.map((m) =>
            m.id === memoryId ? { ...m, ...updates } : m
          ),
        }
      })
    )
  }

  const handleAddMemory = (yearId, newMemory) => {
    setYears((prev) =>
      prev.map((year) =>
        year.id === yearId
          ? { ...year, memories: [...year.memories, newMemory] }
          : year
      )
    )
  }

  const handleDeleteMemory = (yearId, memoryId) => {
    setYears((prev) =>
      prev.map((year) => {
        if (year.id !== yearId || year.memories.length <= 1) return year
        return {
          ...year,
          memories: year.memories.filter((m) => m.id !== memoryId),
        }
      })
    )
  }

  const handleResetMemories = () => {
    if (window.confirm('Reset all 4 Years memories back to the original placeholders?')) {
      setYears(INITIAL_YEARS)
      try {
        localStorage.removeItem(STORAGE_KEY_V2)
        localStorage.removeItem(STORAGE_KEY_V1)
      } catch {}
    }
  }

  const handleRevealRose = (roseId) => {
    setRevealedRoseIds((prev) => (prev.includes(roseId) ? prev : [...prev, roseId]))
  }

  const handleRevealAllRoses = () => {
    setRevealedRoseIds(LOVE_ROSES.map((r) => r.id))
  }

  const handleContinue = () => {
    updateUserState?.({ fourYearsCompleted: true })
    advance('gallery')
  }

  return (
    <div className="fy-root">
      {/* Subtle Floating Rose Petals & Hearts */}
      <div className="fy-ambient-layer" aria-hidden="true">
        {PETALS.map((p) => (
          <div
            key={`petal-${p.id}`}
            className="fy-petal"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
        {HEARTS.map((h) => (
          <div
            key={`heart-${h.id}`}
            className="fy-floating-heart"
            style={{
              left: h.left,
              fontSize: h.size,
              animationDuration: h.duration,
              animationDelay: h.delay,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <div className="fy-container">
        {/* 1. Introduction Hero */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="fy-hero"
        >
          <h1 className="fy-hero-title">
            4 Years, <span className="fy-hero-title-italic">1 Beautiful Story</span>
          </h1>

          <p className="fy-hero-quote">
            “Every moment with you became a memory I never want to forget.”
          </p>

          <p className="fy-hero-sub">
            A continuous timeline of our love journey — dedicated to you, {recipientName}.
          </p>

          <div className="fy-milestone-strip">
            <span className="fy-milestone-chip">4 Years Side by Side</span>
            <span className="fy-milestone-chip">48 Months of Laughter</span>
            <span className="fy-milestone-chip">1 Forever Heart</span>
          </div>
        </motion.header>

        <div className="fy-divider" aria-hidden="true">
          <span className="fy-divider-line" />
          <span className="fy-divider-emblem">❦ ✦ ❦</span>
          <span className="fy-divider-line" />
        </div>

        {/* 2. Four Year Cards + 3. Direct Continuous 4-Year Photo Timeline Flow */}
        <section>
          <div className="fy-section-header">
            <span className="fy-section-eyebrow">Our 4-Year Love Timeline</span>
            <h2 className="fy-section-heading">
              Year by Year, <em>Memory by Memory</em>
            </h2>
            <p className="fy-section-desc">
              Scroll directly through all four years below — or tap any year card to jump straight to it and upload multiple photos for each chapter.
            </p>
          </div>

          <div className="fy-years-grid">
            {years.map((year) => {
              const isHighlighted = year.id === highlightedYearId
              const uploadedCount = year.memories.filter((m) => Boolean(m.photo || m.video)).length
              return (
                <motion.button
                  key={year.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleJumpToYear(year.id)}
                  className={`fy-year-card ${isHighlighted ? 'is-active' : ''}`}
                >
                  <span className="fy-year-numeral">{year.roman}</span>
                  <span className="fy-year-badge">
                    {year.yearLabel} • {year.badge}
                  </span>
                  <h3 className="fy-year-title">
                    {year.yearLabel}: {year.title}
                  </h3>
                  <p className="fy-year-tagline">{year.tagline}</p>

                  <div className="fy-year-footer">
                    <span>
                      {uploadedCount > 0
                        ? `${uploadedCount} / ${year.memories.length} photos`
                        : `${year.memories.length} photo slots`}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontWeight: 700 }}>
                      View in Flow
                      <ChevronDown size={14} />
                    </span>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {storageWarning && (
            <p
              style={{
                marginTop: '1rem',
                textAlign: 'center',
                color: '#f9d5dc',
                fontSize: '0.85rem',
              }}
            >
              {storageWarning}
            </p>
          )}

          {/* Framed "OUR LOVE story" Keepsake Timeline (Polaroid + Heart Spine + Dates) */}
          <OurLoveStoryPoster
            years={years}
            onJumpToYear={handleJumpToYear}
            onUpdateMemory={handleUpdateMemory}
          />

          {/* Direct Continuous Timeline Flow: Year 1 -> Year 2 -> Year 3 -> Year 4 */}
          <div className="fy-flow-timeline">
            <div className="fy-flow-spine" aria-hidden="true" />
            {years.map((year) => (
              <motion.div
                key={year.id}
                ref={(el) => {
                  yearRefs.current[year.id] = el
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                onViewportEnter={() => setHighlightedYearId(year.id)}
                className={`fy-flow-year-block ${year.id === highlightedYearId ? 'is-highlighted' : ''}`}
              >
                <div className="fy-flow-node" aria-hidden="true">
                  {year.roman}
                </div>
                <YearMemoryDetail
                  year={year}
                  onUpdateMemory={handleUpdateMemory}
                  onAddMemory={handleAddMemory}
                  onDeleteMemory={handleDeleteMemory}
                  onOpenLightbox={setLightboxItem}
                />
              </motion.div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button
              type="button"
              onClick={handleResetMemories}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                background: 'transparent',
                color: 'rgba(249, 213, 220, 0.55)',
                fontSize: '0.78rem',
                padding: '0.3rem 0.6rem',
              }}
            >
              <RotateCcw size={12} />
              <span>Reset year memories to defaults</span>
            </button>
          </div>
        </section>

        {/* 4. "4 Things I Love About You" Interactive Rose Animation */}
        <InteractiveLoveRoses
          revealedIds={revealedRoseIds}
          onRevealRose={handleRevealRose}
          onRevealAll={handleRevealAllRoses}
        />

        {/* 5. Four Years, Four Promises + 6. Emotional Final Message */}
        <FourPromisesSection
          recipientName={recipientName}
          onContinue={handleContinue}
        />
      </div>

      {/* Photo Lightbox Preview */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fy-lightbox-overlay"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fy-lightbox-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close photo preview"
                onClick={() => setLightboxItem(null)}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(18, 4, 8, 0.8)',
                  border: '1px solid rgba(232, 207, 160, 0.5)',
                  color: '#fdf8f2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <X size={18} />
              </button>

              {lightboxItem.video ? (
                <video
                  src={lightboxItem.video}
                  controls
                  autoPlay
                  playsInline
                  className="fy-lightbox-img"
                  style={{
                    filter:
                      lightboxItem.memory?.videoFilter ||
                      'brightness(1.06) contrast(1.05) saturate(1.08)',
                  }}
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.memory.momentTitle}
                  className="fy-lightbox-img"
                />
              )}

              <div className="fy-lightbox-meta">
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    fontSize: '0.8rem',
                    color: '#e8cfa0',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Calendar size={13} />
                  <span>{lightboxItem.memory.date}</span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    margin: '0.35rem 0 0.5rem',
                  }}
                >
                  {lightboxItem.memory.momentTitle}
                </h3>
                <p style={{ fontSize: '0.96rem', lineHeight: 1.6, color: 'rgba(253,248,242,0.86)' }}>
                  {lightboxItem.memory.description}
                </p>
                <p
                  style={{
                    marginTop: '0.75rem',
                    fontFamily: 'var(--font-elegant)',
                    fontStyle: 'italic',
                    fontSize: '1.15rem',
                    color: '#f9d5dc',
                  }}
                >
                  <Heart size={13} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: '-2px' }} />
                  {lightboxItem.memory.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
