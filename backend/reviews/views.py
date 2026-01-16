from rest_framework import viewsets
from rest_framework.parsers import FormParser, MultiPartParser

from .models import Review
from .serializers import ReviewSerializer


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all().order_by("-created_at")
    serializer_class = ReviewSerializer
    http_method_names = ["get", "post"]
    parser_classes = [MultiPartParser, FormParser]
