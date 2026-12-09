import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Calendar, Heart, Plus, Pencil, Check, Trash2, RotateCcw } from 'lucide-react'
import { createPlaceholderArt, compressImageFile } from './fourYearsData.js'

const COLLAGE_TILTS = ['-1.6deg', '1.4deg', '-1.2deg', '1.7deg']

function MemoryCard({
  memory,
  index,
  yearRoman,
  onUpdateMemory,
  onDeleteMemory,
  onOpenLightbox,
  canDelete,
}) {
  const fileRef = useRef(null)
  const [isEditing, setIsEditing] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [draft, setDraft] = useState({
    date: memory.date,
    momentTitle: memory.momentTitle,
    description: memory.description,
    caption: memory.caption,
  })

  const hasVideo = Boolean(memory.video && !memory.photo)

  const imageSrc =
    memory.photo ||
    createPlaceholderArt(
      memory.placeholder || {
        bgFrom: '#4a0e1b',
        bgTo: '#22060c',
        accent: '#e8cfa0',
        numeral: `Year ${yearRoman}`,
        subtitle: memory.momentTitle || 'Special Moment',
      }
    )

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const compressed = await compressImageFile(file)
    setUploading(false)
    if (compressed) {
      onUpdateMemory(memory.id, { photo: compressed })
    }
    e.target.value = ''
  }

  const handleSave = () => {
    onUpdateMemory(memory.id, {
      date: draft.date.trim() || memory.date,
      momentTitle: draft.momentTitle.trim() || memory.momentTitle,
      description: draft.description.trim() || memory.description,
      caption: draft.caption.trim() || memory.caption,
    })
    setIsEditing(false)
  }

  const handleToggleEdit = () => {
    if (isEditing) {
      handleSave()
    } else {
      setDraft({
        date: memory.date,
        momentTitle: memory.momentTitle,
        description: memory.description,
        caption: memory.caption,
      })
      setIsEditing(true)
    }
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="fy-memory-polaroid-card"
      style={{ transform: `rotate(${COLLAGE_TILTS[index % COLLAGE_TILTS.length]})` }}
    >
      <div
        className="fy-photo-frame"
        style={memory.aspectRatio ? { aspectRatio: memory.aspectRatio } : undefined}
      >
        {memory.objectFit === 'contain' && memory.photo && (
          <img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'blur(18px) brightness(0.55) saturate(1.1)',
              transform: 'scale(1.15)',
              pointerEvents: 'none',
            }}
          />
        )}
        {hasVideo ? (
          <video
            src={memory.video}
            className="fy-photo-img"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            style={{
              position: 'relative',
              zIndex: 1,
              cursor: 'zoom-in',
              objectFit: memory.objectFit || 'cover',
              objectPosition: memory.objectPosition || 'center 25%',
              filter: memory.videoFilter || 'brightness(1.06) contrast(1.05) saturate(1.08)',
            }}
            onClick={() => onOpenLightbox?.({ video: memory.video, memory })}
          />
        ) : (
          <img
            src={imageSrc}
            alt={memory.momentTitle}
            className={`fy-photo-img ${memory.photo ? 'is-animated-photo' : ''} ${
              index % 2 === 1 ? 'is-alt-motion' : ''
            }`}
            style={{
              position: 'relative',
              zIndex: 1,
              cursor: memory.photo ? 'zoom-in' : 'pointer',
              objectFit: memory.objectFit || 'cover',
              objectPosition: memory.objectPosition || 'center 25%',
            }}
            onClick={() => {
              if (memory.photo) {
                onOpenLightbox?.({ src: memory.photo, memory })
              } else {
                fileRef.current?.click()
              }
            }}
          />
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoChange}
          style={{ display: 'none' }}
        />
      </div>

      <div className="fy-memory-body">
        <div className="fy-date-row">
          {isEditing ? (
            <input
              type="text"
              className="fy-input"
              value={draft.date}
              onChange={(e) => setDraft((prev) => ({ ...prev, date: e.target.value }))}
              placeholder="Special moment date..."
              style={{ maxWidth: '65%', padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
            />
          ) : (
            <span className="fy-date-pill">
              <Calendar size={12} />
              <span>{memory.date}</span>
            </span>
          )}

          <button
            type="button"
            className="fy-edit-toggle"
            onClick={handleToggleEdit}
          >
            {isEditing ? (
              <>
                <Check size={14} />
                <span>Save</span>
              </>
            ) : (
              <>
                <Pencil size={13} />
                <span>Edit</span>
              </>
            )}
          </button>
        </div>

        {isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <input
              type="text"
              className="fy-input"
              value={draft.momentTitle}
              onChange={(e) => setDraft((prev) => ({ ...prev, momentTitle: e.target.value }))}
              placeholder="Moment title..."
            />
            <textarea
              className="fy-textarea"
              value={draft.description}
              onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Personal memory description..."
            />
            <input
              type="text"
              className="fy-input"
              value={draft.caption}
              onChange={(e) => setDraft((prev) => ({ ...prev, caption: e.target.value }))}
              placeholder="Romantic caption..."
              style={{ fontStyle: 'italic' }}
            />
            {!hasVideo && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.15rem' }}>
                <button
                  type="button"
                  className="fy-btn-outline"
                  style={{ minHeight: '30px', padding: '0.25rem 0.65rem', fontSize: '0.72rem' }}
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                >
                  <Camera size={12} />
                  <span>{uploading ? 'Saving...' : memory.photo ? 'Change Photo' : 'Upload Photo'}</span>
                </button>
                {memory.photo && (
                  <button
                    type="button"
                    className="fy-btn-outline"
                    style={{ minHeight: '30px', padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
                    title="Restore placeholder art"
                    onClick={() => onUpdateMemory(memory.id, { photo: null })}
                  >
                    <RotateCcw size={12} />
                  </button>
                )}
                {canDelete && (
                  <button
                    type="button"
                    className="fy-btn-outline"
                    style={{ minHeight: '30px', padding: '0.25rem 0.55rem', fontSize: '0.72rem' }}
                    title="Remove photo slot"
                    onClick={() => onDeleteMemory(memory.id)}
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <>
            <h4 className="fy-memory-title">{memory.momentTitle}</h4>
            <p className="fy-memory-desc">{memory.description}</p>
            <div className="fy-memory-caption">
              <Heart
                size={13}
                style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px', color: '#b83351' }}
              />
              {memory.caption}
            </div>
          </>
        )}
      </div>
    </motion.article>
  )
}

export default function YearMemoryDetail({
  year,
  onUpdateMemory,
  onAddMemory,
  onDeleteMemory,
  onOpenLightbox,
}) {
  const batchUploadRef = useRef(null)

  if (!year) return null

  const uploadedCount = year.memories.filter((m) => Boolean(m.photo || m.video)).length

  const handleAddPhotos = async (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    for (const file of files) {
      const compressed = await compressImageFile(file)
      if (compressed) {
        onAddMemory(year.id, {
          id: `${year.id}-custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          photo: compressed,
          date: year.badge,
          momentTitle: file.name.replace(/\.[^/.]+$/, '') || 'Our Special Snapshot',
          description: 'A cherished moment from this unforgettable year together.',
          caption: '“With you, every photograph holds a heartbeat.”',
        })
      }
    }
    e.target.value = ''
  }

  return (
    <div className="fy-detail-panel">
      <div className="fy-detail-top">
        <div>
          <span className="fy-detail-year-tag">
            {year.yearLabel} • {year.badge} • {uploadedCount}/{year.memories.length} Photos
          </span>
          <h3 className="fy-detail-heading">
            {year.yearLabel}: {year.title}
          </h3>
          <p
            style={{
              fontFamily: 'var(--font-elegant)',
              fontStyle: 'italic',
              fontSize: '1.12rem',
              color: '#6e3440',
              marginTop: '0.25rem',
            }}
          >
            {year.tagline}
          </p>
        </div>

        <div className="fy-detail-actions">
          <input
            ref={batchUploadRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleAddPhotos}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            className="fy-btn-gold"
            onClick={() => batchUploadRef.current?.click()}
          >
            <Camera size={15} />
            <span>Upload Photos ({year.yearLabel})</span>
          </button>
          <button
            type="button"
            className="fy-btn-outline"
            onClick={() =>
              onAddMemory(year.id, {
                id: `${year.id}-note-${Date.now()}`,
                photo: null,
                placeholder: {
                  bgFrom: '#4a0e1b',
                  bgTo: '#22060c',
                  accent: '#e8cfa0',
                  numeral: `Year ${year.roman}`,
                  subtitle: 'New Photo Slot',
                },
                date: year.badge,
                momentTitle: 'Another Unforgettable Moment',
                description: 'Click the photo to upload your snapshot, and click Edit to customize the date and story.',
                caption: '“Every moment with you became a memory I never want to forget.”',
              })
            }
          >
            <Plus size={15} />
            <span>Add Polaroid</span>
          </button>
        </div>
      </div>

      <div className="fy-collage-banner">
        <span className="fy-collage-title">Memories of Love — {year.yearLabel}</span>
        <span className="fy-collage-hint">Tap any photo to view full size, or Edit to customize</span>
      </div>

      <div className="fy-memories-grid">
        <AnimatePresence>
          {year.memories.map((memory, idx) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              index={idx}
              yearRoman={year.roman}
              onUpdateMemory={(memId, updates) => onUpdateMemory(year.id, memId, updates)}
              onDeleteMemory={(memId) => onDeleteMemory(year.id, memId)}
              onOpenLightbox={onOpenLightbox}
              canDelete={year.memories.length > 1}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
