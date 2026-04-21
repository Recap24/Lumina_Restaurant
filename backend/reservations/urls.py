from django.urls import path
from .views import (
    ReservationCreateView,
    ReservationLookupView,
    ReservationDetailView,
    AvailabilityView,
)

urlpatterns = [
    path('', ReservationCreateView.as_view(), name='reservation-create'),
    path('availability/', AvailabilityView.as_view(), name='reservation-availability'),
    path('<str:code>/', ReservationLookupView.as_view(), name='reservation-lookup'),
    path('<uuid:pk>/manage/', ReservationDetailView.as_view(), name='reservation-manage'),
]
