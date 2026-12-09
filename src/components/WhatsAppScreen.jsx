import React, { useState } from 'react'

export default function WhatsAppScreen({ config, userState, updateUserState, advance, goBack }) {
  const [copied, setCopied] = useState(false)
  const recipientName = config?.recipientName || 'Payal'
  const birthdayDate = config?.birthdayDate || '10 December 2026'

  // Load existing plan or defaults
  const plan = userState?.datePlan || {
    mealType: 'Dinner 🌙',
    venue: 'Rooftop Dinner 🌃',
    foodPreference: 'Italian Pasta & Pizza 🍝',
    date: '2026-12-10',
    time: '19:30',
    notes: 'A perfect night under the stars ❤️',
  }

  // Submission state (defaults to true if already submitted previously)
  const [isSubmitted, setIsSubmitted] = useState(() => Boolean(userState?.planSubmitted))
  const [submittedAt, setSubmittedAt] = useState(() => userState?.submittedAt || '')

  // Format readable date
  const formattedDate = plan.date
    ? new Date(plan.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : birthdayDate

  // Format readable time (e.g., 19:30 -> 7:30 PM)
  const formatTime = (timeStr) => {
    if (!timeStr) return 'Evening'
    try {
      const [hours, minutes] = timeStr.split(':')
      const h = parseInt(hours, 10)
      const ampm = h >= 12 ? 'PM' : 'AM'
      const formattedH = h % 12 || 12
      return `${formattedH}:${minutes} ${ampm}`
    } catch {
      return timeStr
    }
  }

  // Handle Submit & Save
  const handleSubmit = () => {
    const now = new Date()
    const timeStamp = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }) + ' at ' + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

    setSubmittedAt(timeStamp)
    setIsSubmitted(true)

    // Save in persistent state
    updateUserState?.({
      planSubmitted: true,
      submittedAt: timeStamp,
      datePlan: plan,
    })
  }

  // Build clean text summary for clipboard copy
  const summaryMessage = `✨🌹 A SPECIAL BIRTHDAY DATE INVITATION 🌹✨
🎂 Celebrant: ${recipientName}
🎉 Occasion: Birthday Celebration (${birthdayDate})

🍽️ DINNER & DATE DETAILS:
• Celebration Meal: ${plan.mealType}
• Date: ${formattedDate}
• Time: ${formatTime(plan.time)}
• Setting / Venue: ${plan.venue}
• Food & Cravings: ${plan.foodPreference}
${plan.notes ? `• Special Requests: "${plan.notes}"\n` : ''}
💖 "Every moment with you is my favorite memory. Sealed with all my love ❤️"`

  const handleCopy = () => {
    navigator.clipboard.writeText(summaryMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleRestart = () => {
    if (window.confirm('Would you like to replay the birthday celebration journey from the start?')) {
      advance('birthday')
    }
  }

  // Celebration confetti pieces on submission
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
        @keyframes successGlow {
          0%, 100% {
            box-shadow: 0 10px 35px rgba(212, 175, 55, 0.4), 0 0 0 1px rgba(212, 175, 55, 0.6);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 15px 50px rgba(212, 175, 55, 0.75), 0 0 0 2px rgba(255, 255, 255, 0.8);
            transform: scale(1.02);
          }
        }
        @keyframes confettiFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
        }
        @keyframes stampIn {
          0% { transform: scale(2) rotate(-15deg); opacity: 0; }
          60% { transform: scale(0.95) rotate(4deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
      `}</style>

      {/* Confetti Explosion on Submission */}
      {isSubmitted && (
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
                animation: `confettiFall ${c.duration} ${c.delay} linear infinite`,
              }}
            />
          ))}
        </div>
      )}

      <div style={styles.content}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>
            {isSubmitted ? (
              <>Date Confirmed, <span style={styles.nameHighlight}>{recipientName}</span>! 🎉</>
            ) : (
              <>Review & Save Date, <span style={styles.nameHighlight}>{recipientName}</span> 🥂</>
            )}
          </h1>
          <p style={styles.subtitle}>
            {isSubmitted
              ? 'Your celebration plan is locked in and saved to your special world!'
              : 'Review your selected dinner, date, and atmosphere before submitting.'}
          </p>
        </div>

        {/* Success Confirmation Banner if Submitted */}
        {isSubmitted && (
          <div style={styles.confirmationBanner}>
            <div style={styles.confirmIcon}>✅</div>
            <div style={styles.confirmTextGroup}>
              <h3 style={styles.confirmTitle}>Plan Successfully Saved!</h3>
              <span style={styles.confirmMeta}>
                Saved to your world on {submittedAt || 'today'} • All details confirmed
              </span>
            </div>
          </div>
        )}

        {/* Detailed Itinerary Card */}
        <div style={styles.summaryCard}>
          <div style={styles.cardHeader}>
            <span style={styles.cardIcon}>📜</span>
            <div>
              <h2 style={styles.cardTitle}>Celebration Itinerary</h2>
              <span style={styles.cardSubtitle}>
                {isSubmitted ? 'Official Confirmed Plan' : 'Ready For Submission'}
              </span>
            </div>
            {isSubmitted && (
              <div style={styles.sealedBadge}>
                <span>SEALED ❤️</span>
              </div>
            )}
          </div>

          <div style={styles.divider} />

          {/* Details Grid */}
          <div style={styles.detailsGrid}>
            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>🎂 Birthday Celebrant</span>
              <span style={styles.detailValue}>{recipientName} ❤️</span>
            </div>

            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>📅 Chosen Date</span>
              <span style={styles.detailValue}>{formattedDate}</span>
            </div>

            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>⏰ Celebration Time</span>
              <span style={styles.detailValue}>{formatTime(plan.time)}</span>
            </div>

            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>🌙 Meal Selection</span>
              <span style={styles.detailValue}>{plan.mealType}</span>
            </div>

            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>🌃 Setting / Venue</span>
              <span style={styles.detailValue}>{plan.venue}</span>
            </div>

            <div style={styles.detailItem}>
              <span style={styles.detailLabel}>🍝 Food & Cravings</span>
              <span style={styles.detailValue}>{plan.foodPreference}</span>
            </div>
          </div>

          {plan.notes && (
            <div style={styles.notesBox}>
              <span style={styles.notesLabel}>💌 Special Wishes & Secret Requests:</span>
              <p style={styles.notesText}>"{plan.notes}"</p>
            </div>
          )}

          {/* Quick Edit button to go back to planner if desired */}
          <div style={styles.cardBottomRow}>
            <button
              onClick={() => advance('planner')}
              style={styles.editPlanBtn}
            >
              ✏️ Modify Date & Time
            </button>
            <button onClick={handleCopy} style={styles.copyBtnSmall}>
              {copied ? '✅ Copied to Clipboard!' : '📋 Copy Summary'}
            </button>
          </div>
        </div>

        {/* Submit / Confirm Action Card */}
        <div style={styles.actionCard}>
          {!isSubmitted ? (
            <button className="cta-smooth-btn cta-smooth-glow" onClick={handleSubmit} style={styles.submitBtn}>
              <span style={{ fontSize: '1.6rem' }}>💖</span>
              <div style={styles.btnTextGroup}>
                <span style={styles.btnMainTitle}>Submit & Save My Date Plan</span>
                <span style={styles.btnSubTitle}>Saves all dinner, date, and time details to page</span>
              </div>
            </button>
          ) : (
            <div style={styles.alreadySubmittedCard}>
              <div style={styles.savedMessage}>
                <span style={{ fontSize: '1.4rem' }}>🥂</span>
                <span>Everything is saved. Can’t wait for our special celebration together!</span>
              </div>
              <div style={styles.postSubmitActions}>
                <button className="cta-nav-smooth" onClick={handleCopy} style={styles.copyBtn}>
                  <span>{copied ? '✅ Copied to Clipboard!' : '📋 Copy Itinerary Text'}</span>
                </button>
                <button className="cta-nav-smooth" onClick={handleRestart} style={styles.restartBtn}>
                  <span>🔄 Replay Birthday Journey</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    background: 'radial-gradient(circle at 50% 15%, #2a0812 0%, #150307 55%, #070103 100%)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.5rem 0.9rem 2.5rem',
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
    maxWidth: '660px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.8rem',
    zIndex: 2,
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.6rem',
  },
  title: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    fontWeight: 700,
    margin: 0,
    lineHeight: 1.25,
    textAlign: 'center',
  },
  nameHighlight: {
    fontFamily: "'Dancing Script', cursive",
    color: '#ff758f',
    fontSize: '1.25em',
  },
  subtitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(1rem, 2.2vw, 1.2rem)',
    color: 'rgba(255, 230, 230, 0.8)',
    fontStyle: 'italic',
    margin: 0,
    textAlign: 'center',
    maxWidth: '540px',
  },
  confirmationBanner: {
    width: '100%',
    background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(212, 175, 55, 0.15) 100%)',
    border: '1.5px solid #22c55e',
    borderRadius: '16px',
    padding: '1rem 1.4rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    boxShadow: '0 8px 25px rgba(34, 197, 94, 0.25)',
    animation: 'stampIn 0.6s ease-out forwards',
  },
  confirmIcon: {
    fontSize: '2rem',
  },
  confirmTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
  },
  confirmTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.15rem',
    color: '#4ade80',
    margin: '0 0 0.2rem',
  },
  confirmMeta: {
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.82rem',
    color: 'rgba(255, 255, 255, 0.85)',
  },
  summaryCard: {
    background: 'rgba(255, 255, 255, 0.06)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '2px solid rgba(212, 175, 55, 0.4)',
    borderRadius: '20px',
    padding: 'clamp(1.3rem, 4.5vw, 2.2rem) clamp(1rem, 4vw, 2rem)',
    width: '100%',
    boxShadow: '0 25px 60px rgba(0,0,0,0.7), inset 0 0 30px rgba(212, 175, 55, 0.15)',
  },
  cardHeader: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '0.75rem 1rem',
    position: 'relative',
  },
  cardIcon: {
    fontSize: '2.2rem',
  },
  cardTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.45rem',
    fontWeight: 700,
    color: '#ffe5ec',
    margin: 0,
  },
  cardSubtitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '0.95rem',
    color: 'rgba(255, 230, 230, 0.7)',
    fontStyle: 'italic',
  },
  sealedBadge: {
    marginLeft: 'auto',
    background: 'linear-gradient(135deg, #c9184a, #800f2f)',
    border: '1px solid #ff758f',
    padding: '0.25rem 0.8rem',
    borderRadius: '14px',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.08em',
    color: '#fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(to right, transparent, rgba(212, 175, 55, 0.6), transparent)',
    margin: '1.2rem 0 1.5rem',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))',
    gap: '0.9rem',
  },
  detailItem: {
    background: 'rgba(0, 0, 0, 0.35)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
    borderRadius: '12px',
    padding: '0.85rem 1.1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    textAlign: 'left',
  },
  detailLabel: {
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.78rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#ffd700',
    fontWeight: 600,
  },
  detailValue: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.05rem',
    color: '#fff',
    fontWeight: 600,
  },
  notesBox: {
    marginTop: '1.2rem',
    background: 'rgba(212, 175, 55, 0.08)',
    border: '1px dashed rgba(212, 175, 55, 0.45)',
    borderRadius: '14px',
    padding: '1.1rem 1.3rem',
    textAlign: 'left',
  },
  notesLabel: {
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.82rem',
    color: '#ffd700',
    display: 'block',
    marginBottom: '0.35rem',
    fontWeight: 600,
  },
  notesText: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '1.15rem',
    fontStyle: 'italic',
    color: '#ffe5ec',
    margin: 0,
    lineHeight: 1.5,
  },
  cardBottomRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0.8rem',
    marginTop: '1.5rem',
    paddingTop: '1rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
  },
  editPlanBtn: {
    background: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(212, 175, 55, 0.35)',
    color: '#ffd700',
    padding: '0.45rem 1rem',
    borderRadius: '20px',
    fontSize: '0.82rem',
    fontFamily: "'Lato', sans-serif",
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  copyBtnSmall: {
    background: 'transparent',
    border: 'none',
    color: 'rgba(255, 230, 230, 0.85)',
    fontSize: '0.82rem',
    fontFamily: "'Lato', sans-serif",
    cursor: 'pointer',
    textDecoration: 'underline',
  },
  actionCard: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  submitBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.85rem',
    width: '100%',
    maxWidth: '460px',
    background: 'linear-gradient(135deg, #d4af37 0%, #f39c12 50%, #c0392b 100%)',
    color: '#fff',
    border: 'none',
    padding: '1rem 1.4rem',
    borderRadius: '45px',
    cursor: 'pointer',
    animation: 'successGlow 3s infinite ease-in-out',
    transition: 'transform 0.2s ease',
  },
  btnTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  btnMainTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.15rem',
    fontWeight: 700,
    letterSpacing: '0.02em',
  },
  btnSubTitle: {
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.78rem',
    opacity: 0.9,
  },
  alreadySubmittedCard: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1.2rem',
  },
  savedMessage: {
    fontFamily: "'Dancing Script', cursive",
    fontSize: '1.35rem',
    color: '#ffd700',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    textAlign: 'center',
  },
  postSubmitActions: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
    justifyContent: 'center',
    width: '100%',
  },
  copyBtn: {
    background: 'rgba(212, 175, 55, 0.15)',
    border: '1px solid #d4af37',
    color: '#ffd700',
    padding: '0.75rem 1.6rem',
    borderRadius: '30px',
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.92rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  restartBtn: {
    background: 'rgba(255, 255, 255, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'rgba(255, 255, 255, 0.8)',
    padding: '0.75rem 1.5rem',
    borderRadius: '30px',
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.92rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
}
