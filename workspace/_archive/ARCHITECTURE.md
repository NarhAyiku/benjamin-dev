# Terminal Portfolio - Architecture Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              React 19 Frontend Application               │   │
│  │                                                          │   │
│  │  ┌────────────────────────────────────────────────────┐ │   │
│  │  │  Pages                                             │ │   │
│  │  │  ├── Home.tsx (Main portfolio page)               │ │   │
│  │  │  ├── NotFound.tsx (404 page)                      │ │   │
│  │  │  └── ComponentShowcase.tsx                        │ │   │
│  │  └────────────────────────────────────────────────────┘ │   │
│  │                                                          │   │
│  │  ┌────────────────────────────────────────────────────┐ │   │
│  │  │  Components                                        │ │   │
│  │  │  ├── TerminalWindow.tsx (UI Container)            │ │   │
│  │  │  ├── sections/                                    │ │   │
│  │  │  │   ├── About.tsx                                │ │   │
│  │  │  │   ├── Projects.tsx (GitHub integration)        │ │   │
│  │  │  │   └── Contact.tsx                              │ │   │
│  │  │  └── UI Components (shadcn/ui)                    │ │   │
│  │  └────────────────────────────────────────────────────┘ │   │
│  │                                                          │   │
│  │  ┌────────────────────────────────────────────────────┐ │   │
│  │  │  tRPC Client                                       │ │   │
│  │  │  ├── trpc.github.repos.useQuery()                │ │   │
│  │  │  ├── trpc.github.repo.useQuery()                 │ │   │
│  │  │  └── trpc.auth.*                                 │ │   │
│  │  └────────────────────────────────────────────────────┘ │   │
│  │                                                          │   │
│  │  Styling: Tailwind CSS 4 + Samsung Fonts              │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓ HTTP                                 │
│                    /api/trpc/* (tRPC)                            │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    NODE.JS BACKEND SERVER                        │
│                     (Express.js + tRPC)                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  tRPC Router (server/routers.ts)                         │   │
│  │                                                          │   │
│  │  ├── auth                                               │   │
│  │  │   ├── me (Get current user)                          │   │
│  │  │   └── logout (Clear session)                         │   │
│  │  │                                                      │   │
│  │  ├── github                                             │   │
│  │  │   ├── repos (Fetch & sync GitHub projects)          │   │
│  │  │   └── repo (Get specific repo)                       │   │
│  │  │                                                      │   │
│  │  └── system (Built-in Manus procedures)                │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  GitHub API Integration (server/github.ts)              │   │
│  │                                                          │   │
│  │  fetchGitHubRepos()                                      │   │
│  │    ↓                                                     │   │
│  │  Transform to internal format                           │   │
│  │    ↓                                                     │   │
│  │  Return to client (or sync to DB)                       │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Database Query Layer (server/db.ts)                    │   │
│  │                                                          │   │
│  │  syncGitHubProjects()  ─→ Insert/Update                 │   │
│  │  getGitHubProjects()   ─→ Select All                    │   │
│  │  getGitHubProject()    ─→ Select One                    │   │
│  └──────────────────────────────────────────────────────────┘   │
│                           ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Drizzle ORM (drizzle/schema.ts)                         │   │
│  │                                                          │   │
│  │  users table (Authentication)                           │   │
│  │  github_projects table (Project cache)                  │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                           │
│                                                                   │
│  ┌──────────────────────┐  ┌──────────────────────┐             │
│  │   GitHub API         │  │   Manus OAuth        │             │
│  │                      │  │                      │             │
│  │ GET /users/{user}    │  │ /oauth/callback      │             │
│  │ GET /repos           │  │ Session management   │             │
│  │ GET /repos/{repo}    │  │ User authentication  │             │
│  └──────────────────────┘  └──────────────────────┘             │
│                                                                   │
│  ┌──────────────────────┐  ┌──────────────────────┐             │
│  │   MySQL Database     │  │   S3 Storage         │             │
│  │                      │  │                      │             │
│  │ Persistent data      │  │ Static assets        │             │
│  │ Project cache        │  │ (if needed)          │             │
│  └──────────────────────┘  └──────────────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

### GitHub Project Syncing Flow

```
User visits /projects section
         ↓
React component mounts
         ↓
trpc.github.repos.useQuery() called
         ↓
HTTP POST /api/trpc/github.repos
         ↓
Server receives request
         ↓
Try: fetchGitHubRepos()
         ├─ Success: Transform data
         │           ↓
         │       syncGitHubProjects()
         │           ↓
         │       Insert/Update DB
         │           ↓
         │       Return fresh data
         │
         └─ Error: getGitHubProjects() (fallback to cache)
                   ↓
                Return cached data
         ↓
Send response to client
         ↓
React updates UI with projects
         ↓
Display projects with metadata
```

### Project Display Flow

```
Projects Component Renders
         ↓
For each project:
         ├─ Display name & description
         ├─ Show language & star count
         ├─ Parse and display topics
         ├─ Format update date
         └─ Create clickable link to GitHub
         ↓
User clicks project
         ↓
Open GitHub repository in new tab
```

## Component Hierarchy

```
App
├── Router
│   └── Home
│       ├── TerminalWindow
│       │   └── HomeSection (initial)
│       │       ├── ASCII Art Portrait
│       │       ├── Header (Name, Title)
│       │       ├── Navigation Menu
│       │       ├── Quick Info
│       │       └── Achievements
│       │
│       ├── About Section
│       │   ├── Background
│       │   ├── Skills
│       │   └── Experience
│       │
│       ├── Projects Section
│       │   ├── Loading State
│       │   ├── Project List
│       │   │   └── Project Card (per repo)
│       │   │       ├── Name
│       │   │       ├── Description
│       │   │       ├── Metadata (language, stars)
│       │   │       └── Topics
│       │   └── Footer (total count)
│       │
│       └── Contact Section
│           ├── Email
│           ├── Social Links
│           └── Contact Form
│
└── NotFound (404 page)
```

## Database Schema

### users Table

```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  openId VARCHAR(64) NOT NULL UNIQUE,
  name TEXT,
  email VARCHAR(320),
  loginMethod VARCHAR(64),
  role ENUM('user', 'admin') DEFAULT 'user',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  lastSignedIn TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### github_projects Table

```sql
CREATE TABLE github_projects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  gitHubId INT NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  url VARCHAR(500) NOT NULL,
  language VARCHAR(50),
  stars INT DEFAULT 0,
  topics TEXT,              -- JSON string array
  gitHubUpdatedAt TIMESTAMP,
  syncedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## API Procedures

### GitHub Router

#### `github.repos` (Query)

**Purpose:** Fetch all GitHub repositories

**Input:** None

**Output:** Array of GitHubRepo objects

**Flow:**
1. Try to fetch fresh data from GitHub API
2. If successful, sync to database
3. Return fresh data
4. If error, fallback to cached data from database

**Response:**
```typescript
[
  {
    id: number,
    name: string,
    description: string | null,
    url: string,
    language: string | null,
    stars: number,
    updatedAt: string,
    topics: string[]
  }
]
```

#### `github.repo` (Query)

**Purpose:** Fetch a specific GitHub repository

**Input:** Repository name (string)

**Output:** Single GitHubRepo object

**Flow:**
1. Validate input is a string
2. Fetch from GitHub API
3. Transform and return

**Response:**
```typescript
{
  id: number,
  name: string,
  description: string | null,
  url: string,
  language: string | null,
  stars: number,
  updatedAt: string,
  topics: string[]
}
```

### Auth Router

#### `auth.me` (Query)

**Purpose:** Get current authenticated user

**Output:** User object or null

#### `auth.logout` (Mutation)

**Purpose:** Clear session and logout user

**Output:** `{ success: true }`

## Error Handling Strategy

### Frontend Error Handling

```typescript
// In React component
const { data, isLoading, error } = trpc.github.repos.useQuery();

if (isLoading) return <LoadingState />;
if (error) return <ErrorState error={error} />;
if (!data || data.length === 0) return <EmptyState />;
return <ProjectsList projects={data} />;
```

### Backend Error Handling

```typescript
// In tRPC procedure
repos: publicProcedure.query(async () => {
  try {
    const freshRepos = await fetchGitHubRepos();
    await syncGitHubProjects(freshRepos);
    return freshRepos;
  } catch (error) {
    console.error('[GitHub Router] Failed to fetch repos:', error);
    // Fallback to cached data
    return await getGitHubProjects();
  }
}),
```

### GitHub API Error Handling

```typescript
// In github.ts
export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await axios.get(
      `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos`,
      { timeout: 10000 }
    );
    return response.data.map(/* transform */);
  } catch (error) {
    console.error('[GitHub API] Failed to fetch repositories:', error);
    throw error; // Let caller handle
  }
}
```

## Performance Considerations

### Caching Strategy

1. **Database Cache**: Projects cached in MySQL
2. **Query Cache**: tRPC caches queries automatically
3. **Browser Cache**: HTTP caching headers set by server
4. **Lazy Loading**: Projects only fetched when section is visited

### Optimization Techniques

1. **Pagination**: Could paginate GitHub repos (currently fetches 100)
2. **Incremental Sync**: Only sync changed projects
3. **Compression**: Tailwind CSS purges unused styles
4. **Code Splitting**: Vite automatically code-splits components
5. **Image Optimization**: ASCII art is text-based (no images)

### Load Times

- **Initial Page Load**: ~2-3 seconds
- **Projects Load**: ~500ms (from cache) or ~1-2s (fresh from GitHub)
- **Navigation**: ~100ms (instant with cached data)

## Security Architecture

### Authentication Flow

```
User clicks "Login"
         ↓
