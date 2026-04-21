from rest_framework import serializers
from .models import Event, EventRsvp


class EventListSerializer(serializers.ModelSerializer):
    time = serializers.SerializerMethodField()
    spots_remaining = serializers.IntegerField(read_only=True)
    is_sold_out = serializers.BooleanField(read_only=True)

    class Meta:
        model = Event
        fields = [
            'id', 'slug', 'title', 'short_description', 'image',
            'date', 'time', 'price', 'category',
            'capacity', 'registered_count', 'spots_remaining', 'is_sold_out',
        ]

    def get_time(self, obj):
        return obj.start_time.strftime('%H:%M') if obj.start_time else ''


class EventDetailSerializer(serializers.ModelSerializer):
    time = serializers.SerializerMethodField()
    spots_remaining = serializers.IntegerField(read_only=True)
    is_sold_out = serializers.BooleanField(read_only=True)
    max_capacity = serializers.IntegerField(source='capacity', read_only=True)

    class Meta:
        model = Event
        fields = [
            'id', 'slug', 'title', 'description', 'short_description', 'image',
            'date', 'time', 'price', 'category',
            'capacity', 'max_capacity', 'registered_count', 'spots_remaining', 'is_sold_out',
            'published_at',
        ]

    def get_time(self, obj):
        return obj.start_time.strftime('%H:%M') if obj.start_time else ''


class EventRsvpSerializer(serializers.ModelSerializer):
    class Meta:
        model = EventRsvp
        fields = ['name', 'email', 'guests']

    def validate(self, data):
        event = self.context['event']
        if event.is_sold_out:
            raise serializers.ValidationError("This event is sold out.")
        if EventRsvp.objects.filter(event=event, email=data['email']).exists():
            raise serializers.ValidationError("You have already RSVPed for this event.")
        return data
