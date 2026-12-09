function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function createPlaceholderArt({ bgFrom, bgTo, accent, numeral, subtitle }) {
  const safeNumeral = escapeXml(numeral)
  const safeSubtitle = escapeXml(subtitle)
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 420" width="600" height="420">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgFrom}" />
          <stop offset="100%" stop-color="${bgTo}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.28" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="420" fill="url(#bg)" />
      <rect width="600" height="420" fill="url(#glow)" />
      <rect x="20" y="20" width="560" height="380" rx="18" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1.5" />
      <rect x="30" y="30" width="540" height="360" rx="12" fill="none" stroke="${accent}" stroke-opacity="0.2" stroke-width="1" stroke-dasharray="6 6" />
      <text x="300" y="145" text-anchor="middle" font-family="Georgia, serif" font-size="68" fill="${accent}" fill-opacity="0.22" font-style="italic">${safeNumeral}</text>
      <path d="M300 205 C284 182, 250 185, 250 212 C250 236, 282 254, 300 270 C318 254, 350 236, 350 212 C350 185, 316 182, 300 205 Z" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-opacity="0.7" stroke-width="1.5" />
      <text x="300" y="318" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#fdf6f0" font-style="italic" opacity="0.9">${safeSubtitle}</text>
      <text x="300" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="${accent}" letter-spacing="3" opacity="0.75">ADD YOUR PHOTO MEMORY</text>
    </svg>
  `.trim()
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export const INITIAL_YEARS = [
  {
    id: 'year-1',
    number: 1,
    roman: 'I',
    yearLabel: 'Year 1',
    title: 'The Beginning of Us',
    tagline: 'Where two worlds gently collided and everything felt brand new.',
    badge: '2022 – 2023',
    accentColor: '#f4a7b9',
    posterPhoto: '/memories/year-1.jpg',
    posterDate: '10 December 2024',
    posterObjectPosition: 'center 22%',
    memories: [
      {
        id: 'y1-m1',
        photo: '/memories/y1-card-3.jpg',
        aspectRatio: '6 / 5',
        objectPosition: '58% center',
        placeholder: {
          bgFrom: '#541020',
          bgTo: '#24050d',
          accent: '#e8cfa0',
          numeral: '✦',
          subtitle: 'Our First Date',
        },
        date: '09 March 2023',
        momentTitle: 'Hours That Felt Like Minutes',
        description:
          'Sitting right beside you, smiling at our photos together and wishing the clock would slow down just so we could stay longer.',
        caption: '“Time always moves too fast when I am looking at you.”',
      },
      {
        id: 'y1-m2',
        photo: '/memories/y1-card-4.jpg',
        aspectRatio: '6 / 5',
        objectPosition: 'center 24%',
        placeholder: {
          bgFrom: '#460c19',
          bgTo: '#1c0409',
          accent: '#f9d5dc',
          numeral: '♥',
          subtitle: 'Year 1 Snapshot',
        },
        date: '09 March 2023',
        momentTitle: 'Our Little Secret World',
        description:
          'Inside jokes, quiet afternoons side by side, and the sweet comfort of knowing we were building something truly special.',
        caption: '“With you, even silence felt warm and full of love.”',
      },
      {
        id: 'y1-m3',
        photo: '/memories/y1-card-1.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center 42%',
        placeholder: {
          bgFrom: '#4a0e1b',
          bgTo: '#22060c',
          accent: '#e8cfa0',
          numeral: 'Year I',
          subtitle: 'The First Spark',
        },
        date: '04 August 2023',
        momentTitle: 'Sweetest Celebration Together',
        description:
          'I still remember the laughter, sharing cake side by side, and the quiet realization that my heart had found someone truly extraordinary.',
        caption: '“Every celebration feels warmer when we share it together.”',
      },
      {
        id: 'y1-m4',
        photo: '/memories/y1-card-2.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center 24%',
        placeholder: {
          bgFrom: '#5d1424',
          bgTo: '#2a0710',
          accent: '#f4a7b9',
          numeral: '01',
          subtitle: 'First Laughs Together',
        },
        date: '04 July 2025',
        momentTitle: 'Late-Night Walks & Smiles',
        description:
          'Evening strolls, candid selfies under the street lights, and how effortlessly you made every simple night feel like magic.',
        caption: '“Your smile became my favorite place to return to.”',
      },
    ],
  },
  {
    id: 'year-2',
    number: 2,
    roman: 'II',
    yearLabel: 'Year 2',
    title: 'Growing Together',
    tagline: 'Rooted deeper in trust, warmth, and endless little adventures.',
    badge: '2023 – 2024',
    accentColor: '#e8cfa0',
    posterPhoto: '/memories/year-2.jpg',
    posterObjectPosition: 'center 28%',
    memories: [
      {
        id: 'y2-m1',
        photo: '/memories/year-2.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center 24%',
        placeholder: {
          bgFrom: '#3d0d1a',
          bgTo: '#1c050b',
          accent: '#e8cfa0',
          numeral: 'Year II',
          subtitle: 'Hand in Hand',
        },
        date: '10 December 2025',
        momentTitle: 'Our Little Adventures',
        description:
          'Through late-night talks, spontaneous plans, and quiet coffee dates, we learned what it truly meant to be each other’s safe space.',
        caption: '“With you, even ordinary days turned into golden memories.”',
      },
      {
        id: 'y2-m2',
        photo: '/memories/y2-card-1.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#511122',
          bgTo: '#26060f',
          accent: '#f9d5dc',
          numeral: '02',
          subtitle: 'Stronger Together',
        },
        date: '29 June 2025',
        momentTitle: 'Understanding Without Words',
        description:
          'Walking side by side through peaceful courtyards, smiling at the camera, and feeling calm just knowing you were right beside me.',
        caption: '“You didn’t just hold my hand — you held my whole heart.”',
      },
      {
        id: 'y2-m3',
        photo: '/memories/y2-card-2.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#490e1d',
          bgTo: '#20050c',
          accent: '#e8cfa0',
          numeral: '✦',
          subtitle: 'Golden Moments',
        },
        date: '10 December 2025',
        momentTitle: 'Laughing Through Every Season',
        description:
          'Balloons overhead, bright smiles, and the sweetest celebration moments that turned every milestone into a memory worth keeping forever.',
        caption: '“Home is not a place — home is wherever you are.”',
      },
      {
        id: 'y2-m4',
        photo: '/memories/y2-card-3.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#5b1326',
          bgTo: '#25060e',
          accent: '#f4a7b9',
          numeral: '♥',
          subtitle: 'Year 2 Snapshot',
        },
        date: '07 December 2025',
        momentTitle: 'Deeper Roots, Brighter Days',
        description:
          'Leaning in close with our brightest smiles — every photo from our second year holds how effortlessly we grew closer every single week.',
        caption: '“Loving you became the easiest and sweetest part of every day.”',
      },
      {
        id: 'y2-m5',
        photo: '/memories/y2-card-4.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#4f0f20',
          bgTo: '#1f040b',
          accent: '#e8cfa0',
          numeral: '★',
          subtitle: 'Sweetest Celebration',
        },
        date: '10 December 2025',
        momentTitle: '3 Years 2 Gether & Counting',
        description:
          'Looking at each other across the birthday cake with the warmest smiles — celebrating every chapter we lived and every year still waiting ahead.',
        caption: '“Every glance at you feels like my favorite celebration.”',
      },
    ],
  },
  {
    id: 'year-3',
    number: 3,
    roman: 'III',
    yearLabel: 'Year 3',
    title: 'Memories That Last Forever',
    tagline: 'A thousand snapshots of laughter, grace, and unbreakable love.',
    badge: '2024 – 2025',
    accentColor: '#f9d5dc',
    posterPhoto: '/memories/year-3.jpg',
    posterObjectPosition: 'center 18%',
    memories: [
      {
        id: 'y3-m1',
        photo: '/memories/year-3.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center 18%',
        placeholder: {
          bgFrom: '#490c1c',
          bgTo: '#1f040b',
          accent: '#e8cfa0',
          numeral: 'Year III',
          subtitle: 'Timeless Moments',
        },
        date: '18 September 2024',
        momentTitle: 'Moments Frozen in Time',
        description:
          'Every celebration, every inside joke, and every quiet glance across the room became a chapter I want to reread for the rest of my life.',
        caption: '“Time passes, yet somehow you make every memory feel brand new.”',
      },
      {
        id: 'y3-m2',
        photo: '/memories/y3-card-1.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#5a1326',
          bgTo: '#270710',
          accent: '#f4a7b9',
          numeral: '03',
          subtitle: 'Forever Keepsakes',
        },
        date: '28 February 2025',
        momentTitle: 'Journeys Side by Side',
        description:
          'Sitting close together as our train journey began — every mile felt lighter and brighter just having you right next to me.',
        caption: '“My favorite destination in the world is always beside you.”',
      },
      {
        id: 'y3-m3',
        photo: '/memories/y3-card-2.jpg',
        aspectRatio: '2 / 3',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#4c0f1e',
          bgTo: '#21050c',
          accent: '#e8cfa0',
          numeral: '✦',
          subtitle: 'Unforgettable Days',
        },
        date: '28 February 2025',
        momentTitle: 'Hand in Hand Under Clear Skies',
        description:
          'Standing beneath historic arches and sunlit skies, holding your hand and smiling because every trip with you turns into a timeless keepsake.',
        caption: '“Every picture with you is my favorite work of art.”',
      },
      {
        id: 'y3-m4',
        photo: '/memories/y3-card-3.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#5f1529',
          bgTo: '#280710',
          accent: '#f9d5dc',
          numeral: '♥',
          subtitle: 'Year 3 Snapshot',
        },
        date: '29 September 2025',
        momentTitle: 'Colors, Pines & Brightest Smiles',
        description:
          'Surrounded by tall forest pines, vibrant blossoms, and your radiant traditional look — a moment of pure joy we will remember forever.',
        caption: '“You bring color and magic to every single place we go.”',
      },
      {
        id: 'y3-m5',
        photo: null,
        video: '/memories/y3-video-1.mp4',
        aspectRatio: '4 / 5',
        objectPosition: 'center 25%',
        videoFilter: 'brightness(1.08) contrast(1.06) saturate(1.1)',
        placeholder: {
          bgFrom: '#4f0f20',
          bgTo: '#1f040b',
          accent: '#e8cfa0',
          numeral: '▶',
          subtitle: 'Pure Laughter',
        },
        date: '29 September 2025',
        momentTitle: 'Laughing Without Holding Back',
        description:
          'Screaming, laughing, and holding on tight on the ride together — my favorite sound in the universe will always be your unstoppable laughter.',
        caption: '“With you, even the wildest rides feel like pure happiness.”',
      },
    ],
  },
  {
    id: 'year-4',
    number: 4,
    roman: 'IV',
    yearLabel: 'Year 4',
    title: 'Still Choosing You',
    tagline: 'Four years in, and my heart still chooses you in every heartbeat.',
    badge: '2025 – 2026',
    accentColor: '#d4af37',
    posterPhoto: '/memories/y4-card-1.jpg',
    posterObjectPosition: 'center 25%',
    memories: [
      {
        id: 'y4-m1',
        photo: '/memories/y4-card-1.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#4f0f20',
          bgTo: '#1b040a',
          accent: '#d4af37',
          numeral: 'Year IV',
          subtitle: 'Still Falling For You',
        },
        date: '26 February 2025',
        momentTitle: 'Warmth In Every Snowfall',
        description:
          'Holding you close in the freezing snow — somehow your smile and your arms always made even the coldest mountain morning feel warm.',
        caption: '“If I had to live it all again, I’d find you sooner and love you longer.”',
      },
      {
        id: 'y4-m2',
        photo: '/memories/y4-card-2.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#601428',
          bgTo: '#24060e',
          accent: '#e8cfa0',
          numeral: '04',
          subtitle: 'Today & Always',
        },
        date: '26 February 2025',
        momentTitle: 'Side By Side Among The Pines',
        description:
          'Sitting together on snow-dusted rocks with tall mountain pines behind us — quiet, peaceful, and still completely wrapped up in each other.',
        caption: '“Every year with you is my new favorite year.”',
      },
      {
        id: 'y4-m3',
        photo: '/memories/y4-card-3.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#521021',
          bgTo: '#22050c',
          accent: '#f4a7b9',
          numeral: '✦',
          subtitle: 'Our Favorite Moments',
        },
        date: '26 February 2025',
        momentTitle: 'Wide Open Skies & Joy',
        description:
          'Opening our arms wide to the snowy mountains together — celebrating four years of adventures and every dream still ahead of us.',
        caption: '“Four years later, my heart still skips a beat for you.”',
      },
      {
        id: 'y4-m4',
        photo: '/memories/y4-card-4.jpg',
        aspectRatio: '4 / 5',
        objectPosition: 'center center',
        placeholder: {
          bgFrom: '#66162b',
          bgTo: '#26060f',
          accent: '#d4af37',
          numeral: '♥',
          subtitle: 'Four Years & Forever',
        },
        date: '26 February 2025',
        momentTitle: 'Four Years & Counting',
        description:
          'Today we celebrate both your beautiful birthday and four luminous years side by side. Here is to every tomorrow waiting for us.',
        caption: '“And still, I choose you — in every lifetime.”',
      },
    ],
  },
]

export const LOVE_ROSES = [
  {
    id: 'love-1',
    number: '01',
    label: 'First Rose',
    image: '/roses/rose-1.jpg',
    title: 'Your Radiant Smile & Warmth',
    text: 'No matter how heavy a day feels, one smile from you softens the entire world and brings me straight back home.',
    quote: '“You are my sunshine even on the quietest nights.”',
  },
  {
    id: 'love-2',
    number: '02',
    label: 'Second Rose',
    image: '/roses/rose-2.jpg',
    title: 'Your Gentle & Caring Heart',
    text: 'The kindness you carry, the way you remember the smallest details, and how deeply you love — it leaves me in awe every day.',
    quote: '“To be loved by you is life’s finest privilege.”',
  },
  {
    id: 'love-3',
    number: '03',
    label: 'Third Rose',
    image: '/roses/rose-3.jpg',
    title: 'Your Grace & Quiet Strength',
    text: 'Watching you face life with elegance, resilience, and warmth makes me prouder of you with every passing season.',
    quote: '“You inspire me simply by being who you are.”',
  },
  {
    id: 'love-4',
    number: '04',
    label: 'Fourth Rose',
    image: '/roses/rose-4.jpg',
    title: 'The Magic of Being Us',
    text: 'The inside jokes, the comfortable silences, the way your hand fits mine — four years later, I still choose you every single time.',
    quote: '“Four years down, a lifetime of forevers to go.”',
  },
]

export const FOUR_PROMISES = [
  {
    id: 'promise-1',
    roman: 'Promise I',
    title: 'I Will Always Stand By You',
    detail:
      "Whether you are with me or miles away, I'll always stand by your side. No distance, no situation and no difficult time will ever change that. You will never have to face anything alone.",
    signature: 'Always by your side',
  },
  {
    id: 'promise-2',
    roman: 'Promise II',
    title: 'I Promise to Care for You',
    detail:
      "I'll always care about your happiness, your feelings and your little things. Even when you don't say anything, I'll try to understand what your heart needs.",
    signature: 'With all my heart',
  },
  {
    id: 'promise-3',
    roman: 'Promise III',
    title: 'My Love Will Always Be Yours',
    detail:
      "My love for you isn't just for the happy days. I'll love you through every smile, every tear, every argument and every difficult moment. My heart will always choose you.",
    signature: 'Choosing you forever',
  },
  {
    id: 'promise-4',
    roman: 'Promise IV',
    title: 'I Promise to Support Your Dreams',
    detail:
      "I'll always encourage you, believe in you and celebrate your success. Whatever you want to achieve in life, I'll be your biggest supporter and cheerleader.",
    signature: 'Your biggest supporter',
  },
]

export function compressImageFile(file, maxDimension = 1800, quality = 0.92) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target?.result
      if (!dataUrl || typeof dataUrl !== 'string') {
        resolve(null)
        return
      }
      const img = new Image()
      img.onload = () => {
        try {
          let { width, height } = img
          if (width > maxDimension || height > maxDimension) {
            const ratio = Math.min(maxDimension / width, maxDimension / height)
            width = Math.round(width * ratio)
            height = Math.round(height * ratio)
          }
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            resolve(dataUrl)
            return
          }
          ctx.imageSmoothingEnabled = true
          ctx.imageSmoothingQuality = 'high'
          ctx.drawImage(img, 0, 0, width, height)
          resolve(canvas.toDataURL('image/jpeg', quality))
        } catch {
          resolve(dataUrl)
        }
      }
      img.onerror = () => resolve(dataUrl)
      img.src = dataUrl
    }
    reader.onerror = () => resolve(null)
    reader.readAsDataURL(file)
  })
}
