import { createContext, useContext, useState, useEffect } from 'react'
import { getCurrentUser, setCurrentUser, clearCurrentUser, findUserByUsername, findUserById, saveUser, generateId } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const storedUser = getCurrentUser()
    if (storedUser) {
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  const login = (username) => {
    const foundUser = findUserByUsername(username)
    if (foundUser) {
      setCurrentUser(foundUser)
      setUser(foundUser)
      return { success: true, user: foundUser }
    }
    return { success: false, error: 'User not found' }
  }

  const register = (username, displayName) => {
    const existing = findUserByUsername(username)
    if (existing) {
      return { success: false, error: 'Username already taken' }
    }
    
    const newUser = {
      id: generateId(),
      username,
      displayName: displayName || username,
      createdAt: new Date().toISOString(),
    }
    
    saveUser(newUser)
    setCurrentUser(newUser)
    setUser(newUser)
    return { success: true, user: newUser }
  }

  const logout = () => {
    clearCurrentUser()
    setUser(null)
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setCurrentUser(updatedUser)
    setUser(updatedUser)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
