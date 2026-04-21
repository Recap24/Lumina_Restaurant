from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from django.utils import timezone
from drf_spectacular.utils import extend_schema
from .models import NewsletterSubscriber
from .serializers import (
    ContactMessageSerializer,
    NewsletterSubscribeSerializer,
    NewsletterUnsubscribeSerializer,
)


class ContactSubmitView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Submit a contact form message",
        request=ContactMessageSerializer,
        responses={201: ContactMessageSerializer},
    )
    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'status': 'error', 'errors': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer.save()
        return Response(
            {'status': 'success', 'message': 'Your message has been received. We will be in touch shortly.'},
            status=status.HTTP_201_CREATED,
        )


class NewsletterSubscribeView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Subscribe to the newsletter",
        request=NewsletterSubscribeSerializer,
        responses={201: NewsletterSubscribeSerializer},
    )
    def post(self, request):
        serializer = NewsletterSubscribeSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'status': 'error', 'errors': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer.save()
        return Response(
            {'status': 'success', 'message': 'You have been subscribed. Welcome to Lumina!'},
            status=status.HTTP_201_CREATED,
        )


class NewsletterUnsubscribeView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Unsubscribe from the newsletter",
        request=NewsletterUnsubscribeSerializer,
        responses={200: NewsletterUnsubscribeSerializer},
    )
    def post(self, request):
        serializer = NewsletterUnsubscribeSerializer(data=request.data)
        if not serializer.is_valid():
            return Response({'status': 'error', 'errors': serializer.errors}, status=400)
        email = serializer.validated_data['email']
        updated = NewsletterSubscriber.objects.filter(email=email, is_active=True).update(
            is_active=False,
            unsubscribed_at=timezone.now(),
        )
        if not updated:
            return Response(
                {'status': 'error', 'message': 'Email not found or already unsubscribed.'},
                status=404,
            )
        return Response({'status': 'success', 'message': 'You have been unsubscribed.'})