Redirect to Manus OAuth portal
         ↓
User authenticates
         ↓
Redirect to /api/oauth/callback
         ↓
Server validates OAuth token
         ↓
Create session cookie
         ↓
Redirect to home page
         ↓
User is authenticated
```

### Authorization

- **Public Procedures**: No authentication required
  - `github.repos` - Anyone can view projects
  - `github.repo` - Anyone can view specific project

- **Protected Procedures**: Authentication required
  - (None currently, but can be added)

- **Admin Procedures**: Admin role required
  - (None currently, but can be added)

### Data Security

1. **Session Cookies**: Secure, HTTP-only, SameSite=None
2. **HTTPS Only**: All traffic encrypted
3. **Input Validation**: Zod schemas validate all inputs
4. **SQL Injection Prevention**: Drizzle ORM parameterizes queries
5. **CORS**: Configured for production domain

## Deployment Architecture

### Development

```
Local Machine
├── pnpm dev (Vite dev server on port 3000)
├── Hot Module Replacement (HMR)
├── Local database (MySQL)
└── File watching & auto-reload
```

### Production

```
Manus Cloud Platform
├── React SPA (Vite build)
├── Express.js backend
├── MySQL database
├── S3 storage
├── SSL/TLS encryption
├── CDN for static assets
└── Auto-scaling & monitoring
```

## Monitoring & Logging

### Server Logs

- **Dev Server**: `pnpm dev` output
- **Database**: Query logs in MySQL
- **API**: tRPC error logs
- **GitHub API**: Rate limiting info

### Client Logs

- **Browser Console**: React warnings, errors
- **Network Tab**: HTTP requests/responses
- **Performance**: Page load metrics

### Error Tracking

- GitHub API failures → Fallback to cache
- Database errors → Logged to console
- Type errors → Caught by TypeScript
- Runtime errors → Caught by error boundary

## Scalability Considerations

### Current Limits

- GitHub API: 60 requests/hour (unauthenticated)
- Database: Single MySQL instance
- Projects: Up to 100 repositories

### Future Scaling

1. **Add GitHub Token**: Increase API rate limit to 5000/hour
2. **Database Replication**: Master-slave setup
3. **Caching Layer**: Redis for faster queries
4. **CDN**: Cloudflare for static assets
5. **Load Balancing**: Multiple backend instances

---

**Last Updated:** March 27, 2026
