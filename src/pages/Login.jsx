import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { initializeSampleData, seedDemoUser } from '../utils/storage'

export default function Login() {
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) {
      setError('Please enter a username')
      return
    }

    const result = login(username.trim())
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error)
    }
  }

  const handleDemo = () => {
    initializeSampleData()
    seedDemoUser()
    // Also manually trigger auth state update via login
    const result = login('alice')
    if (result.success) {
      navigate('/')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', textAlign: 'center' }}>
      <h1>Login to MoodShare</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>
        Enter your username to continue
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ textAlign: 'center' }}
        />
        
        {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
        
        <button type="submit">Login</button>
      </form>

      <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #333', borderRadius: '8px' }}>
        <p style={{ marginBottom: '1rem' }}>New here?</p>
        <Link to="/register">Create an account</Link>
      </div>

      <button 
        onClick={handleDemo}
        style={{ marginTop: '2rem', background: 'transparent', border: '1px dashed #666' }}
      >
        Try Demo (auto-login as Alice)
      </button>
    </div>
  )
}
