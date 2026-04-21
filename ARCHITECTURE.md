# 🍽️ Restaurant Website — Architecture Document

> **Version:** 2.1.0  
> **Created:** 2026-04-13  
> **Updated:** 2026-04-13  
> **Author:** Senior Web Developer  
> **Status:** Draft — Awaiting Review  
> **Stack:** Next.js (Frontend) + Django (Backend)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Goals & Objectives](#2-goals--objectives)
3. [Target Audience](#3-target-audience)
4. [Technology Stack](#4-technology-stack)
5. [System Architecture](#5-system-architecture)
6. [Frontend Architecture (Next.js)](#6-frontend-architecture-nextjs)
7. [Backend Architecture (Django)](#7-backend-architecture-django)
8. [Page Map & Routing](#8-page-map--routing)
9. [Component Architecture](#9-component-architecture)
10. [Design System](#10-design-system)
11. [Data Models (Django ORM)](#11-data-models-django-orm)
12. [API Design (Django REST Framework)](#12-api-design-django-rest-framework)
13. [Authentication & Authorization](#13-authentication--authorization)
14. [Performance Strategy](#14-performance-strategy)
15. [SEO Strategy](#15-seo-strategy)
16. [Accessibility Standards](#16-accessibility-standards)
17. [Security Considerations](#17-security-considerations)
18. [Deployment & Infrastructure](#18-deployment--infrastructure)
19. [Development Workflow](#19-development-workflow)
20. [Testing Strategy](#20-testing-strategy)
21. [Phase-wise Implementation Roadmap](#21-phase-wise-implementation-roadmap)
22. [Risk Assessment](#22-risk-assessment)

---

## 1. Project Overview

A modern, visually stunning, and high-performance restaurant website built with a **decoupled architecture** — **Next.js** for the frontend and **Django** for the backend. The website serves as the digital storefront — showcasing the menu, ambiance, story, and enabling customers to make reservations, place online orders, and stay engaged through events and promotions.

### Key Features

| Feature | Priority | Description |
|---|---|---|
| **Landing / Hero Section** | P0 | Eye-catching hero with high-res imagery, tagline, and CTA |
| **Interactive Menu** | P0 | Categorized, filterable menu with images, descriptions, and dietary tags |
| **Online Reservation** | P0 | Date/time picker with party size, integrated confirmation |
| **About Us** | P1 | Brand story, chef profiles, restaurant history |
| **Gallery** | P1 | Masonry/lightbox photo gallery of food and ambiance |
| **Contact & Location** | P0 | Map integration, contact form, hours of operation |
| **Testimonials / Reviews** | P1 | Customer reviews carousel with ratings |
| **Events & Promotions** | P2 | Upcoming events, happy hours, seasonal specials |
| **Online Ordering** | P2 | Cart system, checkout flow (future phase) |
| **Blog / News** | P3 | Recipes, behind-the-scenes, community engagement |
| **Admin Dashboard** | P1 | Django Admin — manage menu, reservations, events, content |

---

## 2. Goals & Objectives

### Business Goals

- **Increase reservations** by 40% within the first 6 months
- **Boost brand awareness** through a premium digital presence
- **Drive foot traffic** via local SEO and Google Maps integration
- **Reduce phone call volume** by providing self-service reservation and FAQ
- **Empower staff** with a powerful Django Admin to manage content without a developer

### Technical Goals

- **Performance:** Lighthouse score ≥ 90 across all categories
- **Responsiveness:** Pixel-perfect across mobile, tablet, and desktop
- **Accessibility:** WCAG 2.1 AA compliance
- **SEO:** First-page ranking for local restaurant-related keywords (leveraging Next.js SSR/SSG)
- **Load Time:** First Contentful Paint (FCP) < 1.5s
- **API Latency:** p95 response time < 200ms

---

## 3. Target Audience

| Segment | Demographics | Behavior |
|---|---|---|
| **Local Diners** | 25–55, within 15-mile radius | Searching for nearby dining options |
| **Event Planners** | 30–50, corporate/personal | Looking for private dining, catering |
| **Food Enthusiasts** | 20–40, social-media active | Browsing menus, sharing experiences |
| **Tourists** | All ages, visiting the area | Searching for highly-rated local restaurants |
| **Restaurant Staff** | Internal team | Managing menu, reservations, and events via Django Admin |

---

## 4. Technology Stack

### Frontend — Next.js

| Layer | Technology | Version | Justification |
|---|---|---|---|
| **Framework** | Next.js (App Router) | 16.2.3 | SSR/SSG/ISR for SEO + performance |
| **Runtime** | React | 19.2.5 | Server Components, Suspense, streaming |
| **Language** | TypeScript | 6.0 | Type safety, better DX, fewer runtime errors |
| **Node.js** | Node.js (LTS) | 24.x | Active LTS runtime |
| **Styling** | Vanilla CSS (CSS Modules) | — | Maximum control, scoped styles, no framework bloat |
| **State Management** | React Context + `useReducer` | — | Lightweight, no external dependency for a content site |
| **Data Fetching** | Next.js `fetch` + Server Components | — | Built-in caching, streaming, and revalidation |
| **Forms** | React Hook Form + Zod | 7.72.1 + 4.3.6 | Performant form handling with schema validation |
| **Animations** | Motion (formerly Framer Motion) | 5.4.3 | Smooth, declarative scroll-triggered animations |
| **Icons** | Lucide React | 1.8.0 | Lightweight, tree-shakeable icon set |
| **Fonts** | `next/font` (Inter, Playfair Display) | — | Zero-layout-shift font loading |
| **Images** | `next/image` | — | Automatic optimization, WebP/AVIF, lazy loading |
| **Maps** | Leaflet / React-Leaflet | 1.9.4 | Interactive location map |

### Backend — Django

| Layer | Technology | Version | Justification |
|---|---|---|---|
| **Framework** | Django | 6.0.4 | Battle-tested, rapid development, powerful ORM |
| **API Layer** | Django REST Framework (DRF) | 3.17.1 | Industry-standard REST API toolkit |
| **Language** | Python | 3.14.4 | Latest stable Python with performance improvements |
| **Database** | PostgreSQL | 18.3 | ACID-compliant, JSON support, full-text search |
| **Caching** | Redis | 8.6.2 | Session cache, API response caching, rate limiting |
| **Task Queue** | Celery + Redis | 5.6.2 | Async email sending, image processing |
| **Email** | Django Email + SendGrid | — | Reservation confirmations, newsletter |
| **File Storage** | Django Storages + AWS S3 / Cloudinary | — | Media file management (menu images, gallery) |
| **Admin** | Django Admin (customized with Jazzmin) | — | Beautiful, functional content management |
| **CORS** | django-cors-headers | — | Cross-origin requests from Next.js frontend |
| **Auth** | Django REST Framework SimpleJWT | — | Token-based authentication for admin/API |
| **API Docs** | drf-spectacular (OpenAPI 3.0) | 0.29.0 | Auto-generated Swagger/ReDoc documentation |

### DevOps & Tooling

| Tool | Version | Purpose |
|---|---|---|
| **Git + GitHub** | — | Version control, collaboration |
| **ESLint + Prettier** | 10.2.0 | Frontend code quality and formatting |
| **Ruff** | 0.15.10 | Backend Python linting and formatting (replaces Black + isort) |
| **pytest + pytest-django** | 9.0.3 | Backend testing |
| **Vitest + React Testing Library** | 4.1.4 | Frontend testing |
| **Playwright** | 1.59.1 | End-to-end browser tests |
| **Docker Engine** | 29.4.0 | Local development environment |
| **GitHub Actions** | — | CI/CD pipeline |
| **Figma** | — | Design handoff and prototyping |

---

## 5. System Architecture

### High-Level Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
│                                                                  │
│   Next.js 16.2 App (React 19.2 + Server Components + Client Components) │
│   ┌────────────┐ ┌────────────┐ ┌─────────────────────────────┐  │
│   │ SSR Pages  │ │ SSG Pages  │ │ Client-side Interactivity  │  │
│   │ (dynamic)  │ │ (static)   │ │ (forms, cart, animations)  │  │
│   └────────────┘ └────────────┘ └─────────────────────────────┘  │
└──────────────────────────┬───────────────────────────────────────┘
                           │ HTTPS (REST API Calls)
                           │
              ┌────────────▼────────────┐
              │     Vercel Edge CDN     │  ← Next.js Hosting
              │   (Static + SSR Edge)   │
              └────────────┬────────────┘
                           │
                           │ HTTPS (API Requests to Backend)
                           │
              ┌────────────▼────────────┐
              │    Nginx Reverse Proxy  │
              │    (Load Balancer)      │
              └────────────┬────────────┘
                           │
              ┌────────────▼────────────┐
              │     Django Backend      │
              │     (Gunicorn WSGI)     │
              │                         │
              │  ┌───────────────────┐  │
              │  │  Django REST      │  │
              │  │  Framework (DRF)  │  │
              │  │  ─────────────    │  │
              │  │  • Menu API       │  │
              │  │  • Reservation API│  │
              │  │  • Contact API    │  │
              │  │  • Events API     │  │
              │  │  • Gallery API    │  │
              │  │  • Newsletter API │  │
              │  └───────┬───────────┘  │
              │          │              │
              └──────────┼──────────────┘
                         │
         ┌───────────────┼───────────────────┐
         │               │                   │
┌────────▼───────┐ ┌─────▼──────┐  ┌─────────▼─────────┐
│  PostgreSQL    │ │   Redis    │  │  AWS S3 /         │
│  Database      │ │   Cache    │  │  Cloudinary       │
│  ──────────    │ │  ────────  │  │  ────────────     │
│  • Menu Items  │ │  • Sessions│  │  • Menu Images    │
│  • Reservations│ │  • API     │  │  • Gallery Photos │
│  • Events      │ │    Cache   │  │  • Chef Portraits │
│  • Testimonials│ │  • Rate    │  │  • Event Banners  │
│  • Contacts    │ │    Limiting│  │                   │
│  • Users       │ │            │  │                   │
└────────────────┘ └────────────┘  └───────────────────┘
                         │
              ┌──────────▼──────────┐
              │   Celery Workers    │
              │   ────────────      │
              │   • Send Emails     │
              │   • Image Resize    │
              │   • Report Gen      │
              └─────────────────────┘
```

### Request Flow

```
1. User visits website
   │
   ▼
2. Next.js Server Component fetches data from Django API
   │  (at build time for SSG, or request time for SSR)
   │
   ▼
3. Django DRF processes the request
   │  → Checks Redis cache first
   │  → If miss, queries PostgreSQL
   │  → Serializes response
   │
   ▼
4. Next.js renders HTML with data
   │  → Sends fully rendered HTML to browser
   │  → Hydrates client-side interactivity
   │
   ▼
5. Client-side interactions (reservation form, menu filter)
   │  → Call Django API directly via fetch()
   │  → Django validates + processes + responds
   │
   ▼
6. Django triggers async tasks via Celery
   → Send confirmation email
   → Process uploaded images
```

---

## 6. Frontend Architecture (Next.js)

### Directory Structure

```
frontend/
│
├── public/
│   ├── favicon/                     # Favicon set (multiple sizes)
│   ├── og/                          # Open Graph images
│   └── robots.txt                   # SEO crawl directives
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── layout.tsx               # Root layout (fonts, metadata, providers)
│   │   ├── page.tsx                 # Home page
│   │   ├── loading.tsx              # Global loading UI
│   │   ├── error.tsx                # Global error boundary
│   │   ├── not-found.tsx            # Custom 404 page
│   │   ├── globals.css              # Global styles + CSS custom properties
│   │   │
│   │   ├── menu/
│   │   │   ├── page.tsx             # Menu page (SSG + ISR)
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Individual menu item page
│   │   │
│   │   ├── reservation/
│   │   │   └── page.tsx             # Reservation booking page
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx             # About us page
│   │   │
│   │   ├── gallery/
│   │   │   └── page.tsx             # Photo gallery page
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx             # Contact & location page
│   │   │
│   │   ├── events/
│   │   │   ├── page.tsx             # Events listing page
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Individual event page
│   │   │
│   │   └── blog/
│   │       ├── page.tsx             # Blog listing page
│   │       └── [slug]/
│   │           └── page.tsx         # Individual blog post
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Navbar.module.css
│   │   │   │   ├── MobileMenu.tsx
│   │   │   │   └── index.ts
│   │   │   ├── Footer/
│   │   │   │   ├── Footer.tsx
│   │   │   │   ├── Footer.module.css
│   │   │   │   └── index.ts
│   │   │   └── Section/
│   │   │       ├── Section.tsx
│   │   │       ├── Section.module.css
│   │   │       └── index.ts
│   │   │
│   │   ├── ui/
│   │   │   ├── Button/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Button.module.css
│   │   │   │   └── index.ts
│   │   │   ├── Card/
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Card.module.css
│   │   │   │   └── index.ts
│   │   │   ├── Badge/
│   │   │   ├── Modal/
│   │   │   ├── Input/
│   │   │   ├── Select/
│   │   │   ├── DatePicker/
│   │   │   ├── Rating/
│   │   │   ├── Carousel/
│   │   │   └── Lightbox/
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Hero.module.css
│   │   │   │   └── index.ts
│   │   │   ├── FeaturedMenu/
│   │   │   ├── AboutTeaser/
│   │   │   ├── Testimonials/
│   │   │   ├── ReservationCTA/
│   │   │   └── EventsPreview/
│   │   │
│   │   └── forms/
│   │       ├── ReservationForm/
│   │       │   ├── ReservationForm.tsx
│   │       │   ├── ReservationForm.module.css
│   │       │   └── schema.ts          # Zod validation schema
│   │       ├── ContactForm/
│   │       └── NewsletterForm/
│   │
│   ├── lib/
│   │   ├── api.ts                    # API client (fetch wrapper for Django)
│   │   ├── constants.ts              # App-wide constants
│   │   └── utils.ts                  # Shared utility functions
│   │
│   ├── hooks/
│   │   ├── useScrollAnimation.ts     # Intersection Observer hook
│   │   ├── useMediaQuery.ts          # Responsive breakpoint hook
│   │   └── useDebounce.ts            # Input debounce hook
│   │
│   ├── types/
│   │   ├── menu.ts                   # Menu-related TypeScript types
│   │   ├── reservation.ts            # Reservation types
│   │   ├── event.ts                  # Event types
│   │   ├── testimonial.ts            # Testimonial types
│   │   └── api.ts                    # API response types
│   │
│   └── styles/
│       ├── variables.css             # CSS custom properties (design tokens)
│       ├── reset.css                 # CSS reset / normalize
│       ├── base.css                  # Base element styles
│       ├── layout.css                # Grid & layout utilities
│       └── animations.css            # Keyframes & scroll animations
│
├── next.config.ts                    # Next.js configuration
├── tsconfig.json                     # TypeScript configuration
├── package.json                      # Dependencies and scripts
├── .env.local                        # Environment variables (local)
├── .env.production                   # Environment variables (production)
├── .eslintrc.json                    # ESLint configuration
└── .prettierrc                       # Prettier configuration
```

### Rendering Strategy

| Page | Strategy | Revalidation | Reason |
|---|---|---|---|
| **Home** | SSG + ISR | Every 60s | Mostly static, featured items change occasionally |
| **Menu** | SSG + ISR | Every 30s | Menu items change but not per-request |
| **Menu Item `[slug]`** | SSG + ISR | Every 60s | Static content with `generateStaticParams` |
| **Reservation** | SSR + Client | N/A | Dynamic form, real-time availability check |
| **About** | SSG | Every 24h | Rarely changes |
| **Gallery** | SSG + ISR | Every 1h | Updated periodically with new photos |
| **Contact** | SSG + Client | Every 24h | Static info + dynamic form |
| **Events** | SSG + ISR | Every 30m | Events change frequently |
| **Blog** | SSG + ISR | Every 1h | New posts added periodically |

---

## 7. Backend Architecture (Django)

### Directory Structure

```
backend/
│
├── manage.py                         # Django management script
├── requirements/
│   ├── base.txt                      # Shared dependencies
│   ├── development.txt               # Dev-only dependencies
│   └── production.txt                # Production-only dependencies
│
├── config/                           # Project configuration
│   ├── __init__.py
│   ├── settings/
│   │   ├── __init__.py
│   │   ├── base.py                   # Shared settings
│   │   ├── development.py            # Dev settings (DEBUG=True)
│   │   ├── production.py             # Production settings
│   │   └── test.py                   # Test settings
│   ├── urls.py                       # Root URL configuration
│   ├── wsgi.py                       # WSGI entry point
│   ├── asgi.py                       # ASGI entry point (for WebSockets, future)
│   └── celery.py                     # Celery configuration
│
├── apps/
│   ├── core/                         # Shared utilities
│   │   ├── __init__.py
│   │   ├── models.py                 # Abstract base models (TimeStamped, etc.)
│   │   ├── permissions.py            # Custom DRF permissions
│   │   ├── pagination.py             # Custom pagination classes
│   │   ├── exceptions.py             # Custom exception handlers
│   │   └── utils.py                  # Shared helper functions
│   │
│   ├── menu/                         # Menu management
│   │   ├── __init__.py
│   │   ├── models.py                 # Category, MenuItem models
│   │   ├── serializers.py            # DRF serializers
│   │   ├── views.py                  # API viewsets
│   │   ├── urls.py                   # Menu URL routes
│   │   ├── admin.py                  # Django Admin customization
│   │   ├── filters.py                # django-filter filtersets
│   │   ├── signals.py                # Auto slug generation, image processing
│   │   └── tests/
│   │       ├── test_models.py
│   │       ├── test_serializers.py
│   │       └── test_views.py
│   │
│   ├── reservations/                 # Reservation system
│   │   ├── __init__.py
│   │   ├── models.py                 # Reservation model
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   ├── services.py               # Business logic (availability check, etc.)
│   │   ├── tasks.py                   # Celery tasks (send confirmation email)
│   │   └── tests/
│   │
│   ├── events/                       # Events & promotions
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests/
│   │
│   ├── gallery/                      # Photo gallery
│   │   ├── __init__.py
│   │   ├── models.py                 # GalleryImage, Album models
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests/
│   │
│   ├── testimonials/                 # Customer reviews
│   │   ├── __init__.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   └── tests/
│   │
│   ├── contact/                      # Contact form & newsletter
│   │   ├── __init__.py
│   │   ├── models.py                 # ContactMessage, NewsletterSubscriber
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── admin.py
│   │   ├── tasks.py                   # Async email sending
│   │   └── tests/
│   │
│   └── blog/                         # Blog / News (Phase 3)
│       ├── __init__.py
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       ├── admin.py
│       └── tests/
│
├── templates/
│   └── emails/                       # Email templates (HTML)
│       ├── reservation_confirmation.html
│       ├── reservation_reminder.html
│       ├── contact_response.html
│       └── newsletter_welcome.html
│
├── static/                           # Django static files (admin assets)
├── media/                            # User-uploaded files (dev only)
│
├── docker/
│   ├── Dockerfile                    # Django production image
│   ├── Dockerfile.dev                # Django dev image
│   └── entrypoint.sh                 # Container startup script
│
├── .env.example                      # Environment variable template
├── pytest.ini                        # Pytest configuration
├── setup.cfg                         # Tool configuration (black, isort, etc.)
└── pyproject.toml                    # Project metadata & tool config
```

### Django App Architecture Pattern

Each Django app follows this consistent pattern:

```
┌──────────────────────────────────────────────────┐
│                   Django App                      │
│                                                   │
│  ┌─────────┐    ┌──────────────┐    ┌─────────┐  │
│  │ URLs    │───▶│ Views        │───▶│ Services│  │
│  │ (routes)│    │ (ViewSets)   │    │ (logic) │  │
│  └─────────┘    └──────┬───────┘    └────┬────┘  │
│                        │                 │        │
│                 ┌──────▼───────┐   ┌─────▼─────┐  │
│                 │ Serializers  │   │  Models   │  │
│                 │ (validation) │   │  (ORM)    │  │
│                 └──────────────┘   └─────┬─────┘  │
│                                         │        │
│                                   ┌─────▼─────┐  │
│                                   │  Admin    │  │
│                                   │  (CMS UI) │  │
│                                   └───────────┘  │
│                                                   │
│  ┌──────────┐    ┌──────────┐    ┌────────────┐  │
│  │  Tasks   │    │ Signals  │    │  Filters   │  │
│  │ (Celery) │    │ (hooks)  │    │ (queryset) │  │
│  └──────────┘    └──────────┘    └────────────┘  │
└──────────────────────────────────────────────────┘
```

---

## 8. Page Map & Routing

### Frontend Routes (Next.js App Router)

```
/                          → Home page (SSG + ISR)
/menu                      → Menu listing (SSG + ISR)
/menu/[slug]               → Menu item detail (SSG + ISR)
/reservation               → Reservation booking (SSR + Client)
/about                     → About us (SSG)
/gallery                   → Photo gallery (SSG + ISR)
/contact                   → Contact & location (SSG + Client)
/events                    → Events listing (SSG + ISR)
/events/[slug]             → Event detail (SSG + ISR)
/blog                      → Blog listing (SSG + ISR)
/blog/[slug]               → Blog post (SSG + ISR)
```

### Backend API Routes (Django DRF)

```
/api/v1/menu/categories/          → Menu categories
/api/v1/menu/items/                → All menu items (filterable)
/api/v1/menu/items/<slug>/         → Single menu item
/api/v1/menu/featured/             → Featured menu items

/api/v1/reservations/              → Create reservation (POST)
/api/v1/reservations/<code>/       → Lookup by confirmation code (GET)
/api/v1/reservations/<id>/         → Update/Cancel reservation (PATCH/DELETE)
/api/v1/reservations/availability/ → Check time slot availability (GET)

/api/v1/events/                    → All active events
/api/v1/events/<slug>/             → Single event
/api/v1/events/<slug>/rsvp/        → RSVP to event (POST)

/api/v1/gallery/                   → All gallery images
/api/v1/gallery/albums/            → Gallery albums
/api/v1/gallery/albums/<slug>/     → Single album with images

/api/v1/testimonials/              → Approved testimonials
/api/v1/testimonials/featured/     → Featured/highlighted testimonials

/api/v1/contact/                   → Submit contact form (POST)
/api/v1/newsletter/subscribe/      → Newsletter signup (POST)
/api/v1/newsletter/unsubscribe/    → Newsletter unsubscribe (POST)

/api/v1/blog/posts/                → Blog posts listing
/api/v1/blog/posts/<slug>/         → Single blog post

/api/v1/site/info/                 → Restaurant info (name, hours, address)

# Admin & Docs
/admin/                            → Django Admin Dashboard
/api/docs/                         → Swagger UI (drf-spectacular)
/api/redoc/                        → ReDoc API documentation
```

### URL Structure (SEO-Friendly)

| Page | URL | Meta Title |
|---|---|---|
| Home | `/` | `RestaurantName — Fine Dining & Unforgettable Flavors` |
| Menu | `/menu` | `Our Menu — RestaurantName` |
| Menu Item | `/menu/truffle-risotto` | `Truffle Risotto — Our Menu — RestaurantName` |
| Reservation | `/reservation` | `Book a Table — RestaurantName` |
| About | `/about` | `Our Story — RestaurantName` |
| Gallery | `/gallery` | `Gallery — RestaurantName` |
| Contact | `/contact` | `Contact Us — RestaurantName` |
| Events | `/events` | `Events & Specials — RestaurantName` |
| Blog | `/blog` | `Blog — RestaurantName` |
| 404 | `/404` | `Page Not Found — RestaurantName` |

---

## 9. Component Architecture

### Shared Components

```
┌──────────────────────────────────────────────────────────────┐
│                     SHARED COMPONENTS                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌───── Layout ─────────┐     ┌───── UI Primitives ───────┐  │
│  │                      │     │                           │  │
│  │  • Navbar (sticky,   │     │  • Button (primary,       │  │
│  │    transparent→solid) │     │    secondary, ghost,      │  │
│  │  • MobileMenu        │     │    icon, loading state)   │  │
│  │    (slide-in drawer)  │     │  • Card (menu, event,     │  │
│  │  • Footer (links,    │     │    testimonial variants)  │  │
│  │    social, newsletter)│     │  • Badge (dietary tags,   │  │
│  │  • Section (title,   │     │    spice, new, popular)   │  │
│  │    subtitle, divider) │     │  • Input, Select, Textarea│  │
│  │  • Container         │     │  • DatePicker, TimePicker │  │
│  │    (max-width wrapper)│     │  • Rating (star display)  │  │
│  │                      │     │  • Modal, Lightbox        │  │
│  └──────────────────────┘     │  • Carousel (auto/manual) │  │
│                               │  • Skeleton (loading)     │  │
│                               │  • Toast (notifications)  │  │
│                               └───────────────────────────┘  │
│                                                              │
│  ┌───── Section Components ───────────────────────────────┐  │
│  │                                                        │  │
│  │  • Hero            • FeaturedMenu    • AboutTeaser     │  │
│  │  • Testimonials    • ReservationCTA  • EventsPreview   │  │
│  │  • Newsletter      • StatsCounter    • ChefSpotlight   │  │
│  │                                                        │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌───── Form Components ─────────────────────────────────┐  │
│  │                                                        │  │
│  │  • ReservationForm (date, time, party, requests)       │  │
│  │  • ContactForm (name, email, subject, message)         │  │
│  │  • NewsletterForm (email, one-click subscribe)         │  │
│  │  • RSVPForm (event registration)                       │  │
│  │                                                        │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

### Server vs. Client Components

| Component | Type | Reason |
|---|---|---|
| `Navbar` | Client | Interactive mobile menu, scroll detection |
| `Footer` | Server | Static content, no interactivity |
| `Hero` | Server | Static content, SSG-optimized images |
| `FeaturedMenu` | Server | Data-fetched from API at build time |
| `MenuGrid` | Client | Interactive filtering and sorting |
| `ReservationForm` | Client | Form state, validation, API calls |
| `ContactForm` | Client | Form state, validation, API calls |
| `Gallery` | Client | Lightbox interaction, masonry layout |
| `Testimonials` | Client | Carousel auto-play, swipe gestures |
| `Section` | Server | Layout wrapper, no interactivity |
| `Card` | Server | Static display component |

---

## 10. Design System

### Color Palette

```css
:root {
  /* ── Primary (Warm Gold — Luxury & Appetite) ── */
  --color-primary-50:   hsl(38, 100%, 97%);
  --color-primary-100:  hsl(38, 95%, 90%);
  --color-primary-200:  hsl(38, 90%, 78%);
  --color-primary-300:  hsl(38, 85%, 65%);
  --color-primary-400:  hsl(38, 80%, 52%);
  --color-primary-500:  hsl(38, 92%, 50%);   /* Main Brand Gold */
  --color-primary-600:  hsl(35, 90%, 42%);
  --color-primary-700:  hsl(32, 85%, 35%);

  /* ── Neutral (Dark Charcoal — Sophistication) ── */
  --color-neutral-50:   hsl(0, 0%, 98%);
  --color-neutral-100:  hsl(0, 0%, 94%);
  --color-neutral-200:  hsl(0, 0%, 86%);
  --color-neutral-300:  hsl(0, 0%, 70%);
  --color-neutral-400:  hsl(0, 0%, 50%);
  --color-neutral-500:  hsl(0, 0%, 35%);
  --color-neutral-600:  hsl(0, 0%, 25%);
  --color-neutral-700:  hsl(0, 0%, 15%);
  --color-neutral-800:  hsl(0, 0%, 10%);
  --color-neutral-900:  hsl(0, 0%, 5%);

  /* ── Accent (Deep Burgundy — Wine & Elegance) ── */
  --color-accent-400:   hsl(348, 65%, 45%);
  --color-accent-500:   hsl(348, 70%, 35%);
  --color-accent-600:   hsl(348, 75%, 28%);

  /* ── Semantic Colors ── */
  --color-success:      hsl(152, 60%, 42%);
  --color-warning:      hsl(38, 92%, 50%);
  --color-error:        hsl(0, 72%, 51%);
  --color-info:         hsl(210, 80%, 52%);

  /* ── Surface Colors ── */
  --surface-primary:    hsl(0, 0%, 100%);
  --surface-secondary:  hsl(30, 20%, 97%);
  --surface-dark:       hsl(0, 0%, 8%);
  --surface-overlay:    hsla(0, 0%, 0%, 0.6);
}
```

### Typography Scale

```css
:root {
  /* ── Font Families ── */
  --font-display:  'Playfair Display', Georgia, serif;       /* Headings */
  --font-body:     'Inter', -apple-system, sans-serif;       /* Body text */
  --font-mono:     'JetBrains Mono', monospace;              /* Code/prices */

  /* ── Font Sizes (Fluid — clamp) ── */
  --text-xs:    clamp(0.694rem, 0.66vw + 0.53rem, 0.8rem);
  --text-sm:    clamp(0.833rem, 0.80vw + 0.63rem, 0.95rem);
  --text-base:  clamp(1rem, 1.00vw + 0.75rem, 1.125rem);
  --text-lg:    clamp(1.2rem, 1.25vw + 0.88rem, 1.35rem);
  --text-xl:    clamp(1.44rem, 1.56vw + 1.05rem, 1.6rem);
  --text-2xl:   clamp(1.728rem, 1.95vw + 1.24rem, 2rem);
  --text-3xl:   clamp(2.074rem, 2.44vw + 1.46rem, 2.5rem);
  --text-4xl:   clamp(2.488rem, 3.05vw + 1.73rem, 3.25rem);
  --text-5xl:   clamp(2.986rem, 3.81vw + 2.03rem, 4rem);

  /* ── Line Heights ── */
  --leading-tight:     1.2;
  --leading-snug:      1.375;
  --leading-normal:    1.6;
  --leading-relaxed:   1.75;

  /* ── Font Weights ── */
  --font-light:        300;
  --font-regular:      400;
  --font-medium:       500;
  --font-semibold:     600;
  --font-bold:         700;
}
```

### Spacing, Radius & Shadows

```css
:root {
  /* ── Spacing (8px Base Grid) ── */
  --space-1:   0.25rem;    /* 4px  */
  --space-2:   0.5rem;     /* 8px  */
  --space-3:   0.75rem;    /* 12px */
  --space-4:   1rem;       /* 16px */
  --space-5:   1.25rem;    /* 20px */
  --space-6:   1.5rem;     /* 24px */
  --space-8:   2rem;       /* 32px */
  --space-10:  2.5rem;     /* 40px */
  --space-12:  3rem;       /* 48px */
  --space-16:  4rem;       /* 64px */
  --space-20:  5rem;       /* 80px */
  --space-24:  6rem;       /* 96px */
  --space-32:  8rem;       /* 128px */

  /* ── Border Radius ── */
  --radius-sm:    0.25rem;
  --radius-md:    0.5rem;
  --radius-lg:    1rem;
  --radius-xl:    1.5rem;
  --radius-full:  9999px;

  /* ── Shadows (Layered for Depth) ── */
  --shadow-sm:    0 1px 2px hsla(0,0%,0%,0.05);
  --shadow-md:    0 4px 6px -1px hsla(0,0%,0%,0.08),
                  0 2px 4px -2px hsla(0,0%,0%,0.06);
  --shadow-lg:    0 10px 15px -3px hsla(0,0%,0%,0.1),
                  0 4px 6px -4px hsla(0,0%,0%,0.08);
  --shadow-xl:    0 20px 25px -5px hsla(0,0%,0%,0.12),
                  0 8px 10px -6px hsla(0,0%,0%,0.08);
  --shadow-glow:  0 0 20px hsla(38, 92%, 50%, 0.3);

  /* ── Transitions ── */
  --transition-fast:    150ms ease;
  --transition-base:    250ms ease;
  --transition-slow:    400ms ease;
  --transition-spring:  500ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### Breakpoints

```css
/* Mobile-first breakpoints (used in CSS Modules & media queries) */
/* sm  → 640px   — small tablets */
/* md  → 768px   — tablets */
/* lg  → 1024px  — small desktops */
/* xl  → 1280px  — desktops */
/* 2xl → 1536px  — large screens */
```

---

## 11. Data Models (Django ORM)

### Core Abstract Models

```python
# apps/core/models.py
from django.db import models
import uuid

class TimeStampedModel(models.Model):
    """Abstract base model with created/updated timestamps."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True
        ordering = ['-created_at']

class PublishableModel(TimeStampedModel):
    """Abstract model for content that can be published/drafted."""
    is_active = models.BooleanField(default=True, db_index=True)
    published_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        abstract = True
```

### Menu Models

```python
# apps/menu/models.py
class Category(TimeStampedModel):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='menu/categories/')
    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['sort_order']

class MenuItem(PublishableModel):
    SPICE_CHOICES = [(i, str(i)) for i in range(6)]  # 0-5

    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='items')
    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    price = models.DecimalField(max_digits=8, decimal_places=2)
    image = models.ImageField(upload_to='menu/items/')
    tags = models.JSONField(default=list)  # ["vegetarian", "gluten-free"]
    spice_level = models.PositiveSmallIntegerField(choices=SPICE_CHOICES, default=0)
    calories = models.PositiveIntegerField(null=True, blank=True)
    prep_time = models.CharField(max_length=50, blank=True)
    is_featured = models.BooleanField(default=False, db_index=True)
    is_available = models.BooleanField(default=True)

    class Meta:
        ordering = ['category__sort_order', 'name']
```

### Reservation Model

```python
# apps/reservations/models.py
class Reservation(TimeStampedModel):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
        ('completed', 'Completed'),
        ('no_show', 'No Show'),
    ]
    SEATING_CHOICES = [
        ('indoor', 'Indoor'),
        ('outdoor', 'Outdoor'),
        ('bar', 'Bar'),
        ('private', 'Private Room'),
        ('no_preference', 'No Preference'),
    ]

    confirmation_code = models.CharField(max_length=20, unique=True, db_index=True)
    customer_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    date = models.DateField(db_index=True)
    time = models.TimeField()
    party_size = models.PositiveSmallIntegerField()
    seating_preference = models.CharField(max_length=20, choices=SEATING_CHOICES, default='no_preference')
    special_requests = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    reminder_sent = models.BooleanField(default=False)

    class Meta:
        ordering = ['-date', '-time']
        indexes = [
            models.Index(fields=['date', 'time']),
            models.Index(fields=['status', 'date']),
        ]
```

### Event Model

```python
# apps/events/models.py
class Event(PublishableModel):
    CATEGORY_CHOICES = [
        ('dining', 'Dining Experience'),
        ('wine', 'Wine Tasting'),
        ('cooking', 'Cooking Class'),
        ('music', 'Live Music'),
        ('holiday', 'Holiday Special'),
        ('private', 'Private Event'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    short_description = models.CharField(max_length=300)
    image = models.ImageField(upload_to='events/')
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    price = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    capacity = models.PositiveIntegerField()
    registered_count = models.PositiveIntegerField(default=0)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)

    @property
    def is_sold_out(self):
        return self.registered_count >= self.capacity

    @property
    def spots_remaining(self):
        return max(0, self.capacity - self.registered_count)
```

### Gallery Model

```python
# apps/gallery/models.py
class Album(PublishableModel):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    cover_image = models.ImageField(upload_to='gallery/covers/')
    sort_order = models.PositiveIntegerField(default=0)

class GalleryImage(TimeStampedModel):
    album = models.ForeignKey(Album, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='gallery/photos/')
    caption = models.CharField(max_length=300, blank=True)
    alt_text = models.CharField(max_length=300)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order']
```

### Testimonial Model

```python
# apps/testimonials/models.py
class Testimonial(PublishableModel):
    SOURCE_CHOICES = [
        ('google', 'Google'),
        ('yelp', 'Yelp'),
        ('tripadvisor', 'TripAdvisor'),
        ('website', 'Website'),
        ('other', 'Other'),
    ]

    customer_name = models.CharField(max_length=100)
    avatar = models.ImageField(upload_to='testimonials/', null=True, blank=True)
    rating = models.PositiveSmallIntegerField()  # 1-5
    text = models.TextField()
    source = models.CharField(max_length=20, choices=SOURCE_CHOICES, default='website')
    is_featured = models.BooleanField(default=False, db_index=True)
```

### Contact & Newsletter Models

```python
# apps/contact/models.py
class ContactMessage(TimeStampedModel):
    name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=300)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    replied_at = models.DateTimeField(null=True, blank=True)

class NewsletterSubscriber(TimeStampedModel):
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    unsubscribed_at = models.DateTimeField(null=True, blank=True)
```

### Entity Relationship Diagram

```
┌──────────────┐
│   Category   │
│──────────────│
│ name         │
│ slug         │       ┌──────────────┐
│ sort_order   │       │  MenuItem    │
│ is_active    │──1:N─▶│──────────────│
└──────────────┘       │ name, slug   │
                       │ description  │
                       │ price        │
                       │ tags (JSON)  │
                       │ is_featured  │
                       │ is_available │
                       └──────────────┘

┌──────────────┐       ┌──────────────┐
│    Album     │       │ GalleryImage │
│──────────────│       │──────────────│
│ title, slug  │──1:N─▶│ image        │
│ cover_image  │       │ caption      │
│ description  │       │ alt_text     │
└──────────────┘       └──────────────┘

┌──────────────┐    ┌───────────────┐    ┌──────────────────────┐
│ Reservation  │    │    Event      │    │    Testimonial       │
│──────────────│    │───────────────│    │──────────────────────│
│ conf_code    │    │ title, slug   │    │ customer_name        │
│ name, email  │    │ date, time    │    │ rating (1-5)         │
│ date, time   │    │ price         │    │ text                 │
│ party_size   │    │ capacity      │    │ source               │
│ status       │    │ category      │    │ is_featured          │
└──────────────┘    └───────────────┘    └──────────────────────┘

┌──────────────────┐    ┌────────────────────────┐
│ ContactMessage   │    │ NewsletterSubscriber   │
│──────────────────│    │────────────────────────│
│ name, email      │    │ email (unique)         │
│ subject, message │    │ is_active              │
│ is_read          │    │ subscribed_at          │
└──────────────────┘    └────────────────────────┘
```

---

## 12. API Design (Django REST Framework)

### API Response Format (Standardized)

```json
// Success Response
{
  "status": "success",
  "data": { ... },
  "meta": {
    "total_count": 24,
    "page": 1,
    "page_size": 12,
    "total_pages": 2
  }
}

// Error Response
{
  "status": "error",
  "message": "Validation failed",
  "errors": {
    "email": ["Enter a valid email address."],
    "date": ["Reservation date must be in the future."]
  },
  "code": "VALIDATION_ERROR"
}
```

### API Endpoints — Full Specification

#### Menu API

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/v1/menu/categories/` | List all active categories | Public |
| `GET` | `/api/v1/menu/items/` | List menu items (filterable) | Public |
| `GET` | `/api/v1/menu/items/<slug>/` | Get single menu item | Public |
| `GET` | `/api/v1/menu/featured/` | Get featured items | Public |

**Query Parameters for `/api/v1/menu/items/`:**
```
?category=main-course       # Filter by category slug
?tags=vegetarian,gluten-free # Filter by tags
?is_available=true           # Filter by availability
?search=truffle              # Full-text search
?ordering=price,-name        # Sort by fields
?page=1&page_size=12         # Pagination
```

#### Reservation API

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/v1/reservations/` | Create reservation | Public |
| `GET` | `/api/v1/reservations/<code>/` | Lookup by confirmation code | Public |
| `PATCH` | `/api/v1/reservations/<id>/` | Modify reservation | Token |
| `DELETE` | `/api/v1/reservations/<id>/` | Cancel reservation | Token |
| `GET` | `/api/v1/reservations/availability/` | Check available slots | Public |

**POST `/api/v1/reservations/` — Request Body:**
```json
{
  "customer_name": "John Doe",
  "email": "john@example.com",
  "phone": "+1-555-0123",
  "date": "2026-04-20",
  "time": "19:30",
  "party_size": 4,
  "seating_preference": "outdoor",
  "special_requests": "Anniversary dinner"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "id": "a1b2c3d4-...",
    "confirmation_code": "RES-2026-0420-A4F2",
    "customer_name": "John Doe",
    "date": "2026-04-20",
    "time": "19:30",
    "party_size": 4,
    "status": "confirmed"
  },
  "message": "Reservation confirmed! A confirmation email has been sent."
}
```

#### Events API

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/v1/events/` | List active events | Public |
| `GET` | `/api/v1/events/<slug>/` | Get single event | Public |
| `POST` | `/api/v1/events/<slug>/rsvp/` | RSVP for event | Public |

#### Gallery API

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/v1/gallery/` | List all gallery images | Public |
| `GET` | `/api/v1/gallery/albums/` | List albums | Public |
| `GET` | `/api/v1/gallery/albums/<slug>/` | Get album with images | Public |

#### Testimonials API

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/v1/testimonials/` | List approved testimonials | Public |
| `GET` | `/api/v1/testimonials/featured/` | Get featured testimonials | Public |

#### Contact & Newsletter API

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/v1/contact/` | Submit contact form | Public (rate-limited) |
| `POST` | `/api/v1/newsletter/subscribe/` | Subscribe to newsletter | Public |
| `POST` | `/api/v1/newsletter/unsubscribe/` | Unsubscribe | Public |

### Serializer Example

```python
# apps/menu/serializers.py
from rest_framework import serializers
from .models import Category, MenuItem

class MenuItemListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list views."""
    category_name = serializers.CharField(source='category.name', read_only=True)

    class Meta:
        model = MenuItem
        fields = [
            'id', 'name', 'slug', 'description', 'price',
            'image', 'category_name', 'tags', 'spice_level',
            'is_featured', 'is_available',
        ]

class MenuItemDetailSerializer(serializers.ModelSerializer):
    """Full serializer for detail views."""
    category = CategorySerializer(read_only=True)

    class Meta:
        model = MenuItem
        fields = '__all__'
```

### ViewSet Example

```python
# apps/menu/views.py
from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import MenuItem
from .serializers import MenuItemListSerializer, MenuItemDetailSerializer
from .filters import MenuItemFilter

class MenuItemViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for browsing menu items.
    Supports filtering by category, tags, availability, and full-text search.
    """
    queryset = MenuItem.objects.filter(is_active=True).select_related('category')
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = MenuItemFilter
    search_fields = ['name', 'description']
    ordering_fields = ['price', 'name', 'created_at']
    ordering = ['category__sort_order', 'name']

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return MenuItemDetailSerializer
        return MenuItemListSerializer
```

---

## 13. Authentication & Authorization

### Strategy

| Context | Method | Details |
|---|---|---|
| **Public API** (menu, gallery, testimonials) | None | Freely accessible, rate-limited |
| **Form Submissions** (reservation, contact) | None + CSRF | Public with rate limiting + honeypot |
| **Reservation Lookup** | Confirmation Code | No auth, but code acts as a secret token |
| **Django Admin** | Session Auth | Staff users only (`is_staff=True`) |
| **Admin API** (CRUD operations) | JWT (SimpleJWT) | Protected endpoints for future admin SPA |

### JWT Configuration (for admin API)

```python
# config/settings/base.py
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=30),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
}
```

---

## 14. Performance Strategy

### Frontend (Next.js)

| Technique | Implementation |
|---|---|
| **Server Components** | Default to server components, minimize client JS bundle |
| **Image Optimization** | `next/image` — auto WebP/AVIF, responsive `srcSet`, lazy loading |
| **Font Optimization** | `next/font` — self-hosted, zero layout shift, preloaded |
| **Static Generation** | SSG + ISR for menu, gallery, events — pre-rendered HTML |
| **Route Prefetching** | Next.js `<Link>` auto-prefetch on viewport entry |
| **Code Splitting** | Automatic per-route + dynamic `import()` for heavy components |
| **CSS Modules** | Scoped CSS, tree-shaken, no unused styles in bundle |
| **Streaming SSR** | React Suspense boundaries for progressive rendering |

### Backend (Django)

| Technique | Implementation |
|---|---|
| **Database Optimization** | `select_related()`, `prefetch_related()`, proper indexing |
| **Redis Caching** | Cache menu items (60s TTL), testimonials (5min), site info (1h) |
| **API Pagination** | `PageNumberPagination` with configurable page size |
| **Query Optimization** | Django Debug Toolbar in dev, `EXPLAIN ANALYZE` for slow queries |
| **Connection Pooling** | `django-db-connection-pool` or pgBouncer |
| **Async Tasks** | Celery for email, image processing — non-blocking responses |
| **Compression** | GZip/Brotli middleware |
| **Gunicorn Workers** | Multi-worker WSGI server with `gevent` |

### Performance Budget

| Metric | Target |
|---|---|
| **First Contentful Paint (FCP)** | < 1.2s |
| **Largest Contentful Paint (LCP)** | < 2.5s |
| **Cumulative Layout Shift (CLS)** | < 0.1 |
| **Interaction to Next Paint (INP)** | < 200ms |
| **Total Page Weight** | < 1.2 MB (initial load) |
| **JavaScript Bundle** | < 80 KB (gzipped, first load) |
| **API Response (p95)** | < 200ms |
| **Time to First Byte (TTFB)** | < 400ms |

---

## 15. SEO Strategy

### Next.js SEO Advantages

- **Server-Side Rendering** — Fully rendered HTML for crawlers
- **Static Generation** — Pre-built HTML pages with ISR
- **`next/head` Metadata API** — Dynamic meta tags per route
- **Sitemap Generation** — `next-sitemap` package for auto `sitemap.xml`
- **Structured Data** — JSON-LD embedded in server components

### On-Page SEO

- **Semantic HTML5** — `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`
- **Unique `<title>` and `<meta description>`** per page via `generateMetadata()`
- **Open Graph / Twitter Card** meta tags for social sharing
- **Canonical URLs** to prevent duplicate content
- **`next/image` alt text** on all images

### Structured Data (JSON-LD via Next.js)

```tsx
// src/app/layout.tsx
export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Restaurant Name',
    image: 'https://example.com/og-image.jpg',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Main Street',
      addressLocality: 'City',
      addressRegion: 'State',
      postalCode: '12345',
    },
    telephone: '+1-555-0123',
    servesCuisine: ['Italian', 'Mediterranean'],
    priceRange: '$$',
    openingHours: ['Mo-Sa 11:00-23:00', 'Su 12:00-22:00'],
    acceptsReservations: 'True',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.7',
      reviewCount: '328',
    },
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
```

### Technical SEO

- **`sitemap.xml`** — Auto-generated via `next-sitemap`
- **`robots.txt`** — Configured in `public/robots.txt`
- **Dynamic OG Images** — `next/og` for auto-generated social preview images
- **301 Redirects** — Configured in `next.config.ts`
- **HTTPS** — Enforced via hosting platform
- **Mobile-First Indexing** — Responsive CSS design

---

## 16. Accessibility Standards

### WCAG 2.1 AA Compliance

| Requirement | Implementation |
|---|---|
| **Keyboard Navigation** | All interactive elements focusable, visible focus indicators |
| **Screen Readers** | ARIA labels, roles, and landmarks on all sections |
| **Color Contrast** | Minimum 4.5:1 for normal text, 3:1 for large text |
| **Alt Text** | Descriptive alt text on all `next/image` components |
| **Form Labels** | Explicit `<label>` elements linked to inputs |
| **Error Messages** | Clear, descriptive error messages with `aria-live` regions |
| **Skip Navigation** | "Skip to main content" link for keyboard users |
| **Reduced Motion** | `prefers-reduced-motion` respected (Framer Motion + CSS) |
| **Focus Trap** | Modal and lightbox properly trap focus |
| **Text Scaling** | UI functional at 200% browser zoom |
| **Semantic HTML** | Proper heading hierarchy (`h1` → `h6`) |

---

## 17. Security Considerations

### Frontend Security (Next.js)

| Threat | Mitigation |
|---|---|
| **XSS** | React auto-escapes JSX; avoid `dangerouslySetInnerHTML` |
| **CSRF** | Next.js Server Actions include CSRF protection |
| **Sensitive Data** | Environment variables via `.env.local` (not exposed to client) |
| **Content Security Policy** | CSP headers via `next.config.ts` |
| **Input Validation** | Zod schemas validate all form inputs client-side |

### Backend Security (Django)

| Threat | Mitigation |
|---|---|
| **SQL Injection** | Django ORM uses parameterized queries by default |
| **XSS** | Django auto-escapes templates; DRF serializers sanitize output |
| **CSRF** | Django CSRF middleware (for session auth) |
| **CORS** | `django-cors-headers` with strict origin whitelist |
| **Rate Limiting** | `django-ratelimit` on form submission endpoints |
| **Authentication** | JWT with short expiry + refresh token rotation |
| **File Upload** | Validate MIME type, file size limits, store outside webroot |
| **HTTPS** | `SECURE_SSL_REDIRECT`, `HSTS` headers |
| **Secrets Management** | `django-environ` for environment variables |
| **Dependency Audit** | `pip-audit` + `npm audit` in CI pipeline |
| **Admin Security** | Change admin URL, enforce 2FA, IP whitelist |

### Security Headers (Django)

```python
# config/settings/production.py
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_SSL_REDIRECT = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
X_FRAME_OPTIONS = 'DENY'
```

---

## 18. Deployment & Infrastructure

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRODUCTION                               │
│                                                                 │
│  ┌──────────────────┐         ┌─────────────────────────────┐   │
│  │  Vercel           │         │  DigitalOcean / AWS / Render│   │
│  │  ──────           │  API    │  ──────────────────────────  │   │
│  │  Next.js Frontend │ ◀──────▶│  Django Backend             │   │
│  │  (Edge CDN)       │  calls  │  (Docker + Gunicorn)        │   │
│  │                   │         │         │                    │   │
│  │  • SSR/SSG Pages  │         │  ┌──────▼──────┐            │   │
│  │  • Static Assets  │         │  │ PostgreSQL  │            │   │
│  │  • Image CDN      │         │  │ (Managed)   │            │   │
│  └──────────────────┘         │  └─────────────┘            │   │
│                               │         │                    │   │
│                               │  ┌──────▼──────┐            │   │
│                               │  │   Redis     │            │   │
│                               │  │   (Cache)   │            │   │
│                               │  └─────────────┘            │   │
│                               │         │                    │   │
│                               │  ┌──────▼──────┐            │   │
│                               │  │ Celery      │            │   │
│                               │  │ Workers     │            │   │
│                               │  └─────────────┘            │   │
│                               └─────────────────────────────┘   │
│                                                                 │
│                         ┌──────────────┐                        │
│                         │  Cloudinary  │                        │
│                         │  / AWS S3    │                        │
│                         │  (Media)     │                        │
│                         └──────────────┘                        │
└─────────────────────────────────────────────────────────────────┘
```

### CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  # ── Backend Tests ──
  backend:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_DB: restaurant_test
          POSTGRES_PASSWORD: test
      redis:
        image: redis:7
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - run: pip install -r backend/requirements/test.txt
      - run: cd backend && pytest --cov --cov-report=xml
      - run: cd backend && ruff check .
      - run: cd backend && black --check .

  # ── Frontend Tests ──
  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: cd frontend && npm ci
      - run: cd frontend && npm run lint
      - run: cd frontend && npm run type-check
      - run: cd frontend && npm run test
      - run: cd frontend && npm run build

  # ── Deploy (on merge to main) ──
  deploy-frontend:
    needs: [backend, frontend]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'

  deploy-backend:
    needs: [backend, frontend]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - run: echo "Deploy Django to DigitalOcean/Render/AWS"
      # Docker build + push + deploy steps
```

### Docker Setup (Development)

```yaml
# docker-compose.yml
version: '3.9'

services:
  backend:
    build:
      context: ./backend
      dockerfile: docker/Dockerfile.dev
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/app
    env_file: ./backend/.env
    depends_on:
      - db
      - redis
    command: python manage.py runserver 0.0.0.0:8000

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    env_file: ./frontend/.env.local
    depends_on:
      - backend

  db:
    image: postgres:16
    environment:
      POSTGRES_DB: restaurant_db
      POSTGRES_USER: restaurant_user
      POSTGRES_PASSWORD: restaurant_pass
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  celery:
    build:
      context: ./backend
      dockerfile: docker/Dockerfile.dev
    command: celery -A config worker -l info
    volumes:
      - ./backend:/app
    env_file: ./backend/.env
    depends_on:
      - backend
      - redis

volumes:
  postgres_data:
```

### Environment Variables

```bash
# backend/.env
DJANGO_SETTINGS_MODULE=config.settings.development
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_URL=postgres://restaurant_user:restaurant_pass@db:5432/restaurant_db
REDIS_URL=redis://redis:6379/0
CORS_ALLOWED_ORIGINS=http://localhost:3000
SENDGRID_API_KEY=your-sendgrid-key
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_STORAGE_BUCKET_NAME=restaurant-media

# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your-maps-key
```

---

## 19. Development Workflow

### Git Branching Strategy

```
main (production)
  └── develop (staging)
        ├── feature/frontend-hero-section
        ├── feature/backend-menu-api
        ├── feature/frontend-reservation-form
        ├── feature/backend-reservation-api
        ├── fix/mobile-nav-z-index
        └── chore/optimize-images
```

### Commit Convention (Conventional Commits)

```
feat(frontend): add hero section with parallax effect
feat(backend): implement menu API with filtering
fix(frontend): resolve mobile hamburger z-index issue
fix(backend): handle timezone in reservation availability
style(frontend): adjust gradient opacity for readability
perf(backend): add Redis caching to menu API
docs(arch): update architecture document for Next.js + Django
test(backend): add reservation model unit tests
chore(docker): update PostgreSQL to 16.2
```

### Code Review Checklist

**Frontend:**
- [ ] TypeScript — no `any` types, proper interfaces
- [ ] Server vs Client components correctly separated
- [ ] CSS Modules — no inline styles or magic numbers
- [ ] Images use `next/image` with proper `alt` and dimensions
- [ ] Forms validated with Zod schemas
- [ ] Responsive at all breakpoints
- [ ] Keyboard accessible
- [ ] Lighthouse score ≥ 90

**Backend:**
- [ ] Models have proper indexes and constraints
- [ ] Serializers validate all input
- [ ] Views use `select_related` / `prefetch_related`
- [ ] Rate limiting on public POST endpoints
- [ ] Tests cover happy path + edge cases
- [ ] No N+1 queries (check Django Debug Toolbar)
- [ ] Sensitive data in environment variables

---

## 20. Testing Strategy

### Backend Testing (Django)

| Type | Tool | Scope |
|---|---|---|
| **Unit Tests** | pytest + pytest-django | Models, serializers, utils |
| **API Tests** | DRF APITestCase | Endpoint contracts, status codes, response format |
| **Integration Tests** | pytest + PostgreSQL | Full request → DB → response cycle |
| **Coverage** | pytest-cov | Minimum 80% coverage target |

**Example Test:**

```python
# apps/menu/tests/test_views.py
import pytest
from rest_framework.test import APIClient
from apps.menu.models import Category, MenuItem

@pytest.mark.django_db
class TestMenuItemAPI:
    def setup_method(self):
        self.client = APIClient()
        self.category = Category.objects.create(name='Main Course', slug='main-course')
        self.item = MenuItem.objects.create(
            category=self.category,
            name='Truffle Risotto',
            slug='truffle-risotto',
            description='Creamy arborio rice...',
            price=28.99,
            is_active=True,
        )

    def test_list_menu_items(self):
        response = self.client.get('/api/v1/menu/items/')
        assert response.status_code == 200
        assert response.data['status'] == 'success'
        assert len(response.data['data']) == 1

    def test_filter_by_category(self):
        response = self.client.get('/api/v1/menu/items/?category=main-course')
        assert response.status_code == 200
        assert all(item['category_name'] == 'Main Course' for item in response.data['data'])

    def test_inactive_items_hidden(self):
        self.item.is_active = False
        self.item.save()
        response = self.client.get('/api/v1/menu/items/')
        assert len(response.data['data']) == 0
```

### Frontend Testing (Next.js)

| Type | Tool | Scope |
|---|---|---|
| **Unit Tests** | Vitest + React Testing Library | Components, hooks, utils |
| **Integration Tests** | Vitest + MSW | Component with mocked API calls |
| **E2E Tests** | Playwright | Full user flows across pages |
| **Visual Regression** | Playwright screenshots | UI consistency across changes |
| **Accessibility** | axe-core + Lighthouse CI | WCAG 2.1 AA automated checks |
| **Type Checking** | `tsc --noEmit` | TypeScript type verification |

### E2E Test Example (Playwright)

```typescript
// tests/e2e/reservation.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Reservation Flow', () => {
  test('should book a table successfully', async ({ page }) => {
    await page.goto('/reservation');

    // Fill out reservation form
    await page.fill('#customer-name', 'John Doe');
    await page.fill('#email', 'john@example.com');
    await page.fill('#phone', '+1-555-0123');
    await page.fill('#date', '2026-04-20');
    await page.selectOption('#time', '19:30');
    await page.selectOption('#party-size', '4');

    // Submit
    await page.click('#submit-reservation');

    // Verify confirmation
    await expect(page.locator('#confirmation-modal')).toBeVisible();
    await expect(page.locator('#confirmation-code')).toContainText('RES-');
  });
});
```

---

## 21. Phase-wise Implementation Roadmap

### Phase 1 — Project Setup & Design System (Week 1)

| Task | Owner | Deliverable |
|---|---|---|
| Initialize Next.js project with TypeScript | Frontend | Scaffolded Next.js app |
| Initialize Django project with DRF | Backend | Scaffolded Django project |
| Docker Compose setup | DevOps | `docker-compose.yml` for local dev |
| Design system (CSS custom properties) | Frontend | `variables.css`, `reset.css`, `base.css` |
| Shared layout (Navbar, Footer) | Frontend | Layout components |
| Core Django app (abstract models, pagination, exceptions) | Backend | `apps/core/` |
| CI pipeline (GitHub Actions) | DevOps | Lint + test on every PR |

### Phase 2 — Menu & Core Pages (Weeks 2–3)

| Task | Owner | Deliverable |
|---|---|---|
| Menu models + admin + API | Backend | Menu CRUD API |
| Home page (hero, featured, testimonials, CTA) | Frontend | Home page connected to API |
| Menu page (category filter, cards, dietary tags) | Frontend | Menu page with ISR |
| About page (brand story, chef profiles) | Frontend | About page |
| Testimonials model + admin + API | Backend | Testimonials API |
| Contact page (form, map, hours) | Frontend | Contact page |
| Contact form model + API + email | Backend | Contact submission flow |

### Phase 3 — Reservation & Gallery (Weeks 4–5)

| Task | Owner | Deliverable |
|---|---|---|
| Reservation model + service logic + API | Backend | Reservation system API |
| Availability check endpoint | Backend | Time slot availability |
| Reservation page (form, validation, confirmation) | Frontend | Reservation booking flow |
| Celery email tasks (confirmation, reminder) | Backend | Async email sending |
| Gallery models + admin + API | Backend | Gallery API |
| Gallery page (masonry, lightbox, albums) | Frontend | Gallery page |

### Phase 4 — Events, Blog & Polish (Weeks 6–7)

| Task | Owner | Deliverable |
|---|---|---|
| Events model + admin + API | Backend | Events API |
| Events page (listing, detail, RSVP) | Frontend | Events pages |
| Blog model + admin + API | Backend | Blog API |
| Blog page (listing, detail) | Frontend | Blog pages |
| Scroll animations (Framer Motion) | Frontend | Micro-interactions |
| Newsletter subscription | Full-stack | Newsletter flow |
| 404 page | Frontend | Custom error page |

### Phase 5 — Testing, SEO & Launch (Weeks 8–9)

| Task | Owner | Deliverable |
|---|---|---|
| Backend tests (unit + API) | Backend | 80%+ coverage |
| Frontend tests (unit + E2E) | Frontend | Playwright E2E suite |
| Performance optimization | Full-stack | Lighthouse ≥ 90 |
| SEO audit (structured data, sitemap, meta) | Frontend | SEO-ready |
| Accessibility audit | Frontend | WCAG 2.1 AA |
| Cross-browser testing | QA | Chrome, Firefox, Safari, Edge |
| Production deployment | DevOps | Live website |
| Monitoring (Sentry, analytics) | DevOps | Error tracking + analytics |

### Phase 6 — Future Enhancements (Post-Launch)

| Feature | Priority | Description |
|---|---|---|
| **Online Ordering** | P2 | Cart, checkout, payment (Stripe) |
| **Loyalty Program** | P3 | Points system for repeat customers |
| **Multi-language** | P3 | i18n support (next-intl) |
| **Dark Mode** | P3 | Theme toggle with `prefers-color-scheme` |
| **CMS Integration** | P3 | Headless CMS for non-technical content editing |
| **PWA** | P3 | Installable app with offline menu viewing |
| **Real-time Updates** | P3 | WebSocket for live reservation status (Django Channels) |

---

## 22. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Frontend-Backend API contract mismatch** | High | High | OpenAPI spec (drf-spectacular) as single source of truth |
| **Image-heavy pages cause slow load** | High | High | `next/image` optimization, Cloudinary CDN, lazy loading |
| **CORS configuration issues** | Medium | Medium | Centralized CORS config, test in staging |
| **Django admin not meeting staff needs** | Medium | Medium | Customize with Jazzmin, user training |
| **Mobile UX compromise** | Medium | High | Mobile-first CSS, continuous device testing |
| **Reservation system downtime** | Low | High | Fallback to phone/email, graceful error handling |
| **SEO ranking delay** | Medium | Medium | SSG/ISR, structured data, Google Business Profile |
| **Database migration conflicts** | Medium | Medium | Squash migrations before merge, review in PR |
| **Third-party service outages** | Low | Medium | Circuit breaker pattern, fallback strategies |
| **Scope creep** | High | Medium | Strict phase-wise delivery, MVP-first approach |

---

## Appendix

### Useful Resources

- [Next.js Documentation](https://nextjs.org/docs) — App Router, Server Components
- [Django REST Framework](https://www.django-rest-framework.org/) — API development
- [Django Documentation](https://docs.djangoproject.com/) — Models, Admin, ORM
- [MDN Web Docs](https://developer.mozilla.org/) — HTML, CSS, JS reference
- [web.dev](https://web.dev/) — Performance & best practices
- [Schema.org](https://schema.org/) — Structured data reference
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) — Accessibility checklist
- [Google Fonts](https://fonts.google.com/) — Typography selection
- [drf-spectacular](https://drf-spectacular.readthedocs.io/) — OpenAPI schema generation
- [Conventional Commits](https://www.conventionalcommits.org/) — Commit message standard

---

> **Next Step:** Review this architecture document and provide approval. Once approved, implementation begins with **Phase 1** — Next.js + Django project scaffolding, Docker setup, and design system creation.
