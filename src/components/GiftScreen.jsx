import React, { useState, useEffect } from 'react'

export default function GiftScreen({ config, userState, updateUserState, advance }) {
  const recipientName = config?.recipientName || 'Payal'
  const gift = config?.giftContent || {
    title: 'A Special Day Planned Just For You 🎁',
    description: 'Because you mean everything to me, today is entirely in your honor.',
    reveal: 'Let us celebrate your birthday with memories that will make you smile for years to come. Next up: we choose your dream date! 💕',
  }

  const [opened, setOpened] = useState(false)
  const [unwrapping, setUnwrapping] = useState(false)

  const handleOpenGift = () => {
    if (opened || unwrapping) return
    setUnwrapping(true)

    setTimeout(() => {
      setOpened(true)
      setUnwrapping(false)
      updateUserState?.({ giftCompleted: true })
    }, 900)
  }

  const confettiPieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${(i * 9) % 96}%`,
    color: ['#ffd700', '#ff4d6d', '#a78bfa', '#38bdf8', '#34d399', '#f43f5e'][i % 6],
    delay: `${(i * 0.08) % 1.5}s`,
    duration: `${2 + (i % 3)}s`,
    size: `${6 + (i % 4) * 3}px`,
  }))

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes floatLid {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-80px) rotate(-15deg);
            opacity: 0.9;
          }
          100% {
            transform: translateY(-160px) rotate(-28deg);
            opacity: 0;
          }
        }

        @keyframes giftGlow {
          0%, 100% {
            filter: drop-shadow(0 0 15px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 35px rgba(230, 57, 70, 0.3));
          }
          50% {
            filter: drop-shadow(0 0 25px rgba(212, 175, 55, 0.7)) drop-shadow(0 0 55px rgba(230, 57, 70, 0.6));
          }
        }

        @keyframes ribbonUntie {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.6) rotate(35deg);
            opacity: 0;
          }
        }

        @keyframes revealCard {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes confettiDrop {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
      `}</style>

      {/* Confetti Explosion on Gift Open */}
      {opened && (
        <div style={styles.confettiLayer}>
          {confettiPieces.map(c => (
            <div
              key={c.id}
              style={{
                position: 'absolute',
                top: 0,
                left: c.left,
                width: c.size,
                height: c.size,
                background: c.color,
                borderRadius: c.id % 2 === 0 ? '50%' : '2px',
                animation: `confettiDrop ${c.duration} ${c.delay} linear infinite`,
              }}
            />
          ))}
        </div>
      )}

      <div style={styles.content}>
        <h1 style={styles.title}>
          A Token of Love For <span style={styles.nameHighlight}>{recipientName}</span>
        </h1>

        <p style={styles.subtitle}>
          {!opened ? 'Tap the golden ribbon to unwrap your gift' : 'Your birthday wish is granted! ✨'}
        </p>

        {/* 3D Gift Box Animation Area */}
        <div style={styles.stage}>
          {!opened ? (
            <div
              onClick={handleOpenGift}
              style={{
                ...styles.giftBoxWrapper,
                cursor: 'pointer',
                animation: 'giftGlow 3s infinite ease-in-out',
              }}
            >
              {/* Gift Box Lid */}
              <div
                style={{
                  ...styles.giftLid,
                  animation: unwrapping ? 'floatLid 1s forwards ease-out' : 'none',
                }}
              >
                {/* Ribbon Bow on top */}
                <div
                  style={{
                    ...styles.ribbonBow,
                    animation: unwrapping ? 'ribbonUntie 0.8s forwards' : 'none',
                  }}
                >
                  <div style={{ ...styles.bowLoop, ...styles.bowLoopLeft }} />
                  <div style={{ ...styles.bowLoop, ...styles.bowLoopRight }} />
                  <div style={styles.bowKnot} />
                </div>
                {/* Horizontal Ribbon on Lid */}
                <div style={styles.lidRibbonHoriz} />
                <div style={styles.lidRibbonVert} />
              </div>

              {/* Gift Box Base */}
              <div style={styles.giftBase}>
                <div style={styles.baseRibbonVert} />
                <div style={styles.baseRibbonHoriz} />
                <div style={styles.giftTag}>
                  <span>For: Payal ❤️</span>
                </div>
              </div>
            </div>
          ) : (
            /* Revealed Gift Card */
            <div style={styles.revealedCard}>
              <div style={styles.sparkleHeader}>✨ 🎁 ✨</div>
              <h2 style={styles.revealedTitle}>{gift.title}</h2>
              <div style={styles.goldDivider} />
              <p style={styles.revealedDesc}>{gift.description}</p>
              <div style={styles.revealHighlightBox}>
                <p style={styles.revealText}>{gift.reveal}</p>
              </div>
            </div>
          )}
        </div>

        {/* Action Button after gift is opened */}
        {opened && (
          <div style={styles.actionRow}>
            <button
              className="cta-smooth-btn cta-smooth-glow mobile-full-cta"
              onClick={() => {
                updateUserState?.({ giftCompleted: true })
                advance('planner')
              }}
              style={styles.continueBtn}
            >
              <span>Plan Our Dream Date</span>
              <span style={{ fontSize: '1.25rem' }}>🥂 →</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    background: 'radial-gradient(circle at 50% 30%, #2b0b14 0%, #150508 55%, #080204 100%)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.5rem 1rem 2.5rem',
    position: 'relative',
    overflowX: 'hidden',
  },
  confettiLayer: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 10,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '600px',
    width: '100%',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.4rem',
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(1.9rem, 4vw, 2.6rem)',
    fontWeight: 700,
    margin: 0,
  },
  nameHighlight: {
    fontFamily: "'Dancing Script', cursive",
    color: '#ff758f',
    fontSize: '1.25em',
  },
  subtitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1.05rem, 2.2vw, 1.25rem)',
    color: 'rgba(255, 230, 230, 0.8)',
    fontStyle: 'italic',
    margin: 0,
  },
  stage: {
    minHeight: '260px',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '1rem 0',
  },
  giftBoxWrapper: {
    position: 'relative',
    width: '180px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transition: 'transform 0.3s ease',
  },
  giftLid: {
    width: '196px',
    height: '48px',
    background: 'linear-gradient(135deg, #e63946 0%, #b80028 100%)',
    borderRadius: '8px 8px 3px 3px',
    border: '2px solid rgba(255, 215, 0, 0.7)',
    position: 'relative',
    zIndex: 3,
    boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
  },
  ribbonBow: {
    position: 'absolute',
    top: '-32px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '60px',
    height: '35px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 4,
  },
  bowLoop: {
    width: '28px',
    height: '22px',
    border: '3px solid #ffd700',
    background: 'radial-gradient(circle, #fde047, #d4af37)',
    borderRadius: '50% 50% 20% 50%',
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
  },
  bowLoopLeft: {
    transform: 'rotate(-25deg)',
    marginRight: '-6px',
  },
  bowLoopRight: {
    transform: 'rotate(25deg) scaleX(-1)',
    marginLeft: '-6px',
  },
  bowKnot: {
    position: 'absolute',
    width: '14px',
    height: '14px',
    background: '#ffd700',
    borderRadius: '50%',
    border: '2px solid #b45309',
    zIndex: 5,
  },
  lidRibbonHoriz: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: '16px',
    transform: 'translateY(-50%)',
    background: 'linear-gradient(to bottom, #fde047, #d4af37, #b45309)',
  },
  lidRibbonVert: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: '18px',
    transform: 'translateX(-50%)',
    background: 'linear-gradient(to right, #fde047, #d4af37, #b45309)',
  },
  giftBase: {
    width: '176px',
    height: '140px',
    background: 'linear-gradient(135deg, #c9184a 0%, #800f2f 100%)',
    borderRadius: '0 0 10px 10px',
    border: '2px solid rgba(255, 215, 0, 0.7)',
    borderTop: 'none',
    position: 'relative',
    marginTop: '-4px',
    boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
  },
  baseRibbonVert: {
    position: 'absolute',
    left: '50%',
    top: 0,
    bottom: 0,
    width: '18px',
    transform: 'translateX(-50%)',
    background: 'linear-gradient(to right, #fde047, #d4af37, #b45309)',
  },
  baseRibbonHoriz: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: '18px',
    transform: 'translateY(-50%)',
    background: 'linear-gradient(to bottom, #fde047, #d4af37, #b45309)',
  },
  giftTag: {
    position: 'absolute',
    right: '-16px',
    bottom: '22px',
    background: '#fff9e6',
    color: '#800f2f',
    padding: '0.25rem 0.65rem',
    borderRadius: '4px',
    fontFamily: "'Dancing Script', cursive",
    fontSize: '0.95rem',
    fontWeight: 700,
    boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
    transform: 'rotate(-12deg)',
    border: '1px solid #d4af37',
  },
  revealedCard: {
    background: 'rgba(255, 255, 255, 0.08)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '2px solid rgba(212, 175, 55, 0.5)',
    borderRadius: '20px',
    padding: 'clamp(1.5rem, 5vw, 2.4rem) clamp(1.15rem, 4.5vw, 2rem)',
    maxWidth: '520px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0,0,0,0.7), inset 0 0 25px rgba(212, 175, 55, 0.2)',
    animation: 'revealCard 0.8s ease-out forwards',
  },
  sparkleHeader: {
    fontSize: '1.8rem',
    marginBottom: '0.5rem',
  },
  revealedTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#ffe5ec',
    margin: 0,
  },
  goldDivider: {
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(212, 175, 55, 0.7), transparent)',
    margin: '1rem 0',
  },
  revealedDesc: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '1.2rem',
    fontStyle: 'italic',
    color: '#ffccd5',
    lineHeight: 1.6,
    margin: '0 0 1rem',
  },
  revealHighlightBox: {
    background: 'rgba(212, 175, 55, 0.12)',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    borderRadius: '12px',
    padding: '1rem',
  },
  revealText: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.35rem',
    color: '#ffd166',
    margin: 0,
    lineHeight: 1.5,
  },
  actionRow: {
    marginTop: '1.5rem',
  },
  continueBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
    background: 'linear-gradient(135deg, #d4af37 0%, #f39c12 50%, #c0392b 100%)',
    color: '#fff',
    border: 'none',
    padding: '0.95rem 2.4rem',
    borderRadius: '35px',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.05rem',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(212, 175, 55, 0.35)',
    transition: 'all 0.3s ease',
  },
}
