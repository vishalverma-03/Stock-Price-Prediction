from django.urls import path
from accounts import views as UserViews

urlpatterns = [
    path('register/', UserViews.UserCreateView.as_view(), name='user-register'),
    
    ]