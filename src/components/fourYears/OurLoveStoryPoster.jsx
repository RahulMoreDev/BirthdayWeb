import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { Heart, Camera } from 'lucide-react'
import { createPlaceholderArt, compressImageFile } from './fourYearsData.js'

const POLAROID_TILTS = ['-3.5deg', '3deg', '-2.5deg', '3.5deg']

function StoryRow({ year, memory, index, onJumpToYear, onUpdateMemory }) {
  const fileRef = useRef(null)

  const activePhoto =
    memory.photo && memory.photo.startsWith('data:')
      ? memory.photo
      : year.posterPhoto || memory.photo
  const activePosition =
    memory.photo && memory.photo.startsWith('data:')
      ? 'center 25%'
      : year.posterObjectPosition || memory.objectPosition || 'center 25%'

  const photoSrc =
    activePhoto ||
    createPlaceholderArt(
      memory.placeholder || {
        bgFrom: '#4a0e1b',
        bgTo: '#22060c',
        accent: '#e8cfa0',
        numeral: `Year ${year.roman}`,
        subtitle: year.title,
      }
    )

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const compressed = await compressImageFile(file)
    if (compressed) {
      onUpdateMemory(year.id, memory.id, { photo: compressed })
    }
    e.target.value = ''
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.55, delay: index * 0.05 }}
      className="fy-story-row"
    >
      {/* Left: Tilted Polaroid Snapshot */}
      <div className="fy-story-left">
        <div
          className="fy-polaroid"
          style={{ transform: `rotate(${POLAROID_TILTS[index % POLAROID_TILTS.length]})` }}
        >
          <div className="fy-polaroid-img-wrap">
            <img
              src={photoSrc}
              alt={memory.momentTitle}
              className="fy-polaroid-img"
              style={{
                cursor: 'pointer',
                objectPosition: activePosition,
              }}
              onClick={() => fileRef.current?.click()}
            />
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="fy-upload-chip"
              style={{
                position: 'absolute',
                bottom: '8px',
                right: '8px',
                padding: memory.photo ? '0.28rem 0.65rem' : undefined,
                fontSize: memory.photo ? '0.7rem' : undefined,
                opacity: memory.photo ? 0.88 : 1,
              }}
            >
              <Camera size={12} />
              <span>{memory.photo ? 'Change' : 'Add Photo'}</span>
            </button>
          </div>
          <div className="fy-polaroid-label">
            {year.yearLabel} • {year.title}
          </div>
          <div className="fy-polaroid-date-stamp">{memory.date}</div>
        </div>
      </div>

      {/* Center: Heart Pin on Spine */}
      <div className="fy-story-center">
        <div className="fy-story-heart-pin" aria-hidden="true">
          <Heart size={15} fill="#7a1c30" color="#7a1c30" />
        </div>
      </div>

      {/* Right: Bold Date & Romantic Story */}
      <div className="fy-story-right">
        <div className="fy-story-date">{memory.date}</div>
        <h3 className="fy-story-milestone-title">{memory.momentTitle}</h3>
        <p className="fy-story-desc">{memory.description}</p>
        <p className="fy-story-caption">{memory.caption}</p>
        <button
          type="button"
          onClick={() => onJumpToYear(year.id)}
          style={{
            marginTop: '0.6rem',
            background: 'rgba(122, 28, 48, 0.08)',
            border: '1px solid rgba(122, 28, 48, 0.22)',
            color: '#7a1c30',
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            fontSize: '0.76rem',
            fontWeight: 700,
          }}
        >
          Open {year.yearLabel} Polaroid Collage ({year.memories.length} photos) ↓
        </button>
      </div>
    </motion.div>
  )
}

export default function OurLoveStoryPoster({ years, onJumpToYear, onUpdateMemory }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65 }}
      className="fy-story-frame-outer"
    >
      <div className="fy-story-poster">
        <div className="fy-story-poster-header">
          <h2 className="fy-story-title-main">
            OUR LOVE
            <span className="fy-story-title-script">story</span>
          </h2>
        </div>

        <div className="fy-story-spine-wrap">
          <div className="fy-story-spine-line" aria-hidden="true" />
          {years.map((year, idx) => {
            const leadMemory = year.memories[0]
            if (!leadMemory) return null
            return (
              <StoryRow
                key={year.id}
                year={year}
                memory={leadMemory}
                index={idx}
                onJumpToYear={onJumpToYear}
                onUpdateMemory={onUpdateMemory}
              />
            )
          })}
        </div>

        <div className="fy-story-tbc">to be continued...</div>
      </div>
    </motion.div>
  )
}
