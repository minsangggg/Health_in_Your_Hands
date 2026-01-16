from django.db import models
from hospitals.models import Treatment, Hospital


class QuoteRequest(models.Model):
    user_key = models.CharField(max_length=64)
    treatment = models.ForeignKey(Treatment, on_delete=models.CASCADE)
    age_group = models.CharField(max_length=20)
    activity_level = models.CharField(max_length=20)
    preferred_region = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.user_key} - {self.treatment.name}"


class QuoteResult(models.Model):
    quote_request = models.ForeignKey(
        QuoteRequest, on_delete=models.CASCADE, related_name="results"
    )
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE)
    est_price_min = models.PositiveIntegerField()
    est_price_max = models.PositiveIntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("quote_request", "hospital")

    def __str__(self) -> str:
        return f"{self.quote_request_id} - {self.hospital.name}"
