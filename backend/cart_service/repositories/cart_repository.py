from models.cart import Cart
from database.db import db

class CartRepository:

    @staticmethod
    def save(cart):

        db.session.add(cart)
        db.session.commit()

    @staticmethod
    def get_by_user(user_id):

        return Cart.query.filter_by(
            user_id=user_id
        ).all()

    @staticmethod
    def get_by_user_and_product(user_id, product_id):

        return Cart.query.filter_by(
            user_id=user_id,
            product_id=product_id
        ).first()

    @staticmethod
    def get_by_user_and_id(user_id, cart_id):

        return Cart.query.filter_by(
            user_id=user_id,
            id=cart_id
        ).first()

    @staticmethod
    def get_by_id(cart_id):

        return Cart.query.get(cart_id)

    @staticmethod
    def update():

        db.session.commit()

    @staticmethod
    def delete(cart):

        db.session.delete(cart)
        db.session.commit()