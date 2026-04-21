from django.urls import path
from .views import GalleryImageListView, AlbumListView, AlbumDetailView

urlpatterns = [
    path('', GalleryImageListView.as_view(), name='gallery-images'),
    path('albums/', AlbumListView.as_view(), name='album-list'),
    path('albums/<slug:slug>/', AlbumDetailView.as_view(), name='album-detail'),
]
