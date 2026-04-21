from django.urls import path
from .views import TestimonialListView, FeaturedTestimonialListView

urlpatterns = [
    path('', TestimonialListView.as_view(), name='testimonial-list'),
    path('featured/', FeaturedTestimonialListView.as_view(), name='testimonial-featured'),
]
