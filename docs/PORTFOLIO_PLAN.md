# PORTFOLIO_PLAN.md
# Personal Portfolio Website — Full Architecture & Development Plan
> Stack: PERN + Supabase | Design: Liquid Glass / Glassmorphism | Admin Dashboard Included

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Design System](#3-design-system)
4. [Website Sections](#4-website-sections)
5. [Admin Dashboard](#5-admin-dashboard)
6. [Database Schema](#6-database-schema)
7. [Folder Structure](#7-folder-structure)
8. [API Structure](#8-api-structure)
9. [Animation Plan](#9-animation-plan)
10. [Performance Requirements](#10-performance-requirements)
11. [Phased Development Plan](#11-phased-development-plan)
12. [Deployment Strategy](#12-deployment-strategy)

---

## 1. Project Overview

A production-ready personal portfolio website with a fully dynamic, database-driven admin dashboard. All content (projects, tech stack, experiences, gallery) is manageable through a secure admin panel without touching code.

### Core Goals

- [x] Stunning glassmorphism UI — minimalist, premium, cinematic
- [x] Dynamic content management via Admin Dashboard
- [x] Supabase for auth, database, and storage
- [x] Dark/light mode support
- [x] Fully responsive across all devices
- [x] Optimized for performance, SEO, and accessibility

---

## 2. Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React + Vite | UI framework and build tool |
| TypeScript | Type safety across the project |
| TailwindCSS | Utility-first styling |
| Framer Motion | Animations and transitions |
| React Router v6 | Client-side routing |
| Zustand | Global state management |
| Axios | HTTP requests to backend |
| React Icons | Icon library |
| shadcn/ui | Optional accessible component primitives |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API framework |
| TypeScript | Type safety on the server |
| Supabase JS Client | Auth and DB integration |
| Multer / Supabase Storage | File/image upload handling |
| dotenv | Environment variable management |
| Zod | Request validation |
| cors, helmet, morgan | Security and logging middleware |

### Database & Infrastructure

| Technology | Purpose |
|---|---|
| Supabase (PostgreSQL) | Primary database |
| Supabase Auth | Admin authentication |
| Supabase Storage | Gallery and project images |
| Cloudinary (optional) | Alternative for advanced image transforms |

---

## 3. Design System

### Theme Philosophy

> **Liquid Glass Minimalism** — A cinematic, frosted environment where content floats inside translucent planes. The palette is strictly monochromatic (black, white, grays) with subtle luminous glows. Every element breathes.

### Color Tokens

```css
:root {
  /* Light Mode */
  --bg-primary: #f8f8f8;
  --bg-secondary: #ffffff;
  --glass-bg: rgba(255, 255, 255, 0.12);
  --glass-border: rgba(255, 255, 255, 0.25);
  --glass-shadow: rgba(0, 0, 0, 0.08);
  --text-primary: #0a0a0a;
  --text-secondary: #4a4a4a;
  --text-muted: #9a9a9a;
  --glow: rgba(255, 255, 255, 0.6);
  --accent: #0a0a0a;
}

[data-theme="dark"] {
  --bg-primary: #080808;
  --bg-secondary: #111111;
  --glass-bg: rgba(255, 255, 255, 0.04);
  --glass-border: rgba(255, 255, 255, 0.08);
  --glass-shadow: rgba(0, 0, 0, 0.4);
  --text-primary: #f0f0f0;
  --text-secondary: #a0a0a0;
  --text-muted: #555555;
  --glow: rgba(255, 255, 255, 0.15);
  --accent: #f0f0f0;
}
```

### Typography

```
Display Font:    "Playfair Display" or "Cormorant Garamond" — for hero headings
Heading Font:   "DM Sans" or "Syne" — for section titles
Body Font:       "Inter" or "Plus Jakarta Sans" — for readable body text
Mono Font:       "JetBrains Mono" — for code/tech stack labels
```

### Glassmorphism Card Recipe

```css
.glass-card {
  background: var(--glass-bg);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  box-shadow:
    0 8px 32px var(--glass-shadow),
    inset 0 1px 0 rgba(255,255,255,0.1);
}
```

### Spacing Scale (TailwindCSS Custom)

```
xs: 4px | sm: 8px | md: 16px | lg: 24px | xl: 40px | 2xl: 64px | 3xl: 96px
```

### Design Rules

- [ ] No solid opaque cards — always use glass effect
- [ ] Borders must be semi-transparent
- [ ] Glow effects only on focus or key interactions
- [ ] Animations must be subtle — never flashy
- [ ] Negative space is a design element, not wasted space
- [ ] Typography hierarchy must be clear at a glance
- [ ] Never more than 2 font weights per section

---

## 4. Website Sections

### 4.1 Floating Navbar

```
[ Logo/Initials ]   Home  About  Stack  Experience  Projects  Gallery  Contact   [🌙] [GitHub] [LinkedIn]
```

**Requirements:**
- Fixed position, floats above content
- Glassmorphism background with blur
- Active section highlighted via Intersection Observer
- Smooth scroll to sections
- Mobile: hamburger menu with animated slide-in panel
- Dark/light mode toggle button
- Social icon shortcuts (GitHub, LinkedIn)

**Scroll behavior:**
- Navbar appears fully opaque at top
- Becomes more translucent when scrolled down
- Collapses slightly in height after scroll threshold

---

### 4.2 Hero Section

```
┌──────────────────────────────────────────────────────┐
│  [Profile Image — circular glass frame]              │
│                                                      │
│  Hi, I'm [Full Name]                                │
│  [Role / Title — animated typewriter]               │
│                                                      │
│  [Short intro — 2 lines max]                        │
│                                                      │
│  [ View Projects ]   [ Download Resume ]            │
│                                                      │
│  [Subtle ambient background — noise/grain/blur]     │
└──────────────────────────────────────────────────────┘
```

**Requirements:**
- Fullscreen viewport height
- Profile photo in a soft circular glass frame with glow
- Animated text — role cycles through titles
- Two CTA buttons (glass + solid variant)
- Subtle animated background (floating orbs or grain overlay)
- Scroll indicator arrow at bottom

---

### 4.3 About Section

```
┌─────────────────────────────────────────────────┐
│  About Me                                       │
│  ─────────────────────────────                  │
│  [Long-form personal intro]                     │
│                                                 │
│  Career story, goals, passions                  │
│                                                 │
│  [ Download Resume ↓ ]                          │
└─────────────────────────────────────────────────┘
```

**Requirements:**
- Two-column layout on desktop (text + image or stats)
- Animated reveal on scroll
- Resume download button linked to PDF in Supabase Storage
- Optional: stat counters (years experience, projects, etc.)

---

### 4.4 Tech Stack Section

**Homepage Preview:**
- Shows top 8–12 technology cards only
- "View All Technologies →" link at bottom

**Full Tech Stack Page (`/tech-stack`):**
- Categorized sections: Frontend, Backend, Database, DevOps, Tools
- Animated card grid
- Each card: icon/logo + name + proficiency indicator

**Admin manages:** Add / Edit / Delete technologies

**Tech card structure:**
```
┌──────────────┐
│   [Icon]     │
│  React       │
│  ●●●●○       │
│  Frontend    │
└──────────────┘
```

---

### 4.5 Experience Section

**Timeline Layout:**

```
────●──────────────────────────────────────────────
    │
    │  [Company Name]  •  [Role]
    │  [Start Date] → [End Date]
    │
    │  • Achievement 1
    │  • Achievement 2
    │
    │  Technologies: React  Node  PostgreSQL
    │
────●──────────────────────────────────────────────
    │
    │  [Company Name]  •  [Role]
    ...
```

**Requirements:**
- Alternating left/right timeline on desktop
- Stacked single-column on mobile
- Animated entry on scroll (Framer Motion)

**Admin manages:** Add / Edit / Delete experiences

---

### 4.6 Recent Projects Section

**Homepage Preview:**
- Shows top 3–6 featured projects
- "View All Projects →" button

**Full Projects Page (`/projects`):**
- Filterable by technology tag
- Grid layout — 2 or 3 columns
- Project card includes:
  - Cover image
  - Title
  - Description (truncated)
  - Tech tags
  - [Live Demo] [GitHub] buttons
  - Featured badge (optional)

**Project Detail Modal or Page:**
- Full description
- Multiple images
- Tech used
- Links

**Admin manages:** Add / Edit / Delete / Feature projects, upload images

---

### 4.7 Gallery Section

**Layout:**
- Masonry/Pinterest-style grid
- Hover: image dims, title appears with slide-up animation
- Click: full-screen modal lightbox

**Requirements:**
- Lazy loading via Intersection Observer
- Images stored in Supabase Storage
- Optimized loading (WebP format preferred)
- Smooth entrance animations

**Admin manages:** Upload / Delete gallery images

---

### 4.8 Contact Section

```
┌─────────────────────────────────────────────────┐
│  Let's Work Together                            │
│                                                 │
│  [Name]    [Email]                              │
│  [Message — textarea]                           │
│                                                 │
│  [ Send Message → ]                             │
└─────────────────────────────────────────────────┘
```

- Email sent via backend (Nodemailer or Resend)
- Form validation with Zod
- Success/error toast notifications

---

### 4.9 Footer

```
┌─────────────────────────────────────────────────┐
│  [Logo / Name]                                  │
│                                                 │
│  GitHub  LinkedIn  Instagram  Email  Twitter    │
│                                                 │
│  © 2025 [Your Name]. All rights reserved.       │
│                                [ ↑ Back to Top ]│
└─────────────────────────────────────────────────┘
```

---

## 5. Admin Dashboard

### Access

- Route: `/admin`
- Protected by Supabase Auth
- Role-based: only `admin` role can access
- Redirect unauthenticated users to `/admin/login`

### Dashboard Layout

```
┌──────────────────────────────────────────────────────────┐
│  [Logo]  Portfolio Admin          [User] [Logout]        │
├──────────┬───────────────────────────────────────────────┤
│          │                                               │
│ Sidebar  │  Main Content Area                            │
│          │                                               │
│ Overview │                                               │
│ Projects │                                               │
│ Tech     │                                               │
│ Exp.     │                                               │
│ Gallery  │                                               │
│ Settings │                                               │
│          │                                               │
└──────────┴───────────────────────────────────────────────┘
```

### Dashboard Sections

#### Overview
- Total projects count
- Total gallery images
- Total experiences
- Last updated timestamp
- Quick action buttons

#### Projects Manager
- Table view of all projects
- Search and filter
- Add / Edit / Delete
- Toggle "featured" status
- Upload cover image
- Add multiple project images

#### Tech Stack Manager
- Table view of all technologies
- Add / Edit / Delete
- Assign category (Frontend, Backend, etc.)
- Set proficiency level
- Upload icon/logo

#### Experience Manager
- List of all experiences (timeline entries)
- Add / Edit / Delete
- Rich text for achievements
- Multi-select technology tags

#### Gallery Manager
- Image grid view
- Upload single or bulk images
- Delete images
- Preview modal

#### Site Settings
- Update name, title, bio, profile image
- Update resume PDF
- Update social links
- Update contact email

### Security Requirements

- [ ] Supabase Auth — email/password login
- [ ] JWT tokens for API requests
- [ ] Row Level Security (RLS) in Supabase
- [ ] All admin API routes protected by `authMiddleware`
- [ ] Environment variables for all secrets
- [ ] No secrets exposed to frontend

---

## 6. Database Schema

### Table: `users`

```sql
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       TEXT UNIQUE NOT NULL,
  role        TEXT NOT NULL DEFAULT 'admin',  -- 'admin' | 'viewer'
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);
```

> Note: Supabase Auth handles authentication. This table extends auth.users.

---

### Table: `projects`

```sql
CREATE TABLE projects (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL,
  description   TEXT,
  long_desc     TEXT,
  cover_image   TEXT,           -- Supabase Storage URL
  images        TEXT[],         -- Array of image URLs
  live_url      TEXT,
  github_url    TEXT,
  tech_tags     TEXT[],         -- ['React', 'Node.js', ...]
  is_featured   BOOLEAN DEFAULT FALSE,
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Table: `technologies`

```sql
CREATE TABLE technologies (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 'frontend' | 'backend' | 'database' | 'devops' | 'tools'
  icon_url      TEXT,            -- Supabase Storage URL or CDN link
  proficiency   INTEGER DEFAULT 3 CHECK (proficiency BETWEEN 1 AND 5),
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Table: `experiences`

```sql
CREATE TABLE experiences (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company         TEXT NOT NULL,
  role            TEXT NOT NULL,
  start_date      DATE NOT NULL,
  end_date        DATE,          -- NULL means "Present"
  is_current      BOOLEAN DEFAULT FALSE,
  description     TEXT,
  achievements    TEXT[],        -- Array of bullet points
  tech_used       TEXT[],        -- Array of tech names
  company_url     TEXT,
  order_index     INTEGER DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Table: `gallery_images`

```sql
CREATE TABLE gallery_images (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT,
  alt_text      TEXT,
  image_url     TEXT NOT NULL,   -- Supabase Storage URL
  storage_path  TEXT NOT NULL,   -- Path in bucket (for deletion)
  order_index   INTEGER DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Table: `site_settings`

```sql
CREATE TABLE site_settings (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       TEXT,
  title           TEXT,          -- Role / headline
  bio_short       TEXT,          -- Hero section
  bio_long        TEXT,          -- About section
  profile_image   TEXT,          -- Supabase Storage URL
  resume_url      TEXT,          -- Supabase Storage URL (PDF)
  email           TEXT,
  github_url      TEXT,
  linkedin_url    TEXT,
  instagram_url   TEXT,
  twitter_url     TEXT,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Supabase Storage Buckets

| Bucket Name | Purpose | Access |
|---|---|---|
| `project-images` | Project cover + detail images | Public |
| `gallery` | Gallery photos | Public |
| `tech-icons` | Technology logos/icons | Public |
| `assets` | Profile photo, resume PDF | Public |

---

### Row Level Security (RLS) Policies

```sql
-- Public: read-only access
CREATE POLICY "Public can read projects"
  ON projects FOR SELECT USING (true);

-- Admin: full access (check role via JWT)
CREATE POLICY "Admin full access"
  ON projects FOR ALL
  USING (auth.jwt() ->> 'role' = 'admin');
```

Apply equivalent policies to all tables.

---

## 7. Folder Structure

```
portfolio/
├── frontend/                          # React + Vite app
│   ├── public/
│   │   └── favicon.ico
│   ├── src/
│   │   ├── assets/                    # Static images, fonts
│   │   ├── components/
│   │   │   ├── ui/                    # Reusable base components
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Modal.tsx
│   │   │   │   ├── Spinner.tsx
│   │   │   │   ├── Toast.tsx
│   │   │   │   └── Badge.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── PageWrapper.tsx
│   │   │   ├── sections/              # Homepage sections
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── About.tsx
│   │   │   │   ├── TechStackPreview.tsx
│   │   │   │   ├── ExperienceSection.tsx
│   │   │   │   ├── ProjectsPreview.tsx
│   │   │   │   ├── GallerySection.tsx
│   │   │   │   └── Contact.tsx
│   │   │   └── admin/                 # Admin-specific components
│   │   │       ├── AdminSidebar.tsx
│   │   │       ├── AdminHeader.tsx
│   │   │       ├── ProjectForm.tsx
│   │   │       ├── TechForm.tsx
│   │   │       ├── ExperienceForm.tsx
│   │   │       ├── GalleryUploader.tsx
│   │   │       └── DataTable.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── TechStack.tsx
│   │   │   ├── NotFound.tsx
│   │   │   └── admin/
│   │   │       ├── AdminLogin.tsx
│   │   │       ├── AdminDashboard.tsx
│   │   │       ├── AdminProjects.tsx
│   │   │       ├── AdminTechStack.tsx
│   │   │       ├── AdminExperiences.tsx
│   │   │       ├── AdminGallery.tsx
│   │   │       └── AdminSettings.tsx
│   │   ├── hooks/
│   │   │   ├── useTheme.ts
│   │   │   ├── useAuth.ts
│   │   │   ├── useProjects.ts
│   │   │   ├── useTechStack.ts
│   │   │   ├── useExperiences.ts
│   │   │   ├── useGallery.ts
│   │   │   └── useScrollSpy.ts
│   │   ├── store/                     # Zustand stores
│   │   │   ├── authStore.ts
│   │   │   ├── themeStore.ts
│   │   │   └── contentStore.ts
│   │   ├── services/                  # Axios API calls
│   │   │   ├── api.ts                 # Axios instance
│   │   │   ├── projectService.ts
│   │   │   ├── techService.ts
│   │   │   ├── experienceService.ts
│   │   │   ├── galleryService.ts
│   │   │   └── settingsService.ts
│   │   ├── types/                     # Shared TypeScript types
│   │   │   ├── project.types.ts
│   │   │   ├── tech.types.ts
│   │   │   ├── experience.types.ts
│   │   │   ├── gallery.types.ts
│   │   │   └── settings.types.ts
│   │   ├── utils/
│   │   │   ├── formatDate.ts
│   │   │   ├── truncate.ts
│   │   │   └── supabaseClient.ts      # Supabase client init
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   └── glassmorphism.css
│   │   ├── router/
│   │   │   └── AppRouter.tsx          # All routes + guards
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── backend/                           # Express + Node.js API
│   ├── src/
│   │   ├── config/
│   │   │   ├── supabase.ts            # Supabase admin client
│   │   │   └── env.ts                 # Validated env variables
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── project.controller.ts
│   │   │   ├── tech.controller.ts
│   │   │   ├── experience.controller.ts
│   │   │   ├── gallery.controller.ts
│   │   │   └── settings.controller.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts     # Verify Supabase JWT
│   │   │   ├── validate.middleware.ts # Zod validation
│   │   │   ├── upload.middleware.ts   # Multer for file uploads
│   │   │   └── error.middleware.ts    # Global error handler
│   │   ├── routes/
│   │   │   ├── index.ts               # Route aggregator
│   │   │   ├── auth.routes.ts
│   │   │   ├── project.routes.ts
│   │   │   ├── tech.routes.ts
│   │   │   ├── experience.routes.ts
│   │   │   ├── gallery.routes.ts
│   │   │   └── settings.routes.ts
│   │   ├── services/
│   │   │   ├── storage.service.ts     # Supabase Storage helpers
│   │   │   └── email.service.ts       # Contact form emails
│   │   ├── validators/               # Zod schemas
│   │   │   ├── project.validator.ts
│   │   │   ├── tech.validator.ts
│   │   │   └── experience.validator.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── app.ts                     # Express app setup
│   ├── server.ts                      # Entry point
│   ├── tsconfig.json
│   └── package.json
│
├── shared/                            # Shared types between frontend/backend
│   └── types/
│       ├── project.ts
│       ├── tech.ts
│       ├── experience.ts
│       └── gallery.ts
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 8. API Structure

### Base URL

```
Development:  http://localhost:5000/api
Production:   https://your-api.render.com/api
```

### Auth Routes

```
POST   /api/auth/login          → Admin login (validate with Supabase)
POST   /api/auth/logout         → Invalidate session
GET    /api/auth/me             → Get current admin user
```

### Project Routes

```
GET    /api/projects            → Get all projects (public)
GET    /api/projects/featured   → Get featured projects (public)
GET    /api/projects/:slug      → Get single project (public)
POST   /api/projects            → Create project [ADMIN]
PUT    /api/projects/:id        → Update project [ADMIN]
DELETE /api/projects/:id        → Delete project [ADMIN]
PATCH  /api/projects/:id/feature → Toggle featured [ADMIN]
POST   /api/projects/:id/images → Upload project images [ADMIN]
```

### Tech Stack Routes

```
GET    /api/tech                → Get all technologies (public)
GET    /api/tech/preview        → Get top technologies (public)
POST   /api/tech                → Create technology [ADMIN]
PUT    /api/tech/:id            → Update technology [ADMIN]
DELETE /api/tech/:id            → Delete technology [ADMIN]
```

### Experience Routes

```
GET    /api/experiences         → Get all experiences (public)
POST   /api/experiences         → Create experience [ADMIN]
PUT    /api/experiences/:id     → Update experience [ADMIN]
DELETE /api/experiences/:id     → Delete experience [ADMIN]
```

### Gallery Routes

```
GET    /api/gallery             → Get all gallery images (public)
POST   /api/gallery             → Upload image [ADMIN]
DELETE /api/gallery/:id         → Delete image [ADMIN]
```

### Settings Routes

```
GET    /api/settings            → Get site settings (public)
PUT    /api/settings            → Update site settings [ADMIN]
POST   /api/settings/resume     → Upload resume PDF [ADMIN]
POST   /api/settings/avatar     → Upload profile photo [ADMIN]
```

### Controller Pattern Example

```typescript
// project.controller.ts
export const getProjects = async (req: Request, res: Response) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('order_index');

    if (error) throw error;
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
```

### Middleware Stack

```
Request → corsMiddleware → helmetMiddleware → morganLogger
        → authMiddleware (admin routes only)
        → validateMiddleware (POST/PUT routes)
        → controller
        → errorMiddleware
```

### Standard API Response Shape

```typescript
// Success
{ success: true, data: T, message?: string }

// Error
{ success: false, error: string, code?: number }

// Paginated
{ success: true, data: T[], total: number, page: number, limit: number }
```

---

## 9. Animation Plan

### Tools

- **Framer Motion** — primary animation library
- **CSS transitions** — simple hover states
- **Intersection Observer API** — scroll-triggered reveals

### Animation Catalog

#### Page Transitions

```typescript
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.3 } }
};
```

#### Stagger Reveal (for cards/lists)

```typescript
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};
```

#### Scroll-Triggered Section Reveal

```typescript
// Use Framer Motion's `whileInView`
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: 'easeOut' }}
  viewport={{ once: true, margin: '-50px' }}
>
```

#### Glass Card Hover

```typescript
<motion.div
  whileHover={{
    scale: 1.02,
    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
    transition: { duration: 0.25 }
  }}
  whileTap={{ scale: 0.98 }}
>
```

#### Hero Text Entrance

```typescript
// Typewriter effect for role/title
// Character-by-character reveal with Framer Motion
// Cycle through multiple roles with a 3s delay
```

### Animation Rules

- [ ] All scroll animations must use `viewport: { once: true }` — don't repeat on scroll up
- [ ] Never animate more than 3 elements simultaneously
- [ ] Hover transitions ≤ 250ms
- [ ] Page transitions ≤ 500ms
- [ ] Prefer `opacity` + `transform` only — never animate `width`, `height`, or `margin`
- [ ] Use `will-change: transform` sparingly — only on high-frequency animations
- [ ] Respect `prefers-reduced-motion` media query

---

## 10. Performance Requirements

### Image Optimization

- [ ] Convert all images to WebP format on upload
- [ ] Use Supabase Storage image transforms for resizing
- [ ] Implement lazy loading with native `loading="lazy"` + Intersection Observer
- [ ] Generate responsive srcsets for project images
- [ ] Compress gallery images to ≤ 200KB for previews

### Code Splitting

```typescript
// Lazy load all non-critical pages
const Projects = lazy(() => import('./pages/Projects'));
const TechStack = lazy(() => import('./pages/TechStack'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
```

### Caching Strategy

- [ ] API responses cached with `stale-while-revalidate` via React Query (or SWR)
- [ ] Public content (projects, tech, experiences) cached for 5 minutes
- [ ] Site settings cached for 30 minutes
- [ ] Static assets cached via Vercel edge network (CDN)

### SEO

- [ ] `<title>` and `<meta description>` per page (React Helmet Async)
- [ ] Open Graph tags for social sharing
- [ ] Structured data (JSON-LD) for portfolio projects
- [ ] Sitemap generated at `/sitemap.xml`
- [ ] Canonical URLs on all pages
- [ ] Semantic HTML throughout (main, section, article, nav, etc.)

### Accessibility

- [ ] WCAG 2.1 AA compliance minimum
- [ ] All interactive elements keyboard-navigable
- [ ] Focus ring visible on all focusable elements
- [ ] `aria-label` on icon-only buttons
- [ ] Color contrast ratio ≥ 4.5:1 for body text
- [ ] Skip navigation link at top of page

### Core Web Vitals Targets

| Metric | Target |
|---|---|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID / INP (Interaction) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| Time to First Byte (TTFB) | < 600ms |

---

## 11. Phased Development Plan

> Each phase builds on the previous. Do not jump ahead. Complete each phase fully before moving on.

---

### Phase 1 — Project Setup

**Objective:** Scaffold the complete project structure. Get both frontend and backend running locally.

**DO build:**
- [ ] Initialize frontend: `npm create vite@latest frontend -- --template react-ts`
- [ ] Install frontend dependencies (Tailwind, Framer Motion, React Router, Zustand, Axios, React Icons)
- [ ] Configure TailwindCSS with custom tokens from Design System
- [ ] Initialize backend: `npm init` + install Express, TypeScript, ts-node, nodemon
- [ ] Set up TypeScript configs for both frontend and backend
- [ ] Create `.env.example` with all required variable names
- [ ] Initialize Supabase project (create tables, buckets, RLS policies)
- [ ] Set up Git repository with `.gitignore`

**DO NOT build yet:** Any UI components, API routes, or database queries.

**Deliverables:**
- Working dev server (frontend on :5173, backend on :5000)
- Supabase project created with all tables
- Folder structure matching Section 7

**Complexity:** ⭐⭐ Low-Medium

**Dependencies:** Node.js 18+, npm, Supabase account

---

### Phase 2 — UI Foundation

**Objective:** Build the design system, base components, layout shell, and theme switching.

**DO build:**
- [ ] CSS variables for the complete design system (colors, spacing, glass recipe)
- [ ] Font imports and typography setup
- [ ] `GlassCard` base component
- [ ] `Button` component (solid + glass variants)
- [ ] `Navbar` component (static, no scroll behavior yet)
- [ ] `Footer` component
- [ ] `PageWrapper` component with consistent padding
- [ ] Dark/light mode toggle with Zustand `themeStore`
- [ ] React Router setup with `AppRouter.tsx`
- [ ] Placeholder pages for all routes (just headings)

**DO NOT build yet:** Any real content, API connections, or admin features.

**Deliverables:**
- Design system implemented and documented
- All routes accessible (with empty content)
- Theme toggle working
- Navbar and Footer rendering on all pages

**Complexity:** ⭐⭐ Low-Medium

**Dependencies:** Phase 1

---

### Phase 3 — Landing Page Sections

**Objective:** Build all homepage sections with static/hardcoded content. Focus purely on UI quality.

**DO build (in order):**
- [ ] `Hero` section — profile photo, name, animated role title, CTA buttons
- [ ] `About` section — text layout, resume button (link only)
- [ ] `TechStackPreview` section — static cards, categorized, with icons
- [ ] `ExperienceSection` — timeline layout with static data
- [ ] `ProjectsPreview` — static project cards grid
- [ ] `GallerySection` — static image grid with modal
- [ ] `Contact` section — form UI (no submission yet)
- [ ] Navbar scroll behavior (active section highlighting, transparency change)
- [ ] Mobile responsive menu

**DO NOT build yet:** API connections, real data, admin features, form submissions.

**Deliverables:**
- Complete, beautiful landing page with static data
- Fully responsive on mobile and desktop
- Smooth scroll navigation working
- All glassmorphism effects applied

**Complexity:** ⭐⭐⭐⭐ High (most visual complexity happens here)

**Dependencies:** Phase 2

---

### Phase 4 — Authentication

**Objective:** Implement admin login using Supabase Auth. Protect admin routes.

**DO build:**
- [ ] `AdminLogin` page — email/password form
- [ ] Supabase Auth integration on frontend (`supabaseClient.ts`)
- [ ] `authStore.ts` in Zustand — store session and user
- [ ] `ProtectedRoute` component — redirects unauthenticated users
- [ ] Backend `auth.middleware.ts` — verify Supabase JWT on all admin routes
- [ ] Backend `auth.controller.ts` — verify session endpoint
- [ ] Admin route in `AppRouter.tsx` wrapped with `ProtectedRoute`
- [ ] Logout functionality

**DO NOT build yet:** Admin dashboard UI, CRUD operations.

**Deliverables:**
- Admin can log in at `/admin/login`
- Protected routes redirect to login if unauthenticated
- Backend rejects requests without valid JWT

**Complexity:** ⭐⭐⭐ Medium

**Dependencies:** Phase 3

---

### Phase 5 — Admin Dashboard

**Objective:** Build the admin dashboard UI — layout, sidebar, and all management pages with forms (no real API yet, use mock data).

**DO build:**
- [ ] `AdminSidebar` with navigation links
- [ ] `AdminHeader` with user info and logout
- [ ] `AdminDashboard` overview page with stat cards
- [ ] `AdminProjects` page — table + "Add Project" button + `ProjectForm` modal
- [ ] `AdminTechStack` page — table + `TechForm` modal
- [ ] `AdminExperiences` page — list + `ExperienceForm` modal
- [ ] `AdminGallery` page — image grid + upload button
- [ ] `AdminSettings` page — site settings form
- [ ] `DataTable` reusable component with search
- [ ] `GalleryUploader` drag-and-drop component

**DO NOT build yet:** Real API calls, file uploads, database operations.

**Deliverables:**
- Full admin dashboard UI accessible after login
- All forms render correctly with validation states
- Tables show mock data
- All admin pages accessible via sidebar

**Complexity:** ⭐⭐⭐⭐ High

**Dependencies:** Phase 4

---

### Phase 6 — Database Integration

**Objective:** Connect backend to Supabase. Build all API routes with real database operations.

**DO build:**
- [ ] Supabase admin client setup in backend (`config/supabase.ts`)
- [ ] All controllers for projects, tech, experiences, gallery, settings
- [ ] All route files wired up
- [ ] Zod validators for all POST/PUT routes
- [ ] `storage.service.ts` — upload/delete files in Supabase Storage
- [ ] `upload.middleware.ts` — Multer setup for file handling
- [ ] Global error handler middleware
- [ ] Test all endpoints with Postman or Insomnia

**DO NOT build yet:** Frontend API connections.

**Deliverables:**
- All API endpoints functional and tested
- File uploads working in Supabase Storage
- RLS policies verified and working

**Complexity:** ⭐⭐⭐ Medium-High

**Dependencies:** Phase 5

---

### Phase 7 — Dynamic Content

**Objective:** Connect frontend to backend API. Replace all static/mock data with real data from the database.

**DO build:**
- [ ] Axios instance in `services/api.ts` with base URL and auth headers
- [ ] All service files (`projectService.ts`, `techService.ts`, etc.)
- [ ] All custom hooks (`useProjects`, `useTechStack`, etc.) using the services
- [ ] Replace static data in all homepage sections with hook data
- [ ] Loading skeletons for each section
- [ ] Error states for failed requests
- [ ] Admin forms now call real API (create, update, delete)
- [ ] Image upload in admin forms working end-to-end
- [ ] Contact form submission (email via Nodemailer or Resend)

**Deliverables:**
- Full end-to-end content management working
- Admin can add a project and it immediately appears on the site
- All sections render real database content

**Complexity:** ⭐⭐⭐⭐ High

**Dependencies:** Phase 6

---

### Phase 8 — Animations & Polish

**Objective:** Layer in all Framer Motion animations. Refine every detail of the UI.

**DO build:**
- [ ] Page transitions on all routes
- [ ] Stagger animations on all card/grid sections
- [ ] Scroll-triggered reveals on all sections
- [ ] Hero text typewriter animation
- [ ] Glass card hover effects
- [ ] Navbar reveal animation on scroll
- [ ] Mobile menu slide-in animation
- [ ] Gallery image modal open/close animation
- [ ] Loading skeletons animated
- [ ] Background ambient effect in Hero (floating orbs or grain)
- [ ] Micro-interactions on buttons
- [ ] `prefers-reduced-motion` respected everywhere

**Deliverables:**
- Fully animated site matching the design vision
- No janky or jarring transitions anywhere
- Animations feel natural and premium

**Complexity:** ⭐⭐⭐ Medium

**Dependencies:** Phase 7

---

### Phase 9 — Optimization & SEO

**Objective:** Optimize for performance, SEO, and accessibility. Prepare for production.

**DO build:**
- [ ] React Helmet Async for per-page meta tags
- [ ] Open Graph tags for all pages
- [ ] Lazy loading all images
- [ ] Code splitting all non-critical routes
- [ ] Compress and convert images to WebP
- [ ] Lighthouse audit — fix all issues under 90
- [ ] Keyboard navigation audit
- [ ] ARIA labels on all interactive elements
- [ ] Focus ring styles for glassmorphism theme
- [ ] Error boundaries in React
- [ ] 404 page with navigation

**Deliverables:**
- Lighthouse score ≥ 90 on Performance, Accessibility, SEO
- No console errors or warnings in production build

**Complexity:** ⭐⭐ Low-Medium

**Dependencies:** Phase 8

---

### Phase 10 — Deployment

**Objective:** Deploy frontend, backend, and verify everything works in production.

**DO build:**
- [ ] Production environment variables for all services
- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Render or Railway
- [ ] Supabase production project configured
- [ ] Custom domain connected (optional)
- [ ] HTTPS enforced everywhere
- [ ] CORS configured for production URLs
- [ ] Final end-to-end test of all features in production
- [ ] README.md with setup instructions

**Deliverables:**
- Live portfolio at your custom domain or Vercel URL
- Admin dashboard accessible and secured
- All content manageable through admin panel

**Complexity:** ⭐⭐ Low-Medium

**Dependencies:** Phase 9

---

## 12. Deployment Strategy

### Architecture Diagram

```
                          ┌─────────────────────┐
                          │    Vercel (CDN)      │
                          │  React Frontend App  │
                          │  yourname.vercel.app │
                          └──────────┬──────────┘
                                     │  REST API calls
                          ┌──────────▼──────────┐
                          │   Render / Railway   │
                          │  Express.js Backend  │
                          │  api.yourname.com    │
                          └──────────┬──────────┘
                                     │
                    ┌────────────────▼──────────────────┐
                    │            Supabase                │
                    │  ┌──────────┐  ┌───────────────┐  │
                    │  │PostgreSQL│  │  Auth Service  │  │
                    │  └──────────┘  └───────────────┘  │
                    │  ┌────────────────────────────┐   │
                    │  │     Storage Buckets         │   │
                    │  │  (images, videos, PDFs)     │   │
                    │  └────────────────────────────┘   │
                    └───────────────────────────────────┘
```

### Frontend — Vercel

```bash
# Connect GitHub repo to Vercel
# Build command:
npm run build

# Output directory:
dist

# Environment Variables in Vercel:
VITE_API_BASE_URL=https://api.yourname.com
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Backend — Render

```bash
# Build command:
npm run build

# Start command:
npm start

# Environment Variables in Render:
PORT=5000
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
JWT_SECRET=your-jwt-secret
FRONTEND_URL=https://yourname.vercel.app
EMAIL_FROM=your-email@domain.com
RESEND_API_KEY=your-resend-key
```

### Environment Variables Reference

```bash
# .env.example (frontend)
VITE_API_BASE_URL=
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=

# .env.example (backend)
PORT=5000
NODE_ENV=development
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
JWT_SECRET=
FRONTEND_URL=http://localhost:5173
EMAIL_FROM=
RESEND_API_KEY=
```

### Production Checklist

- [ ] All `.env` variables set in deployment platforms
- [ ] Supabase RLS policies enabled and tested
- [ ] CORS restricted to production frontend URL
- [ ] `NODE_ENV=production` set on backend
- [ ] Console logs removed from production frontend
- [ ] Error tracking set up (Sentry optional)
- [ ] Supabase backups enabled
- [ ] Custom domain + SSL configured
- [ ] Admin credentials stored securely (not in code)
- [ ] Rate limiting on backend API
- [ ] Tested on mobile devices

### CI/CD Suggestion

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: cd frontend && npm ci && npm run build
      # Vercel handles auto-deploy via GitHub integration

  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: cd backend && npm ci && npm run build
      # Render handles auto-deploy via GitHub integration
```

---

## Quick Reference

### Development Commands

```bash
# Frontend
cd frontend && npm run dev        # Start dev server
cd frontend && npm run build      # Production build
cd frontend && npm run lint       # Run ESLint

# Backend
cd backend && npm run dev         # Start with nodemon
cd backend && npm run build       # Compile TypeScript
cd backend && npm start           # Run compiled output
```

### Key URLs

| Environment | Frontend | Backend | Admin |
|---|---|---|---|
| Development | http://localhost:5173 | http://localhost:5000 | http://localhost:5173/admin |
| Production | https://yourname.vercel.app | https://api.yourname.com | https://yourname.vercel.app/admin |

---

*This document is the single source of truth for the portfolio project. Update it as decisions are made during development.*
