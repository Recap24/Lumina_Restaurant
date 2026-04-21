from rest_framework import serializers
from .models import ContactMessage, NewsletterSubscriber


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['name', 'email', 'phone', 'subject', 'message']

    def validate_message(self, value):
        if len(value.strip()) < 10:
            raise serializers.ValidationError("Message must be at least 10 characters.")
        return value


class NewsletterSubscribeSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ['email']

    def validate_email(self, value):
        # Re-activate if previously unsubscribed
        sub = NewsletterSubscriber.objects.filter(email=value).first()
        if sub and sub.is_active:
            raise serializers.ValidationError("This email is already subscribed.")
        return value

    def create(self, validated_data):
        email = validated_data['email']
        sub, created = NewsletterSubscriber.objects.get_or_create(email=email)
        if not created:
            sub.is_active = True
            sub.unsubscribed_at = None
            sub.save(update_fields=['is_active', 'unsubscribed_at', 'updated_at'])
        return sub


class NewsletterUnsubscribeSerializer(serializers.Serializer):
    email = serializers.EmailField()
