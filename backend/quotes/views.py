from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from consults.models import ConsultRequest
from consults.serializers import ConsultSummarySerializer
from hospitals.models import HospitalTreatment
from .models import QuoteRequest, QuoteResult
from .serializers import QuoteRequestSerializer, QuoteResultSerializer, QuoteSummarySerializer


class QuoteRequestViewSet(viewsets.ModelViewSet):
    queryset = QuoteRequest.objects.select_related("treatment").all()
    serializer_class = QuoteRequestSerializer
    http_method_names = ["post", "get"]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        quote_request = serializer.save()
        self._create_results(quote_request)
        headers = self.get_success_headers(serializer.data)
        response_data = QuoteRequestSerializer(quote_request).data
        return Response(response_data, status=status.HTTP_201_CREATED, headers=headers)

    def _create_results(self, quote_request: QuoteRequest) -> None:
        existing = QuoteResult.objects.filter(quote_request=quote_request).exists()
        if existing:
            return

        treatment_links = (
            HospitalTreatment.objects.select_related("hospital")
            .filter(treatment=quote_request.treatment)
        )
        preferred = treatment_links.filter(
            hospital__region=quote_request.preferred_region
        )
        others = treatment_links.exclude(
            hospital__region=quote_request.preferred_region
        )
        selected_links = list(preferred) + list(others)
        selected_links = selected_links[:8]

        results = [
            QuoteResult(
                quote_request=quote_request,
                hospital=link.hospital,
                est_price_min=link.price_min,
                est_price_max=link.price_max,
            )
            for link in selected_links
        ]
        QuoteResult.objects.bulk_create(results)

    @action(detail=True, methods=["get"])
    def results(self, request, pk=None):
        quote_request = self.get_object()
        queryset = (
            QuoteResult.objects.select_related("hospital")
            .filter(quote_request=quote_request)
            .order_by(
                "-hospital__quote_count",
                "-hospital__rating",
                "-hospital__review_count",
            )
        )
        hospital_ids = [item.hospital_id for item in queryset]
        notes_map = {
            link.hospital_id: link.notes
            for link in HospitalTreatment.objects.filter(
                treatment=quote_request.treatment, hospital_id__in=hospital_ids
            )
        }
        serializer = QuoteResultSerializer(
            queryset,
            many=True,
            context={"quote_request": quote_request, "notes_map": notes_map},
        )
        return Response({"quote_id": quote_request.id, "results": serializer.data})


class MyPageView(APIView):
    def get(self, request, user_key: str):
        quotes = QuoteRequest.objects.filter(user_key=user_key).order_by("-created_at")
        consults = ConsultRequest.objects.filter(user_key=user_key).order_by("-created_at")
        return Response(
            {
                "user_key": user_key,
                "quotes": QuoteSummarySerializer(quotes, many=True).data,
                "consults": ConsultSummarySerializer(consults, many=True).data,
            }
        )
