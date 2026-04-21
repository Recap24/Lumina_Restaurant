"""
Root URL configuration for Lumina Restaurant.
API routes mirror the spec in ARCHITECTURE.md §8.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/menu/', include('menu.urls')),
    path('api/v1/reservations/', include('reservations.urls')),
    path('api/v1/events/', include('events.urls')),
    path('api/v1/gallery/', include('gallery.urls')),
    path('api/v1/testimonials/', include('testimonials.urls')),
    path('api/v1/contact/', include('contact.urls')),
    path('api/v1/blog/', include('blog.urls')),
    path('api/v1/auth/token/', include('core.auth_urls')),
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    path('api/redoc/', SpectacularRedocView.as_view(url_name='schema'), name='redoc'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# Newsletter endpoints at top-level path per architecture spec §8
from contact.views import NewsletterSubscribeView, NewsletterUnsubscribeView
urlpatterns += [
    path('api/v1/newsletter/subscribe/', NewsletterSubscribeView.as_view(), name='newsletter-subscribe-top'),
    path('api/v1/newsletter/unsubscribe/', NewsletterUnsubscribeView.as_view(), name='newsletter-unsubscribe-top'),
]
