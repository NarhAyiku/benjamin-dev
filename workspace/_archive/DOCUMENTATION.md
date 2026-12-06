# Terminal Portfolio - Complete Documentation

## Project Overview

**Terminal Portfolio** is a unique, web-based terminal emulator portfolio website that showcases your work as an AI and Software Engineer. It features an interactive terminal interface with ASCII art portrait, automatic GitHub project syncing, and a professional dark theme aesthetic.

**Planned URL:** `ayiku.ikieguy.online` (to be configured on deployment)

**Key Features:**
- Web-based terminal emulator interface (not SSH)
- ASCII art portrait generated from your graduation photo
- Automatic GitHub project syncing with caching
- Real-time project display with metadata (stars, language, topics)
- Responsive design with Samsung fonts (Space Grotesk + Roboto Mono)
- Dark terminal theme with green accent colors
- Database-backed project caching with fallback support

---

## Architecture Overview

### Technology Stack

**Frontend:**
- React 19 with TypeScript
- Tailwind CSS 4 for styling
- tRPC for type-safe API calls
- Vite for build tooling
- Samsung fonts (Space Grotesk, Roboto Mono)

**Backend:**
- Express.js 4 server
- tRPC 11 for RPC procedures
- Drizzle ORM for database queries
- MySQL/TiDB database
- Axios for external API calls

**External APIs:**
- GitHub REST API v3 (for fetching repositories)
- Manus OAuth for authentication

**Testing:**
- Vitest for unit tests
- Mocked axios for API testing

### Project Structure

```
terminal-portfolio/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Main portfolio page
│   │   │   ├── NotFound.tsx        # 404 page
│   │   │   └── ComponentShowcase.tsx
│   │   ├── components/
│   │   │   ├── TerminalWindow.tsx  # Terminal UI wrapper
│   │   │   ├── sections/
│   │   │   │   ├── About.tsx       # About section
│   │   │   │   ├── Projects.tsx    # GitHub projects display
│   │   │   │   └── Contact.tsx     # Contact section
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── AIChatBox.tsx
│   │   │   ├── Map.tsx
│   │   │   └── ui/                 # shadcn/ui components
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   ├── lib/
│   │   │   └── trpc.ts            # tRPC client configuration
│   │   ├── _core/                 # Core utilities
│   │   ├── App.tsx                # Route configuration
│   │   ├── main.tsx               # React entry point
│   │   ├── index.css              # Global styles & theme
│   │   └── const.ts               # Constants
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   └── index.html
│
├── server/                          # Backend Node.js application
│   ├── _core/                      # Framework core (don't edit)
│   │   ├── index.ts               # Server entry point
│   │   ├── context.ts             # tRPC context builder
│   │   ├── trpc.ts                # tRPC setup
│   │   ├── oauth.ts               # OAuth flow
│   │   ├── cookies.ts             # Session management
│   │   ├── llm.ts                 # LLM integration
│   │   ├── imageGeneration.ts     # Image generation
│   │   ├── voiceTranscription.ts  # Voice to text
│   │   ├── notification.ts        # Owner notifications
│   │   ├── env.ts                 # Environment variables
│   │   ├── map.ts                 # Maps integration
│   │   ├── dataApi.ts             # Data API helpers
│   │   ├── sdk.ts                 # Manus SDK
│   │   ├── vite.ts                # Vite integration
│   │   └── systemRouter.ts        # System procedures
│   ├── routers.ts                 # tRPC procedure definitions
│   ├── db.ts                      # Database query helpers
│   ├── github.ts                  # GitHub API integration
│   ├── github.test.ts             # GitHub API tests
│   ├── auth.logout.test.ts        # Auth tests
│   └── storage.ts                 # S3 storage helpers
│
├── drizzle/                         # Database schema & migrations
│   ├── schema.ts                  # Table definitions
│   ├── relations.ts               # Table relationships
│   ├── migrations/                # SQL migration files
│   ├── meta/                      # Migration metadata
│   └── drizzle.config.ts
│
├── shared/                          # Shared code between client & server
│   ├── const.ts                   # Shared constants
│   └── types.ts                   # Shared types
│
├── storage/                         # S3 storage configuration
│   └── (S3 helpers)
│
├── ascii_portrait.txt             # ASCII art portrait (original)
├── ascii_portrait_improved.txt     # ASCII art portrait (improved)
├── package.json                   # Dependencies & scripts
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.ts             # Tailwind CSS configuration
├── vite.config.ts                 # Vite build configuration
├── vitest.config.ts               # Vitest configuration
├── drizzle.config.ts              # Drizzle ORM configuration
└── DOCUMENTATION.md               # This file
```

