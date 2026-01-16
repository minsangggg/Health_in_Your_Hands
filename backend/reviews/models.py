from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Review(models.Model):
    user_key = models.CharField(max_length=64)
    category = models.CharField(max_length=40)
    hospital_name = models.CharField(max_length=120)
    title = models.CharField(max_length=120)
    body = models.TextField()
    rating = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    receipt_image = models.ImageField(upload_to="reviews/receipts/")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.title} ({self.rating})"
