from datetime import timedelta
import uuid

from django.contrib.auth import authenticate, get_user_model
from django.core.mail import send_mail
from django.utils import timezone
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.authentication import TokenAuthentication

from .models import PasswordResetToken
from .serializers import (
    ForgotIdSerializer,
    ForgotPasswordSerializer,
    LoginSerializer,
    RegisterSerializer,
    ResetPasswordSerializer,
)

User = get_user_model()
RESET_EXPIRY_MINUTES = 30


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = User.objects.create_user(
            username=serializer.validated_data["username"],
            email=serializer.validated_data["email"],
            password=serializer.validated_data["password"],
        )
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {"token": token.key, "user": {"username": user.username, "email": user.email}},
            status=status.HTTP_201_CREATED,
        )


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = authenticate(
            username=serializer.validated_data["username"],
            password=serializer.validated_data["password"],
        )
        if not user:
            return Response(
                {"detail": "아이디 또는 비밀번호를 확인해 주세요."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        token, _ = Token.objects.get_or_create(user=user)
        return Response({"token": token.key, "user": {"username": user.username, "email": user.email}})


class MeView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        return Response({"username": user.username, "email": user.email})


class ForgotIdView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ForgotIdSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"]
        usernames = list(User.objects.filter(email=email).values_list("username", flat=True))
        if usernames:
            subject = "아이디 찾기 안내"
            message = "요청하신 아이디입니다:\n" + "\n".join(usernames)
            send_mail(subject, message, None, [email])
        return Response({"detail": "입력하신 이메일로 안내를 발송했습니다."})


class ForgotPasswordView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        username = serializer.validated_data["username"]
        email = serializer.validated_data["email"]
        user = User.objects.filter(username=username, email=email).first()
        if user:
            token_value = uuid.uuid4().hex
            PasswordResetToken.objects.filter(user=user).delete()
            PasswordResetToken.objects.create(user=user, token=token_value)
            subject = "비밀번호 재설정 안내"
            message = f"재설정 토큰: {token_value}\n30분 이내에 토큰을 입력해 주세요."
            send_mail(subject, message, None, [email])
        return Response({"detail": "입력하신 이메일로 재설정 안내를 발송했습니다."})


class ResetPasswordView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        token_value = serializer.validated_data["token"]
        new_password = serializer.validated_data["new_password"]
        token = PasswordResetToken.objects.filter(token=token_value).first()
        if not token:
            return Response({"detail": "유효하지 않은 토큰입니다."}, status=status.HTTP_400_BAD_REQUEST)
        if token.created_at < timezone.now() - timedelta(minutes=RESET_EXPIRY_MINUTES):
            token.delete()
            return Response({"detail": "토큰이 만료되었습니다."}, status=status.HTTP_400_BAD_REQUEST)
        user = token.user
        user.set_password(new_password)
        user.save(update_fields=["password"])
        token.delete()
        return Response({"detail": "비밀번호가 변경되었습니다."})
