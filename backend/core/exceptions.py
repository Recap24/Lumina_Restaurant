from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is not None:
        error_data = {
            'status': 'error',
            'message': 'An error occurred.',
            'errors': response.data,
            'code': getattr(exc, 'default_code', 'ERROR'),
        }
        if hasattr(response.data, 'get'):
            detail = response.data.get('detail')
            if detail:
                error_data['message'] = str(detail)

        response.data = error_data

    return response
