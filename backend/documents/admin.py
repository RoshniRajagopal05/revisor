from django.contrib import admin

# Register your models here.

from django.contrib import admin
from .models import Document


@admin.register(Document)
class DocumentAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "user",
        "category",
        "source_type",
        "created_at",
    )

    list_filter = ("source_type", "category", "created_at")

    search_fields = ("title", "user__username")

    readonly_fields = ("created_at", "updated_at")
