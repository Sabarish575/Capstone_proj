from flask import Blueprint
from flask import request
from flask import jsonify

import requests

from config import *

gateway_bp = Blueprint(
    "gateway",
    __name__
)

@gateway_bp.route(
    "/api/auth/register",
    methods=["POST"]
)
def register():

    response = requests.post(
        f"{AUTH_SERVICE}/api/auth/register",
        json=request.json
    )

    return (
        response.json(),
        response.status_code
    )


@gateway_bp.route(
    "/api/auth/login",
    methods=["POST"]
)
def login():

    response = requests.post(
        f"{AUTH_SERVICE}/api/auth/login",
        json=request.json
    )

    return (
        response.json(),
        response.status_code
    )


@gateway_bp.route(
    "/api/products",
    methods=["GET","POST"]
)
def products():

    headers = {
        "Authorization":
        request.headers.get(
            "Authorization"
        )
    }

    if request.method == "GET":

        response = requests.get(
            f"{PRODUCT_SERVICE}/api/products",
            headers=headers
        )

    else:

        response = requests.post(
            f"{PRODUCT_SERVICE}/api/products",
            json=request.json,
            headers=headers
        )

    return (
        response.json(),
        response.status_code
    )

@gateway_bp.route(
    "/api/products/<int:id>",
    methods=["GET","PUT","DELETE"]
)
def product_by_id(id):

    headers = {
        "Authorization":
        request.headers.get(
            "Authorization"
        )
    }

    if request.method == "GET":

        response = requests.get(
            f"{PRODUCT_SERVICE}/api/products/{id}",
            headers=headers
        )

    elif request.method == "PUT":

        response = requests.put(
            f"{PRODUCT_SERVICE}/api/products/{id}",
            json=request.json,
            headers=headers
        )

    else:

        response = requests.delete(
            f"{PRODUCT_SERVICE}/api/products/{id}",
            headers=headers
        )

    return (
        response.json(),
        response.status_code
    )

@gateway_bp.route(
    "/api/cart",
    methods=["GET"]
)
def get_cart():

    headers = {
        "Authorization":
        request.headers.get(
            "Authorization"
        )
    }

    response = requests.get(
        f"{CART_SERVICE}/api/cart",
        headers=headers
    )

    return (
        response.json(),
        response.status_code
    )


@gateway_bp.route(
    "/api/cart/add",
    methods=["POST"]
)
def add_to_cart():

    headers = {
        "Authorization":
        request.headers.get(
            "Authorization"
        )
    }

    response = requests.post(
        f"{CART_SERVICE}/api/cart/add",
        json=request.json,
        headers=headers
    )

    return (
        response.json(),
        response.status_code
    )


@gateway_bp.route(
    "/api/cart/update",
    methods=["PUT"]
)
def update_cart():

    headers = {
        "Authorization":
        request.headers.get(
            "Authorization"
        )
    }

    response = requests.put(
        f"{CART_SERVICE}/api/cart/update",
        json=request.json,
        headers=headers
    )

    return (
        response.json(),
        response.status_code
    )


@gateway_bp.route(
    "/api/cart/remove/<int:cart_id>",
    methods=["DELETE"]
)
def remove_from_cart(cart_id):

    headers = {
        "Authorization":
        request.headers.get(
            "Authorization"
        )
    }

    response = requests.delete(
        f"{CART_SERVICE}/api/cart/remove/{cart_id}",
        headers=headers
    )

    return (
        response.json(),
        response.status_code
    )
