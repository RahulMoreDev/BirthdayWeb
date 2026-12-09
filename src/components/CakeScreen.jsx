import React, { useState, useEffect, useRef } from 'react'

const CANDLE_COUNT = 6

const candleColors = [
  'linear-gradient(180deg, #ff6b6b 0%, #ffd93d 25%, #ff6b6b 50%, #ffd93d 75%, #ff6b6b 100%)',
  'linear-gradient(180deg, #6bcbff 0%, #ff6bda 25%, #6bcbff 50%, #ff6bda 75%, #6bcbff 100%)',
  'linear-gradient(180deg, #a8ff78 0%, #78ffd6 25%, #a8ff78 50%, #78ffd6 75%, #a8ff78 100%)',
  'linear-gradient(180deg, #f7971e 0%, #ffd200 25%, #f7971e 50%, #ffd200 75%, #f7971e 100%)',
  'linear-gradient(180deg, #da22ff 0%, #9733ee 25%, #da22ff 50%, #9733ee 75%, #da22ff 100%)',
  'linear-gradient(180deg, #f953c6 0%, #b91d73 25%, #f953c6 50%, #b91d73 75%, #f953c6 100%)',
]

const sprinkles = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${10 + Math.random() * 80}%`,
  color: i % 3 === 0 ? 'var(--rose)' : i % 3 === 1 ? 'var(--gold)' : '#a78bfa',
  rotate: `${Math.random() * 360}deg`,
  width: `${4 + Math.random() * 4}px`,
  height: `${2 + Math.random() * 2}px`,
}))

function Confetti({ active }) {
  const pieces = useRef(
    Array.from({ length: 90 }, (_, i) => ({
      id: i,
      left: `${(i * 11.3) % 100}%`,
      color: ['#d4af37', '#ff6b9d', '#a78bfa', '#38bdf8', '#10b981', '#fbbf24'][i % 6],
      delay: `${(i % 15) * 0.22}s`,
      dur: `${2.1 + (i % 5) * 0.45}s`,
      size: `${6 + (i % 4) * 2.5}px`,
    }))
  )

  if (!active) return null
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, overflow: 'hidden' }}>
      <style>{`
        @keyframes confettiFall {
          0%   { transform: translateY(-24px) rotate(0deg); opacity: 1; }
          85%  { opacity: 0.95; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
      {pieces.current.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            top: 0,
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: p.id % 2 === 0 ? '50%' : '2px',
            background: p.color,
            animation: `confettiFall ${p.dur} ${p.delay} ease-in infinite`,
          }}
        />
      ))}
    </div>
  )
}

