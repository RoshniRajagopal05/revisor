from django.db import models

# Create your models here.

from django.conf import settings
from django.db import models


class Document(models.Model):

    SOURCE_CHOICES = [
        ("paste", "Copy and Paste"),
        ("upload", "File Upload"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="documents"
    )

    title = models.CharField(max_length=255)

    category = models.CharField(
        max_length=100,
        blank=True
    )

    original_content = models.TextField()

    cleaned_content = models.TextField()

    source_type = models.CharField(
        max_length=10,
        choices=SOURCE_CHOICES
    )

    uploaded_file = models.FileField(
        upload_to="documents/",
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.title