---

## Step-by-Step Recreation Guide

### Phase 1: Project Initialization

#### 1.1 Create the Project

```bash
# Initialize a new Manus web project with database and server support
# Use the Manus dashboard or CLI to create: terminal-portfolio
# Select template: web-db-user (includes React, Express, tRPC, Database)
```

**What this does:**
- Creates React 19 + TypeScript frontend
- Sets up Express.js backend with tRPC
- Configures MySQL database with Drizzle ORM
- Installs all dependencies (see package.json)
- Sets up authentication with Manus OAuth

#### 1.2 Install Dependencies

```bash
cd /home/ubuntu/terminal-portfolio
pnpm install
```

**Key dependencies added:**
- `@trpc/client`, `@trpc/react-query`, `@trpc/server` - Type-safe APIs
- `drizzle-orm`, `mysql2` - Database ORM
- `axios` - HTTP client for GitHub API
- `tailwindcss`, `@tailwindcss/vite` - Styling
- `lucide-react` - Icons
- `react-hook-form`, `zod` - Form handling
- `vitest` - Testing framework

---

### Phase 2: Database Setup

#### 2.1 Create GitHub Projects Table

**File:** `drizzle/schema.ts`

Add this table definition to store cached GitHub projects:

```typescript
export const githubProjects = mysqlTable("github_projects", {
  id: int("id").autoincrement().primaryKey(),
  gitHubId: int("gitHubId").notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  url: varchar("url", { length: 500 }).notNull(),
  language: varchar("language", { length: 50 }),
  stars: int("stars").default(0).notNull(),
  topics: text("topics"), // JSON string array
  gitHubUpdatedAt: timestamp("gitHubUpdatedAt"),
  syncedAt: timestamp("syncedAt").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type GitHubProject = typeof githubProjects.$inferSelect;
export type InsertGitHubProject = typeof githubProjects.$inferInsert;
```

#### 2.2 Push Database Migration

```bash
pnpm db:push
```

This generates and applies the SQL migration to create the `github_projects` table.

---

### Phase 3: Backend Implementation

#### 3.1 GitHub API Integration

**File:** `server/github.ts`

Create a service to fetch repositories from GitHub:

