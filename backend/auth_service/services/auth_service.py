from models.user import User
from repositories.user_repo import UserRepository

from utils.password_utils import (
    hash_password,
    verify_password
)

from utils.validators import (
    validate_email,
    validate_password
)

from flask_jwt_extended import (
    create_access_token
)


class AuthService:

    @staticmethod
    def register(data):

        email = data["email"]

        if UserRepository.find_by_email(email):
            return {
                "message": "Email already exists"
            }, 400

        if not validate_email(email):
            return {
                "message": "Invalid Email"
            }, 400

        if not validate_password(
                data["password"]):
            return {
                "message": "Weak Password"
            }, 400

        user = User(
            name=data["name"],
            email=email,
            phone=data["phone"],
            password=hash_password(
                data["password"]
            ),
            role="CUSTOMER"
        )

        UserRepository.save(user)

        return {
            "message":
            "Registration Successful"
        }, 201

    @staticmethod
    def login(data):

        user = UserRepository.find_by_email(
            data["email"]
        )

        if not user:
            return {
                "message":
                "Invalid Credentials"
            }, 401

        valid = verify_password(
            data["password"],
            user.password
        )

        if not valid:
            return {
                "message":
                "Invalid Credentials"
            }, 401

        token = create_access_token(
            identity=str(user.id),
            additional_claims={
                "role": user.role,
                "email": user.email
            }
        )

        return {
            "token": token,
            "role": user.role,
            "name": user.name
        }, 200