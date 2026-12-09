import React, { useState, useEffect, useRef } from 'react'

/**
 * Realistic 3D Blooming Rose component with organic curved petals,
 * authentic velvet shadows, specular highlights, and natural calyx.
 */
export function RealisticRose({
  size = 120,
  bloom = 1, // 0 (bud) to 1 (full bloom)
  tilt = 0,
  delay = 0,
  hueShift = 0,
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        position: 'relative',
        transform: `rotate(${tilt}deg) scale(${0.35 + bloom * 0.65})`,
        transformOrigin: '50% 85%',
        transition: `transform 1.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, filter 1.5s ease`,
        filter: 'drop-shadow(0 12px 24px rgba(0, 0, 0, 0.65))',
      }}
    >
      <svg
        viewBox="0 0 200 200"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
      >
        <defs>
          {/* Deep Velvet Rose Petal Gradients */}
          <radialGradient id={`roseGlow-${tilt}`} cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="40%" stopColor="#c9184a" />
            <stop offset="85%" stopColor="#800f2f" />
            <stop offset="100%" stopColor="#480414" />
          </radialGradient>

          <radialGradient id={`roseVelvetOuter-${tilt}`} cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ff758f" />
            <stop offset="35%" stopColor="#d90429" />
            <stop offset="75%" stopColor="#9b0021" />
            <stop offset="100%" stopColor="#540010" />
          </radialGradient>

          <radialGradient id={`roseCore-${tilt}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#ffccd5" />
            <stop offset="20%" stopColor="#ff4d6d" />
            <stop offset="65%" stopColor="#a4133c" />
            <stop offset="100%" stopColor="#590d22" />
          </radialGradient>

          <linearGradient id={`leafGrad-${tilt}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#52b788" />
            <stop offset="50%" stopColor="#2d6a4f" />
            <stop offset="100%" stopColor="#1b4332" />
          </linearGradient>

          {/* Velvet Petal Texture Filter */}
          <filter id={`petalShadow-${tilt}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#30020a" floodOpacity="0.75" />
          </filter>
        </defs>

        {/* --- Sepals (Green Calyx base leaves under the rose) --- */}
        <g opacity={bloom > 0.3 ? 1 : 0.4} transition="opacity 1s ease">
          <path d="M 100 130 Q 70 160 50 175 Q 80 155 95 135 Z" fill={`url(#leafGrad-${tilt})`} />
          <path d="M 100 130 Q 130 160 150 175 Q 120 155 105 135 Z" fill={`url(#leafGrad-${tilt})`} />
          <path d="M 98 132 Q 95 175 92 195 Q 102 175 102 132 Z" fill={`url(#leafGrad-${tilt})`} />
          <path d="M 100 130 Q 40 140 20 148 Q 55 138 90 128 Z" fill={`url(#leafGrad-${tilt})`} />
          <path d="M 100 130 Q 160 140 180 148 Q 145 138 110 128 Z" fill={`url(#leafGrad-${tilt})`} />
        </g>

        {/* --- Layer 1: Outermost Grand Blooming Petals --- */}
        <g filter={`url(#petalShadow-${tilt})`}>
          {/* Bottom Outer Petal */}
          <path
            d="M 55 125 C 40 155, 160 155, 145 125 C 170 115, 165 75, 140 70 C 135 110, 65 110, 60 70 C 35 75, 30 115, 55 125 Z"
            fill={`url(#roseVelvetOuter-${tilt})`}
          />
          {/* Left Wing Petal */}
          <path
            d="M 40 90 C 15 80, 20 130, 65 135 C 75 115, 60 85, 40 90 Z"
            fill={`url(#roseVelvetOuter-${tilt})`}
            opacity="0.95"
          />
          {/* Right Wing Petal */}
          <path
            d="M 160 90 C 185 80, 180 130, 135 135 C 125 115, 140 85, 160 90 Z"
            fill={`url(#roseVelvetOuter-${tilt})`}
            opacity="0.95"
          />
          {/* Top Broad Petal */}
          <path
            d="M 65 65 C 60 25, 140 25, 135 65 C 150 70, 120 95, 100 90 C 80 95, 50 70, 65 65 Z"
            fill={`url(#roseGlow-${tilt})`}
          />
        </g>

        {/* --- Layer 2: Mid Blooming Petals (Curling inward & outward) --- */}
        <g filter={`url(#petalShadow-${tilt})`}>
          {/* Lower Left Cup Petal */}
          <path
            d="M 55 115 C 45 135, 105 145, 125 125 C 130 100, 75 90, 55 115 Z"
            fill={`url(#roseGlow-${tilt})`}
          />
          {/* Lower Right Cup Petal */}
          <path
            d="M 145 115 C 155 135, 95 145, 75 125 C 70 100, 125 90, 145 115 Z"
            fill={`url(#roseGlow-${tilt})`}
          />
          {/* Left Inner Flange */}
          <path
            d="M 52 82 C 45 60, 95 55, 90 85 C 80 95, 60 95, 52 82 Z"
            fill={`url(#roseVelvetOuter-${tilt})`}
          />
          {/* Right Inner Flange */}
          <path
            d="M 148 82 C 155 60, 105 55, 110 85 C 120 95, 140 95, 148 82 Z"
            fill={`url(#roseVelvetOuter-${tilt})`}
          />
        </g>

        {/* --- Layer 3: Inner Heart Petals (Cupped & overlapping) --- */}
        <g filter={`url(#petalShadow-${tilt})`}>
          {/* Central Petal Shield Left */}
          <path
            d="M 70 105 C 65 80, 115 75, 120 100 C 110 120, 80 120, 70 105 Z"
            fill={`url(#roseCore-${tilt})`}
          />
          {/* Central Petal Shield Right */}
          <path
            d="M 130 105 C 135 80, 85 75, 80 100 C 90 120, 120 120, 130 105 Z"
            fill={`url(#roseCore-${tilt})`}
          />
          {/* Upper Heart Swirl Petal */}
          <path
            d="M 80 72 C 75 58, 125 58, 120 72 C 125 88, 75 88, 80 72 Z"
            fill={`url(#roseGlow-${tilt})`}
          />
        </g>

        {/* --- Layer 4: The Spiral Bud Center (Swirling Vortex of Velvet) --- */}
        <g>
          {/* Tight swirl petal 1 */}
          <path
            d="M 85 92 C 80 80, 115 78, 115 88 C 115 98, 92 102, 85 92 Z"
            fill="#a4133c"
          />
          {/* Tight swirl petal 2 */}
          <path
            d="M 112 86 C 115 76, 88 75, 88 84 C 88 92, 108 95, 112 86 Z"
            fill="#ff4d6d"
          />
          {/* Core bud spiral */}
          <path
            d="M 94 82 C 92 76, 106 76, 106 82 C 106 87, 96 87, 94 82 Z"
            fill="#ffccd5"
          />
          {/* Deep center shadow cavity */}
          <ellipse cx="100" cy="83" rx="4" ry="2.5" fill="#38020a" />
        </g>

        {/* --- Realistic Dew Drops with Specular Highlights --- */}
        <g opacity="0.85">
          <ellipse cx="65" cy="115" rx="3.5" ry="2.5" fill="rgba(255,255,255,0.7)" />
          <circle cx="64" cy="114" r="1.2" fill="#fff" />
          <ellipse cx="138" cy="98" rx="3" ry="2" fill="rgba(255,255,255,0.65)" />
          <circle cx="137" cy="97" r="1" fill="#fff" />
        </g>
      </svg>
    </div>
  )
}

/**
 * The Master 3D Grand Rose Bouquet (Buge) Component:
 * - 12 lush layered roses arranged in authentic florist fan/dome architecture
 * - Realistic tied stems with green foliage, baby's breath (gypsophila), and eucalyptus
 * - Elegant luxury gold-trimmed florist wrapping with a satin ribbon bow
 * - Interactive 3D mouse parallax / tilt
 * - Romantic sparkling light aura
 */
export default function RealisticRoseBouquet({ bloomed = true, recipientName = 'Payal' }) {
  const containerRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [sparkles, setSparkles] = useState([])

  // 3D Mouse Parallax
  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      x: -y * 18, // rotateX
      y: x * 22,  // rotateY
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  // Click bouquet to spawn sparkling love particles
  const handleBouquetClick = (e) => {
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newSparkles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 80,
      y: y + (Math.random() - 0.5) * 80,
      emoji: ['✨', '💖', '🌹', '💫', '🌸', '❤️'][i % 6],
      size: 16 + Math.random() * 16,
    }))

    setSparkles(prev => [...prev, ...newSparkles])
    setTimeout(() => {
      setSparkles(prev => prev.filter(s => !newSparkles.includes(s)))
    }, 1200)
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleBouquetClick}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '520px',
        height: '420px',
        margin: '0 auto',
        perspective: '1000px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
      title="Touch the bouquet for birthday sparkles! ✨"
    >
      <style>{`
        @keyframes gentleSway {
          0%, 100% {
            transform: rotate(-1.5deg) translateY(0);
          }
          50% {
            transform: rotate(1.5deg) translateY(-8px);
          }
        }

        @keyframes auraGlow {
          0%, 100% {
            filter: drop-shadow(0 0 25px rgba(225, 29, 72, 0.45)) drop-shadow(0 0 60px rgba(212, 175, 55, 0.25));
          }
          50% {
            filter: drop-shadow(0 0 45px rgba(225, 29, 72, 0.75)) drop-shadow(0 0 90px rgba(212, 175, 55, 0.45));
          }
        }

        @keyframes sparkleUp {
          0% {
            transform: translateY(0) scale(0.6);
            opacity: 1;
          }
          100% {
            transform: translateY(-90px) scale(1.4);
            opacity: 0;
          }
        }
      `}</style>

      {/* Sparkling particle bursts on click */}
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

      {/* Main 3D Bouquet Container with 3D Perspective Tilt */}
      <div
        style={{
          position: 'relative',
          width: '380px',
          height: '400px',
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)',
          animation: 'gentleSway 5s ease-in-out infinite, auraGlow 3.5s ease-in-out infinite',
        }}
      >
        {/* --- Background Ambient Shadow --- */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '280px',
            height: '40px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, transparent 75%)',
            zIndex: 1,
          }}
        />

        {/* --- Florist Cone Wrap (Luxury Matte Black & Gold Trim Paper) --- */}
        <svg
          viewBox="0 0 300 360"
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '290px',
            height: '320px',
            zIndex: 2,
            filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.7))',
          }}
        >
          <defs>
            <linearGradient id="wrapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2c0910" />
              <stop offset="50%" stopColor="#1a0407" />
              <stop offset="100%" stopColor="#0d0204" />
            </linearGradient>
            <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffd700" />
              <stop offset="50%" stopColor="#fff3b0" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>

          {/* Left Wrapper Flap */}
          <path
            d="M 50 110 L 125 310 L 150 310 L 80 90 Z"
            fill="url(#wrapGrad)"
            stroke="#d4af37"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />

          {/* Right Wrapper Flap */}
          <path
            d="M 250 110 L 175 310 L 150 310 L 220 90 Z"
            fill="url(#wrapGrad)"
            stroke="#d4af37"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />

          {/* Center Main Wrap Cone */}
          <polygon
            points="70,120 230,120 170,320 130,320"
            fill="url(#wrapGrad)"
            stroke="#d4af37"
            strokeWidth="2"
            strokeOpacity="0.75"
          />

          {/* Gold Decorative Diagonal Foil Border */}
          <line x1="75" y1="120" x2="135" y2="320" stroke="url(#goldRibbon)" strokeWidth="2.5" />
          <line x1="225" y1="120" x2="165" y2="320" stroke="url(#goldRibbon)" strokeWidth="2.5" />

          {/* Stems extending beneath wrap */}
          <line x1="145" y1="315" x2="140" y2="350" stroke="#1b4332" strokeWidth="6" strokeLinecap="round" />
          <line x1="152" y1="315" x2="152" y2="355" stroke="#2d6a4f" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="158" y1="315" x2="164" y2="348" stroke="#1b4332" strokeWidth="6" strokeLinecap="round" />
        </svg>

        {/* --- Foliage Sprigs & Baby's Breath (Gypsophila) Behind Roses --- */}
        <div
          style={{
            position: 'absolute',
            top: '30px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '360px',
            height: '240px',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          {/* Baby's breath little white sparkles */}
          {[
            { x: 30, y: 70 }, { x: 55, y: 35 }, { x: 100, y: 15 },
            { x: 180, y: 10 }, { x: 260, y: 20 }, { x: 310, y: 60 },
            { x: 330, y: 110 }, { x: 25, y: 120 }, { x: 60, y: 90 },
            { x: 290, y: 95 }
          ].map((pt, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${pt.x}px`,
                top: `${pt.y}px`,
                fontSize: '12px',
                color: '#fff',
                textShadow: '0 0 6px #ffd700, 0 0 12px #fff',
              }}
            >
              ✦
            </div>
          ))}

          {/* Lush Greenery Leaves Framing the Bouquet */}
          {[
            { left: '15px', top: '70px', rot: '-55deg' },
            { left: '60px', top: '25px', rot: '-30deg' },
            { left: '260px', top: '20px', rot: '35deg' },
            { left: '305px', top: '65px', rot: '60deg' },
          ].map((leaf, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: leaf.left,
                top: leaf.top,
                width: '42px',
                height: '24px',
                background: 'linear-gradient(135deg, #40916c, #1b4332)',
                borderRadius: '50% 0 50% 0',
                transform: `rotate(${leaf.rot})`,
                boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>

        {/* --- Grand Layered Dome of Realistic Roses (11 Multi-dimensional Roses) --- */}
        <div
          style={{
            position: 'absolute',
            top: '15px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '350px',
            height: '260px',
            zIndex: 5,
          }}
        >
          {/* TOP TIER (3 Roses crowning the bouquet) */}
          <div style={{ position: 'absolute', left: '65px', top: '20px', zIndex: 6 }}>
            <RealisticRose size={105} bloom={bloomed ? 1 : 0.25} tilt={-16} delay={0.2} />
          </div>
          <div style={{ position: 'absolute', left: '125px', top: '5px', zIndex: 7 }}>
            <RealisticRose size={118} bloom={bloomed ? 1 : 0.25} tilt={0} delay={0.4} />
          </div>
          <div style={{ position: 'absolute', left: '190px', top: '20px', zIndex: 6 }}>
            <RealisticRose size={105} bloom={bloomed ? 1 : 0.25} tilt={16} delay={0.3} />
          </div>

          {/* MID TIER (4 Lush flanking roses) */}
          <div style={{ position: 'absolute', left: '20px', top: '75px', zIndex: 8 }}>
            <RealisticRose size={115} bloom={bloomed ? 1 : 0.25} tilt={-28} delay={0.5} />
          </div>
          <div style={{ position: 'absolute', left: '85px', top: '65px', zIndex: 9 }}>
            <RealisticRose size={120} bloom={bloomed ? 1 : 0.25} tilt={-10} delay={0.6} />
          </div>
          <div style={{ position: 'absolute', left: '155px', top: '65px', zIndex: 9 }}>
            <RealisticRose size={120} bloom={bloomed ? 1 : 0.25} tilt={10} delay={0.65} />
          </div>
          <div style={{ position: 'absolute', left: '225px', top: '75px', zIndex: 8 }}>
            <RealisticRose size={115} bloom={bloomed ? 1 : 0.25} tilt={28} delay={0.55} />
          </div>

          {/* FOREGROUND MAIN ROSE (The Majestic Centerpiece Rose) */}
          <div
            style={{
              position: 'absolute',
              left: '110px',
              top: '115px',
              zIndex: 12,
              filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.85))',
            }}
          >
            <RealisticRose size={138} bloom={bloomed ? 1.08 : 0.3} tilt={0} delay={0.8} />
          </div>

          {/* Lower Flanking Accent Roses */}
          <div style={{ position: 'absolute', left: '50px', top: '135px', zIndex: 10 }}>
            <RealisticRose size={105} bloom={bloomed ? 1 : 0.25} tilt={-22} delay={0.7} />
          </div>
          <div style={{ position: 'absolute', left: '200px', top: '135px', zIndex: 10 }}>
            <RealisticRose size={105} bloom={bloomed ? 1 : 0.25} tilt={22} delay={0.75} />
          </div>
        </div>

        {/* --- Luxury Satin Gold Bow Ribbon Tied Around the Bouquet --- */}
        <div
          style={{
            position: 'absolute',
            bottom: '75px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 15,
            width: '110px',
            height: '70px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.7))',
          }}
        >
          {/* Left Ribbon Loop */}
          <div
            style={{
              width: '42px',
              height: '32px',
              borderRadius: '50% 50% 15% 50%',
              background: 'radial-gradient(ellipse at 35% 30%, #fff3b0 0%, #ffd700 45%, #b45309 100%)',
              border: '1.5px solid #fff',
              transform: 'rotate(-25deg)',
              marginRight: '-10px',
            }}
          />
          {/* Right Ribbon Loop */}
          <div
            style={{
              width: '42px',
              height: '32px',
              borderRadius: '50% 50% 50% 15%',
              background: 'radial-gradient(ellipse at 35% 30%, #fff3b0 0%, #ffd700 45%, #b45309 100%)',
              border: '1.5px solid #fff',
              transform: 'rotate(25deg)',
              marginLeft: '-10px',
            }}
          />
          {/* Center Bow Knot with Diamond Jewel */}
          <div
            style={{
              position: 'absolute',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fff 15%, #ffd700 60%, #92400e 100%)',
              border: '2px solid #fff',
              boxShadow: '0 0 10px rgba(255,215,0,0.8)',
              zIndex: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: '10px' }}>💎</span>
          </div>

          {/* Flowing Ribbon Tails */}
          <div
            style={{
              position: 'absolute',
              top: '24px',
              left: '32px',
              width: '14px',
              height: '52px',
              background: 'linear-gradient(to bottom, #ffd700, #b45309)',
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
              transform: 'rotate(-16deg)',
              zIndex: 14,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '24px',
              right: '32px',
              width: '14px',
              height: '52px',
              background: 'linear-gradient(to bottom, #ffd700, #b45309)',
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)',
              transform: 'rotate(16deg)',
              zIndex: 14,
            }}
          />

          {/* "For Payal" Golden Tag */}
          <div
            style={{
              position: 'absolute',
              bottom: '-32px',
              background: 'rgba(255, 248, 220, 0.95)',
              color: '#800f2f',
              padding: '0.2rem 0.65rem',
              borderRadius: '12px',
              border: '1px solid #d4af37',
              fontFamily: "'Dancing Script', cursive",
              fontSize: '0.95rem',
              fontWeight: 700,
              boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
              whiteSpace: 'nowrap',
              transform: 'rotate(-4deg)',
              zIndex: 17,
            }}
          >
            For {recipientName} ❤️
          </div>
        </div>
      </div>
    </div>
  )
}