```typescript
import axios from 'axios';

const GITHUB_API_BASE = 'https://api.github.com';
const GITHUB_USERNAME = 'NarhAyiku'; // Replace with your GitHub username

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  topics: string[];
}

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const response = await axios.get(
    `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos`,
    {
      params: {
        sort: 'updated',
        direction: 'desc',
        per_page: 100,
      },
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
      timeout: 10000,
    }
  );

  return response.data.map((repo: any) => ({
    id: repo.id,
    name: repo.name,
    description: repo.description,
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    updatedAt: repo.updated_at,
    topics: repo.topics || [],
  }));
}

export async function fetchGitHubRepo(repoName: string): Promise<GitHubRepo> {
  const response = await axios.get(
    `${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${repoName}`,
    {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
      timeout: 10000,
    }
  );

  const repo = response.data;
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    updatedAt: repo.updated_at,
    topics: repo.topics || [],
  };
}
```

**Key Points:**
- Uses GitHub REST API v3 (no authentication token needed for public repos)
- Fetches up to 100 repositories sorted by update date
- Transforms GitHub response to our internal format
- Includes error handling and timeouts

#### 3.2 Database Query Helpers

**File:** `server/db.ts`

Add these functions to sync and retrieve projects:

```typescript
import { eq, desc } from "drizzle-orm";
import { githubProjects, InsertGitHubProject, GitHubProject } from "../drizzle/schema";

export async function syncGitHubProjects(projects: any[]): Promise<void> {
  const db = await getDb();
  if (!db) return;

  for (const project of projects) {
    const values: InsertGitHubProject = {
      gitHubId: project.id,
      name: project.name,
      description: project.description,
      url: project.url,
      language: project.language,
      stars: project.stars,
      topics: project.topics ? JSON.stringify(project.topics) : null,
      gitHubUpdatedAt: new Date(project.updatedAt),
      syncedAt: new Date(),
    };

    await db.insert(githubProjects).values(values).onDuplicateKeyUpdate({
      set: {
        description: values.description,
        language: values.language,
        stars: values.stars,
        topics: values.topics,
        gitHubUpdatedAt: values.gitHubUpdatedAt,
        syncedAt: values.syncedAt,
      },
    });
  }
}

export async function getGitHubProjects(): Promise<GitHubProject[]> {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(githubProjects).orderBy(desc(githubProjects.gitHubUpdatedAt));
}

export async function getGitHubProject(name: string): Promise<GitHubProject | undefined> {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(githubProjects).where(eq(githubProjects.name, name)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}
```

**Key Points:**
- `syncGitHubProjects`: Inserts or updates projects in database
- `getGitHubProjects`: Retrieves all cached projects
- Uses `onDuplicateKeyUpdate` for MySQL upsert operation
- Handles null database gracefully

#### 3.3 tRPC Procedures

**File:** `server/routers.ts`

Add GitHub router with procedures:

```typescript
import { fetchGitHubRepos, fetchGitHubRepo } from "./github";
import { syncGitHubProjects, getGitHubProjects } from "./db";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
  // ... existing auth router ...

  github: router({
    repos: publicProcedure.query(async () => {
      try {
        // Fetch from GitHub and sync to database
        const freshRepos = await fetchGitHubRepos();
        await syncGitHubProjects(freshRepos);
        return freshRepos;
      } catch (error) {
        console.error('[GitHub Router] Failed to fetch repos, falling back to cache:', error);
        // Fall back to cached data
        return await getGitHubProjects();
      }
    }),
    repo: publicProcedure
      .input((val: unknown) => {
        if (typeof val === 'string') return val;
        throw new Error('Expected string');
      })
      .query(async ({ input }) => {
        try {
          return await fetchGitHubRepo(input);
        } catch (error) {
          console.error(`[GitHub Router] Failed to fetch repo ${input}:`, error);
          throw error;
        }
      }),
  }),
});
```

**Key Points:**
- `repos` procedure: Fetches fresh data and syncs to DB, falls back to cache on error
- `repo` procedure: Fetches a specific repository by name
- Public procedures (no authentication required)
- Type-safe input validation

---

### Phase 4: Frontend Implementation

#### 4.1 Terminal Window Component

**File:** `client/src/components/TerminalWindow.tsx`

```typescript
import { X } from 'lucide-react';

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
}

export default function TerminalWindow({ title, children, onClose }: TerminalWindowProps) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="w-full max-w-4xl bg-terminal-bg border-2 border-terminal-border rounded-lg shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between bg-terminal-header px-4 py-3 border-b border-terminal-border">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-terminal-text-muted text-sm font-mono">{title}</span>
          <button
            onClick={onClose}
            className="text-terminal-text-muted hover:text-terminal-text transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Terminal Content */}
        <div className="overflow-y-auto max-h-[calc(100vh-200px)] bg-terminal-bg">
          {children}
        </div>
      </div>
    </div>
  );
}
```

#### 4.2 Projects Component with GitHub Integration

**File:** `client/src/components/sections/Projects.tsx`

```typescript
import { ExternalLink, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function Projects() {
  const { data: projects = [], isLoading } = trpc.github.repos.useQuery();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-terminal-accent-bright">$ projects</h2>
        <div className="flex items-center gap-2 text-terminal-text">
          <Loader2 size={16} className="animate-spin" />
          Loading projects from GitHub...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-terminal-accent-bright">$ projects</h2>

      <div className="space-y-4">
        {projects.length > 0 ? (
          projects.map((project: any) => (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block border border-terminal-border rounded p-3 hover:border-terminal-accent transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-terminal-accent-bright text-sm">
                  {project.name}
                </h3>
                <ExternalLink size={14} className="text-terminal-text-muted flex-shrink-0 mt-1" />
              </div>

              <p className="text-terminal-text text-sm mt-2">
                {project.description || 'No description available'}
              </p>

              <div className="flex items-center gap-2 mt-2 text-xs text-terminal-text-dim">
                {project.language && (
                  <>
                    <span>{project.language}</span>
                    <span>•</span>
                  </>
                )}
                <span>⭐ {project.stars}</span>
                <span>•</span>
                <span>Updated {new Date(project.gitHubUpdatedAt || project.updatedAt).toLocaleDateString()}</span>
              </div>

              {project.topics && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {(project.topics ? (typeof project.topics === 'string' ? JSON.parse(project.topics) : project.topics) : []).map((topic: string) => (
                    <span
                      key={topic}
                      className="text-xs px-2 py-1 rounded border border-terminal-accent text-terminal-accent"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))
        ) : (
          <p className="text-terminal-text-dim">No projects found</p>
        )}
      </div>

      <div className="border-t border-terminal-border pt-4 text-xs text-terminal-text-muted">
        <p>Total Projects: {projects.length}</p>
        <p className="mt-1 text-terminal-text-dim">Synced from GitHub • Click to view on GitHub</p>
      </div>
    </div>
  );
}
```

**Key Points:**
- Uses `trpc.github.repos.useQuery()` to fetch projects
- Shows loading state while fetching
- Displays project metadata (language, stars, topics)
- Direct links to GitHub repositories
- Fallback message if no projects found

#### 4.3 Global Styling

**File:** `client/src/index.css`

Add terminal theme colors and utilities:

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Roboto+Mono:wght@400;500;700&display=swap');

@layer base {
  :root {
    --terminal-bg: #0a0e27;
    --terminal-header: #0f1433;
    --terminal-border: #1e2749;
    --terminal-text: #e0e6ff;
    --terminal-text-muted: #a0aec0;
    --terminal-text-dim: #718096;
    --terminal-accent: #10b981;
    --terminal-accent-bright: #34d399;
  }

  body {
    @apply font-sans text-terminal-text bg-terminal-bg;
    font-family: 'Space Grotesk', 'Roboto Mono', monospace;
  }
}

@layer components {
  .terminal-nav-button {
    @apply text-terminal-accent hover:text-terminal-accent-bright transition-colors text-sm py-1 px-2 rounded hover:bg-terminal-border;
  }

  .terminal-tag {
    @apply text-xs px-2 py-1 rounded border border-terminal-accent text-terminal-accent;
  }
}
```

#### 4.4 Home Page

**File:** `client/src/pages/Home.tsx`

```typescript
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import TerminalWindow from '@/components/TerminalWindow';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

type Section = 'home' | 'about' | 'projects' | 'contact';

export default function Home() {
  const [currentSection, setCurrentSection] = useState<Section>('home');

  const renderSection = () => {
    switch (currentSection) {
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'contact':
        return <Contact />;
      default:
        return <HomeSection onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-terminal-bg text-terminal-text font-mono">
      <TerminalWindow 
        title="benjamin@portfolio ~ %"
        onClose={() => window.close()}
      >
        <div className="p-4">
          {renderSection()}
          
          {currentSection !== 'home' && (
            <div className="mt-8 pt-4 border-t border-terminal-border">
              <button
                onClick={() => setCurrentSection('home')}
                className="text-terminal-accent hover:text-terminal-accent-bright transition-colors flex items-center gap-2"
              >
                <ChevronRight size={16} />
                Back to Home
              </button>
            </div>
          )}
        </div>
      </TerminalWindow>
    </div>
  );
}

function HomeSection({ onNavigate }: { onNavigate: (section: Section) => void }) {
  return (
    <div className="space-y-6">
      {/* ASCII Art Portrait */}
      <div className="text-terminal-accent text-xs leading-tight overflow-x-auto">
        <pre>{/* ASCII art here */}</pre>
      </div>

      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-terminal-accent-bright">
          BENJAMIN AYIKU NARH
        </h1>
        <p className="text-terminal-text-muted">
          AI & Software Developer | Accra, Ghana
        </p>
      </div>

      {/* Navigation */}
      <div className="border-t border-b border-terminal-border py-4 space-y-2">
        <p className="text-terminal-text-muted text-xs mb-3">$ navigate</p>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => onNavigate('about')} className="terminal-nav-button">
            <ChevronRight size={16} className="inline mr-2" />
            about
          </button>
          <button onClick={() => onNavigate('projects')} className="terminal-nav-button">
            <ChevronRight size={16} className="inline mr-2" />
            projects
          </button>
          {/* More buttons */}
        </div>
      </div>
    </div>
  );
}
```

---

### Phase 5: ASCII Art Generation

#### 5.1 Generate ASCII Portrait from Photo

**Python Script:**

```python
from PIL import Image
import os

def generate_ascii_art(image_path, width=100):
    """
    Generate ASCII art from an image
    """
    # ASCII characters from darkest to lightest
    ASCII_CHARS = ['@', '#', 'S', '%', '?', '*', '+', ';', ':', ',']
    
    # Open image
    img = Image.open(image_path)
    
    # Resize image
    aspect_ratio = img.height / img.width
    new_height = int(width * aspect_ratio * 0.55)
    img = img.resize((width, new_height))
    
    # Convert to grayscale
    img = img.convert('L')
    
    # Convert pixels to ASCII
    pixels = img.getdata()
    ascii_str = ''
    for pixel in pixels:
        ascii_str += ASCII_CHARS[pixel // 25]
    
    # Add line breaks
    ascii_str_len = len(ascii_str)
    ascii_str_final = ''
    for i in range(0, ascii_str_len, width):
        ascii_str_final += ascii_str[i:i+width] + '\n'
    
    return ascii_str_final

# Generate ASCII art
ascii_art = generate_ascii_art('graduation_photo.jpg', width=100)

# Save to file
with open('ascii_portrait_improved.txt', 'w') as f:
    f.write(ascii_art)

print("ASCII art generated successfully!")
```

**To use:**
1. Place your graduation photo in the project directory
2. Run the Python script
3. Copy the generated ASCII art into the Home component

---

### Phase 6: Testing

#### 6.1 GitHub API Tests

**File:** `server/github.test.ts`

```typescript
import { describe, it, expect, vi, beforeEach } from "vitest";
import * as github from "./github";
import axios from "axios";

vi.mock("axios");

describe("GitHub API Integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("fetchGitHubRepos", () => {
    it("should fetch and transform GitHub repositories", async () => {
      const mockRepos = [
        {
          id: 1,
          name: "test-repo",
          description: "A test repository",
          html_url: "https://github.com/NarhAyiku/test-repo",
          language: "TypeScript",
          stargazers_count: 10,
          updated_at: "2026-03-27T00:00:00Z",
          topics: ["test", "github"],
        },
      ];

      vi.mocked(axios.get).mockResolvedValueOnce({ data: mockRepos });

      const result = await github.fetchGitHubRepos();

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe("test-repo");
      expect(result[0].stars).toBe(10);
    });

    it("should handle API errors gracefully", async () => {
      vi.mocked(axios.get).mockRejectedValueOnce(new Error("API Error"));

      await expect(github.fetchGitHubRepos()).rejects.toThrow("API Error");
    });
  });

  describe("fetchGitHubRepo", () => {
    it("should fetch a specific repository", async () => {
      const mockRepo = {
        id: 1,
        name: "test-repo",
        description: "A test repository",
        html_url: "https://github.com/NarhAyiku/test-repo",
        language: "TypeScript",
        stargazers_count: 10,
        updated_at: "2026-03-27T00:00:00Z",
        topics: ["test"],
      };

      vi.mocked(axios.get).mockResolvedValueOnce({ data: mockRepo });

      const result = await github.fetchGitHubRepo("test-repo");

      expect(result.name).toBe("test-repo");
    });
  });
});
```

**Run tests:**
```bash
pnpm test
```

---

### Phase 7: Environment Variables

#### 7.1 Required Environment Variables

These are automatically injected by Manus:

```
# OAuth
VITE_OAUTH_PORTAL_URL=https://oauth.manus.im
OAUTH_SERVER_URL=https://api.manus.im
VITE_APP_ID=<your-app-id>

