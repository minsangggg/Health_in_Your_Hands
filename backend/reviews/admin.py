from django.contrib import admin

from .models import Review


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "rating", "category", "hospital_name", "created_at")
    search_fields = ("title", "body", "hospital_name", "category", "user_key")
