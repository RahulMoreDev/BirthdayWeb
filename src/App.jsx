import { useState, useEffect } from 'react'
import PasscodeScreen from './components/PasscodeScreen.jsx'
import HappyBirthdayScreen from './components/HappyBirthdayScreen.jsx'
import BalloonsScreen from './components/BalloonsScreen.jsx'
import CakeScreen from './components/CakeScreen.jsx'
import RosesScreen from './components/RosesScreen.jsx'
import FourYearsScreen from './components/fourYears/FourYearsScreen.jsx'
import PhotoGalleryScreen from './components/PhotoGalleryScreen.jsx'
import LoveLetterScreen, { DEFAULT_LOVE_LETTER } from './components/LoveLetterScreen.jsx'
import SurpriseButtonScreen from './components/SurpriseButtonScreen.jsx'
import GiftScreen from './components/GiftScreen.jsx'
import DatePlannerScreen from './components/DatePlannerScreen.jsx'
import WhatsAppScreen from './components/WhatsAppScreen.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'

export const SECTIONS = [
  'passcode',
  'birthday',
  'balloons',
  'cake',
  'roses',
  'fourYears',
  'gallery',
  'letter',
  'surprise',
  'gift',
  'planner',
  'whatsapp',
]

const STORAGE_KEY = 'payal_birthday_state'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return {}
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

const LEGACY_DEFAULT_LOVE_LETTER = `My dearest Payal,

On this special day, I want you to know just how deeply you are loved. From the moment you walked into my life, everything changed — the colors became brighter, the world became warmer, and my heart found its home.

You have this extraordinary gift of making ordinary moments feel magical. A simple evening with you becomes a memory I treasure forever. Your kindness, your strength, your beautiful spirit — these are the things that make me fall in love with you over and over again.

Today, as the world celebrates your birthday, I celebrate YOU — not just the day you were born, but every day you choose to be in my life. You are my joy, my peace, my greatest love.

Happy Birthday, my love. Here's to you, and to us, and to all the beautiful moments still to come.

Forever yours,
With all my love ❤️`

