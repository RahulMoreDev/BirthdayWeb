import React, { useState, useEffect } from 'react'

export default function DatePlannerScreen({ config, userState, updateUserState, advance }) {
  const recipientName = config?.recipientName || 'Payal'

  const dateOptions = config?.dateOptions || {
    venues: [
      'Cozy Cafe ☕',
      'Fancy Restaurant 🍽️',
      'Rooftop Dinner 🌃',
      'Picnic in the Park 🌿',
      'Home Cooked Candlelight Meal 🏠',
      'Surprise Me! 💫',
    ],
    foodPreferences: [
      'Italian Pasta & Pizza 🍝',
      'Royal Indian Cuisine 🍛',
      'Japanese Sushi & Ramen 🍱',
      'Mexican Fiesta 🌮',
      'Continental Delights 🥗',
      'Sweet Desserts Only! 🍰',
      'Whatever You Choose 💕',
    ],
    mealTypes: ['Breakfast 🌅', 'Brunch 🥐', 'Lunch 🌞', 'Dinner 🌙', 'All Day Celebration 🎉'],
  }

  // Load existing plan from userState or set defaults
  const savedPlan = userState?.datePlan || {}

  const [mealType, setMealType] = useState(savedPlan.mealType || dateOptions.mealTypes[3] || 'Dinner 🌙')
  const [venue, setVenue] = useState(savedPlan.venue || dateOptions.venues[2] || 'Rooftop Dinner 🌃')
  const [foodPreference, setFoodPreference] = useState(
    savedPlan.foodPreference || dateOptions.foodPreferences[0] || 'Italian Pasta & Pizza 🍝'
  )
  const [date, setDate] = useState(savedPlan.date || '2026-12-10')
  const [time, setTime] = useState(savedPlan.time || '19:30')
  const [notes, setNotes] = useState(savedPlan.notes || '')

  // Sync to userState whenever any option changes
  useEffect(() => {
    const plan = { mealType, venue, foodPreference, date, time, notes }
    updateUserState?.({ datePlan: plan, plannerCompleted: true })
  }, [mealType, venue, foodPreference, date, time, notes])

  const handleConfirm = () => {
    const plan = { mealType, venue, foodPreference, date, time, notes }
    updateUserState?.({ datePlan: plan, plannerCompleted: true })
    advance('whatsapp')
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          Let’s Design Our Dream Date, <span style={styles.nameHighlight}>{recipientName}</span>
        </h1>
        <p style={styles.subtitle}>
          Choose your favorite desires — every single detail will be arranged to make you smile.
        </p>
      </div>

      {/* Date Planner Form Card */}
      <div style={styles.formCard}>
        {/* 1. Meal Type Selection */}
        <div style={styles.sectionGroup}>
          <label style={styles.sectionLabel}>
            <span style={styles.labelNum}>1</span>
            <span>When Shall We Celebrate?</span>
          </label>
          <div style={styles.chipRow}>
            {dateOptions.mealTypes.map(m => (
              <button
                key={m}
                type="button"
                onClick={() => setMealType(m)}
                style={{
                  ...styles.chip,
                  background: mealType === m ? 'linear-gradient(135deg, #d4af37, #b45309)' : 'rgba(255,255,255,0.06)',
                  color: mealType === m ? '#fff' : 'rgba(255,255,255,0.8)',
                  borderColor: mealType === m ? '#ffd700' : 'rgba(212, 175, 55, 0.25)',
                  boxShadow: mealType === m ? '0 4px 15px rgba(212, 175, 55, 0.4)' : 'none',
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Venue Selection */}
        <div style={styles.sectionGroup}>
          <label style={styles.sectionLabel}>
            <span style={styles.labelNum}>2</span>
            <span>Your Ideal Setting / Vibe</span>
          </label>
          <div style={styles.chipGrid}>
            {dateOptions.venues.map(v => (
              <button
                key={v}
                type="button"
                onClick={() => setVenue(v)}
                style={{
                  ...styles.chip,
                  background: venue === v ? 'linear-gradient(135deg, #c9184a, #800f2f)' : 'rgba(255,255,255,0.06)',
                  color: venue === v ? '#fff' : 'rgba(255,255,255,0.8)',
                  borderColor: venue === v ? '#ff758f' : 'rgba(212, 175, 55, 0.25)',
                  boxShadow: venue === v ? '0 4px 15px rgba(201, 24, 74, 0.4)' : 'none',
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Food Preference */}
        <div style={styles.sectionGroup}>
          <label style={styles.sectionLabel}>
            <span style={styles.labelNum}>3</span>
            <span>What Are You Craving?</span>
          </label>
          <div style={styles.chipGrid}>
            {dateOptions.foodPreferences.map(f => (
              <button
                key={f}
                type="button"
                onClick={() => setFoodPreference(f)}
                style={{
                  ...styles.chip,
                  background: foodPreference === f ? 'linear-gradient(135deg, #d4af37, #b45309)' : 'rgba(255,255,255,0.06)',
                  color: foodPreference === f ? '#fff' : 'rgba(255,255,255,0.8)',
                  borderColor: foodPreference === f ? '#ffd700' : 'rgba(212, 175, 55, 0.25)',
                  boxShadow: foodPreference === f ? '0 4px 15px rgba(212, 175, 55, 0.4)' : 'none',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Date & Time Row */}
        <div style={styles.dateTimeGrid}>
          <div style={styles.sectionGroup}>
            <label style={styles.sectionLabel}>
              <span style={styles.labelNum}>4</span>
              <span>Preferred Date</span>
            </label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              style={styles.inputField}
            />
          </div>

          <div style={styles.sectionGroup}>
            <label style={styles.sectionLabel}>
              <span style={styles.labelNum}>5</span>
              <span>Preferred Time</span>
            </label>
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              style={styles.inputField}
            />
          </div>
        </div>

        {/* 5. Special Notes / Wishes */}
        <div style={styles.sectionGroup}>
          <label style={styles.sectionLabel}>
            <span style={styles.labelNum}>6</span>
            <span>Any Special Wishes or Secret Requests? 💌</span>
          </label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={3}
            placeholder="e.g. Please bring red roses, play my favorite song, dress up fancy..."
            style={styles.textareaField}
          />
        </div>
      </div>

      {/* Advance Section */}
      <div style={styles.actionRow}>
        <button className="cta-smooth-btn cta-smooth-glow mobile-full-cta" onClick={handleConfirm} style={styles.continueBtn}>
          <span>Review & Submit Date Plan</span>
          <span style={{ fontSize: '1.25rem' }}>💖 →</span>
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100dvh',
    background: 'radial-gradient(circle at 50% 15%, #240710 0%, #120308 50%, #060103 100%)',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4.5rem 0.9rem 2.5rem',
    position: 'relative',
    overflowX: 'hidden',
  },
  header: {
    textAlign: 'center',
    maxWidth: '650px',
    marginBottom: '2rem',
    zIndex: 2,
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
  formCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '20px',
    padding: 'clamp(1.35rem, 4.5vw, 2.5rem) clamp(1rem, 4vw, 2rem)',
    maxWidth: '650px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 'clamp(1.25rem, 3vw, 1.8rem)',
    boxShadow: '0 25px 60px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1)',
    zIndex: 2,
  },
  sectionGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  sectionLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.65rem',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#ffe5ec',
  },
  labelNum: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: 'rgba(212, 175, 55, 0.25)',
    border: '1px solid #d4af37',
    color: '#ffd700',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontFamily: "'Lato', sans-serif",
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.6rem',
  },
  chipGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))',
    gap: '0.6rem',
  },
  chip: {
    padding: '0.68rem 0.9rem',
    minHeight: '42px',
    borderRadius: '12px',
    border: '1px solid',
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.9rem',
    fontWeight: 500,
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'all 0.25s ease',
  },
  dateTimeGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
    gap: '1.1rem',
  },
  inputField: {
    width: '100%',
    background: 'rgba(0, 0, 0, 0.4)',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    borderRadius: '10px',
    padding: '0.75rem 1rem',
    color: '#fff',
    fontSize: '1rem',
    fontFamily: "'Lato', sans-serif",
    outline: 'none',
  },
  textareaField: {
    width: '100%',
    background: 'rgba(0, 0, 0, 0.4)',
    border: '1px solid rgba(212, 175, 55, 0.4)',
    borderRadius: '10px',
    padding: '0.8rem 1rem',
    color: '#fff',
    fontSize: '0.95rem',
    fontFamily: "'Lato', sans-serif",
    outline: 'none',
    resize: 'vertical',
    lineHeight: 1.5,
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
    padding: '1rem 2.5rem',
    borderRadius: '35px',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.05rem',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 8px 25px rgba(212, 175, 55, 0.35)',
    transition: 'all 0.3s ease',
  },
}
