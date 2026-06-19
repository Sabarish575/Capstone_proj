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

from services.review_service import (
    ReviewService
)

review_bp = Blueprint(
    "reviews",
    __name__,
    url_prefix="/api/reviews"
)

@review_bp.route(
    "",
    methods=["POST"]
)
@jwt_required()
def add_review():

    user_id = get_jwt_identity()

    response, status = (
        ReviewService.add_review(
            request.json,
            user_id
        )
    )

    return jsonify(response), status


@review_bp.route(
    "",
    methods=["GET"]
)
@jwt_required()
def get_reviews():

    response, status = (
        ReviewService.get_reviews()
    )

    return jsonify(response), status


@review_bp.route(
    "/product/<int:product_id>",
    methods=["GET"]
)
def get_product_reviews(product_id):

    response, status = (
        ReviewService.get_product_reviews(
            product_id
        )
    )

    return jsonify(response), status


@review_bp.route(
    "/<int:review_id>",
    methods=["DELETE"]
)
@role_required(
    "MANAGER",
    "ADMIN"
)
def delete_review(review_id):

    response, status = (
        ReviewService.delete_review(
            review_id
        )
    )

    return jsonify(response), status