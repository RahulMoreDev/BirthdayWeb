import React, { useState, useEffect, useCallback } from 'react'
import Particles from './Particles.jsx'

const STYLES = {
  screen: {
    minHeight: '100dvh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.25rem 1rem 1.75rem',
    position: 'relative',
    overflowX: 'hidden',
  },
  card: {
    background: 'rgba(255,255,255,0.07)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(212,175,55,0.3)',
    borderRadius: '24px',
    padding: 'clamp(1.5rem, 4vw, 2.5rem) clamp(1.15rem, 4vw, 2rem)',
    width: '100%',
    maxWidth: '360px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'clamp(0.95rem, 2.4vh, 1.5rem)',
    boxShadow: '0 8px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
    zIndex: 2,
    position: 'relative',
  },
  heartWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heart: {
    fontSize: '3.5rem',
    animation: 'heartbeat 1.4s ease-in-out infinite',
    filter: 'drop-shadow(0 0 16px rgba(192,57,43,0.8))',
    display: 'inline-block',
  },
  titleMain: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.6rem',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #d4af37, #f0d060, #d4af37)',
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    animation: 'shimmer 2.5s linear infinite',
    textAlign: 'center',
    letterSpacing: '0.03em',
  },
  titleScript: {
    fontFamily: 'var(--font-script)',
    fontSize: '1.4rem',
    color: '#f8c8c8',
    textAlign: 'center',
    marginTop: '-0.5rem',
  },
  subtitle: {
    fontFamily: 'var(--font-elegant, Georgia, serif)',
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.55)',
    textAlign: 'center',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  dotsRow: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '0.25rem',
  },
  numpad: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '0.75rem',
    width: '100%',
  },
  numBtn: {
    width: 'clamp(56px, 16vw, 64px)',
    height: 'clamp(56px, 16vw, 64px)',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.06)',
    border: '1.5px solid rgba(212,175,55,0.5)',
    color: '#fff',
    fontFamily: 'var(--font-serif)',
    fontSize: '1.3rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background 0.2s, box-shadow 0.2s, transform 0.1s',
    margin: '0 auto',
    userSelect: 'none',
    WebkitUserSelect: 'none',
  },
  errorMsg: {
    fontFamily: 'var(--font-body)',
    fontSize: '0.8rem',
    color: '#ff8080',
    textAlign: 'center',
    minHeight: '1.2em',
    letterSpacing: '0.03em',
  },
  continueBtn: {
    padding: '0.85rem 2.5rem',
    borderRadius: '50px',
    background: 'linear-gradient(135deg, #d4af37, #f0d060)',
    color: '#1a0a0a',
    fontFamily: 'var(--font-serif)',
    fontSize: '1rem',
    fontWeight: 700,
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 4px 20px rgba(212,175,55,0.4)',
    letterSpacing: '0.05em',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
}

const PIN_LENGTH = 4

function Dot({ filled, success }) {
  return (
    <div
      style={{
        width: '14px',
        height: '14px',
        borderRadius: '50%',
        border: `2px solid ${success ? '#4caf50' : 'rgba(212,175,55,0.7)'}`,
        background: filled
          ? success
            ? '#4caf50'
            : 'var(--gold, #d4af37)'
          : 'transparent',
        transition: 'background 0.2s, border-color 0.2s, transform 0.15s',
        transform: filled ? 'scale(1.15)' : 'scale(1)',
        boxShadow: filled
          ? success
            ? '0 0 8px #4caf50'
            : '0 0 8px rgba(212,175,55,0.7)'
          : 'none',
      }}
    />
  )
}

