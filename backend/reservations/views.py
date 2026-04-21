from datetime import datetime, time as dtime
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema, OpenApiParameter
from .models import Reservation
from .serializers import (
    ReservationCreateSerializer,
    ReservationDetailSerializer,
    ReservationUpdateSerializer,
)


class ReservationCreateView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Create a new reservation",
        request=ReservationCreateSerializer,
        responses={201: ReservationDetailSerializer},
    )
    def post(self, request):
        serializer = ReservationCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'status': 'error', 'message': 'Validation failed', 'errors': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        reservation = serializer.save()
        detail = ReservationDetailSerializer(reservation)
        return Response(
            {
                'status': 'success',
                'data': detail.data,
                'message': 'Reservation confirmed! A confirmation email has been sent.',
            },
            status=status.HTTP_201_CREATED,
        )


class ReservationLookupView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Look up a reservation by confirmation code",
        responses={200: ReservationDetailSerializer},
    )
    def get(self, request, code):
        reservation = get_object_or_404(Reservation, confirmation_code=code)
        serializer = ReservationDetailSerializer(reservation)
        return Response({'status': 'success', 'data': serializer.data})


class ReservationDetailView(APIView):
    permission_classes = [AllowAny]

    @extend_schema(
        summary="Update a reservation",
        request=ReservationUpdateSerializer,
        responses={200: ReservationDetailSerializer},
    )
    def patch(self, request, pk):
        reservation = get_object_or_404(Reservation, pk=pk)
        serializer = ReservationUpdateSerializer(reservation, data=request.data, partial=True)
        if not serializer.is_valid():
            return Response(
                {'status': 'error', 'errors': serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer.save()
        return Response({'status': 'success', 'data': ReservationDetailSerializer(reservation).data})

    @extend_schema(
        summary="Cancel a reservation",
        responses={200: None},
    )
    def delete(self, request, pk):
        reservation = get_object_or_404(Reservation, pk=pk)
        reservation.status = 'cancelled'
        reservation.save(update_fields=['status', 'updated_at'])
        return Response({'status': 'success', 'message': 'Reservation cancelled.'})


class AvailabilityView(APIView):
    permission_classes = [AllowAny]

    OPERATING_SLOTS = {
        1: [],
        2: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
        3: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
        4: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
        5: ['16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'],
        6: ['16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'],
        7: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'],
    }
    MAX_COVERS_PER_SLOT = 40

    @extend_schema(
        summary="Check reservation availability",
        parameters=[
            OpenApiParameter('date', str, description='Date in YYYY-MM-DD format', required=True),
            OpenApiParameter('party_size', int, description='Number of guests', required=False),
        ],
        responses={200: None},
    )
    def get(self, request):
        date_str = request.query_params.get('date')
        party_size = request.query_params.get('party_size', 2)

        if not date_str:
            return Response(
                {'status': 'error', 'message': 'date parameter is required (YYYY-MM-DD).'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        try:
            booking_date = datetime.strptime(date_str, '%Y-%m-%d').date()
            party_size = int(party_size)
        except (ValueError, TypeError):
            return Response(
                {'status': 'error', 'message': 'Invalid date or party_size format.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        weekday = booking_date.isoweekday()
        base_slots = self.OPERATING_SLOTS.get(weekday, [])

        existing = (
            Reservation.objects
            .filter(date=booking_date, status__in=['pending', 'confirmed'])
            .values_list('time', 'party_size')
        )
        slot_covers = {}
        for t, ps in existing:
            key = t.strftime('%H:%M')
            slot_covers[key] = slot_covers.get(key, 0) + ps

        slots = []
        for slot_time in base_slots:
            booked = slot_covers.get(slot_time, 0)
            available = (booked + party_size) <= self.MAX_COVERS_PER_SLOT
            slots.append({'time': slot_time, 'available': available})

        return Response({'status': 'success', 'slots': slots, 'date': date_str})
