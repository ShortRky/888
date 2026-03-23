import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [username, setUsername] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState('')
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username.trim()) {
      setError('Please enter a username')
      return
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters')
      return
    }

    const result = register(username.trim(), displayName.trim())
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error)
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', textAlign: 'center' }}>
      <h1>Create Account</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>
        Join the mood sharing community
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          placeholder="Username (required)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ textAlign: 'center' }}
        />
        <input
          type="text"
          placeholder="Display name (optional)"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          style={{ textAlign: 'center' }}
        />
        
        {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
        
        <button type="submit">Create Account</button>
      </form>

      <div style={{ marginTop: '2rem' }}>
        <p style={{ color: '#888' }}>Already have an account?</p>
        <Link to="/login">Login</Link>
      </div>
    </div>
  )
}