export default function PasscodeScreen({ config, userState, updateUserState, advance }) {
  const [input, setInput] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [error, setError] = useState('')
  const [shaking, setShaking] = useState(false)
  const [success, setSuccess] = useState(false)
  const [hoveredKey, setHoveredKey] = useState(null)

  // Inject keyframe animations once
  useEffect(() => {
    const styleId = 'passcode-keyframes'
    if (document.getElementById(styleId)) return
    const el = document.createElement('style')
    el.id = styleId
    el.textContent = `
      @keyframes heartbeat {
        0%, 100% { transform: scale(1); }
        14% { transform: scale(1.18); }
        28% { transform: scale(1); }
        42% { transform: scale(1.1); }
        56% { transform: scale(1); }
      }
      @keyframes shimmer {
        0% { background-position: 0% center; }
        100% { background-position: 200% center; }
      }
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        15% { transform: translateX(-10px); }
        30% { transform: translateX(10px); }
        45% { transform: translateX(-8px); }
        60% { transform: translateX(8px); }
        75% { transform: translateX(-4px); }
        90% { transform: translateX(4px); }
      }
      @keyframes successPulse {
        0% { box-shadow: 0 8px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1); }
        50% { box-shadow: 0 8px 80px rgba(76,175,80,0.5), 0 0 40px rgba(76,175,80,0.3), inset 0 1px 0 rgba(255,255,255,0.1); }
        100% { box-shadow: 0 8px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1); }
      }
    `
    document.head.appendChild(el)
  }, [])

  const handlePress = useCallback((val) => {
    if (success) return
    setError('')
    if (val === 'clear') {
      setInput('')
      return
    }
    if (val === 'back') {
      setInput(prev => prev.slice(0, -1))
      return
    }
    if (input.length >= PIN_LENGTH) return
    const next = input + val
    setInput(next)

    if (next.length === PIN_LENGTH) {
      if (next === String(config.passcode)) {
        setSuccess(true)
        setError('')
        updateUserState({ unlocked: true })
        setTimeout(() => advance('birthday'), 800)
      } else {
        const newAttempts = attempts + 1
        setAttempts(newAttempts)
        setShaking(true)
        setTimeout(() => {
          setShaking(false)
          setInput('')
          setError(newAttempts >= 3
            ? 'Incorrect code, try again 💔'
            : `Wrong code — ${3 - newAttempts} attempt${3 - newAttempts !== 1 ? 's' : ''} left`)
          if (newAttempts >= 3) setAttempts(0)
        }, 500)
      }
    }
  }, [input, attempts, success, config.passcode, advance, updateUserState])

  // Keyboard support
  useEffect(() => {
    const handler = (e) => {
      if (e.key >= '0' && e.key <= '9') handlePress(e.key)
      else if (e.key === 'Backspace') handlePress('back')
      else if (e.key === 'Escape') handlePress('clear')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [handlePress])

  const numBtnStyle = (key) => ({
    ...STYLES.numBtn,
    background: hoveredKey === key
      ? 'rgba(212,175,55,0.18)'
      : 'rgba(255,255,255,0.06)',
    boxShadow: hoveredKey === key
      ? '0 0 18px rgba(212,175,55,0.35)'
      : 'none',
    transform: hoveredKey === key ? 'scale(1.08)' : 'scale(1)',
  })

  const rows = [
    ['1','2','3'],
    ['4','5','6'],
    ['7','8','9'],
    ['clear','0','back'],
  ]

  const keyLabel = (k) => {
    if (k === 'clear') return 'C'
    if (k === 'back') return '⌫'
    return k
  }

  return (
    <div className="screen bg-romantic" style={STYLES.screen}>
      <Particles count={35} />

      <div
        style={{
          ...STYLES.card,
          animation: shaking
            ? 'shake 0.5s ease'
            : success
              ? 'successPulse 0.8s ease'
              : 'none',
          border: success
            ? '1px solid rgba(76,175,80,0.6)'
            : '1px solid rgba(212,175,55,0.3)',
        }}
      >
        {/* Heart */}
        <div style={STYLES.heartWrapper}>
          <span style={{
            ...STYLES.heart,
            filter: success
              ? 'drop-shadow(0 0 20px #4caf50)'
              : 'drop-shadow(0 0 16px rgba(192,57,43,0.8))',
          }}>
            {success ? '💚' : '❤️'}
          </span>
        </div>

        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={STYLES.titleMain}>A Special World</div>
          <div style={STYLES.titleScript}>For Payal ❤️</div>
        </div>

        {/* Subtitle */}
        <p style={STYLES.subtitle}>
          {success ? 'Unlocking your world…' : 'Enter the secret code to unlock your world'}
        </p>

        {/* Dots */}
        <div style={STYLES.dotsRow}>
          {Array.from({ length: PIN_LENGTH }).map((_, i) => (
            <Dot key={i} filled={i < input.length} success={success} />
          ))}
        </div>

        {/* Numpad */}
        {!success && (
          <div style={{ width: '100%' }}>
            {rows.map((row, ri) => (
              <div
                key={ri}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '0.65rem',
                  marginBottom: ri < rows.length - 1 ? '0.65rem' : 0,
                }}
              >
                {row.map((k) => (
                  <button
                    key={k}
                    style={numBtnStyle(k)}
                    onMouseEnter={() => setHoveredKey(k)}
                    onMouseLeave={() => setHoveredKey(null)}
                    onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.93)' }}
                    onMouseUp={e => { e.currentTarget.style.transform = hoveredKey === k ? 'scale(1.08)' : 'scale(1)' }}
                    onClick={() => handlePress(k)}
                    aria-label={k === 'back' ? 'Backspace' : k === 'clear' ? 'Clear' : k}
                  >
                    {k === 'clear' ? (
                      <span style={{ fontSize: '0.75rem', letterSpacing: '0.03em', color: 'rgba(255,255,255,0.7)' }}>CLR</span>
                    ) : k === 'back' ? (
                      <span style={{ fontSize: '1.2rem' }}>⌫</span>
                    ) : (
                      <span>{k}</span>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        <div style={STYLES.errorMsg}>{error}</div>
      </div>
    </div>
  )
}
