"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter

from quotes.views import QuoteRequestViewSet, MyPageView
from consults.views import ConsultRequestViewSet
from qna.views import AnswerViewSet, QuestionViewSet
from reviews.views import ReviewViewSet
from accounts.views import (
    ForgotIdView,
    ForgotPasswordView,
    LoginView,
    MeView,
    RegisterView,
    ResetPasswordView,
)

router = DefaultRouter()
router.register(r"quotes", QuoteRequestViewSet, basename="quotes")
router.register(r"consults", ConsultRequestViewSet, basename="consults")
router.register(r"qna/questions", QuestionViewSet, basename="qna-questions")
router.register(r"qna/answers", AnswerViewSet, basename="qna-answers")
router.register(r"reviews", ReviewViewSet, basename="reviews")

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
    path("api/auth/register/", RegisterView.as_view(), name="auth-register"),
    path("api/auth/login/", LoginView.as_view(), name="auth-login"),
    path("api/auth/me/", MeView.as_view(), name="auth-me"),
    path("api/auth/forgot-id/", ForgotIdView.as_view(), name="auth-forgot-id"),
    path("api/auth/forgot-password/", ForgotPasswordView.as_view(), name="auth-forgot-password"),
    path("api/auth/reset-password/", ResetPasswordView.as_view(), name="auth-reset-password"),
    path("api/mypage/<str:user_key>/", MyPageView.as_view(), name="mypage"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
