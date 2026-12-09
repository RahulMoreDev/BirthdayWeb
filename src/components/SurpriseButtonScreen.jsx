import React, { useState } from 'react'

export default function SurpriseButtonScreen({ config, userState, updateUserState, advance }) {
  const recipientName = config?.recipientName || 'Payal'
  const [clicked, setClicked] = useState(false)

  const handleSurpriseClick = () => {
    setClicked(true)
    updateUserState?.({ surpriseCompleted: true })
    setTimeout(() => {
      advance('gift')
    }, 1200)
  }

  // Floating ambient bubbles
  const floatingLights = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${(i * 17) % 95}%`,
    top: `${(i * 23) % 90}%`,
    size: `${6 + (i % 4) * 8}px`,
    delay: `${(i * 0.3) % 4}s`,
    duration: `${3 + (i % 3) * 2}s`,
  }))

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes mysteriousPulse {
          0%, 100% {
            transform: scale(1);
            box-shadow: 0 0 35px rgba(230, 57, 70, 0.7), 0 0 80px rgba(212, 175, 55, 0.5), inset 0 0 25px rgba(255, 255, 255, 0.3);
          }
          50% {
            transform: scale(1.08);
            box-shadow: 0 0 65px rgba(230, 57, 70, 0.95), 0 0 120px rgba(212, 175, 55, 0.8), inset 0 0 45px rgba(255, 255, 255, 0.6);
          }
        }

        @keyframes ringExpand {
          0% {
            transform: scale(0.9);
            opacity: 0.8;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }

        @keyframes explodeZoom {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.4);
            opacity: 0.9;
          }
          100% {
            transform: scale(3.5);
            opacity: 0;
          }
        }
      `}</style>

      {/* Floating Lights */}
      <div style={styles.lightsLayer}>
        {floatingLights.map(l => (
          <div
            key={l.id}
            style={{
              position: 'absolute',
              left: l.left,
              top: l.top,
              width: l.size,
              height: l.size,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fde047 10%, rgba(244, 63, 94, 0.8) 70%, transparent 100%)',
              opacity: 0.5,
              animation: `mysteriousPulse ${l.duration} ${l.delay} infinite ease-in-out`,
            }}
          />
        ))}
      </div>

      <div style={styles.content}>
        <div style={styles.badge}>Almost There • One Final Mystery</div>

        <h1 style={styles.title}>
          Are You Ready, <span style={styles.nameHighlight}>{recipientName}</span>?
        </h1>

        <p style={styles.description}>
          Behind this button lies something prepared especially for you with all my heart.
          Take a deep breath and touch to reveal your birthday gift.
        </p>

        {/* The Giant Mystical Button */}
        <div style={styles.buttonWrapper}>
          {/* Ambient expanding wave rings */}
          {!clicked && (
            <>
              <div style={{ ...styles.ring, animation: 'ringExpand 2.8s infinite cubic-bezier(0.2, 0.8, 0.2, 1)' }} />
              <div style={{ ...styles.ring, animation: 'ringExpand 2.8s 1.4s infinite cubic-bezier(0.2, 0.8, 0.2, 1)' }} />
            </>
          )}

          <button
            onClick={handleSurpriseClick}
            disabled={clicked}
            style={{
              ...styles.surpriseBtn,
              animation: clicked ? 'explodeZoom 1.2s forwards ease-in' : 'mysteriousPulse 2.4s infinite ease-in-out',
            }}
          >
            <div style={styles.btnInner}>
              <span style={styles.btnIcon}>🎁</span>
              <span style={styles.btnText}>Open Surprise</span>
              <span style={styles.btnSubtext}>Touch gently ✨</span>
            </div>
          </button>
        </div>

        {clicked && (
          <div style={styles.unfoldingNotice}>
            <span>Opening something truly special...</span>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    background: 'radial-gradient(circle at 50% 50%, #290812 0%, #150308 60%, #080103 100%)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.5rem 1rem 2.5rem',
    position: 'relative',
    overflowX: 'hidden',
  },
  lightsLayer: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
  },
  content: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '560px',
    width: '100%',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.6rem',
  },
  badge: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    color: '#d4af37',
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    padding: '0.35rem 1.2rem',
    borderRadius: '25px',
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(2rem, 4.5vw, 2.9rem)',
    fontWeight: 700,
    margin: 0,
    lineHeight: 1.2,
  },
  nameHighlight: {
    fontFamily: "'Dancing Script', cursive",
    color: '#ff758f',
    fontSize: '1.25em',
  },
  description: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1.1rem, 2.4vw, 1.3rem)',
    color: 'rgba(255, 230, 230, 0.8)',
    fontStyle: 'italic',
    lineHeight: 1.6,
    margin: 0,
    maxWidth: '460px',
  },
  buttonWrapper: {
    position: 'relative',
    width: 'min(210px, 60vw)',
    height: 'min(210px, 60vw)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '1.25rem 0',
  },
  ring: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    border: '2px solid rgba(212, 175, 55, 0.6)',
    pointerEvents: 'none',
  },
  surpriseBtn: {
    width: 'min(175px, 50vw)',
    height: 'min(175px, 50vw)',
    borderRadius: '50%',
    background: 'radial-gradient(circle at 35% 30%, #ff4d6d 0%, #c9184a 50%, #590d22 100%)',
    border: '3px solid #d4af37',
    cursor: 'pointer',
    position: 'relative',
    zIndex: 3,
    padding: 0,
    outline: 'none',
  },
  btnInner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.35rem',
  },
  btnIcon: {
    fontSize: '2.6rem',
    filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.4))',
  },
  btnText: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#fff',
    letterSpacing: '0.04em',
    textShadow: '0 2px 4px rgba(0,0,0,0.6)',
  },
  btnSubtext: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '0.85rem',
    fontStyle: 'italic',
    color: '#ffe5ec',
  },
  unfoldingNotice: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.6rem',
    color: '#d4af37',
    animation: 'mysteriousPulse 1.5s infinite',
  },
}
