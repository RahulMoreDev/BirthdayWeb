import React, { useState, useEffect } from 'react';

const DEFAULT_BALLOON_MESSAGES = [
  { emoji: '🌸', color: '#f48fb1', message: 'You light up every room you walk into.' },
  { emoji: '💛', color: '#ffcc02', message: 'Your smile is the brightest thing in the world.' },
  { emoji: '💜', color: '#ce93d8', message: 'You are loved more than words can say.' },
  { emoji: '🌹', color: '#ef5350', message: 'Here\'s to you — the most wonderful person.' },
];

export default function BalloonsScreen({ config, userState, updateUserState, advance }) {
  const balloonMessages = config?.balloonMessages || DEFAULT_BALLOON_MESSAGES;

  // popped[i] = true when balloon i has been popped
  const [popped, setPopped] = useState(Array(balloonMessages.length).fill(false));
  const [bursting, setBursting] = useState(Array(balloonMessages.length).fill(false));
  const [allPopped, setAllPopped] = useState(false);

  const popBalloon = (i) => {
    if (popped[i] || bursting[i]) return;

    // Start burst animation
    setBursting(prev => {
      const next = [...prev];
      next[i] = true;
      return next;
    });

    // After animation, mark as popped and show card
    setTimeout(() => {
      setPopped(prev => {
        const next = [...prev];
        next[i] = true;
        return next;
      });
      setBursting(prev => {
        const next = [...prev];
        next[i] = false;
        return next;
      });
    }, 400);
  };

  // Check if all popped
  useEffect(() => {
    if (popped.every(Boolean) && popped.length > 0) {
      setAllPopped(true);
      updateUserState?.({ balloonsCompleted: true });
    }
  }, [popped]);

  return (
    <>
      <style>{`
        @keyframes balloonSway {
          0%   { transform: rotate(-3deg) translateY(0px); }
          25%  { transform: rotate(3deg)  translateY(-6px); }
          50%  { transform: rotate(-2deg) translateY(-2px); }
          75%  { transform: rotate(2deg)  translateY(-8px); }
          100% { transform: rotate(-3deg) translateY(0px); }
        }

        @keyframes balloonBurst {
          0%   { transform: scale(1);   opacity: 1; }
          50%  { transform: scale(1.4); opacity: 0.6; }
          100% { transform: scale(1.8); opacity: 0; }
        }

        @keyframes fadeInUpCard {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes titleFadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes nextBtnAppear {
          from { opacity: 0; transform: scale(0.8) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.4), 0 0 40px rgba(212, 175, 55, 0.2); }
          50%       { box-shadow: 0 0 30px rgba(212, 175, 55, 0.7), 0 0 60px rgba(212, 175, 55, 0.4); }
        }

        .balloons-screen {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4.5rem 1rem 2.5rem;
          position: relative;
          overflow-x: hidden;
          background: linear-gradient(135deg,
            #fff0f5 0%,
            #fde8f0 20%,
            #fff5e6 50%,
            #fde8f0 80%,
            #f9e4f4 100%
          );
        }

        .balloons-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-size: clamp(1.3rem, 4vw, 2.2rem);
          color: #9c3063;
          text-align: center;
          margin-bottom: 2.5rem;
          animation: titleFadeIn 0.8s ease forwards;
          text-shadow: 0 2px 10px rgba(156, 48, 99, 0.15);
        }

        .balloons-hint {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: 0.95rem;
          color: rgba(100, 40, 60, 0.6);
          margin-bottom: 2rem;
          animation: titleFadeIn 0.8s 0.3s ease both;
          opacity: 0;
        }

        .balloons-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem 2.5rem;
          margin-bottom: 2rem;
          width: 100%;
          max-width: 600px;
          padding: 0 1rem;
        }

        @media (min-width: 700px) {
          .balloons-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 1.5rem;
          }
        }

        .balloon-slot {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          min-height: 180px;
          position: relative;
        }

        .balloon-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          user-select: none;
        }

        .balloon-wrapper:hover .balloon-body {
          filter: brightness(1.1);
        }

        .balloon-body {
          width: 80px;
          height: 100px;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          transition: filter 0.2s;
          animation: balloonSway ease-in-out infinite;
          box-shadow: inset -8px -8px 20px rgba(0,0,0,0.12), 2px 2px 15px rgba(0,0,0,0.1);
        }

        .balloon-body::before {
          /* knot at bottom */
          content: '';
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 10px;
          height: 8px;
          background: inherit;
          filter: brightness(0.75);
          border-radius: 0 0 50% 50%;
        }

        .balloon-string {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, #888, #aaa);
          margin-top: 0;
        }

        .balloon-bursting {
          animation: balloonBurst 0.4s ease forwards !important;
          pointer-events: none;
        }

        .message-card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 16px;
          padding: 1.2rem 1rem;
          box-shadow: 0 8px 32px rgba(156, 48, 99, 0.12), 0 2px 8px rgba(0,0,0,0.06);
          animation: fadeInUpCard 0.5s ease forwards;
          text-align: center;
          max-width: 160px;
          min-height: 140px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
        }

        .message-card-emoji {
          font-size: 2.5rem;
          line-height: 1;
        }

        .message-card-text {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: 0.9rem;
          color: #6d2b4a;
          line-height: 1.5;
        }

        .next-btn {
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
          animation: nextBtnAppear 0.6s ease forwards, glowPulse 2s ease-in-out infinite;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .next-btn:hover {
          transform: scale(1.05) translateY(-2px);
          background-position: right center;
        }

        .next-btn:active {
          transform: scale(0.97);
        }

        .progress-dots {
          display: flex;
          gap: 8px;
          margin-bottom: 1.5rem;
        }

        .progress-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: 2px solid #c06080;
          background: transparent;
          transition: background 0.3s;
        }

        .progress-dot.popped {
          background: #c06080;
        }

        @media (max-width: 520px) {
          .balloons-title {
            margin-bottom: 1.25rem;
          }
          .balloons-hint {
            margin-bottom: 1.35rem;
          }
          .balloons-grid {
            gap: 1.2rem 0.85rem;
            padding: 0 0.25rem;
          }
          .balloon-slot {
            min-height: 155px;
          }
          .message-card {
            max-width: 100%;
            width: 100%;
            padding: 0.95rem 0.75rem;
            min-height: 132px;
          }
          .message-card-emoji {
            font-size: 2rem;
          }
          .message-card-text {
            font-size: 0.85rem;
          }
          .next-btn {
            width: 100%;
            max-width: 320px;
            padding: 0.9rem 1.4rem;
            font-size: 1.05rem;
          }
        }
      `}</style>

      <div className="balloons-screen">
        <h1 className="balloons-title">Pop each balloon for a special message 🎈</h1>

        {/* Progress dots */}
        <div className="progress-dots">
          {balloonMessages.map((_, i) => (
            <div key={i} className={`progress-dot ${popped[i] ? 'popped' : ''}`} />
          ))}
        </div>

        <p className="balloons-hint">
          {allPopped
            ? '🎉 You found all the messages!'
            : `${popped.filter(Boolean).length} of ${balloonMessages.length} popped`}
        </p>

        <div className="balloons-grid">
          {balloonMessages.map((bm, i) => {
            const delay = `${i * 0.4}s`;
            return (
              <div key={i} className="balloon-slot">
                {!popped[i] ? (
                  <div
                    className="balloon-wrapper"
                    onClick={() => popBalloon(i)}
                    title="Pop me!"
                  >
                    <div
                      className={`balloon-body${bursting[i] ? ' balloon-bursting' : ''}`}
                      style={{
                        background: bm.color,
                        animationDuration: `${2.5 + i * 0.4}s`,
                        animationDelay: delay,
                      }}
                    >
                      {bm.emoji}
                    </div>
                    <div className="balloon-string" />
                  </div>
                ) : (
                  <div className="message-card">
                    <div className="message-card-emoji">{bm.emoji}</div>
                    <p className="message-card-text">{bm.message}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {allPopped && (
          <button
            className="next-btn cta-smooth-btn"
            onClick={() => advance('cake')}
          >
            Continue to Cake 🎂 →
          </button>
        )}
      </div>
    </>
  );
}
