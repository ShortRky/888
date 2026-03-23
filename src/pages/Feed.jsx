import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getMoods, getFriendsForUser, findUserById, initializeSampleData } from '../utils/storage'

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

const MOOD_COLORS = {
  happy: '#FFD93D',
  sad: '#6C8EA4',
  excited: '#FF6B6B',
  calm: '#A8E6CF',
  anxious: '#FF8C42',
  angry: '#E74C3C',
  grateful: '#BB8FCE',
  tired: '#95A5A6',
  hopeful: '#5DADE2',
  loved: '#EC7063',
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString)
  const now = new Date()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)

  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export default function Feed() {
  const { user } = useAuth()
  const [moods, setMoods] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize sample data for demo
    initializeSampleData()
    
    // Get friends
    const friends = getFriendsForUser(user.id)
    
    // Get all moods and filter for friends
    const allMoods = getMoods()
    
    // Include user's own moods + friends' moods
    const friendIds = new Set(friends.map(f => 
      f.requesterId === user.id ? f.addresseeId : f.requesterId
    ))
    
    const relevantMoods = allMoods.filter(m => 
      m.userId === user.id || friendIds.has(m.userId)
    ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    
    setMoods(relevantMoods)
    setLoading(false)
  }, [user.id])

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>
  }

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>Mood Feed</h1>
      
      {moods.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
          <p>No moods to show yet.</p>
          <p>Add some friends to see their moods!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {moods.map(mood => {
            const moodUser = findUserById(mood.userId)
            const isOwn = mood.userId === user.id
            
            return (
              <div 
                key={mood.id}
                style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  background: '#1a1a1a',
                  border: `2px solid ${MOOD_COLORS[mood.mood] || '#444'}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>
                    {MOOD_EMOJIS[mood.mood] || '😐'}
                  </span>
                  <strong>{moodUser?.displayName || moodUser?.username || 'Unknown'}</strong>
                  {isOwn && <span style={{ fontSize: '0.8rem', color: '#888' }}>(you)</span>}
                  <span style={{ color: '#888', fontSize: '0.85rem', marginLeft: 'auto' }}>
                    {formatTimeAgo(mood.createdAt)}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ 
                    padding: '0.2rem 0.6rem', 
                    borderRadius: '20px',
                    background: MOOD_COLORS[mood.mood] || '#444',
                    color: '#000',
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                  }}>
                    {mood.mood}
                  </span>
                </div>
                
                {mood.note && (
                  <p style={{ marginTop: '0.75rem', color: '#ccc' }}>{mood.note}</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
