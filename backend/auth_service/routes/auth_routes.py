from flask import Blueprint
from flask import request
from flask import jsonify

from services.auth_service import AuthService

from flask_jwt_extended import jwt_required
from flask_jwt_extended import get_jwt_identity

auth_bp = Blueprint(
    "auth",
    __name__,
    url_prefix="/api/auth"
)


@auth_bp.route(
    "/register",
    methods=["POST"]
)
def register():

    response, status = (
        AuthService.register(
            request.json
        )
    )

    return jsonify(response), status


@auth_bp.route(
    "/login",
    methods=["POST"]
)
def login():

    response, status = (
        AuthService.login(
            request.json
        )
    )

    return jsonify(response), status

@auth_bp.route("/profile",methods=["GET"])
@jwt_required()
def getProfile():
    user_id=get_jwt_identity()
    return {
        "message":"Valid Token",
        "user_id":user_id
    }