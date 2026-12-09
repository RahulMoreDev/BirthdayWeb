import React, { useState, useEffect, useCallback } from 'react'

const TABS = [
  { id: 'passcode',  label: '🔑 Passcode' },
  { id: 'whatsapp', label: '💬 WhatsApp' },
  { id: 'balloons', label: '🎈 Balloons' },
  { id: 'letter',   label: '💌 Love Letter' },
  { id: 'gift',     label: '🎁 Gift' },
  { id: 'photos',   label: '📷 Photos' },
  { id: 'dates',    label: '📅 Date Options' },
  { id: 'messages', label: '🎂 Birthday Msgs' },
]

const EMOJI_OPTIONS = ['🌹','💫','✨','💝','💕','🌸','🎀']

/* ── Shared micro-styles ── */
const S = {
  overlay: {
    position: 'fixed',
    inset: 0,
    zIndex: 9999,
    display: 'flex',
    alignItems: 'stretch',
    background: 'rgba(0,0,0,0.55)',
    backdropFilter: 'blur(4px)',
    WebkitBackdropFilter: 'blur(4px)',
  },
  panel: {
    display: 'flex',
    width: '100%',
    maxWidth: '900px',
    margin: 'auto',
    maxHeight: '90vh',
    borderRadius: '18px',
    overflow: 'hidden',
    boxShadow: '0 20px 80px rgba(0,0,0,0.5)',
    background: '#fff',
    fontFamily: "'Lato', sans-serif",
  },
  sidebar: {
    width: '190px',
    flexShrink: 0,
    background: 'linear-gradient(180deg, #fdf6f0 0%, #fff5f5 100%)',
    borderRight: '1px solid #f0dede',
    display: 'flex',
    flexDirection: 'column',
    padding: '1rem 0',
    overflowY: 'auto',
  },
  sidebarTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#922b21',
    textAlign: 'center',
    padding: '0 1rem 1rem',
    borderBottom: '1px solid #f0dede',
    marginBottom: '0.5rem',
  },
  tabBtn: (active) => ({
    display: 'block',
    width: '100%',
    padding: '0.65rem 1rem',
    textAlign: 'left',
    background: active ? 'rgba(192,57,43,0.1)' : 'transparent',
    color: active ? '#c0392b' : '#7d4a4a',
    fontFamily: "'Lato', sans-serif",
    fontSize: '0.82rem',
    fontWeight: active ? 700 : 400,
    cursor: 'pointer',
    border: 'none',
    borderLeft: active ? '3px solid #c0392b' : '3px solid transparent',
    transition: 'background 0.15s, color 0.15s',
  }),
  content: {
    flex: 1,
    padding: '2rem',
    overflowY: 'auto',
    position: 'relative',
  },
  closeBtn: {
    position: 'absolute',
    top: '0.7rem',
    right: '0.7rem',
    zIndex: 10,
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: '#fee2e2',
    color: '#c0392b',
    border: 'none',
    fontSize: '1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    lineHeight: 1,
    transition: 'background 0.15s',
  },
  sectionTitle: {
    fontFamily: "'Playfair Display', Georgia, serif",
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#3d1515',
    marginBottom: '1.25rem',
  },
  label: {
    display: 'block',
    fontSize: '0.78rem',
    fontWeight: 700,
    color: '#7d4a4a',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    marginBottom: '0.35rem',
  },
  input: {
    display: 'block',
    width: '100%',
    padding: '0.6rem 0.85rem',
    border: '1.5px solid #f0dede',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontFamily: "'Lato', sans-serif",
    color: '#3d1515',
    background: '#fdf6f0',
    outline: 'none',
    transition: 'border-color 0.15s',
    marginBottom: '1rem',
  },
  textarea: {
    display: 'block',
    width: '100%',
    padding: '0.6rem 0.85rem',
    border: '1.5px solid #f0dede',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontFamily: "'Lato', sans-serif",
    color: '#3d1515',
    background: '#fdf6f0',
    outline: 'none',
    resize: 'vertical',
    minHeight: '90px',
    marginBottom: '1rem',
  },
  saveBtn: {
    padding: '0.6rem 1.8rem',
    background: 'linear-gradient(135deg, #c0392b, #e74c3c)',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    fontSize: '0.85rem',
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.05em',
    boxShadow: '0 4px 14px rgba(192,57,43,0.3)',
    transition: 'transform 0.15s, box-shadow 0.15s',
  },
  helperText: {
    fontSize: '0.75rem',
    color: '#a0767c',
    marginTop: '-0.75rem',
    marginBottom: '1rem',
    lineHeight: 1.4,
  },
  savedMsg: {
    display: 'inline-block',
    marginLeft: '0.75rem',
    fontSize: '0.8rem',
    color: '#27ae60',
    fontWeight: 600,
    verticalAlign: 'middle',
  },
  balloonCard: {
    background: '#fff9f9',
    border: '1.5px solid #f0dede',
    borderRadius: '12px',
    padding: '1rem',
    marginBottom: '1rem',
  },
  row: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  infoBox: {
    background: '#fdf0f0',
    border: '1.5px solid #f0dede',
    borderRadius: '10px',
    padding: '1.25rem',
    fontSize: '0.88rem',
    color: '#7d4a4a',
    lineHeight: 1.6,
  },
}

