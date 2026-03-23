import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { saveMood, generateId } from '../utils/storage'

const MOOD_OPTIONS = [
  { value: 'happy', emoji: '😊', label: 'Happy' },
  { value: 'sad', emoji: '😢', label: 'Sad' },
  { value: 'excited', emoji: '🤩', label: 'Excited' },
  { value: 'calm', emoji: '😌', label: 'Calm' },
  { value: 'anxious', emoji: '😰', label: 'Anxious' },
  { value: 'angry', emoji: '😠', label: 'Angry' },
  { value: 'grateful', emoji: '🙏', label: 'Grateful' },
  { value: 'tired', emoji: '😴', label: 'Tired' },
  { value: 'hopeful', emoji: '🌟', label: 'Hopeful' },
  { value: 'loved', emoji: '🥰', label: 'Loved' },
]

export default function MoodInput() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [selectedMood, setSelectedMood] = useState(null)
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedMood) return

    const mood = {
      id: generateId(),
      userId: user.id,
      mood: selectedMood,
      note: note.trim() || null,
      createdAt: new Date().toISOString(),
    }

    saveMood(mood)
    setSubmitted(true)
    
    // Redirect to feed after a brief moment
    setTimeout(() => {
      navigate('/')
    }, 1000)
  }

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</h1>
        <h2>Mood logged!</h2>
        <p style={{ color: '#888', marginTop: '1rem' }}>Redirecting to feed...</p>
      </div>
    )
  }

  return (
    <div>
      <h1 style={{ marginBottom: '0.5rem' }}>How are you feeling?</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>
        Share your mood with friends
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '0.75rem',
          marginBottom: '2rem',
        }}>
          {MOOD_OPTIONS.map(option => (
            <button
              key={option.value}
              type="button"
              onClick={() => setSelectedMood(option.value)}
              style={{
                padding: '1rem 0.5rem',
                borderRadius: '12px',
                border: selectedMood === option.value 
                  ? '3px solid #646cff' 
                  : '2px solid #333',
                background: selectedMood === option.value 
                  ? '#2a2a4a' 
                  : '#1a1a1a',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
                transition: 'all 0.2s ease',
              }}
            >
              <span style={{ fontSize: '1.75rem' }}>{option.emoji}</span>
              <span style={{ fontSize: '0.75rem', color: '#aaa' }}>{option.label}</span>
            </button>
          ))}
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#888' }}>
            Add a note (optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's on your mind?"
            rows={3}
            style={{ width: '100%', resize: 'vertical' }}
          />
        </div>

        <button 
          type="submit" 
          disabled={!selectedMood}
          style={{
            width: '100%',
            opacity: selectedMood ? 1 : 0.5,
            cursor: selectedMood ? 'pointer' : 'not-allowed',
          }}
        >
          Share Mood
        </button>
      </form>
    </div>
  )
}
