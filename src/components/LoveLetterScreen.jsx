import React, { useState, useEffect, useRef } from 'react'

export const DEFAULT_LOVE_LETTER = `❤️ My Dearest Payal,

Happy Birthday, My Love! ❤️

On this special day, I want you to know just how deeply you are loved. From the moment you walked into my life, everything changed. The colors became brighter, the world became warmer, and my heart found a special place where it belongs.

From December 2022 until December 2026, our journey has been filled with four beautiful years of love, unforgettable memories, laughter, happiness, and emotions. When I look back at these four years, I realize how special every single moment with you has been. Every memory, every little adventure, and every experience we have shared will always remain close to my heart.

I still remember our college days, when we used to meet secretly, creating our own little world away from everyone's eyes. Those secret meetings, our college cabin moments, and the times we went to Shital Hotel together for food are memories I will never forget. Especially those little moments in our college cabin, which may seem small to others but will always remain special to me. Every smile, every conversation, and every second we spent together holds a special place in my heart.

Sometimes I wish I could go back in time and live those college days all over again with you. Those were not just ordinary days; they were some of the most beautiful chapters of our love story.

And how can I ever forget our Manali trip? Those seven days were truly magical. The happiness, the fun, the beautiful places, and every little moment we spent together will always have a special place in my heart. Honestly, those seven days are something I don't think I will ever forget in my entire life.

Our time in Pune, the little adventures, the laughter, the conversations, and all the experiences we shared together have given me memories that I will carry forever. We have enjoyed so much together, faced so many situations, and experienced different phases of life side by side.

You have been with me through so many happy moments, and I feel lucky to have someone like you in my life. You have this extraordinary gift of making ordinary moments feel magical. A simple day with you becomes a memory I treasure forever.

I know life is not always perfect. Sometimes things are easy, and sometimes we have to face difficult situations. We don't know what the future holds or what tomorrow will bring. But there is one thing I want you to remember forever:

No matter what happens, whenever you need me, I will always be there for you. ❤️

Whether you are happy or sad, strong or feeling weak, whether life is going perfectly or everything feels difficult, I promise to stand by your side. I will support you, encourage you, care for you, and always try my best to make you smile. I want to be the person you can trust, the person you can share everything with, and the person who never gives up on you.

I don't know exactly what our future looks like, but one thing I truly wish for is that we continue this beautiful journey together. I want us to travel more, explore new places, make countless memories, laugh together, enjoy little things, celebrate every success, and grow together.

I want more trips like Manali, more beautiful days like our Pune memories, more little surprises, more happiness, and thousands of moments that we will remember when we look back at our journey.

And most importantly, I hope you will always stay beside me, just as I wish to stay beside you. I don't need a perfect life; I just want a beautiful life where we continue choosing each other, understanding each other, supporting each other, and never stop caring for one another.

Payal, you are not just someone I love; you are an important part of my life, my happiness, and my most beautiful memories. Thank you for every smile, every little fight, every laugh, every adventure, and every moment that has made our journey special.

Today, I celebrate YOU — not just the day you were born, but the beautiful person you are and all the happiness you have brought into my life.

Happy Birthday, My Love! ❤️🌹

May your life always be filled with happiness, success, beautiful opportunities, endless smiles, and everything your heart wishes for.

I wish to create many more beautiful chapters of our story with you. I hope that when we look back after many years, we will have thousands of new memories to smile about.

Four years of togetherness, countless memories, endless love, and a heart full of dreams for our future. I hope this is only the beginning of our forever.

I LOVE YOU, PAYAL. ❤️

Forever yours. ❤️🌍`

