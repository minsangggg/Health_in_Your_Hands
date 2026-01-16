from django.db import models
from quotes.models import QuoteRequest


class ConsultRequest(models.Model):
    STATUS_NEW = "new"
    STATUS_CONTACTED = "contacted"
    STATUS_SCHEDULED = "scheduled"

    STATUS_CHOICES = [
        (STATUS_NEW, "신규"),
        (STATUS_CONTACTED, "연락완료"),
        (STATUS_SCHEDULED, "예약완료"),
    ]

    user_key = models.CharField(max_length=64)
    quote_request = models.ForeignKey(
        QuoteRequest, on_delete=models.CASCADE, related_name="consults"
    )
    phone = models.CharField(max_length=30)
    callback_time = models.CharField(max_length=40)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_NEW)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user_key} - {self.status}"
