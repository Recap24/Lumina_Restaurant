"""
Development settings — DEBUG=True, SQLite, console email.
"""
from .base import *  # noqa

DEBUG = True

SECRET_KEY = 'django-insecure-dev-secret-key-not-for-production-use'

ALLOWED_HOSTS = ['localhost', '127.0.0.1', '0.0.0.0']

# ── Database: SQLite for easy local dev ──────────────────────────────────────
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# ── CORS: Allow all origins in dev ───────────────────────────────────────────
CORS_ALLOW_ALL_ORIGINS = True

# ── Email: Print to console ───────────────────────────────────────────────────
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'

# ── Cache: In-memory (no Redis required for dev) ─────────────────────────────
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
    }
}

# ── REST Framework: add BrowsableAPIRenderer in dev ──────────────────────────
REST_FRAMEWORK = {
    **__import__('config.settings.base', fromlist=['REST_FRAMEWORK']).REST_FRAMEWORK,
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
        'rest_framework.renderers.BrowsableAPIRenderer',
    ],
    # Relax throttle in development
    'DEFAULT_THROTTLE_CLASSES': [],
}

# ── Installed apps: add debug toolbar in dev ─────────────────────────────────
INSTALLED_APPS = INSTALLED_APPS  # noqa — already imported via *
