from rest_framework import viewsets
from .models import ConsultRequest
from .serializers import ConsultRequestSerializer


class ConsultRequestViewSet(viewsets.ModelViewSet):
    queryset = ConsultRequest.objects.select_related("quote_request").all()
    serializer_class = ConsultRequestSerializer
    http_method_names = ["post", "get"]