# Database
DATABASE_URL=mysql://user:password@host:port/database

# Session
JWT_SECRET=<your-jwt-secret>

# Owner Info
OWNER_OPEN_ID=<your-open-id>
OWNER_NAME=Benjamin Ayiku Narh

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=<your-api-key>
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=<your-frontend-key>

# Analytics
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=<your-website-id>
```

---

## Customization Guide

### 1. Update GitHub Username

**File:** `server/github.ts`

```typescript
const GITHUB_USERNAME = 'YOUR_GITHUB_USERNAME'; // Change this
```

### 2. Customize Terminal Colors

**File:** `client/src/index.css`

```css
:root {
  --terminal-bg: #0a0e27;           /* Background color */
  --terminal-accent: #10b981;       /* Green accent */
  --terminal-accent-bright: #34d399; /* Bright green */
  /* ... more colors ... */
}
```

### 3. Update Portfolio Content

**Files:**
- `client/src/components/sections/About.tsx` - About section
- `client/src/components/sections/Contact.tsx` - Contact information
- `client/src/pages/Home.tsx` - Home page content

### 4. Change Portfolio Title

**File:** `client/src/pages/Home.tsx`

```typescript
<h1 className="text-3xl font-bold text-terminal-accent-bright">
  YOUR NAME HERE
