from flask import Blueprint
from flask import request
from flask import jsonify

from flask_jwt_extended import (
    jwt_required,
    get_jwt_identity
)

from middleware.role_middleware import role_required

from services.subs_service import (
    SubscriptionService
)

subscription_bp = Blueprint(
    "subscriptions",
    __name__,
    url_prefix="/api"
)


@subscription_bp.route(
    "/plans",
    methods=["GET"]
)
@jwt_required()
def get_plans():

    response,status = (
        SubscriptionService.get_plans()
    )

    return jsonify(response),status


@subscription_bp.route(
    "/subscribe",
    methods=["POST"]
)
@jwt_required()
def subscribe():

    user_id = get_jwt_identity()

    response,status = (
        SubscriptionService.subscribe(
            request.json,
            user_id
        )
    )

    return jsonify(response),status


@subscription_bp.route(
    "/subscriptions",
    methods=["GET"]
)
@jwt_required()
def get_subscriptions():

    user_id = get_jwt_identity()

    response,status = (
        SubscriptionService
        .get_subscriptions(
            user_id
        )
    )

    return jsonify(response),status


@subscription_bp.route(
    "/subscriptions/<int:id>",
    methods=["DELETE"]
)
@jwt_required()
def cancel_subscription(id):

    user_id = get_jwt_identity()

    response,status = (
        SubscriptionService
        .cancel_subscription(id, user_id)
    )

    return jsonify(response),status


@subscription_bp.route(
    "/subscriptions/active/<int:user_id>",
    methods=["GET"]
)
def get_active_subscription(user_id):

    result = (
        SubscriptionService
        .get_active_subscription(user_id)
    )

    if not result:
        return jsonify({
            "active": False
        }), 200

    return jsonify({
        "active": True,
        "subscription": result
    }), 200


@subscription_bp.route(
    "/plans",
    methods=["POST"]
)
@role_required(
    "MANAGER",
    "ADMIN"
)
def create_plan():

    response, status = (
        SubscriptionService.create_plan(
            request.json
        )
    )

    return jsonify(response), status


@subscription_bp.route(
    "/plans/<int:plan_id>",
    methods=["PUT"]
)
@role_required(
    "MANAGER",
    "ADMIN"
)
def update_plan(plan_id):

    response, status = (
        SubscriptionService.update_plan(
            plan_id,
            request.json
        )
    )

    return jsonify(response), status


@subscription_bp.route(
    "/plans/<int:plan_id>",
    methods=["DELETE"]
)
@role_required(
    "MANAGER",
    "ADMIN"
)
def delete_plan(plan_id):

    response, status = (
        SubscriptionService.delete_plan(
            plan_id
        )
    )

    return jsonify(response), status
