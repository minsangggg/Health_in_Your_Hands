from django.db import migrations, models
import django.core.validators


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Review",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True, primary_key=True, serialize=False, verbose_name="ID"
                    ),
                ),
                ("user_key", models.CharField(max_length=64)),
                ("category", models.CharField(max_length=40)),
                ("hospital_name", models.CharField(max_length=120)),
                ("title", models.CharField(max_length=120)),
                ("body", models.TextField()),
                (
                    "rating",
                    models.PositiveSmallIntegerField(
                        validators=[
                            django.core.validators.MinValueValidator(1),
                            django.core.validators.MaxValueValidator(5),
                        ]
                    ),
                ),
                ("receipt_image", models.ImageField(upload_to="reviews/receipts/")),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
        ),
    ]
