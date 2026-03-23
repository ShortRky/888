// Storage utilities for localStorage persistence
const STORAGE_KEYS = {
  USERS: 'moodshare_users',
  MOODS: 'moodshare_moods',
  FRIENDS: 'moodshare_friends',
  CURRENT_USER: 'moodshare_current_user',
}

export function generateId() {
  return crypto.randomUUID()
}

// User operations
export function getUsers() {
  const data = localStorage.getItem(STORAGE_KEYS.USERS)
  return data ? JSON.parse(data) : []
}

export function saveUser(user) {
  const users = getUsers()
  users.push(user)
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

export function findUserByUsername(username) {
  const users = getUsers()
  return users.find(u => u.username === username)
}

export function findUserById(id) {
  const users = getUsers()
  return users.find(u => u.id === id)
}

// Mood operations
export function getMoods() {
  const data = localStorage.getItem(STORAGE_KEYS.MOODS)
  return data ? JSON.parse(data) : []
}

export function saveMood(mood) {
  const moods = getMoods()
  moods.unshift(mood) // Add to beginning
  localStorage.setItem(STORAGE_KEYS.MOODS, JSON.stringify(moods))
}

export function getMoodsByUserId(userId) {
  const moods = getMoods()
  return moods.filter(m => m.userId === userId).sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  )
}

// Friend operations
export function getFriends() {
  const data = localStorage.getItem(STORAGE_KEYS.FRIENDS)
  return data ? JSON.parse(data) : []
}

export function saveFriendRequest(request) {
  const friends = getFriends()
  friends.push(request)
  localStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(friends))
}

export function updateFriendRequest(id, updates) {
  const friends = getFriends()
  const index = friends.findIndex(f => f.id === id)
  if (index !== -1) {
    friends[index] = { ...friends[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.FRIENDS, JSON.stringify(friends))
  }
}

export function getFriendsForUser(userId) {
  const friends = getFriends()
  return friends.filter(f => 
    (f.requesterId === userId || f.addresseeId === userId) && f.status === 'accepted'
  )
}

export function getPendingRequestsForUser(userId) {
  const friends = getFriends()
  return friends.filter(f => f.addresseeId === userId && f.status === 'pending')
}

// Current user session
export function getCurrentUser() {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
  return data ? JSON.parse(data) : null
}

export function setCurrentUser(user) {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user))
}

export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
}

// Initialize with sample data if empty
export function initializeSampleData() {
  const users = getUsers()
  if (users.length > 0) return // Already initialized
  
  // Create sample users
  const sampleUsers = [
    { id: generateId(), username: 'alice', displayName: 'Alice', createdAt: new Date().toISOString() },
    { id: generateId(), username: 'bob', displayName: 'Bob', createdAt: new Date().toISOString() },
    { id: generateId(), username: 'charlie', displayName: 'Charlie', createdAt: new Date().toISOString() },
  ]
  
  sampleUsers.forEach(u => saveUser(u))
  
  // Create sample moods
  const sampleMoods = [
    { id: generateId(), userId: sampleUsers[0].id, mood: 'happy', note: 'Got a promotion!', createdAt: new Date(Date.now() - 3600000).toISOString() },
    { id: generateId(), userId: sampleUsers[1].id, mood: 'calm', note: 'Just finished a good book', createdAt: new Date(Date.now() - 7200000).toISOString() },
    { id: generateId(), userId: sampleUsers[2].id, mood: 'excited', note: 'Weekend trip coming up!', createdAt: new Date(Date.now() - 10800000).toISOString() },
    { id: generateId(), userId: sampleUsers[0].id, mood: 'grateful', note: 'Had a nice dinner with family', createdAt: new Date(Date.now() - 86400000).toISOString() },
  ]
  
  sampleMoods.forEach(m => saveMood(m))
  
  console.log('Sample data initialized')
}

// Seed current user for demo
export function seedDemoUser() {
  const users = getUsers()
  if (users.length === 0) {
    initializeSampleData()
  }
  
  // Set alice as current user for demo
  const alice = findUserByUsername('alice')
  if (alice) {
    setCurrentUser(alice)
  }
}
