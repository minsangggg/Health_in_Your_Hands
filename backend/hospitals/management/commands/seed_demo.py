from django.core.management.base import BaseCommand

from hospitals.models import Treatment, Hospital, HospitalTreatment


class Command(BaseCommand):
    help = "Seed demo data for treatments and hospitals."

    def handle(self, *args, **options):
        cataract, _ = Treatment.objects.get_or_create(
            name="백내장", defaults={"is_senior_default": True}
        )
        implant, _ = Treatment.objects.get_or_create(
            name="임플란트", defaults={"is_senior_default": True}
        )

        hospitals_data = [
            {"name": "한빛안과", "region": "강남", "rating": 4.8, "review_count": 320, "quote_count": 1800},
            {"name": "서울스마일치과", "region": "송파", "rating": 4.7, "review_count": 280, "quote_count": 1400},
            {"name": "메이플시니어클리닉", "region": "마포", "rating": 4.6, "review_count": 210, "quote_count": 980},
            {"name": "블루리버안과", "region": "분당", "rating": 4.5, "review_count": 190, "quote_count": 860},
            {"name": "실버브릿지치과", "region": "강남", "rating": 4.4, "review_count": 160, "quote_count": 820},
            {"name": "하모니의원", "region": "인천", "rating": 4.3, "review_count": 150, "quote_count": 760},
            {"name": "시티라이트안과", "region": "강남", "rating": 4.7, "review_count": 305, "quote_count": 1500},
            {"name": "그린라인치과", "region": "마포", "rating": 4.2, "review_count": 140, "quote_count": 720},
            {"name": "골든에이지센터", "region": "송파", "rating": 4.6, "review_count": 260, "quote_count": 1200},
            {"name": "모닝스타치과", "region": "분당", "rating": 4.5, "review_count": 200, "quote_count": 900},
            {"name": "강남밝은안과", "region": "강남", "rating": 4.9, "review_count": 520, "quote_count": 2100},
            {"name": "송파늘봄치과", "region": "송파", "rating": 4.4, "review_count": 180, "quote_count": 870},
        ]

        hospitals = []
        for data in hospitals_data:
            hospital, _ = Hospital.objects.get_or_create(
                name=data["name"],
                defaults={
                    "region": data["region"],
                    "rating": data["rating"],
                    "review_count": data["review_count"],
                    "quote_count": data["quote_count"],
                },
            )
            hospitals.append(hospital)

        for index, hospital in enumerate(hospitals):
            cataract_min = 1100000 + index * 10000
            cataract_max = 1700000 + index * 12000
            implant_min = 300000 + index * 5000
            implant_max = 400000 + index * 6000

            HospitalTreatment.objects.update_or_create(
                hospital=hospital,
                treatment=cataract,
                defaults={
                    "price_min": cataract_min,
                    "price_max": cataract_max,
                    "notes": "기본 검사 및 상담 포함",
                },
            )
            HospitalTreatment.objects.update_or_create(
                hospital=hospital,
                treatment=implant,
                defaults={
                    "price_min": implant_min,
                    "price_max": implant_max,
                    "notes": "정밀 진단 후 일정 안내",
                },
            )

        self.stdout.write(self.style.SUCCESS("Seed data created."))
