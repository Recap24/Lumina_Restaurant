# Lumina Restaurant — Django Backend

REST API backend for the Lumina Restaurant website, built with Django 6.0.4 + Django REST Framework.

## Quick Start (Local Dev — SQLite, no Docker)

```bash
# 1. Create & activate virtualenv
python -m venv .venv && source .venv/bin/activate

# 2. Install dependencies
pip install -r requirements/development.txt

# 3. Set environment
export DJANGO_SETTINGS_MODULE=config.settings.development

# 4. Migrate & seed
python manage.py migrate
python manage.py seed_data

# 5. Create admin user
python manage.py createsuperuser

# 6. Run server
python manage.py runserver
```

API available at: `http://localhost:8000/api/v1/`  
Admin panel: `http://localhost:8000/admin/`  
Swagger docs: `http://localhost:8000/api/docs/`  
ReDoc docs: `http://localhost:8000/api/redoc/`

## Docker (Full Stack with PostgreSQL + Redis)

```bash
cp .env.example .env   # Edit values as needed
docker-compose up --build
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/menu/categories/` | List menu categories |
| GET | `/api/v1/menu/items/` | List menu items (filterable) |
| GET | `/api/v1/menu/items/<slug>/` | Get single menu item |
| GET | `/api/v1/menu/items/featured/` | Get featured items |
| POST | `/api/v1/reservations/` | Create reservation |
| GET | `/api/v1/reservations/availability/` | Check availability |
| GET | `/api/v1/reservations/<code>/` | Lookup by confirmation code |
| PATCH | `/api/v1/reservations/<id>/manage/` | Update reservation |
| DELETE | `/api/v1/reservations/<id>/manage/` | Cancel reservation |
| GET | `/api/v1/events/` | List upcoming events |
| GET | `/api/v1/events/<slug>/` | Get event detail |
| POST | `/api/v1/events/<slug>/rsvp/` | RSVP for event |
| GET | `/api/v1/gallery/` | All gallery images |
| GET | `/api/v1/gallery/albums/` | List albums |
| GET | `/api/v1/gallery/albums/<slug>/` | Album with images |
| GET | `/api/v1/testimonials/` | All testimonials |
| GET | `/api/v1/testimonials/featured/` | Featured testimonials |
| POST | `/api/v1/contact/` | Submit contact form |
| POST | `/api/v1/newsletter/subscribe/` | Newsletter signup |
| POST | `/api/v1/newsletter/unsubscribe/` | Newsletter unsubscribe |
| GET | `/api/v1/blog/posts/` | Blog posts |
| GET | `/api/v1/blog/posts/<slug>/` | Blog post detail |

## Menu Filtering

```
GET /api/v1/menu/items/?category=main-course
GET /api/v1/menu/items/?is_vegetarian=true
GET /api/v1/menu/items/?is_vegan=true&is_gluten_free=true
GET /api/v1/menu/items/?search=truffle
GET /api/v1/menu/items/?ordering=price
GET /api/v1/menu/items/?is_featured=true
```

## Reservation Availability

```
GET /api/v1/reservations/availability/?date=2026-05-10&party_size=4
```

## Settings

| Module | Usage |
|--------|-------|
| `config.settings.development` | Local dev — SQLite, console email, relaxed throttling |
| `config.settings.production` | Production — PostgreSQL, Redis, security headers |

## Architecture

See `ARCHITECTURE.md` in the project root for full design documentation.