export default function LoveLetterScreen({ config, userState, updateUserState, advance }) {
  const recipientName = config?.recipientName || 'Payal'

  const fullLetter = config?.loveLetter || DEFAULT_LOVE_LETTER

  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [isDone, setIsDone] = useState(false)
  const letterBodyRef = useRef(null)

  // Typewriter effect
  useEffect(() => {
    let index = 0
    const speed = 25 // ms per character

    const timer = setInterval(() => {
      index++
      if (index <= fullLetter.length) {
        setDisplayedText(fullLetter.slice(0, index))
        // Auto scroll to bottom of letter
        if (letterBodyRef.current) {
          letterBodyRef.current.scrollTop = letterBodyRef.current.scrollHeight
        }
      } else {
        clearInterval(timer)
        setIsTyping(false)
        setIsDone(true)
        updateUserState?.({ letterCompleted: true })
      }
    }, speed)

    return () => clearInterval(timer)
  }, [fullLetter])

  const handleSkipTyping = () => {
    setDisplayedText(fullLetter)
    setIsTyping(false)
    setIsDone(true)
    updateUserState?.({ letterCompleted: true })
  }

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes waxPulse {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 4px 10px rgba(185, 28, 28, 0.6)); }
          50% { transform: scale(1.05); filter: drop-shadow(0 6px 16px rgba(220, 38, 38, 0.8)); }
        }
        @keyframes blinkCursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes letterUnfold {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      {/* Floating sparkles background */}
      <div style={styles.sparkleBackground} />

      <div style={styles.header}>
        <h1 style={styles.title}>A Letter Written For You</h1>
        <p style={styles.subtitle}>Words could never be enough, but here is what my soul whispers</p>
      </div>

      {/* Parchment Envelope / Letter Card */}
      <div style={styles.parchmentWrapper}>
        <div style={styles.parchmentCard}>
          {/* Top Wax Seal */}
          <div style={styles.waxSealWrapper}>
            <div style={styles.waxSeal}>
              <span style={styles.waxHeart}>❤️</span>
            </div>
            <div style={styles.waxRibbon} />
          </div>

          {/* Letter Body Container */}
          <div ref={letterBodyRef} style={styles.letterContent}>
            <div style={styles.letterHeader}>
              <span style={styles.letterSalutation}>To My Beloved {recipientName},</span>
              <div style={styles.goldDivider} />
            </div>

            {/* Typed Text */}
            <div style={styles.typedTextContainer}>
              <p style={styles.letterText}>
                {displayedText}
                {isTyping && <span style={styles.cursor}>|</span>}
              </p>
            </div>

            {/* Signature Area */}
            {isDone && (
              <div style={styles.signatureArea}>
                <div style={styles.stampIcon}>❦</div>
                <div style={styles.signOff}>With endless love, today and for all tomorrows,</div>
                <div style={styles.signature}>Forever Yours ❤️</div>
              </div>
            )}
          </div>

          {/* Skip Button during typing */}
          {isTyping && (
            <div style={styles.skipArea}>
              <button onClick={handleSkipTyping} style={styles.skipBtn}>
                Read full letter instantly ⚡
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Advance Section */}
      <div style={styles.actionRow}>
        <button
          className={`${isDone ? 'cta-smooth-btn cta-smooth-glow ' : ''}mobile-full-cta`.trim()}
          onClick={() => {
            updateUserState?.({ letterCompleted: true })
            advance('surprise')
          }}
          style={{
            ...styles.continueBtn,
            opacity: isDone ? 1 : 0.6,
            pointerEvents: isDone ? 'auto' : 'none',
          }}
        >
          <span>Open The Grand Surprise</span>
          <span style={{ fontSize: '1.25rem' }}>🎁 →</span>
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    background: 'radial-gradient(circle at 50% 20%, #20070b 0%, #120306 60%, #060102 100%)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.5rem 0.9rem 2.25rem',
    position: 'relative',
    overflowX: 'hidden',
  },
  sparkleBackground: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.05) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  header: {
    textAlign: 'center',
    maxWidth: '600px',
    marginBottom: '1.5rem',
    zIndex: 2,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    fontWeight: 700,
    margin: 0,
    color: '#fff',
  },
  subtitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
    color: 'rgba(255, 230, 230, 0.75)',
    fontStyle: 'italic',
    margin: 0,
  },
  parchmentWrapper: {
    width: '100%',
    maxWidth: '680px',
    position: 'relative',
    zIndex: 2,
    animation: 'letterUnfold 1s ease-out forwards',
  },
  parchmentCard: {
    background: 'linear-gradient(135deg, #fffaf3 0%, #f7ede2 50%, #f4e4d4 100%)',
    borderRadius: '16px',
    padding: 'clamp(2.2rem, 5vw, 2.5rem) clamp(1.05rem, 4vw, 2rem) 1.75rem',
    boxShadow: '0 25px 70px rgba(0, 0, 0, 0.8), 0 0 0 2px rgba(212, 175, 55, 0.4)',
    color: '#38161a',
    position: 'relative',
  },
  waxSealWrapper: {
    position: 'absolute',
    top: '-24px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  waxSeal: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    background: 'radial-gradient(circle at 35% 35%, #e63946, #9b111e, #590d16)',
    border: '2px solid rgba(255, 215, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
    animation: 'waxPulse 3s ease-in-out infinite',
    zIndex: 3,
  },
  waxHeart: {
    fontSize: '1.4rem',
  },
  waxRibbon: {
    width: '18px',
    height: '22px',
    background: '#9b111e',
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%)',
    marginTop: '-4px',
    zIndex: 2,
  },
  letterContent: {
    maxHeight: 'clamp(320px, 54dvh, 460px)',
    overflowY: 'auto',
    paddingRight: '0.45rem',
    WebkitOverflowScrolling: 'touch',
  },
  letterHeader: {
    marginBottom: '1.1rem',
    textAlign: 'center',
  },
  letterSalutation: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: 'clamp(1.55rem, 5.5vw, 2rem)',
    fontWeight: 700,
    color: '#8b1e2c',
    display: 'block',
  },
  goldDivider: {
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(212, 175, 55, 0.8), transparent)',
    margin: '0.6rem 0 1rem',
  },
  typedTextContainer: {
    minHeight: '160px',
  },
  letterText: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1.04rem, 3.8vw, 1.28rem)',
    lineHeight: 1.75,
    color: '#2d1115',
    whiteSpace: 'pre-line',
    margin: 0,
    fontStyle: 'italic',
  },
  cursor: {
    display: 'inline-block',
    fontWeight: 700,
    color: '#8b1e2c',
    marginLeft: '3px',
    animation: 'blinkCursor 0.8s infinite',
  },
  signatureArea: {
    marginTop: '2rem',
    paddingTop: '1.2rem',
    borderTop: '1px dashed rgba(139, 30, 44, 0.3)',
    textAlign: 'center',
  },
  stampIcon: {
    color: '#8b1e2c',
    fontSize: '1.5rem',
    marginBottom: '0.3rem',
  },
  signOff: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '1.15rem',
    fontStyle: 'italic',
    color: '#5c1d24',
  },
  signature: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '2.2rem',
    fontWeight: 700,
    color: '#8b1e2c',
    marginTop: '0.4rem',
  },
  skipArea: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '1.2rem',
  },
  skipBtn: {
    background: 'rgba(139, 30, 44, 0.08)',
    border: '1px solid rgba(139, 30, 44, 0.25)',
    color: '#8b1e2c',
    padding: '0.4rem 1.1rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontFamily: "'Lato', sans-serif",
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  actionRow: {
    marginTop: '2.2rem',
    zIndex: 2,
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
