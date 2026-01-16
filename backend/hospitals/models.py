from django.db import models


class Treatment(models.Model):
    name = models.CharField(max_length=100)
    is_senior_default = models.BooleanField(default=False)

    def __str__(self) -> str:
        return self.name


class Hospital(models.Model):
    name = models.CharField(max_length=200)
    region = models.CharField(max_length=100)
    rating = models.DecimalField(max_digits=3, decimal_places=1)
    review_count = models.PositiveIntegerField(default=0)
    quote_count = models.PositiveIntegerField(default=0)

    def __str__(self) -> str:
        return self.name


class HospitalTreatment(models.Model):
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name="treatments")
    treatment = models.ForeignKey(Treatment, on_delete=models.CASCADE, related_name="hospital_links")
    price_min = models.PositiveIntegerField()
    price_max = models.PositiveIntegerField()
    notes = models.CharField(max_length=255, blank=True)

    class Meta:
        unique_together = ("hospital", "treatment")

    def __str__(self) -> str:
        return f"{self.hospital.name} - {self.treatment.name}"
