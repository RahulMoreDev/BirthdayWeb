import React, { useState, useEffect, useRef } from 'react'

export default function RosesScreen({ config, userState, updateUserState, advance }) {
  const containerRef = useRef(null)
  const [bloomed, setBloomed] = useState(false)
  const [showPoem, setShowPoem] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [sparkles, setSparkles] = useState([])
  const [isLoved, setIsLoved] = useState(false)

  const recipientName = config?.recipientName || 'Payal'

  useEffect(() => {
    // Stage 1: Bloom / Float In
    const t1 = setTimeout(() => setBloomed(true), 300)
    // Stage 2: Reveal Poem
    const t2 = setTimeout(() => setShowPoem(true), 1200)
    // Stage 3: Reveal Continue button
    const t3 = setTimeout(() => {
      setShowButton(true)
      updateUserState?.({ rosesCompleted: true })
    }, 2400)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  // 3D Parallax Tilt on Mouse/Touch Move
  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      x: -y * 14,
      y: x * 18,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  // Tapping the bouquet spawns floating love bursts
  const handleBouquetClick = (e) => {
    setIsLoved(true)
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newSparkles = Array.from({ length: 14 }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 100,
      y: y + (Math.random() - 0.5) * 100,
      emoji: ['🌹', '💖', '✨', '💕', '🌸', '❤️', '💫'][i % 7],
      size: 18 + Math.random() * 16,
    }))

    setSparkles(prev => [...prev, ...newSparkles])
    setTimeout(() => {
      setSparkles(prev => prev.filter(s => !newSparkles.includes(s)))
      setIsLoved(false)
    }, 1400)
  }

  // Floating rose petals in background
  const petals = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${(i * 14) % 96}%`,
    delay: `${(i * 0.35) % 5}s`,
    duration: `${6 + ((i * 1.2) % 4.5)}s`,
    size: `${14 + (i % 4) * 4}px`,
    rotation: `${(i * 40) % 360}deg`,
  }))

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes petalFall {
          0% {
            transform: translateY(-10vh) rotate(0deg) translateX(0);
            opacity: 0;
          }
          15% {
            opacity: 0.85;
          }
          50% {
            transform: translateY(50vh) rotate(180deg) translateX(25px);
          }
          100% {
            transform: translateY(110vh) rotate(360deg) translateX(-20px);
            opacity: 0;
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 35px rgba(225, 29, 72, 0.4), 0 0 65px rgba(212, 175, 55, 0.25);
          }
          50% {
            box-shadow: 0 25px 65px rgba(0,0,0,0.9), 0 0 55px rgba(225, 29, 72, 0.7), 0 0 95px rgba(212, 175, 55, 0.45);
          }
        }

        @keyframes gentleBreathing {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-8px) scale(1.015);
          }
        }

        @keyframes shineSweep {
          0% {
            transform: translateX(-120%) rotate(25deg);
          }
          20%, 100% {
            transform: translateX(220%) rotate(25deg);
          }
        }

        @keyframes sparkleUp {
          0% {
            transform: translateY(0) scale(0.6);
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) scale(1.4);
            opacity: 0;
          }
        }
      `}</style>

      {/* Floating Rose Petals Layer */}
      <div style={styles.petalsContainer}>
        {petals.map(p => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.left,
              top: '-20px',
              width: p.size,
              height: p.size,
              backgroundImage: 'radial-gradient(circle at 40% 30%, #ff4d6d, #c9184a, #800f2f)',
              borderRadius: '70% 30% 60% 40% / 50% 60% 40% 50%',
              boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
              animation: `petalFall ${p.duration} ${p.delay} infinite ease-in-out`,
              pointerEvents: 'none',
              transform: `rotate(${p.rotation})`,
            }}
          />
        ))}
      </div>

      <div style={styles.innerContent}>
        {/* Header Area */}
        <div style={styles.headerArea}>
          <span style={styles.badge}>A Special Bouquet For You 🌹</span>
          <h1 style={styles.title}>
            Roses For My Dearest <span style={styles.recipientHighlight}>{recipientName}</span> ❤️
          </h1>
          <p style={styles.subtitle}>
            A thousand words could never match the beauty you bring into this world
          </p>
        </div>

        {/* 3D Realistic Rose Bouquet Showcase */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleBouquetClick}
          style={styles.showcaseStage}
          title="Touch the bouquet for love sparkles! ✨"
        >
          {/* Sparkles on click */}
          {sparkles.map(s => (
            <div
              key={s.id}
              style={{
                position: 'absolute',
                left: s.x,
                top: s.y,
                fontSize: `${s.size}px`,
                pointerEvents: 'none',
                zIndex: 99,
                animation: 'sparkleUp 1.2s ease-out forwards',
              }}
            >
              {s.emoji}
            </div>
          ))}

          {/* 3D Tilted Card Container */}
          <div
            style={{
              ...styles.cardWrapper,
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${bloomed ? 1 : 0.85})`,
              opacity: bloomed ? 1 : 0,
              transition: bloomed
                ? 'transform 0.15s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 1s ease'
                : 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Ambient Aura Behind Image */}
            <div style={styles.ambientAura} />

            {/* The Luxury Frame */}
            <div style={styles.imageFrame}>
              <img
                src="/rose-bouquet.jpg"
                alt="A Special Rose Bouquet For Payal"
                style={styles.bouquetImg}
              />

              {/* Shimmer Light Reflection Sweep */}
              <div style={styles.shineOverlay} />

              {/* Heart Badge Floating Over Bouquet */}
              <div style={styles.heartPill}>
                <span style={{ fontSize: '1.2rem' }}>💖</span>
                <span>A Heart of Roses For Payal</span>
              </div>
            </div>

            {/* Bouquet Base Pedestal Tag */}
            <div style={styles.pedestalTag}>
              <span style={styles.tagCrown}>👑</span>
              <span style={styles.tagText}>Arranged With Endless Love</span>
              <span style={styles.tagHint}>• Tap for magic sparkles ✨</span>
            </div>
          </div>
        </div>

        {/* Romantic Poem Card */}
        <div
          style={{
            ...styles.poemCard,
            opacity: showPoem ? 1 : 0,
            transform: showPoem ? 'translateY(0)' : 'translateY(25px)',
            transition: 'opacity 1.2s ease, transform 1.2s ease',
          }}
        >
          <div style={styles.quoteIcon}>❝</div>
          <p style={styles.poemLine}>Like roses blooming in the morning light,</p>
          <p style={styles.poemLine}>Your grace makes every shadowed corner bright.</p>
          <p style={styles.poemLine}>With every petal softly drifting down,</p>
          <p style={styles.poemLineHighlight}>You wear my heart as your forever crown.</p>
          <div style={styles.poemAuthor}>— For Payal on her special day ❤️</div>
        </div>

        {/* Action Button */}
        <div
          style={{
            ...styles.buttonContainer,
            opacity: showButton ? 1 : 0,
            transform: showButton ? 'translateY(0)' : 'translateY(15px)',
            pointerEvents: showButton ? 'auto' : 'none',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <button
            className="cta-smooth-btn cta-smooth-glow mobile-full-cta"
            onClick={() => advance('fourYears')}
            style={styles.continueBtn}
          >
            <span>Walk Down Memory Lane</span>
            <span style={{ fontSize: '1.2rem' }}>📸 →</span>
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    position: 'relative',
    background: 'radial-gradient(circle at 50% 25%, #2d0a14 0%, #150408 55%, #080103 100%)',
    color: '#fff',
    overflowX: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.5rem 1rem 2.5rem',
  },
  petalsContainer: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 1,
  },
  innerContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '780px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '1.6rem',
  },
  headerArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
  },
  badge: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.2em',
    color: '#d4af37',
    padding: '0.35rem 1.1rem',
    borderRadius: '20px',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    background: 'rgba(212, 175, 55, 0.08)',
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(1.8rem, 4vw, 2.7rem)',
    fontWeight: 700,
    color: '#fff',
    lineHeight: 1.25,
    margin: 0,
    textShadow: '0 2px 10px rgba(0,0,0,0.6)',
  },
  recipientHighlight: {
    fontFamily: "'Dancing Script', cursive",
    color: '#ff758f',
    fontSize: '1.25em',
  },
  subtitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
    color: 'rgba(255, 235, 235, 0.75)',
    fontStyle: 'italic',
    maxWidth: '520px',
    lineHeight: 1.4,
    margin: 0,
  },
  showcaseStage: {
    position: 'relative',
    width: '100%',
    maxWidth: '460px',
    margin: '0.5rem auto',
    perspective: '1000px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  cardWrapper: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transformStyle: 'preserve-3d',
  },
  ambientAura: {
    position: 'absolute',
    top: '15%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'min(380px, 90vw)',
    height: 'min(380px, 90vw)',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(244, 63, 94, 0.4) 0%, rgba(212, 175, 55, 0.15) 50%, transparent 75%)',
    filter: 'blur(35px)',
    pointerEvents: 'none',
    zIndex: 1,
  },
  imageFrame: {
    position: 'relative',
    width: 'min(320px, 84vw)',
    height: 'clamp(280px, 95vw, 370px)',
    borderRadius: '28px',
    overflow: 'hidden',
    border: '3px solid #d4af37',
    background: '#120306',
    boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 35px rgba(225, 29, 72, 0.4), 0 0 65px rgba(212, 175, 55, 0.25)',
    animation: 'gentleBreathing 4.5s ease-in-out infinite, pulseGlow 4s ease-in-out infinite',
    zIndex: 2,
  },
  bouquetImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transform: 'scale(1.02)',
    transition: 'transform 0.4s ease',
  },
  shineOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '60%',
    height: '100%',
    background: 'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.25), transparent)',
    pointerEvents: 'none',
    animation: 'shineSweep 6s infinite ease-in-out',
  },
  heartPill: {
    position: 'absolute',
    top: '14px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(20, 4, 8, 0.85)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(212, 175, 55, 0.6)',
    padding: '0.32rem 0.9rem',
    borderRadius: '25px',
    color: '#ffccd5',
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(0.88rem, 3.2vw, 1.05rem)',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
    whiteSpace: 'nowrap',
    maxWidth: '92%',
    zIndex: 3,
  },
  pedestalTag: {
    marginTop: '1.2rem',
    background: 'rgba(255, 255, 255, 0.07)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid rgba(212, 175, 55, 0.35)',
    borderRadius: '25px',
    padding: '0.45rem 1rem',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.4rem 0.5rem',
    maxWidth: '96%',
    zIndex: 3,
  },
  tagCrown: {
    fontSize: '1rem',
  },
  tagText: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '0.92rem',
    fontWeight: 600,
    color: '#ffe5ec',
    letterSpacing: '0.03em',
  },
  tagHint: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '0.85rem',
    fontStyle: 'italic',
    color: '#ffd700',
  },
  poemCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: '20px',
    padding: 'clamp(1.25rem, 4vw, 1.8rem) clamp(1.1rem, 4.5vw, 2.2rem)',
    maxWidth: '560px',
    width: '100%',
    boxShadow: '0 15px 45px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
  },
  quoteIcon: {
    fontSize: '2rem',
    color: '#d4af37',
    opacity: 0.6,
    lineHeight: 1,
    marginBottom: '0.4rem',
  },
  poemLine: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1.15rem, 2.5vw, 1.35rem)',
    fontStyle: 'italic',
    color: '#fce7e7',
    margin: '0.25rem 0',
    lineHeight: 1.5,
  },
  poemLineHighlight: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1.2rem, 2.7vw, 1.45rem)',
    fontStyle: 'italic',
    color: '#f9a8d4',
    fontWeight: 600,
    margin: '0.35rem 0',
    lineHeight: 1.5,
  },
  poemAuthor: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.2rem',
    color: '#d4af37',
    marginTop: '1rem',
  },
  buttonContainer: {
    marginTop: '0.3rem',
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
    letterSpacing: '0.04em',
    boxShadow: '0 8px 24px rgba(212, 175, 55, 0.35)',
    transition: 'all 0.3s ease',
  },
}
