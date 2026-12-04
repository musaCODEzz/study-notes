from django.urls import path
from .api_views import NoteListCreateAPIView, NoteDetailAPIView, RegisterAPIView

urlpatterns = [
    path('notes/', NoteListCreateAPIView.as_view(), name='note_list_create'),
    path('notes/<int:pk>/', NoteDetailAPIView.as_view(), name='note_detail'),
    path('register/', RegisterAPIView.as_view(), name='register'),
]