from django.urls import path
from .views import ContactSubmitView, NewsletterSubscribeView, NewsletterUnsubscribeView

urlpatterns = [
    path('', ContactSubmitView.as_view(), name='contact-submit'),
    path('newsletter/subscribe/', NewsletterSubscribeView.as_view(), name='newsletter-subscribe'),
    path('newsletter/unsubscribe/', NewsletterUnsubscribeView.as_view(), name='newsletter-unsubscribe'),
]
