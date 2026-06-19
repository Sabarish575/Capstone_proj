from repositories.user_repo import (
    UserRepository
)

class UserService:

    @staticmethod
    def get_profile(user_id):

        user = UserRepository.get_by_id(
            user_id
        )

        if not user:

            return {
                "message":"User Not Found"
            },404

        return {
            "id":user.id,
            "name":user.name,
            "email":user.email,
            "phone":user.phone,
            "role":user.role,
            "status":user.status
        },200


    @staticmethod
    def update_profile(
        user_id,
        data
    ):

        user = UserRepository.get_by_id(
            user_id
        )

        if not user:

            return {
                "message":"User Not Found"
            },404

        user.name = data.get(
            "name",
            user.name
        )

        user.phone = data.get(
            "phone",
            user.phone
        )

        UserRepository.update()

        return {
            "message":
            "Profile Updated Successfully"
        },200


    @staticmethod
    def get_users():

        users = UserRepository.get_all()

        result = []

        for user in users:

            result.append({
                "id":user.id,
                "name":user.name,
                "email":user.email,
                "role":user.role,
                "status":user.status
            })

        return result,200


    @staticmethod
    def get_user(user_id):

        user = UserRepository.get_by_id(
            user_id
        )

        if not user:

            return {
                "message":"User Not Found"
            },404

        return {
            "id":user.id,
            "name":user.name,
            "email":user.email,
            "phone":user.phone,
            "role":user.role,
            "status":user.status
        },200


    @staticmethod
    def update_status(
        user_id,
        data
    ):

        user = UserRepository.get_by_id(
            user_id
        )

        if not user:

            return {
                "message":"User Not Found"
            },404

        user.status = data["status"]

        UserRepository.update()

        return {
            "message":
            "User Status Updated"
        },200


    @staticmethod
    def update_role(
        user_id,
        data
    ):

        user = UserRepository.get_by_id(
            user_id
        )

        if not user:

            return {
                "message":"User Not Found"
            },404

        user.role = data["role"]

        UserRepository.update()

        return {
            "message":
            "Role Updated Successfully"
        },200