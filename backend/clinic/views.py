from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Doctor
from .serializers import DoctorSerializer

#CURRENT FLOW (GET)
#Database → Django → React
#NEW FLOW (POST)
#React → Django → Database
#Now React becomes the sender.



@api_view(['GET', 'POST', 'DELETE'])
def doctor_list(request, id=None):
    if request.method == 'GET':
        doctors = Doctor.objects.all()
        serializer = DoctorSerializer(doctors, many=True) #Convert Django objects into JSON
        return Response(serializer.data) #finally Django sends JSON response to frontend
    
    elif request.method == 'POST':
        serializer = DoctorSerializer(data=request.data) #request.data contains JSON sent from React/frontend.
        if serializer.is_valid():
            serializer.save() #save to database
            return Response(serializer.data) #serializer converts saved object back into JSON to fontend to verfiy submit
        return Response(serializer.errors)
    
    
    elif request.method == 'DELETE':
        doctor = Doctor.objects.get(pk=id)
        doctor.delete()
        return Response(status=204)
    
    
