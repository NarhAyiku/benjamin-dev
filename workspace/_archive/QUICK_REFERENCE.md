# Terminal Portfolio - Quick Reference Guide

## Project Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Run production server
pnpm start

# Run tests
pnpm test

# Format code
pnpm format

# Type check
pnpm check

# Database migration
pnpm db:push
```

## Key Files to Edit

| File | Purpose | What to Change |
|------|---------|-----------------|
| `server/github.ts` | GitHub API integration | Change `GITHUB_USERNAME` |
| `client/src/pages/Home.tsx` | Main portfolio page | Portfolio name, bio, navigation |
| `client/src/components/sections/About.tsx` | About section | Your background, skills |
| `client/src/components/sections/Contact.tsx` | Contact section | Email, social links |
| `client/src/index.css` | Styling & colors | Terminal theme colors |
| `drizzle/schema.ts` | Database tables | Add new tables here |
| `server/routers.ts` | API procedures | Add new API endpoints |

## File Structure Quick Map

```
Frontend (React)
├── client/src/pages/Home.tsx ................. Main page
├── client/src/components/
│   ├── TerminalWindow.tsx ................... Terminal UI
│   └── sections/
│       ├── About.tsx ........................ About section
│       ├── Projects.tsx ..................... GitHub projects
│       └── Contact.tsx ...................... Contact form
└── client/src/index.css ..................... Global styles

Backend (Node.js)
├── server/github.ts ......................... GitHub API
├── server/db.ts ............................ Database queries
├── server/routers.ts ....................... API endpoints
└── server/github.test.ts ................... Tests

Database
└── drizzle/schema.ts ....................... Table definitions

Configuration
├── vite.config.ts .......................... Build config
├── tailwind.config.ts ...................... Styling config
├── tsconfig.json ........................... TypeScript config
└── package.json ............................ Dependencies
```

## Common Tasks

### Add a New Project Manually

**File:** `client/src/components/sections/Projects.tsx`

The Projects component now fetches from GitHub automatically. To add manual projects:

1. Edit the component to include hardcoded projects
2. Merge with GitHub projects in the display

### Change Terminal Colors

**File:** `client/src/index.css`

```css
:root {
  --terminal-bg: #0a0e27;           /* Change background */
  --terminal-accent: #10b981;       /* Change accent color */
  --terminal-accent-bright: #34d399; /* Change bright accent */
}
```

### Update Portfolio Name

**File:** `client/src/pages/Home.tsx`

```typescript
<h1 className="text-3xl font-bold text-terminal-accent-bright">
  YOUR NAME HERE
</h1>
```

### Add New Section

1. Create `client/src/components/sections/NewSection.tsx`
2. Add to Home.tsx navigation
3. Add case in renderSection() switch statement

### Deploy to Production

1. Save checkpoint in Manus dashboard
2. Click "Publish" button
3. Wait for deployment
4. Visit your live URL

## Database Operations

### View Database

```bash
# In Manus dashboard: Settings > Database
# Use the provided connection info to connect with MySQL client
```

### Reset Database

```bash
# Delete all tables
pnpm db:push

# Recreate schema
# Data will be lost!
```

### Add New Table

1. Edit `drizzle/schema.ts`
2. Add table definition
3. Run `pnpm db:push`
4. Add queries in `server/db.ts`

## API Endpoints (tRPC)

### Available Procedures

```typescript
// Get all GitHub projects
trpc.github.repos.useQuery()

// Get specific GitHub project
trpc.github.repo.useQuery('repo-name')

// Logout user
trpc.auth.logout.useMutation()

// Get current user
trpc.auth.me.useQuery()
```

### Add New Procedure

**File:** `server/routers.ts`

```typescript
export const appRouter = router({
  myFeature: router({
    getData: publicProcedure.query(async () => {
      // Return data
      return { message: 'Hello' };
    }),
    
    setData: publicProcedure
      .input(z.object({ name: z.string() }))
      .mutation(async ({ input }) => {
        // Process input
        return { success: true };
      }),
  }),
});
```

## Debugging

### Check Dev Server Logs

```bash
# Terminal shows:
# - Vite HMR updates
# - TypeScript errors
# - Server startup messages
```

### Check Browser Console

- Press F12 to open DevTools
- Go to Console tab
- Look for errors or warnings

### Check Network Requests

- DevTools > Network tab
- Look for `/api/trpc` requests
- Check response status and data

### Check Database Connection

```bash
# Verify DATABASE_URL
echo $DATABASE_URL

# Test connection
# Use MySQL client to connect
```

## Performance Tips

1. **Lazy Load Sections**: Only fetch data when needed
2. **Cache Projects**: Database caching reduces API calls
3. **Optimize Images**: Use ASCII art (text-based)
4. **Minimize Bundles**: Tailwind CSS purges unused styles
5. **Use CDN**: For static assets

## Security Best Practices

1. **Never commit secrets**: Use environment variables
2. **Validate inputs**: Use Zod schemas
3. **Protect routes**: Use `protectedProcedure` for auth-required endpoints
4. **HTTPS only**: Always use HTTPS in production
5. **CORS**: Configure properly in production

## Testing

### Run All Tests

```bash
pnpm test
```

### Run Specific Test File

```bash
pnpm test -- server/github.test.ts
```

### Watch Mode

```bash
pnpm test -- --watch
```

### Add New Test

**File:** `server/myfeature.test.ts`

```typescript
import { describe, it, expect } from "vitest";

describe("My Feature", () => {
  it("should do something", () => {
    expect(true).toBe(true);
  });
});
```

## Environment Variables

### Development

Automatically loaded from `.env.local` (not committed)

### Production

Set in Manus dashboard: Settings > Secrets

### Required Variables

```
DATABASE_URL
JWT_SECRET
VITE_OAUTH_PORTAL_URL
OAUTH_SERVER_URL
VITE_APP_ID
```

## Useful Links

- **Manus Dashboard**: https://manus.im
- **GitHub API Docs**: https://docs.github.com/en/rest
- **tRPC Docs**: https://trpc.io
- **Tailwind Docs**: https://tailwindcss.com
- **Drizzle Docs**: https://orm.drizzle.team

## Troubleshooting Checklist

- [ ] Dev server running? (`pnpm dev`)
- [ ] Database connected? (Check `DATABASE_URL`)
- [ ] GitHub username correct? (Check `server/github.ts`)
- [ ] Browser cache cleared? (Ctrl+Shift+Delete)
- [ ] Node modules installed? (`pnpm install`)
- [ ] TypeScript errors? (Check terminal)
- [ ] Tests passing? (`pnpm test`)

## Version Info

- Node: 22.13.0
- pnpm: 10.4.1
- React: 19.2.1
- TypeScript: 5.9.3
- Tailwind CSS: 4.1.14
- tRPC: 11.6.0
- Drizzle ORM: 0.44.5

---

**Last Updated:** March 27, 2026
