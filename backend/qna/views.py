from rest_framework import viewsets

from .models import Answer, Question
from .serializers import AnswerSerializer, QuestionSerializer


class QuestionViewSet(viewsets.ModelViewSet):
    queryset = Question.objects.prefetch_related("answers").all().order_by("-created_at")
    serializer_class = QuestionSerializer
    http_method_names = ["get", "post"]


class AnswerViewSet(viewsets.ModelViewSet):
    queryset = Answer.objects.select_related("question").all().order_by("-created_at")
    serializer_class = AnswerSerializer
    http_method_names = ["get", "post"]

    def get_queryset(self):
        queryset = super().get_queryset()
        question_id = self.request.query_params.get("question_id")
        if question_id:
            return queryset.filter(question_id=question_id)
        return queryset