function useSaved() {
  const [saved, setSaved] = useState(false)
  const flash = useCallback(() => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }, [])
  return [saved, flash]
}

/* ── Section components ── */

function SectionPasscode({ config, onUpdate }) {
  const [val, setVal] = useState(config.passcode || '')
  const [saved, flash] = useSaved()
  return (
    <div>
      <div style={S.sectionTitle}>🔑 Passcode</div>
      <label style={S.label}>Secret passcode</label>
      <input
        style={S.input}
        type="text"
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder="e.g. 1234"
        maxLength={8}
      />
      <button style={S.saveBtn} onClick={() => { onUpdate({ passcode: val }); flash() }}>
        Save
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

function SectionWhatsApp({ config, onUpdate }) {
  const [val, setVal] = useState(config.whatsappNumber || '')
  const [saved, flash] = useSaved()
  return (
    <div>
      <div style={S.sectionTitle}>💬 WhatsApp</div>
      <label style={S.label}>WhatsApp number</label>
      <input
        style={S.input}
        type="tel"
        value={val}
        onChange={e => setVal(e.target.value.replace(/[^0-9]/g, ''))}
        placeholder="919876543210"
      />
      <p style={S.helperText}>Leave blank until ready. Format: country code + number, no + sign.</p>
      <button style={S.saveBtn} onClick={() => { onUpdate({ whatsappNumber: val }); flash() }}>
        Save
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

function SectionBalloons({ config, onUpdate }) {
  const defaultMessages = Array.from({ length: 4 }, (_, i) =>
    config.balloonMessages?.[i] || { text: '', emoji: '🌹', color: '#c0392b' }
  )
  const [msgs, setMsgs] = useState(defaultMessages)
  const [saved, flash] = useSaved()
  const update = (i, field, val) => {
    setMsgs(prev => prev.map((m, idx) => idx === i ? { ...m, [field]: val } : m))
  }
  return (
    <div>
      <div style={S.sectionTitle}>🎈 Balloon Messages</div>
      {msgs.map((m, i) => (
        <div key={i} style={S.balloonCard}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#7d4a4a', marginBottom: '0.5rem' }}>
            Balloon {i + 1}
          </div>
          <div style={S.row}>
            <select
              value={m.emoji}
              onChange={e => update(i, 'emoji', e.target.value)}
              style={{ fontSize: '1.2rem', border: '1.5px solid #f0dede', borderRadius: '6px', padding: '0.3rem', background: '#fdf6f0', cursor: 'pointer' }}
            >
              {EMOJI_OPTIONS.map(em => (
                <option key={em} value={em}>{em}</option>
              ))}
            </select>
            <input
              type="color"
              value={m.color}
              onChange={e => update(i, 'color', e.target.value)}
              style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer', padding: 0 }}
              title="Balloon color"
            />
          </div>
          <textarea
            style={{ ...S.textarea, minHeight: '70px' }}
            value={m.text}
            onChange={e => update(i, 'text', e.target.value)}
            placeholder={`Message for balloon ${i + 1}…`}
          />
        </div>
      ))}
      <button style={S.saveBtn} onClick={() => { onUpdate({ balloonMessages: msgs }); flash() }}>
        Save All Balloons
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

function SectionLoveLetter({ config, onUpdate }) {
  const [val, setVal] = useState(config.loveLetter || '')
  const [saved, flash] = useSaved()
  return (
    <div>
      <div style={S.sectionTitle}>💌 Love Letter</div>
      <label style={S.label}>Your love letter</label>
      <textarea
        style={{ ...S.textarea, minHeight: '240px' }}
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder="Write your heartfelt letter here…"
      />
      <button style={S.saveBtn} onClick={() => { onUpdate({ loveLetter: val }); flash() }}>
        Save
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

function SectionGift({ config, onUpdate }) {
  const gift = config.giftContent || {}
  const [title, setTitle] = useState(gift.title || '')
  const [desc, setDesc] = useState(gift.description || '')
  const [reveal, setReveal] = useState(gift.revealMessage || '')
  const [saved, flash] = useSaved()
  return (
    <div>
      <div style={S.sectionTitle}>🎁 Gift Content</div>
      <label style={S.label}>Gift title</label>
      <input style={S.input} type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="Our special date…" />
      <label style={S.label}>Description</label>
      <textarea style={S.textarea} value={desc} onChange={e => setDesc(e.target.value)} placeholder="Describe the gift…" />
      <label style={S.label}>Reveal message</label>
      <input style={S.input} type="text" value={reveal} onChange={e => setReveal(e.target.value)} placeholder="Ta-da! Here's your surprise…" />
      <button style={S.saveBtn} onClick={() => { onUpdate({ giftContent: { title, description: desc, revealMessage: reveal } }); flash() }}>
        Save
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

function SectionPhotos() {
  return (
    <div>
      <div style={S.sectionTitle}>📷 Photo Upload</div>
      <div style={S.infoBox}>
        <strong>How to add photos:</strong>
        <br /><br />
        Upload photos in the <em>Photo Gallery</em> section while using the app. Up to 10 photos are supported.
        <br /><br />
        Photos are stored securely as base64 in your browser's localStorage via the gallery component — no server needed.
      </div>
    </div>
  )
}

function SectionDates({ config, onUpdate }) {
  const dateOpts = config.dateOptions || {}
  const [venues, setVenues] = useState((dateOpts.venues || []).join(', '))
  const [food, setFood] = useState((dateOpts.foodPreferences || []).join(', '))
  const [meals, setMeals] = useState((dateOpts.mealTypes || []).join(', '))
  const [saved, flash] = useSaved()
  const toArr = str => str.split(',').map(s => s.trim()).filter(Boolean)
  return (
    <div>
      <div style={S.sectionTitle}>📅 Date Options</div>
      <label style={S.label}>Venues (comma-separated)</label>
      <input style={S.input} type="text" value={venues} onChange={e => setVenues(e.target.value)} placeholder="Rooftop restaurant, Beach, Park…" />
      <label style={S.label}>Food preferences (comma-separated)</label>
      <input style={S.input} type="text" value={food} onChange={e => setFood(e.target.value)} placeholder="Italian, Sushi, Desserts…" />
      <label style={S.label}>Meal types (comma-separated)</label>
      <input style={S.input} type="text" value={meals} onChange={e => setMeals(e.target.value)} placeholder="Breakfast, Lunch, Dinner…" />
      <button style={S.saveBtn} onClick={() => {
        onUpdate({ dateOptions: { venues: toArr(venues), foodPreferences: toArr(food), mealTypes: toArr(meals) } })
        flash()
      }}>
        Save
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

function SectionMessages({ config, onUpdate }) {
  const bms = config.birthdayMessages || []
  const [m1, setM1] = useState(bms[0] || '')
  const [m2, setM2] = useState(bms[1] || '')
  const [m3, setM3] = useState(bms[2] || '')
  const [saved, flash] = useSaved()
  return (
    <div>
      <div style={S.sectionTitle}>🎂 Birthday Messages</div>
      {[[m1, setM1, 'Message 1'], [m2, setM2, 'Message 2'], [m3, setM3, 'Message 3']].map(([val, setter, lbl], i) => (
        <div key={i}>
          <label style={S.label}>{lbl}</label>
          <textarea style={S.textarea} value={val} onChange={e => setter(e.target.value)} placeholder={`Birthday message ${i + 1}…`} />
        </div>
      ))}
      <button style={S.saveBtn} onClick={() => { onUpdate({ birthdayMessages: [m1, m2, m3] }); flash() }}>
        Save All Messages
      </button>
      {saved && <span style={S.savedMsg}>✓ Saved!</span>}
    </div>
  )
}

/* ── Main AdminDashboard ── */

export default function AdminDashboard({ config, onUpdate, onClose }) {
  const [activeTab, setActiveTab] = useState('passcode')

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  const renderSection = () => {
    switch (activeTab) {
      case 'passcode':  return <SectionPasscode  config={config} onUpdate={onUpdate} />
      case 'whatsapp':  return <SectionWhatsApp  config={config} onUpdate={onUpdate} />
      case 'balloons':  return <SectionBalloons  config={config} onUpdate={onUpdate} />
      case 'letter':    return <SectionLoveLetter config={config} onUpdate={onUpdate} />
      case 'gift':      return <SectionGift      config={config} onUpdate={onUpdate} />
      case 'photos':    return <SectionPhotos />
      case 'dates':     return <SectionDates     config={config} onUpdate={onUpdate} />
      case 'messages':  return <SectionMessages  config={config} onUpdate={onUpdate} />
      default:          return null
    }
  }

  return (
    <div className="admin-modal-overlay" style={S.overlay} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="admin-modal-panel" style={{ position: 'relative' }}>
        <button
          style={S.closeBtn}
          onClick={onClose}
          title="Close (Esc)"
          onMouseEnter={e => e.currentTarget.style.background = '#fecaca'}
          onMouseLeave={e => e.currentTarget.style.background = '#fee2e2'}
          aria-label="Close admin dashboard"
        >
          ✕
        </button>

        {/* Sidebar / Mobile Top Tab Bar */}
        <aside className="admin-sidebar">
          <div className="admin-sidebar-title" style={S.sidebarTitle}>Admin Panel</div>
          <div className="admin-tabs-list">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className="admin-tab-btn"
                style={S.tabBtn(activeTab === tab.id)}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Content */}
        <div className="admin-content">
          {renderSection()}
        </div>
      </div>
    </div>
  )
}
