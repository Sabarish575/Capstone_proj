from flask import Blueprint
from flask import request
from flask import jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity,
    get_jwt
)

from services.order_service import (
    OrderService
)

from middleware.role_middleware import role_required

order_bp = Blueprint(
    "orders",
    __name__,
    url_prefix="/api/orders"
)

@order_bp.route(
    "",
    methods=["POST"]
)
@jwt_required()
def place_order():

    user_id = get_jwt_identity()

    data = request.json

    if not data or "items" not in data:
        return jsonify({
            "message":
            "Request body must contain items"
        }), 400

    if not isinstance(data["items"], list) \
            or len(data["items"]) == 0:
        return jsonify({
            "message":
            "items must be a non-empty list"
        }), 400

    try:
        response, status = (
            OrderService.place_order(
                data,
                user_id
            )
        )

        return jsonify(response), status
    except Exception as e:
        print("Place Order Error:", e)
        return jsonify({
            "message":
            "Failed to place order. "
            "Please try again."
        }), 500


@order_bp.route(
    "",
    methods=["GET"]
)
@jwt_required()
def get_orders():

    user_id = get_jwt_identity()
    claims = get_jwt()
    role = claims.get("role")

    try:
        if role in ["ADMIN", "MANAGER"]:
            response, status = (
                OrderService.get_all_orders()
            )
        else:
            response, status = (
                OrderService.get_orders(
                    user_id
                )
            )

        return jsonify(response), status
    except Exception as e:
        return jsonify({
            "message":
            "Failed to fetch orders"
        }), 500


@order_bp.route(
    "/<int:order_id>",
    methods=["GET"]
)
@jwt_required()
def get_order(order_id):

    response, status = (
        OrderService.get_order(
            order_id
        )
    )

    return jsonify(response), status


@order_bp.route(
    "/status/<int:order_id>",
    methods=["PUT"]
)
@role_required(
    "MANAGER",
    "ADMIN"
)
def update_status(order_id):

    response, status = (
        OrderService.update_status(
            order_id,
            request.json
        )
    )

    return jsonify(response), status