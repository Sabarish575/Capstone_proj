from models.order import Order
from database.db import db

class OrderRepository:

    @staticmethod
    def save(order):

        db.session.add(order)
        db.session.commit()

        return order

    @staticmethod
    def get_all():

        return Order.query.all()

    @staticmethod
    def get_by_id(order_id):

        return Order.query.get(order_id)

    @staticmethod
    def get_by_user(user_id):

        return Order.query.filter_by(
            user_id=int(user_id)
        ).all()


    @staticmethod
    def update():

        db.session.commit()
