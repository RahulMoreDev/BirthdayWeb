import React, { useEffect, useRef, useState } from 'react';

const CONFETTI_COLORS = [
  '#e91e8c', '#f06292', '#d4af37', '#f0d060', '#c0392b',
  '#9c27b0', '#ff4081', '#ffb300', '#e040fb', '#ff6090',
  '#ffd700', '#ff1493', '#ba68c8', '#f48fb1', '#ffcc02',
];

const HEARTS = ['❤️', '💕', '🌹', '💗', '💖', '💓', '🌸', '💝'];

function generateHearts() {
  return Array.from({ length: 12 }, (_, i) => ({
    id: i,
    emoji: HEARTS[i % HEARTS.length],
    left: `${5 + (i * 8) % 90}%`,
    delay: `${(i * 0.4) % 4}s`,
    duration: `${3 + (i * 0.5) % 3}s`,
    size: `${1.2 + (i * 0.15) % 1}rem`,
  }));
}

const hearts = generateHearts();

export default function HappyBirthdayScreen({ config, userState, updateUserState, advance }) {
  const confettiRef = useRef(null);
  const [showButton, setShowButton] = useState(false);

  const recipientName = config?.recipientName || 'Payal';
  const birthdayDate = config?.birthdayDate || '10 December 2026';
  const birthdayMessages = config?.birthdayMessages || [
    'May this day be as magical as you are.',
    'Wishing you all the joy your heart can hold.',
    'You deserve every beautiful thing life has to offer.',
  ];

  // Create confetti on mount
  useEffect(() => {
    const container = confettiRef.current;
    if (!container) return;

    const pieces = [];
    for (let i = 0; i < 50; i++) {
      const el = document.createElement('div');
      const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      const left = Math.random() * 100;
      const delay = Math.random() * 3;
      const duration = 3 + Math.random() * 2;
      const size = 6 + Math.random() * 8;

      el.style.cssText = `
        position: absolute;
        left: ${left}%;
        top: -20px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation: confettiFall ${duration}s ${delay}s linear infinite;
        opacity: 0.85;
        transform-origin: center;
      `;
      container.appendChild(el);
      pieces.push(el);
    }

    return () => {
      pieces.forEach(el => el.remove());
    };
  }, []);

  // Show button after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowButton(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style>{`
        @keyframes confettiFall {
          0%   { transform: translateY(-20px) rotate(0deg);   opacity: 0.9; }
          10%  { opacity: 0.85; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0.2; }
        }

        @keyframes slideInTop {
          from { opacity: 0; transform: translateY(-28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes velvetNameReveal {
          0% {
            opacity: 0;
            transform: translateY(20px) scale(0.94);
            letter-spacing: 0.08em;
            filter: blur(8px);
          }
          65% {
            opacity: 1;
            transform: translateY(-2px) scale(1.01);
            filter: blur(0px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            letter-spacing: 0.02em;
            filter: blur(0px);
          }
        }

        @keyframes roseGoldSilkShimmer {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes softStarGlow {
          0%, 100% {
            filter: drop-shadow(0 0 14px rgba(255, 179, 198, 0.45)) drop-shadow(0 0 28px rgba(212, 175, 55, 0.25));
          }
          50% {
            filter: drop-shadow(0 0 24px rgba(255, 194, 214, 0.78)) drop-shadow(0 0 42px rgba(255, 224, 130, 0.45));
          }
        }

        @keyframes reminderSlideIn {
          0% {
            opacity: 0;
            transform: translateX(30px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes reminderGlowPulse {
          0%, 100% {
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55), 0 0 20px rgba(212, 175, 55, 0.28);
            border-color: rgba(255, 226, 138, 0.55);
          }
          50% {
            box-shadow: 0 12px 38px rgba(0, 0, 0, 0.65), 0 0 34px rgba(255, 215, 110, 0.6), 0 0 18px rgba(244, 167, 185, 0.35);
            border-color: rgba(255, 236, 165, 0.9);
          }
        }

        @keyframes reminderLightSweep {
          0% { transform: translateX(-140%) rotate(22deg); }
          35%, 100% { transform: translateX(240%) rotate(22deg); }
        }

        @keyframes starTwinkleSoft {
          0%, 100% { opacity: 0.55; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.22); }
        }

        @keyframes floatHeart {
          0%   { transform: translateY(0) scale(1);   opacity: 0.9; }
          50%  { transform: translateY(-40vh) scale(1.1); opacity: 0.6; }
          100% { transform: translateY(-85vh) scale(0.8); opacity: 0; }
        }

        @keyframes goldShimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.4), 0 0 40px rgba(212, 175, 55, 0.2); }
          50%       { box-shadow: 0 0 30px rgba(212, 175, 55, 0.7), 0 0 60px rgba(212, 175, 55, 0.4); }
        }

        .hb-screen {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 5.5rem 1.5rem 2.5rem;
          position: relative;
          overflow-x: hidden;
          background: linear-gradient(135deg, #1a0505 0%, #3d0d0d 25%, #2d0a1a 50%, #1a0510 75%, #0d0a1a 100%);
          background-size: 400% 400%;
          animation: gradientShift 8s ease infinite;
        }

        @keyframes gradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* Top-Right Special Date & Memories Reminder Card */
        .hb-special-date-corner {
          position: fixed;
          top: 56px;
          right: 16px;
          z-index: 950;
          padding: 0.72rem 1.1rem;
          border-radius: 18px;
          background: linear-gradient(145deg, rgba(64, 13, 27, 0.9) 0%, rgba(26, 5, 11, 0.94) 100%);
          border: 1.5px solid rgba(255, 226, 138, 0.65);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          text-align: right;
          overflow: hidden;
          animation:
            reminderSlideIn 0.9s 0.5s cubic-bezier(0.22, 1, 0.36, 1) both,
            reminderGlowPulse 3.2s 1.4s ease-in-out infinite;
          max-width: 245px;
        }

        .hb-special-date-sweep {
          position: absolute;
          top: -30%;
          left: 0;
          width: 45%;
          height: 160%;
          background: linear-gradient(90deg, transparent, rgba(255, 236, 165, 0.22), transparent);
          pointer-events: none;
          animation: reminderLightSweep 5s ease-in-out infinite;
        }

        .hb-special-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.38rem;
          font-family: 'Lato', sans-serif;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #ff9ebb;
        }

        .hb-special-star {
          color: #ffd166;
          display: inline-block;
          animation: starTwinkleSoft 2s ease-in-out infinite;
        }

        .hb-special-number {
          margin-top: 0.22rem;
          font-family: 'Cinzel', 'Playfair Display', Georgia, serif;
          font-size: 1.32rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          background: linear-gradient(90deg, #ffd166 0%, #fff3b0 40%, #f4a261 72%, #ffd166 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 10px rgba(255, 209, 102, 0.4));
          animation: goldShimmer 4s linear infinite;
          line-height: 1.15;
        }

        .hb-special-sub {
          margin-top: 0.2rem;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: 0.88rem;
          font-weight: 600;
          color: #fff0f4;
          line-height: 1.25;
        }

        .hb-confetti-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .hb-hearts-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 1;
        }

        .hb-floating-heart {
          position: absolute;
          bottom: 5%;
          font-size: 1.4rem;
          animation: floatHeart linear infinite;
          pointer-events: none;
        }

        .hb-content {
          position: relative;
          z-index: 10;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.95rem;
          max-width: 760px;
          width: 100%;
        }

        .hb-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-weight: 700;
          font-size: clamp(2.35rem, 6.5vw, 4.7rem);
          background: linear-gradient(90deg,
            #d4af37 0%, #f0d060 25%, #d4af37 50%, #fff5a0 75%, #d4af37 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: slideInTop 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards, goldShimmer 3.5s linear infinite;
          text-shadow: none;
          line-height: 1.12;
        }

        .hb-name-wrap {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.9rem;
          padding: 0.25rem 0.5rem;
          animation: velvetNameReveal 1.35s 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .hb-name-ornament {
          font-size: clamp(1rem, 2.2vw, 1.45rem);
          color: #ffe8a3;
          opacity: 0.9;
          animation: starTwinkleSoft 2.4s ease-in-out infinite;
        }

        .hb-name {
          font-family: 'Great Vibes', 'Dancing Script', cursive;
          font-weight: 400;
          font-size: clamp(4.3rem, 13vw, 8.6rem);
          background: linear-gradient(115deg, #ff85b3 0%, #ff4d8d 26%, #ffe08a 52%, #ff6ea9 78%, #ffd166 100%);
          background-size: 220% 220%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          padding: 0.12em 0.18em;
          filter: drop-shadow(0 2px 14px rgba(255, 95, 155, 0.5)) drop-shadow(0 0 28px rgba(255, 215, 110, 0.3));
          animation:
            roseGoldSilkShimmer 6s ease-in-out infinite,
            softStarGlow 3.6s 1.5s ease-in-out infinite;
          line-height: 1.05;
        }

        .hb-date {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: clamp(1.1rem, 3vw, 1.6rem);
          color: #d4af37;
          letter-spacing: 0.08em;
          animation: fadeInUp 1s 0.9s ease both;
          opacity: 0;
        }

        .hb-divider {
          width: 140px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #e8cfa0, transparent);
          animation: fadeInUp 1s 1.1s ease both;
          opacity: 0;
        }

        .hb-messages {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          max-width: 600px;
        }

        .hb-message {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: clamp(1rem, 2.5vw, 1.3rem);
          color: rgba(255, 220, 220, 0.9);
          text-align: center;
          line-height: 1.6;
          opacity: 0;
          animation: fadeInUp 1s ease forwards;
        }

        .hb-button {
          margin-top: 1rem;
          padding: 0.9rem 2.5rem;
          background: linear-gradient(135deg, #d4af37, #f0d060, #d4af37);
          background-size: 200% auto;
          color: #1a0a0a;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 600;
          font-size: 1.15rem;
          letter-spacing: 0.05em;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          animation:
            fadeInUp 0.6s ease forwards,
            glowPulse 2s ease-in-out infinite;
          opacity: 0;
        }

        .hb-button:hover {
          transform: scale(1.05) translateY(-2px);
          background-position: right center;
          box-shadow: 0 8px 30px rgba(212, 175, 55, 0.6);
        }

        .hb-button:active {
          transform: scale(0.98);
        }

        @media (max-width: 640px) {
          .hb-screen {
            padding: 8.5rem 1rem 2.2rem;
          }

          .hb-special-date-corner {
            top: calc(56px + env(safe-area-inset-top, 0px));
            right: 12px;
            padding: 0.52rem 0.85rem;
            border-radius: 14px;
            max-width: 205px;
          }

          .hb-special-number {
            font-size: 1.05rem;
          }

          .hb-special-sub {
            font-size: 0.76rem;
          }

          .hb-name-wrap {
            gap: 0.45rem;
          }

          .hb-name {
            font-size: clamp(3.4rem, 14vw, 5.4rem);
          }

          .hb-button {
            width: 100%;
            max-width: 320px;
          }
        }
      `}</style>

      <div className="hb-screen">
        {/* Highlighted Special Date Reminder in Top-Right Corner */}
        <aside className="hb-special-date-corner" aria-label="Special Day Reminder 10/12/2026">
          <div className="hb-special-date-sweep" aria-hidden="true" />
          <div className="hb-special-tag">
            <span className="hb-special-star">✦</span>
            <span>Special Day</span>
            <span className="hb-special-star">✦</span>
          </div>
          <div className="hb-special-number">10 / 12 / 2026</div>
          <div className="hb-special-sub">Always in our hearts ❤️</div>
        </aside>

        {/* Confetti */}
        <div className="hb-confetti-container" ref={confettiRef} />

        {/* Floating hearts */}
        <div className="hb-hearts-layer">
          {hearts.map(h => (
            <span
              key={h.id}
              className="hb-floating-heart"
              style={{
                left: h.left,
                fontSize: h.size,
                animationDuration: h.duration,
                animationDelay: h.delay,
              }}
            >
              {h.emoji}
            </span>
          ))}
        </div>

        {/* Main content */}
        <div className="hb-content">
          <h1 className="hb-title">Happy Birthday</h1>

          <div className="hb-name-wrap">
            <span className="hb-name-ornament" aria-hidden="true">✦</span>
            <div className="hb-name">{recipientName}</div>
            <span className="hb-name-ornament" aria-hidden="true">✦</span>
          </div>

          <div className="hb-divider" />

          <p className="hb-date">✨ {birthdayDate} ✨</p>

          <div className="hb-messages">
            {birthdayMessages.map((msg, i) => (
              <p
                key={i}
                className="hb-message"
                style={{ animationDelay: `${1.4 + i * 0.5}s` }}
              >
                {msg}
              </p>
            ))}
          </div>

          {showButton && (
            <button
              className="hb-button cta-smooth-btn"
              onClick={() => advance('balloons')}
            >
              Continue →
            </button>
          )}
        </div>
      </div>
    </>
  );
}
