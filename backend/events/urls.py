from django.urls import path
from .views import EventListView, EventDetailView, EventRsvpView

urlpatterns = [
    path('', EventListView.as_view(), name='event-list'),
    path('<slug:slug>/', EventDetailView.as_view(), name='event-detail'),
    path('<slug:slug>/rsvp/', EventRsvpView.as_view(), name='event-rsvp'),
]
