from rest_framework import serializers
from .models import ConsultRequest


class ConsultRequestSerializer(serializers.ModelSerializer):
    quote_request_id = serializers.PrimaryKeyRelatedField(
        queryset=ConsultRequest.objects.none(), source="quote_request", write_only=True
    )

    class Meta:
        model = ConsultRequest
        fields = [
            "id",
            "user_key",
            "quote_request_id",
            "phone",
            "callback_time",
            "status",
            "created_at",
        ]
        read_only_fields = ["status", "created_at"]
        extra_kwargs = {
            "user_key": {"write_only": True},
            "phone": {"write_only": True},
            "callback_time": {"write_only": True},
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        from quotes.models import QuoteRequest

        self.fields["quote_request_id"].queryset = QuoteRequest.objects.all()


class ConsultSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = ConsultRequest
        fields = ["id", "quote_request_id", "status", "created_at"]
