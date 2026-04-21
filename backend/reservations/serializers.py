from rest_framework import serializers
from django.utils import timezone
from .models import Reservation


class ReservationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = [
            'customer_name', 'email', 'phone', 'date', 'time',
            'party_size', 'seating_preference', 'special_requests',
        ]

    def validate_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError("Reservation date must be today or in the future.")
        return value

    def validate_party_size(self, value):
        if value < 1 or value > 20:
            raise serializers.ValidationError("Party size must be between 1 and 20.")
        return value


class ReservationDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = [
            'id', 'confirmation_code', 'customer_name', 'email', 'phone',
            'date', 'time', 'party_size', 'seating_preference',
            'special_requests', 'status', 'created_at',
        ]
        read_only_fields = ['id', 'confirmation_code', 'status', 'created_at']


class ReservationUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = ['date', 'time', 'party_size', 'seating_preference', 'special_requests', 'status']

    def validate_date(self, value):
        if value < timezone.localdate():
            raise serializers.ValidationError("Reservation date must be in the future.")
        return value
