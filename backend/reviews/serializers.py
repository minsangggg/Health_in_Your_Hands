from rest_framework import serializers

from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    receipt_image_url = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = [
            "id",
            "user_key",
            "category",
            "hospital_name",
            "title",
            "body",
            "rating",
            "receipt_image",
            "receipt_image_url",
            "created_at",
        ]
        read_only_fields = ["created_at", "receipt_image_url"]
        extra_kwargs = {"user_key": {"write_only": True}}

    def get_receipt_image_url(self, obj: Review) -> str:
        if not obj.receipt_image:
            return ""
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.receipt_image.url)
        return obj.receipt_image.url
