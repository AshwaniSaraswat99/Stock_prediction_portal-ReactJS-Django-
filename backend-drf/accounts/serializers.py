from django.contrib.auth.models import User
from rest_framework import serializers

class UserSerializer(serializers.ModelSerializer):
    password=serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'})
    class Meta:
        model=User
        fields=['username','email','password']

        def create(self, validated_data):
            #create plain password
            #create hash password
            user=User.objects.create_user(
                validated_data['username'],
                validated_data['email'],
                validated_data['password']
            )
        
            # user=User.objects.create_user(**validated_data) #only for required fields 
            return user