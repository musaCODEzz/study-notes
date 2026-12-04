from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Note


class PublicNotesAPITests(APITestCase):
    def setUp(self):
        user_model = get_user_model()
        first_owner = user_model.objects.create_user(
            username="first-owner",
            password="test-password",
        )
        second_owner = user_model.objects.create_user(
            username="second-owner",
            password="test-password",
        )
        Note.objects.create(
            title="First note",
            content="Public content",
            owner=first_owner,
        )
        Note.objects.create(
            title="Second note",
            content="Also public",
            owner=second_owner,
        )

    def test_anonymous_visitor_can_list_notes_from_all_owners(self):
        response = self.client.get(reverse("note_list_create"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(
            {note["owner"] for note in response.data},
            {"first-owner", "second-owner"},
        )

    def test_anonymous_visitor_can_view_note_detail(self):
        note = Note.objects.get(title="First note")

        response = self.client.get(reverse("note_detail", args=[note.pk]))

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["title"], "First note")

    def test_anonymous_visitor_cannot_create_notes(self):
        response = self.client.post(
            reverse("note_list_create"),
            {"title": "Anonymous note", "content": "Not allowed"},
        )

        self.assertIn(
            response.status_code,
            (status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN),
        )
