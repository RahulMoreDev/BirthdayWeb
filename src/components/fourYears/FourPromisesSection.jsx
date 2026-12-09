import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles, ArrowRight } from 'lucide-react'
import { FOUR_PROMISES } from './fourYearsData.js'

export default function FourPromisesSection({ recipientName, onContinue }) {
  const [sealedIds, setSealedIds] = useState([])

  const toggleSeal = (id) => {
    setSealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <>
      {/* Four Years, Four Promises */}
      <motion.section
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.65 }}
      >
        <div className="fy-section-header">
          <span className="fy-section-eyebrow">Vows From My Heart</span>
          <h2 className="fy-section-heading">
            Four Years, <em>Four Promises</em>
          </h2>
          <p className="fy-section-desc">
            For every year we have shared, a promise I intend to keep for all the years ahead.
          </p>
        </div>

        <div className="fy-promises-grid">
          {FOUR_PROMISES.map((promise, index) => {
            const isSealed = sealedIds.includes(promise.id)
            return (
              <motion.div
                key={promise.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={() => toggleSeal(promise.id)}
                className="fy-promise-card"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    toggleSeal(promise.id)
                  }
                }}
                style={{
                  borderColor: isSealed ? '#d4af37' : undefined,
                  boxShadow: isSealed
                    ? '0 22px 50px rgba(0,0,0,0.55), 0 0 32px rgba(212,175,55,0.35)'
                    : undefined,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="fy-promise-seal">
                    <Sparkles size={14} color="#b8860b" />
                    <span>{promise.roman}</span>
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: isSealed ? '#8b1e36' : '#9c6874',
                    }}
                  >
                    <Heart
                      size={14}
                      fill={isSealed ? '#8b1e36' : 'none'}
                      color={isSealed ? '#8b1e36' : '#9c6874'}
                    />
                    <span>{isSealed ? 'Sealed ❤️' : 'Tap to Seal'}</span>
                  </span>
                </div>

                <h3 className="fy-promise-title">{promise.title}</h3>
                <p className="fy-promise-text">{promise.detail}</p>
                <div className="fy-promise-sig">— {promise.signature}</div>
              </motion.div>
            )
          })}
        </div>
      </motion.section>

      {/* Emotional Final Message */}
      <motion.section
        initial={{ opacity: 0, scale: 0.97, y: 22 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="fy-final-card">
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(244,167,185,0.22), rgba(212,175,55,0.2))',
              border: '1px solid rgba(232, 207, 160, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Heart size={24} color="#f4a7b9" fill="#f4a7b9" />
          </div>

          <span className="fy-section-eyebrow">Always & Forever, {recipientName}</span>

          <blockquote className="fy-final-quote">
            “Four years have passed, but my favourite chapter is still the one we haven&apos;t
            written yet. I want to create many more memories with you.”
          </blockquote>

          <div className="fy-divider" aria-hidden="true">
            <span className="fy-divider-line" />
            <span className="fy-divider-emblem">❦ ✦ ❦</span>
            <span className="fy-divider-line" />
          </div>

          <button
            type="button"
            className="fy-continue-btn cta-smooth-btn cta-smooth-glow"
            onClick={onContinue}
          >
            <span>Continue to Our Photo Gallery</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </motion.section>
    </>
  )
}
