from models.cart import Cart
from repositories.cart_repository import CartRepository

class CartService:

    @staticmethod
    def _get_user_id(user_id):
        try:
            return int(user_id)
        except (TypeError, ValueError):
            return None

    @staticmethod
    def add_to_cart(user_id, data):

        user_id = CartService._get_user_id(user_id)
        if user_id is None:
            return {
                "message": "Invalid User"
            }, 401

        product_id = data["product_id"]
        quantity = int(data["quantity"])

        if quantity < 1:
            return {
                "message": "Quantity must be at least 1"
            }, 400

        existing_item = CartRepository.get_by_user_and_product(
            user_id,
            product_id
        )

        if existing_item:
            existing_item.quantity += quantity
            CartRepository.update()

            return {
                "message": "Cart Updated",
                "cart_id": existing_item.id,
                "quantity": existing_item.quantity
            }, 200

        cart = Cart(
            user_id=user_id,
            product_id=product_id,
            quantity=quantity
        )

        CartRepository.save(cart)

        return {
            "message": "Product Added To Cart",
            "cart_id": cart.id,
            "quantity": cart.quantity
        }, 201
    
    @staticmethod
    def get_cart(user_id):

        user_id = CartService._get_user_id(user_id)
        if user_id is None:
            return []

        items = (
            CartRepository.get_by_user(
                user_id
            )
        )

        result = []

        for item in items:

            result.append({
                "cart_id": item.id,
                "product_id": item.product_id,
                "quantity": item.quantity
            })

        return result
    
    @staticmethod
    def update_cart(user_id, data):

        user_id = CartService._get_user_id(user_id)
        if user_id is None:
            return {
                "message": "Invalid User"
            }, 401

        quantity = int(data["quantity"])
        if quantity < 1:
            return {
                "message": "Quantity must be at least 1"
            }, 400

        item = (
            CartRepository.get_by_user_and_id(
                user_id,
                data["cart_id"]
            )
        )

        if not item:

            return {
                "message":
                "Cart Item Not Found"
            }, 404

        item.quantity = quantity

        CartRepository.update()

        return {
            "message":
            "Cart Updated"
        }, 200
    
    @staticmethod
    def remove_item(user_id, cart_id):

        user_id = CartService._get_user_id(user_id)
        if user_id is None:
            return {
                "message": "Invalid User"
            }, 401

        item = (
            CartRepository.get_by_user_and_id(
                user_id,
                cart_id
            )
        )

        if not item:

            return {
                "message":
                "Cart Item Not Found"
            }, 404

        CartRepository.delete(item)

        return {
            "message":
            "Item Removed"
        }, 200