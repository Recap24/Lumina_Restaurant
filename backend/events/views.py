from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from django.utils import timezone
from drf_spectacular.utils import extend_schema, OpenApiParameter
from .models import Event, EventRsvp
from .serializers import EventListSerializer, EventDetailSerializer, EventRsvpSerializer


class EventListView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="List upcoming events",
        responses={200: EventListSerializer(many=True)},
    )
    def get(self, request):
        events = Event.objects.filter(
            is_active=True,
            date__gte=timezone.localdate(),
        ).order_by('date', 'start_time')
        serializer = EventListSerializer(events, many=True, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})


class EventDetailView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Get event detail by slug",
        responses={200: EventDetailSerializer},
    )
    def get(self, request, slug):
        event = get_object_or_404(Event, slug=slug, is_active=True)
        serializer = EventDetailSerializer(event, context={'request': request})
        return Response({'status': 'success', 'data': serializer.data})


class EventRsvpView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="RSVP for an event",
        request=EventRsvpSerializer,
        responses={201: EventRsvpSerializer},
    )
    def post(self, request, slug):
        event = get_object_or_404(Event, slug=slug, is_active=True)
        serializer = EventRsvpSerializer(data=request.data, context={'event': event})
        if not serializer.is_valid():
            return Response(
                {'status': 'error', 'errors': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        rsvp = serializer.save(event=event)
        Event.objects.filter(pk=event.pk).update(
            registered_count=event.registered_count + rsvp.guests
        )
        return Response(
            {'status': 'success', 'message': 'RSVP confirmed! See you there.'},
            status=status.HTTP_201_CREATED,
        )
