from rest_framework import serializers
from hospitals.models import Treatment, HospitalTreatment
from hospitals.serializers import TreatmentSerializer
from .models import QuoteRequest, QuoteResult


class QuoteRequestSerializer(serializers.ModelSerializer):
    treatment_id = serializers.PrimaryKeyRelatedField(
        queryset=Treatment.objects.all(), source="treatment", write_only=True
    )
    treatment = TreatmentSerializer(read_only=True)

    class Meta:
        model = QuoteRequest
        fields = [
            "id",
            "user_key",
            "treatment",
            "treatment_id",
            "age_group",
            "activity_level",
            "preferred_region",
            "created_at",
        ]


class QuoteResultSerializer(serializers.ModelSerializer):
    hospital_id = serializers.IntegerField(source="hospital.id", read_only=True)
    hospital_name = serializers.CharField(source="hospital.name", read_only=True)
    region = serializers.CharField(source="hospital.region", read_only=True)
    rating = serializers.FloatField(source="hospital.rating", read_only=True)
    review_count = serializers.IntegerField(source="hospital.review_count", read_only=True)
    quote_count = serializers.IntegerField(source="hospital.quote_count", read_only=True)
    price_min = serializers.IntegerField(source="est_price_min", read_only=True)
    price_max = serializers.IntegerField(source="est_price_max", read_only=True)
    notes = serializers.SerializerMethodField()

    class Meta:
        model = QuoteResult
        fields = [
            "hospital_id",
            "hospital_name",
            "region",
            "rating",
            "review_count",
            "quote_count",
            "price_min",
            "price_max",
            "notes",
        ]

    def get_notes(self, obj: QuoteResult) -> str:
        notes_map = self.context.get("notes_map", {})
        note = notes_map.get(obj.hospital_id)
        if note is not None:
            return note
        if "quote_request" not in self.context:
            return ""
        treatment = self.context["quote_request"].treatment
        try:
            link = HospitalTreatment.objects.get(
                hospital_id=obj.hospital_id, treatment=treatment
            )
        except HospitalTreatment.DoesNotExist:
            return ""
        return link.notes


class QuoteSummarySerializer(serializers.ModelSerializer):
    treatment = serializers.CharField(source="treatment.name")

    class Meta:
        model = QuoteRequest
        fields = ["id", "treatment", "created_at"]
