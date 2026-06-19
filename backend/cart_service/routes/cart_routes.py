from flask import Blueprint
from flask import request
from flask import jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from services.cart_service import CartService

cart_bp = Blueprint(
    "cart",
    __name__,
    url_prefix="/api/cart"
)

@cart_bp.route(
    "/add",
    methods=["POST"]
)
@jwt_required()
def add_to_cart():

    user_id = get_jwt_identity()

    response, status = (
        CartService.add_to_cart(
            user_id,
            request.json
        )
    )

    return jsonify(response), status

@cart_bp.route(
    "",
    methods=["GET"]
)
@jwt_required()
def get_cart():

    user_id = get_jwt_identity()

    items = (
        CartService.get_cart(
            user_id
        )
    )

    return jsonify(items)

@cart_bp.route(
    "/update",
    methods=["PUT"]
)
@jwt_required()
def update_cart():
    user_id = get_jwt_identity()

    response, status = (
        CartService.update_cart(
            user_id,
            request.json
        )
    )
    return jsonify(response), status

@cart_bp.route(
    "/remove/<int:cart_id>",
    methods=["DELETE"]
)
@jwt_required()
def remove_item(cart_id):

    user_id = get_jwt_identity()

    response, status = (
        CartService.remove_item(
            user_id,
            cart_id
        )
    )

    return jsonify(response), status