function CelebrationBursts({ active }) {
  const items = useRef(
    Array.from({ length: 18 }, (_, i) => {
      const onLeft = i % 2 === 0
      return {
        id: i,
        emoji: ['✨', '🎉', '💖', '🌟', '🎊', '💫'][i % 6],
        left: onLeft ? `${4 + (i * 3) % 20}%` : `${76 + (i * 3) % 20}%`,
        delay: `${(i % 6) * 0.35}s`,
        dur: `${2.8 + (i % 4) * 0.5}s`,
        size: `${1.15 + (i % 3) * 0.35}rem`,
      }
    })
  )

  if (!active) return null
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 90, overflow: 'hidden' }}>
      <style>{`
        @keyframes celebFloatUp {
          0%   { transform: translateY(95vh) scale(0.6) rotate(-10deg); opacity: 0; }
          18%  { opacity: 1; }
          80%  { opacity: 0.95; }
          100% { transform: translateY(-10vh) scale(1.2) rotate(15deg); opacity: 0; }
        }
      `}</style>
      {items.current.map(item => (
        <div
          key={item.id}
          style={{
            position: 'absolute',
            left: item.left,
            bottom: 0,
            fontSize: item.size,
            filter: 'drop-shadow(0 0 10px rgba(255, 215, 130, 0.7))',
            animation: `celebFloatUp ${item.dur} ${item.delay} ease-out infinite`,
          }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  )
}

function SmokePuff({ active }) {
  if (!active) return null
  return (
    <div
      style={{
        position: 'absolute',
        top: -30,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 20,
        height: 20,
        borderRadius: '50%',
        background: 'rgba(200,200,200,0.7)',
        animation: 'smokePuff 0.8s ease-out forwards',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
  )
}

function Flame({ lit }) {
  return (
    <div style={{ position: 'relative', width: 14, height: 22, margin: '0 auto' }}>
      <style>{`
        @keyframes flicker {
          0%, 100% { transform: rotate(-8deg) scaleY(1); opacity: 1; }
          25%       { transform: rotate(-12deg) scaleY(1.08); opacity: 0.9; }
          50%       { transform: rotate(-4deg) scaleY(0.95); opacity: 0.95; }
          75%       { transform: rotate(-10deg) scaleY(1.05); opacity: 1; }
        }
        @keyframes smokePuff {
          0%   { transform: translateX(-50%) translateY(0) scale(1); opacity: 0.7; }
          100% { transform: translateX(-50%) translateY(-40px) scale(2.5); opacity: 0; }
        }
        @keyframes fadeOutFlame {
          0%   { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
      {lit ? (
        <div
          style={{
            width: 14,
            height: 20,
            borderRadius: '50% 50% 20% 20% / 60% 60% 40% 40%',
            background: 'radial-gradient(ellipse at 60% 70%, #fff700 0%, #ff9500 50%, #ff4500 100%)',
            animation: 'flicker 0.5s ease-in-out infinite',
            transformOrigin: 'bottom center',
            boxShadow: '0 0 8px 3px rgba(255,150,0,0.6)',
          }}
        />
      ) : (
        <SmokePuff active={true} />
      )}
    </div>
  )
}

function Candle({ index, blown, onClick }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        cursor: blown ? 'default' : 'pointer',
        position: 'relative',
        padding: '0 6px',
        userSelect: 'none',
      }}
      onClick={blown ? undefined : onClick}
      title={blown ? 'Blown out' : 'Click to blow out!'}
    >
      {/* Flame area */}
      <div style={{ height: 28, display: 'flex', alignItems: 'flex-end' }}>
        <Flame lit={!blown} />
      </div>
      {/* Candle body */}
      <div
        style={{
          width: 12,
          height: 50,
          borderRadius: 4,
          background: candleColors[index % candleColors.length],
          boxShadow: blown ? 'none' : '0 0 6px rgba(255,200,0,0.4)',
          transition: 'box-shadow 0.4s',
          opacity: blown ? 0.6 : 1,
        }}
      />
      {/* Wick */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          width: 2,
          height: 6,
          background: '#333',
          borderRadius: 1,
        }}
      />
    </div>
  )
}

function CakeTier({ width, height, gradient, children, style = {} }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: '10px 10px 6px 6px',
        background: gradient,
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        overflow: 'visible',
        ...style,
      }}
    >
      {/* Wavy frosting drip on top */}
      <div
        style={{
          position: 'absolute',
          top: -10,
          left: 0,
          right: 0,
          height: 18,
          background: 'rgba(255,255,255,0.75)',
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
          zIndex: 2,
        }}
      />
      {children}
    </div>
  )
}

export default function CakeScreen({ config, userState, updateUserState, advance }) {
  const [blown, setBlown] = useState(Array(CANDLE_COUNT).fill(false))
  const [allBlown, setAllBlown] = useState(false)
  const [cakeGone, setCakeGone] = useState(false)
  const [showButton, setShowButton] = useState(false)

  function blowCandle(i) {
    setBlown(prev => {
      const next = [...prev]
      next[i] = true
      return next
    })
  }

  useEffect(() => {
    if (blown.every(Boolean) && !allBlown) {
      setAllBlown(true)
      updateUserState({ cakeCompleted: true })
    }
  }, [blown, allBlown])

  useEffect(() => {
    if (!allBlown) return
    const hideTimer = setTimeout(() => setCakeGone(true), 680)
    const btnTimer = setTimeout(() => setShowButton(true), 1200)
    return () => {
      clearTimeout(hideTimer)
      clearTimeout(btnTimer)
    }
  }, [allBlown])

  return (
    <div
      className="screen"
      style={{
        background: 'radial-gradient(ellipse at 50% 60%, #2d0a0a 0%, #1a0505 50%, #0d0d1a 100%)',
        minHeight: '100dvh',
        position: 'relative',
        overflowX: 'hidden',
        justifyContent: 'flex-start',
        paddingTop: '4.5rem',
        paddingBottom: '3.5rem',
      }}
    >
      <style>{`
        @keyframes ambientGlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50%       { opacity: 0.7; transform: scale(1.1); }
        }
        @keyframes cakeBgFloat {
          0%, 100% { transform: scale(1); }
          50%       { transform: scale(1.025); }
        }
        @keyframes wishFadeIn {
          from { opacity: 0; transform: translateY(20px) scale(0.9); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes btnPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.5); }
          50%       { box-shadow: 0 0 0 12px rgba(212,175,55,0); }
        }
        .cake-stage-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 100%;
          transform: scale(0.76);
          transform-origin: top center;
        }
        .cake-subtitle-gap {
          margin-bottom: clamp(12rem, 32vh, 18.5rem);
        }
        @media (max-width: 520px) {
          .cake-stage-wrap {
            transform: scale(0.66);
          }
          .cake-subtitle-gap {
            margin-bottom: clamp(8.5rem, 23vh, 13.5rem);
          }
        }
      `}</style>

      {/* Full-Width Seamless Background + Full Portrait Centered */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {/* Full-width ambient backdrop matching the portrait colors seamlessly */}
        <img
          src="/cake-bg.jpg"
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 30%',
            opacity: allBlown ? 0.56 : 0.42,
            filter: allBlown
              ? 'blur(24px) brightness(0.95) saturate(1.22)'
              : 'blur(26px) brightness(0.85) saturate(1.18)',
            transform: 'scale(1.12)',
            transition: 'opacity 0.9s ease, filter 0.9s ease',
          }}
        />
        {/* Full image (100% visible head-to-saree) centered with edge-free transparency blend */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'cakeBgFloat 12s ease-in-out infinite',
          }}
        >
          <img
            src="/cake-bg.jpg"
            alt=""
            style={{
              height: '100%',
              width: 'auto',
              maxWidth: '100%',
              objectFit: 'contain',
              objectPosition: 'center center',
              opacity: allBlown ? 1 : 0.52,
              filter: allBlown
                ? 'blur(0px) brightness(1.06) contrast(1.06) saturate(1.12)'
                : 'blur(12px) brightness(0.92) contrast(1.04) saturate(1.08)',
              WebkitMaskImage: allBlown
                ? 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)'
                : 'radial-gradient(ellipse 48% 58% at 50% 48%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.55) 72%, rgba(0,0,0,0) 98%)',
              maskImage: allBlown
                ? 'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)'
                : 'radial-gradient(ellipse 48% 58% at 50% 48%, rgba(0,0,0,1) 46%, rgba(0,0,0,0.55) 72%, rgba(0,0,0,0) 98%)',
              transition: 'opacity 0.9s ease, filter 0.9s ease',
            }}
          />
        </div>
        {/* Subtle dark romantic gradient overlay keeping center face luminous */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: allBlown
              ? 'linear-gradient(180deg, rgba(16, 4, 9, 0.45) 0%, rgba(22, 6, 12, 0) 18%, rgba(22, 6, 12, 0) 76%, rgba(12, 3, 8, 0.62) 100%)'
              : 'linear-gradient(180deg, rgba(16, 4, 9, 0.72) 0%, rgba(22, 6, 12, 0.12) 16%, rgba(22, 6, 12, 0.14) 56%, rgba(12, 3, 8, 0.76) 100%)',
            transition: 'background 0.9s ease',
          }}
        />
      </div>

      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(255,180,0,0.15), transparent 70%)',
          transform: 'translate(-50%, -50%)',
          animation: 'ambientGlow 3s ease-in-out infinite',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <Confetti active={allBlown} />
      <CelebrationBursts active={allBlown} />

      {/* Title */}
      <h1
        style={{
          fontFamily: 'var(--font-serif)',
          color: 'var(--gold)',
          fontSize: 'clamp(1.35rem, 3.8vw, 2.15rem)',
          textAlign: 'center',
          marginBottom: '0.3rem',
          textShadow: '0 2px 18px rgba(0,0,0,0.88), 0 0 20px rgba(212,175,55,0.55)',
          zIndex: 2,
          position: 'relative',
        }}
      >
        {allBlown ? '✨ Happy Birthday, Payal! ✨' : 'Make a wish & blow out the candles! 🎂'}
      </h1>
      {!allBlown && (
        <p
          className="cake-subtitle-gap"
          style={{
            color: 'rgba(255,255,255,0.88)',
            fontFamily: 'var(--font-elegant)',
            fontSize: '1.02rem',
            fontStyle: 'italic',
            textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            zIndex: 2,
            position: 'relative',
          }}
        >
          Tap each flame to blow it out
        </p>
      )}

      {/* Cake (fades away and disappears when all candles are blown) */}
      {!cakeGone && (
        <div
          className="cake-stage-wrap"
          style={{
            gap: 0,
            zIndex: 2,
            position: 'relative',
            transform: allBlown ? 'scale(0.45) translateY(36px)' : undefined,
            opacity: allBlown ? 0 : 1,
            pointerEvents: allBlown ? 'none' : 'auto',
            transition: 'opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >

        {/* Top tier — candles live here */}
        <CakeTier
          width={180}
          height={70}
          gradient="linear-gradient(180deg, #f9c5c5 0%, #f7a8a8 40%, #e88080 100%)"
        >
          {/* Sprinkles on top tier */}
          {sprinkles.slice(0, 10).map(s => (
            <div
              key={s.id}
              style={{
                position: 'absolute',
                left: s.left,
                top: s.top,
                width: s.width,
                height: s.height,
                background: s.color,
                borderRadius: 2,
                transform: `rotate(${s.rotate})`,
                zIndex: 3,
              }}
            />
          ))}
          {/* Candles */}
          <div
            style={{
              position: 'absolute',
              top: -88,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-end',
              zIndex: 5,
            }}
          >
            {blown.map((b, i) => (
              <Candle key={i} index={i} blown={b} onClick={() => blowCandle(i)} />
            ))}
          </div>
        </CakeTier>

        {/* Middle tier */}
        <CakeTier
          width={260}
          height={80}
          gradient="linear-gradient(180deg, #fdf0e0 0%, #f9d8b0 40%, #f0b870 100%)"
        >
          {sprinkles.slice(10, 20).map(s => (
            <div
              key={s.id}
              style={{
                position: 'absolute',
                left: s.left,
                top: s.top,
                width: s.width,
                height: s.height,
                background: s.color,
                borderRadius: 2,
                transform: `rotate(${s.rotate})`,
                zIndex: 3,
              }}
            />
          ))}
        </CakeTier>

        {/* Bottom tier */}
        <CakeTier
          width={340}
          height={90}
          gradient="linear-gradient(180deg, #f9e4f5 0%, #f0b8e8 40%, #e070c8 100%)"
          style={{ borderRadius: '10px 10px 8px 8px' }}
        >
          {sprinkles.slice(20).map(s => (
            <div
              key={s.id}
              style={{
                position: 'absolute',
                left: s.left,
                top: s.top,
                width: s.width,
                height: s.height,
                background: s.color,
                borderRadius: 2,
                transform: `rotate(${s.rotate})`,
                zIndex: 3,
              }}
            />
          ))}
        </CakeTier>

        {/* Cake plate */}
        <div
          style={{
            width: 380,
            height: 18,
            background: 'linear-gradient(180deg, #e8e0d0 0%, #c8b89a 100%)',
            borderRadius: '0 0 50% 50% / 0 0 100% 100%',
            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          }}
        />
        </div>
      )}

      {/* Celebration message & Next button anchored cleanly at bottom so full image shines */}
      {allBlown && (
        <div
          style={{
            marginTop: 'auto',
            marginBottom: '1.6rem',
            padding: '0.9rem 1.35rem',
            maxWidth: '92vw',
            borderRadius: '24px',
            background: 'rgba(18, 4, 9, 0.56)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(212, 175, 55, 0.42)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.5)',
            textAlign: 'center',
            animation: 'wishFadeIn 0.6s ease-out forwards',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.65rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              color: 'var(--gold-light)',
              fontSize: 'clamp(1.15rem, 3vw, 1.55rem)',
              textShadow: '0 0 20px rgba(212,175,55,0.6)',
              margin: 0,
            }}
          >
            🎉 Your wish is on its way! 💖
          </p>

          {showButton && (
            <button
              className="cta-smooth-btn cta-smooth-glow"
              onClick={() => advance('roses')}
              style={{
                padding: '0.7rem 2.3rem',
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                color: '#1a0a00',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.05rem',
                fontWeight: 700,
                borderRadius: 50,
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Next →
            </button>
          )}
        </div>
      )}

      {/* Progress dots */}
      <div style={{ position: 'absolute', bottom: '1.5rem', display: 'flex', gap: 8, zIndex: 2 }}>
        {blown.map((b, i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: b ? 'var(--gold)' : 'rgba(255,255,255,0.2)',
              transition: 'background 0.3s',
              boxShadow: b ? '0 0 6px var(--gold)' : 'none',
            }}
          />
        ))}
      </div>
    </div>
  )
}
