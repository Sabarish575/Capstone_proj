from flask import Blueprint
from flask import request
from flask import jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from middleware.role_middleware import (
    role_required
)

from services.user_services import UserService

user_bp = Blueprint(
    "users",
    __name__,
    url_prefix="/api/users"
)

# CUSTOMER / MANAGER / ADMIN
@user_bp.route(
    "/profile",
    methods=["GET"]
)
@jwt_required()
def get_profile():

    user_id = get_jwt_identity()

    response, status = (
        UserService.get_profile(
            user_id
        )
    )

    return jsonify(response), status


# CUSTOMER / MANAGER / ADMIN
@user_bp.route(
    "/profile",
    methods=["PUT"]
)
@jwt_required()
def update_profile():

    user_id = get_jwt_identity()

    response, status = (
        UserService.update_profile(
            user_id,
            request.json
        )
    )

    return jsonify(response), status


# ADMIN ONLY
@user_bp.route(
    "",
    methods=["GET"]
)
@role_required("ADMIN")
def get_users():

    response, status = (
        UserService.get_users()
    )

    return jsonify(response), status


# ADMIN ONLY
@user_bp.route(
    "/<int:user_id>",
    methods=["GET"]
)
@role_required("ADMIN")
def get_user(user_id):

    response, status = (
        UserService.get_user(
            user_id
        )
    )

    return jsonify(response), status


# ADMIN ONLY
@user_bp.route(
    "/status/<int:user_id>",
    methods=["PUT"]
)
@role_required("ADMIN")
def update_status(user_id):

    response, status = (
        UserService.update_status(
            user_id,
            request.json
        )
    )

    return jsonify(response), status


# ADMIN ONLY
@user_bp.route(
    "/role/<int:user_id>",
    methods=["PUT"]
)
@role_required("ADMIN")
def update_role(user_id):

    response, status = (
        UserService.update_role(
            user_id,
            request.json
        )
    )

    return jsonify(response), status