</h1>
```

---

## Deployment

### 1. Save a Checkpoint

```bash
# In Manus dashboard, click "Save Checkpoint"
# This creates a snapshot of your project
```

### 2. Publish to Production

```bash
# In Manus dashboard, click "Publish"
# Your portfolio will be live at: https://terminal-portfolio.manus.space
```

### 3. Custom Domain

```bash
# In Manus dashboard Settings > Domains
# Add your custom domain (e.g., benjamin.dev)
# Point DNS records to Manus nameservers
```

---

## Troubleshooting

### Issue: GitHub projects not loading

**Solution:**
1. Check GitHub username in `server/github.ts`
2. Verify GitHub API is accessible
3. Check browser console for errors
4. Database might be empty - projects sync on first load

### Issue: Terminal styling looks broken

**Solution:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Restart dev server: `pnpm dev`
3. Check that Samsung fonts are loading in Network tab

### Issue: Database migration failed

**Solution:**
```bash
# Check database connection
echo $DATABASE_URL

# Re-run migration
pnpm db:push

# Check migration status
# View drizzle/migrations/ folder
```

### Issue: Tests failing

**Solution:**
```bash
# Run tests with verbose output
pnpm test -- --reporter=verbose

# Check that axios mock is working
# Verify test file imports
```

---

## Maintenance

### Regular Updates

1. **GitHub Projects**: Automatically synced when visiting `/projects` section
2. **Database Cache**: Cleared and refreshed on each API call
3. **Dependencies**: Keep up-to-date with `pnpm update`

### Backup Strategy

1. **Code Backup**: Push to GitHub regularly
   ```bash
   git add .
   git commit -m "Portfolio update"
   git push origin main
   ```

2. **Database Backup**: Use Manus dashboard to export data
3. **Checkpoint Backup**: Save checkpoints before major changes

### Performance Optimization

1. **Lazy Load Projects**: Only fetch when Projects section is visited
2. **Cache Projects**: Database caching reduces API calls
3. **Fallback Support**: Uses cached data if GitHub API is down
4. **Image Optimization**: ASCII art is text-based (no image files)

---

## Key Technologies Explained

### tRPC (Type-safe RPC)

- **What**: Framework for building type-safe APIs
- **Why**: End-to-end type safety without REST boilerplate
- **How**: Define procedures in `server/routers.ts`, call with `trpc.*` hooks in React

### Drizzle ORM

- **What**: TypeScript ORM for databases
- **Why**: Type-safe database queries with zero runtime overhead
- **How**: Define schema in `drizzle/schema.ts`, use in `server/db.ts`

### GitHub API

- **What**: REST API to access GitHub data
- **Why**: Automatically display your latest projects
- **How**: Fetch via `server/github.ts`, cache in database, display in React

### Tailwind CSS

- **What**: Utility-first CSS framework
- **Why**: Rapid styling without writing CSS
- **How**: Use class names like `text-terminal-accent`, `border-terminal-border`

---

## Additional Resources

- **Manus Documentation**: https://docs.manus.im
- **tRPC Documentation**: https://trpc.io
- **Drizzle ORM**: https://orm.drizzle.team
- **GitHub API**: https://docs.github.com/en/rest
- **Tailwind CSS**: https://tailwindcss.com
- **React Documentation**: https://react.dev

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-03-27 | Initial release with GitHub integration and project syncing |

---

## Support & Maintenance

For questions or issues:
1. Check the Troubleshooting section above
2. Review the Manus documentation
3. Check GitHub API status
4. Review browser console for errors

---

**Last Updated:** March 27, 2026  
**Maintainer:** Benjamin Ayiku Narh  
**License:** MIT
