# MoodShare - Architecture Plan

## 1. Overview

**App Name:** MoodShare  
**Core Functionality:** Users input their current mood, which is shared with their friends/followers in a social feed.  
**Target Users:** Anyone who wants to share and see how their friends are feeling.

---

## 2. System Architecture

```mermaid
graph TB
    subgraph Client["Web Client"]
        UI[React SPA]
    end
    
    subgraph Server["Backend API"]
        Auth[Auth Controller]
        Mood[Mood Controller]
        Friend[Friend Controller]
        Feed[Feed Service]
    end
    
    subgraph Data["Database"]
        Users[Users Table]
        Moods[Moods Table]
        Friends[Friendships Table]
    end
    
    UI -->|"HTTP"| Auth
    UI -->|"HTTP"| Mood
    UI -->|"HTTP"| Friend
    Auth --> Users
    Mood --> Moods
    Friend --> Friends
```

---

## 3. Data Models

### Users Table
| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Primary key |
| username | STRING | Unique, 3-20 chars |
| email | STRING | Unique, for login |
| password_hash | STRING | Bcrypt hashed |
| display_name | STRING | Optional, shown to others |
| created_at | TIMESTAMP | Account creation time |

### Moods Table
| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to users |
| mood | STRING | The mood value (happy, sad, etc.) |
| note | TEXT | Optional short note |
| created_at | TIMESTAMP | When mood was recorded |

### Friends Table
| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Primary key |
| requester_id | UUID | User who sent request |
| addressee_id | UUID | User who received request |
| status | ENUM | pending/accepted/rejected |
| created_at | TIMESTAMP | When friendship started |

---

## 4. API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Create new account |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/auth/me | Get current user info |

### Moods
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/moods | Record a new mood |
| GET | /api/moods | Get current user's mood history |
| GET | /api/moods/:userId | Get another user's recent moods |

### Friends
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/friends | List accepted friends |
| POST | /api/friends/request | Send friend request |
| PUT | /api/friends/request/:id | Accept/reject request |
| DELETE | /api/friends/:id | Remove friend |

### Feed
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/feed | Get friends' recent moods |

---

## 5. Frontend Pages

| Page | Purpose |
|------|---------|
| /login | User login form |
| /register | User signup form |
| / | Main feed - friends' moods |
| /mood | Input mood form |
| /profile | View/edit own profile |
| /friends | Manage friends list |
| /discover | Find and add new friends |

---

## 6. Tech Stack Recommendation

### Option A: Full-Stack JavaScript
- **Frontend:** React + Vite
- **Backend:** Express.js
- **Database:** PostgreSQL or SQLite
- **Auth:** JWT tokens

### Option B: Simplified (No Backend)
- **Frontend:** React + localStorage
- **Data:** Stored locally, could sync later
- **Note:** Simpler to start, harder to share

### Option C: BaaS (Backend-as-a-Service)
- **Frontend:** React
- **Backend:** Firebase or Supabase
- **Database:** Built-in (PostgreSQL/Firestore)
- **Auth:** Built-in authentication

---

## 7. Key Features for MVP

1. User registration and login
2. Input mood with optional note
3. See friends' moods in feed
4. Add/remove friends
5. Accept/reject friend requests

### Future Enhancements
- Mood reactions/emojis
- Mood analytics over time
- Privacy settings (share with specific friends only)
- Push notifications for friend mood changes
