from django.urls import path
from .views import doctor_list

urlpatterns = [

    path('api/doctors/', doctor_list),

    path('api/doctors/<int:id>/', doctor_list),

]