export default function App() {
  const [userState, setUserState] = useState(() => {
    const saved = loadState()
    return { ...saved, unlocked: false }
  })
  // Always start at passcode screen every time the link is opened
  const [section, setSection] = useState('passcode')
  const [showAdmin, setShowAdmin] = useState(false)
  const [config, setConfig] = useState(() => {
    try {
      const raw = localStorage.getItem('payal_admin_config')
      if (raw) {
        const parsed = JSON.parse(raw)
        if (!parsed.loveLetter || parsed.loveLetter === LEGACY_DEFAULT_LOVE_LETTER) {
          parsed.loveLetter = DEFAULT_LOVE_LETTER
        }
        return parsed
      }
    } catch {}
    return getDefaultConfig()
  })

  useEffect(() => {
    // Secret admin access: F2 key
    const handler = (e) => {
      if (e.key === 'F2') setShowAdmin(v => !v)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  function updateUserState(updates) {
    setUserState(prev => {
      const next = { ...prev, ...updates }
      saveState(next)
      return next
    })
  }

  function updateConfig(updates) {
    setConfig(prev => {
      const next = { ...prev, ...updates }
      localStorage.setItem('payal_admin_config', JSON.stringify(next))
      return next
    })
  }

  function advance(to) {
    setSection(to)
    updateUserState({ currentSection: to })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Allow going back to previous section
  const currentIdx = SECTIONS.indexOf(section)
  const canGoBack = currentIdx > 1 // Don't show back on passcode or birthday screen

  const goBack = () => {
    if (canGoBack) {
      advance(SECTIONS[currentIdx - 1])
    }
  }

  const props = { config, userState, updateUserState, advance, goBack }

  const isLightSection = section === 'gallery' || section === 'balloons'

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#0a0204' }}>
      {/* Discreet floating Admin Button (for mobile and desktop) */}
      <button
        className="cta-nav-smooth"
        onClick={() => setShowAdmin(true)}
        title="Admin Settings (F2)"
        style={{
          position: 'fixed',
          top: 'calc(12px + env(safe-area-inset-top, 0px))',
          right: '12px',
          zIndex: 999,
          minHeight: '36px',
          background: isLightSection ? 'rgba(92, 24, 38, 0.85)' : 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: isLightSection ? '1px solid rgba(157, 35, 61, 0.5)' : '1px solid rgba(212, 175, 55, 0.35)',
          color: isLightSection ? '#fff5f7' : '#d4af37',
          padding: '0.45rem 0.85rem',
          borderRadius: '20px',
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          cursor: 'pointer',
          opacity: isLightSection ? 0.92 : 0.75,
          transition: 'opacity 0.2s ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
        onMouseLeave={e => (e.currentTarget.style.opacity = isLightSection ? '0.92' : '0.75')}
      >
        <span>⚙️</span>
        <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 600 }}>Admin</span>
      </button>

      {/* Discreet Back Navigation Button */}
      {canGoBack && !showAdmin && (
        <button
          className="cta-nav-smooth"
          onClick={goBack}
          title="Return to previous section"
          style={{
            position: 'fixed',
            top: 'calc(12px + env(safe-area-inset-top, 0px))',
            left: '12px',
            zIndex: 999,
            minHeight: '36px',
            background: isLightSection ? 'rgba(92, 24, 38, 0.85)' : 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: isLightSection ? '1px solid rgba(157, 35, 61, 0.5)' : '1px solid rgba(212, 175, 55, 0.35)',
            color: isLightSection ? '#fff5f7' : '#fce7e7',
            padding: '0.45rem 0.9rem',
            borderRadius: '20px',
            fontSize: '0.82rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            cursor: 'pointer',
            opacity: isLightSection ? 0.92 : 0.82,
            transition: 'opacity 0.2s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = isLightSection ? '0.92' : '0.82')}
        >
          <span>←</span>
          <span style={{ fontFamily: "'Lato', sans-serif" }}>Back</span>
        </button>
      )}

      {/* Screen Routing */}
      {section === 'passcode' && <PasscodeScreen {...props} />}
      {section === 'birthday' && <HappyBirthdayScreen {...props} />}
      {section === 'balloons' && <BalloonsScreen {...props} />}
      {section === 'cake' && <CakeScreen {...props} />}
      {section === 'roses' && <RosesScreen {...props} />}
      {section === 'fourYears' && <FourYearsScreen {...props} />}
      {section === 'gallery' && <PhotoGalleryScreen {...props} />}
      {section === 'letter' && <LoveLetterScreen {...props} />}
      {section === 'surprise' && <SurpriseButtonScreen {...props} />}
      {section === 'gift' && <GiftScreen {...props} />}
      {section === 'planner' && <DatePlannerScreen {...props} />}
      {section === 'whatsapp' && <WhatsAppScreen {...props} />}

      {/* Admin Dashboard Modal */}
      {showAdmin && (
        <AdminDashboard
          config={config}
          onUpdate={updateConfig}
          onClose={() => setShowAdmin(false)}
        />
      )}
    </div>
  )
}

function getDefaultConfig() {
  return {
    passcode: '1210',
    whatsappNumber: '',
    recipientName: 'Payal',
    birthdayDate: '10 December 2026',
    birthdayMessages: [
      "Happy Birthday, my love! 🎂",
      "Today the whole universe celebrates you ❤️",
      "Every moment with you is a treasure 💫",
    ],
    balloonMessages: [
      { emoji: '🌹', color: '#e74c3c', message: "You are the most beautiful person I know, inside and out. Every time I see your smile, my heart skips a beat." },
      { emoji: '💫', color: '#9b59b6', message: "Your laughter is my favorite sound in the entire world. It fills every room with magic and joy." },
      { emoji: '✨', color: '#3498db', message: "I fall in love with you more every single day. Thank you for being my greatest adventure." },
      { emoji: '💝', color: '#e91e63', message: "You deserve all the happiness in the world today and every day. I am so lucky to have you in my life." },
    ],
    photos: [],
    loveLetter: DEFAULT_LOVE_LETTER,
    giftContent: {
      title: "A Day Just For You 🎁",
      description: "Open to reveal your special surprise...",
      reveal: "You deserve the world, and today I want to give you a perfect day — planned just the way you love it. Let's create a memory together! 💕",
    },
    dateOptions: {
      venues: ['Cozy Cafe ☕', 'Fancy Restaurant 🍽️', 'Rooftop Dinner 🌃', 'Picnic in the Park 🌿', 'Home Cooked Meal 🏠', 'Other (Surprise me!)'],
      foodPreferences: ['Italian 🍝', 'Indian 🍛', 'Japanese 🍱', 'Mexican 🌮', 'Continental 🥗', 'Desserts only! 🍰', 'Your choice 💕'],
      mealTypes: ['Breakfast 🌅', 'Brunch 🥐', 'Lunch 🌞', 'Dinner 🌙', 'All day! 🎉'],
    },
  }
}
