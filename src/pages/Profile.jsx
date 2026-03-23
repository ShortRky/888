import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getMoodsByUserId } from '../utils/storage'

const MOOD_EMOJIS = {
  happy: '😊',
  sad: '😢',
  excited: '🤩',
  calm: '😌',
  anxious: '😰',
  angry: '😠',
  grateful: '🙏',
  tired: '😴',
  hopeful: '🌟',
  loved: '🥰',
}

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [moods] = useState(() => getMoodsByUserId(user.id))
  const [editing, setEditing] = useState(false)
  const [displayName, setDisplayName] = useState(user.displayName || '')

  const handleSave = () => {
    updateUser({ displayName: displayName.trim() || user.username })
    setEditing(false)
  }

  const currentMood = moods[0]

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Profile</h1>

      {/* Profile Info */}
      <div style={{
        padding: '2rem',
        borderRadius: '12px',
        background: '#1a1a1a',
        marginBottom: '2rem',
      }}>
        {editing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Display name"
              style={{ textAlign: 'center' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={handleSave}>Save</button>
              <button onClick={() => setEditing(false)} style={{ background: '#333' }}>Cancel</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem' }}>{user.displayName || user.username}</h2>
              <p style={{ color: '#888' }}>@{user.username}</p>
              <p style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Member since {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
            <button onClick={() => setEditing(true)}>Edit</button>
          </div>
        )}
      </div>

      {/* Current Mood */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#888' }}>Current Mood</h2>
        {currentMood ? (
          <div style={{
            padding: '1.5rem',
            borderRadius: '12px',
            background: '#1a1a1a',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
          }}>
            <span style={{ fontSize: '3rem' }}>{MOOD_EMOJIS[currentMood.mood] || '😐'}</span>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold', textTransform: 'capitalize' }}>
                {currentMood.mood}
              </div>
              {currentMood.note && (
                <p style={{ color: '#ccc', marginTop: '0.25rem' }}>{currentMood.note}</p>
              )}
              <p style={{ color: '#666', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                {new Date(currentMood.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ) : (
          <p style={{ color: '#888', padding: '1rem' }}>No mood logged yet</p>
        )}
      </div>

      {/* Mood History */}
      <div>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#888' }}>Mood History</h2>
        {moods.length === 0 ? (
          <p style={{ color: '#888', padding: '1rem' }}>No mood history</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {moods.slice(0, 10).map(mood => (
              <div 
                key={mood.id}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  background: '#1a1a1a',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <span style={{ fontSize: '1.25rem' }}>{MOOD_EMOJIS[mood.mood] || '😐'}</span>
                <span style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>{mood.mood}</span>
                {mood.note && (
                  <span style={{ color: '#888', flex: 1 }}>{mood.note}</span>
                )}
                <span style={{ color: '#666', fontSize: '0.85rem', marginLeft: 'auto' }}>
                  {new Date(mood.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
