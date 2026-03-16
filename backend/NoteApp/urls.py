from django.urls import path
from .import views

urlpatterns = [
    path('create/', views.createnote),
    path('list/', views.allnote),
    path('update/<int:id>/', views.updatenote),
    path('delete/<int:id>/', views.deletenote),
]
