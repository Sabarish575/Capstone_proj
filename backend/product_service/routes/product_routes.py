from flask import Blueprint
from flask import request
from flask import jsonify

from services.product_services import ProductService
from middleware.role_middleware import role_required


product_bp = Blueprint(
    "product",
    __name__,
    url_prefix="/api/products"
)

@product_bp.route(
    "",
    methods=["POST"]
)
@role_required("MANAGER","ADMIN")
def add_product():
    response, status = (
        ProductService.create_product(
            request.json
        )
    )
    return jsonify(response), status

@product_bp.route(
    "",
    methods=["GET"]
)
def get_products():
    products = (
        ProductService.get_products()
    )
    return jsonify(products)

@product_bp.route(
    "/<int:product_id>",
    methods=["GET"]
)
def get_product(product_id):

    response, status = (
        ProductService.get_product(
            product_id
        )
    )

    return jsonify(response), status


@product_bp.route(
    "/<int:product_id>",
    methods=["DELETE"]
)
@role_required("MANAGER","ADMIN")
def del_product(product_id):
    response,status=(
        ProductService.delete_product(product_id)
    )

    return jsonify(response),status

@product_bp.route(
    "/<int:product_id>",
    methods=["PUT"])
@role_required("MANAGER","ADMIN")
def update_prod(product_id):
    response,status=(
        ProductService.update_product(product_id,request.json)
    )
    return jsonify(response),status