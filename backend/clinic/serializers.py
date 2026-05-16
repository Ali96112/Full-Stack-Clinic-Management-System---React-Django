from rest_framework import serializers
from .models import Doctor

class DoctorSerializer(serializers.ModelSerializer):# so here serializer converts data from object to jsn
    class Meta:
        model = Doctor
        fields = '__all__'