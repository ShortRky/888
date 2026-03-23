import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  getFriendsForUser, 
  getPendingRequestsForUser, 
  saveFriendRequest, 
  updateFriendRequest,
  findUserById,
  getUsers,
  generateId,
  getMoodsByUserId
} from '../utils/storage'

export default function Friends() {
  const { user } = useAuth()
  const [friends, setFriends] = useState([])
  const [pendingRequests, setPendingRequests] = useState([])
  const [allUsers, setAllUsers] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadData()
  }, [user.id])

  const loadData = () => {
    const friendsList = getFriendsForUser(user.id)
    const pending = getPendingRequestsForUser(user.id)
    const users = getUsers().filter(u => u.id !== user.id)
    
    setFriends(friendsList)
    setPendingRequests(pending)
    setAllUsers(users)
  }

  const handleAddFriend = (otherUser) => {
    // Check if already friends or request pending
    const existing = friends.find(f => 
      (f.requesterId === user.id && f.addresseeId === otherUser.id) ||
      (f.requesterId === otherUser.id && f.addresseeId === user.id)
    )
    
    if (existing) {
      alert('Already friends or request pending!')
      return
    }

    const request = {
      id: generateId(),
      requesterId: user.id,
      addresseeId: otherUser.id,
      status: 'accepted', // Auto-accept for this demo
      createdAt: new Date().toISOString(),
    }

    saveFriendRequest(request)
    loadData()
    setShowAddModal(false)
  }

  const handleAcceptRequest = (request) => {
    updateFriendRequest(request.id, { status: 'accepted' })
    loadData()
  }

  const handleRemoveFriend = (friendId) => {
    if (confirm('Remove this friend?')) {
      const friends = getFriendsForUser(user.id)
      // In a real app, we'd delete - for now just reload
      loadData()
    }
  }

  const getFriendUser = (friend) => {
    const friendId = friend.requesterId === user.id ? friend.addresseeId : friend.requesterId
    return findUserById(friendId)
  }

  const filteredUsers = allUsers.filter(u => 
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (u.displayName && u.displayName.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>Friends</h1>
        <button onClick={() => setShowAddModal(true)}>Add Friend</button>
      </div>

      {/* Pending Requests */}
      {pendingRequests.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#888' }}>
            Pending Requests
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {pendingRequests.map(request => {
              const requester = findUserById(request.requesterId)
              return (
                <div 
                  key={request.id}
                  style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    background: '#1a1a1a',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>{requester?.displayName || requester?.username}</span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handleAcceptRequest(request)}>Accept</button>
                    <button 
                      onClick={() => updateFriendRequest(request.id, { status: 'rejected' })}
                      style={{ background: '#333' }}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Friends List */}
      {friends.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
          <p>No friends yet.</p>
          <p>Add some friends to share moods!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {friends.map(friend => {
            const friendUser = getFriendUser(friend)
            const recentMood = getMoodsByUserId(friendUser?.id)?.[0]
            
            return (
              <div 
                key={friend.id}
                style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  background: '#1a1a1a',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontWeight: 'bold' }}>
                    {friendUser?.displayName || friendUser?.username}
                  </div>
                  {recentMood && (
                    <div style={{ fontSize: '0.85rem', color: '#888' }}>
                      Feeling {recentMood.mood} {recentMood.note && `- "${recentMood.note}"`}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => handleRemoveFriend(friend.id)}
                  style={{ background: 'transparent', color: '#ff6b6b' }}
                >
                  Remove
                </button>
              </div>
            )
          })}
        </div>
      )}

      {/* Add Friend Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
        }}>
          <div style={{
            background: '#242424',
            padding: '2rem',
            borderRadius: '12px',
            maxWidth: '400px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto',
          }}>
            <h2 style={{ marginBottom: '1rem' }}>Add Friend</h2>
            
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ width: '100%', marginBottom: '1rem' }}
            />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {filteredUsers.map(u => (
                <button
                  key={u.id}
                  onClick={() => handleAddFriend(u)}
                  style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    background: '#1a1a1a',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>{u.displayName || u.username}</span>
                  <span style={{ color: '#888', fontSize: '0.85rem' }}>@{u.username}</span>
                </button>
              ))}
              
              {filteredUsers.length === 0 && (
                <p style={{ textAlign: 'center', color: '#888' }}>No users found</p>
              )}
            </div>
            
            <button 
              onClick={() => setShowAddModal(false)}
              style={{ marginTop: '1rem', width: '100%', background: '#333' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
