import random
import string
from django.utils.text import slugify as django_slugify


def generate_confirmation_code(prefix='RES'):
    """Generate a unique-looking reservation confirmation code."""
    from django.utils import timezone
    today = timezone.now()
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=4))
    return f"{prefix}-{today.strftime('%Y-%m%d')}-{suffix}"


def unique_slug(model_class, value, slug_field='slug'):
    """Generate a unique slug for a model instance."""
    base_slug = django_slugify(value)
    slug = base_slug
    counter = 1
    while model_class.objects.filter(**{slug_field: slug}).exists():
        slug = f"{base_slug}-{counter}"
        counter += 1
    return slug
