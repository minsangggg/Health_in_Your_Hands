from rest_framework import serializers

from .models import Answer, Question


class AnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = ["id", "doctor_name", "body", "created_at"]
        read_only_fields = ["created_at"]


class QuestionSerializer(serializers.ModelSerializer):
    answers = AnswerSerializer(many=True, read_only=True)
    answer_count = serializers.IntegerField(source="answers.count", read_only=True)

    class Meta:
        model = Question
        fields = [
            "id",
            "user_key",
            "category",
            "title",
            "body",
            "created_at",
            "answer_count",
            "answers",
        ]
        read_only_fields = ["created_at", "answer_count", "answers"]
        extra_kwargs = {"user_key": {"write_only": True}}
