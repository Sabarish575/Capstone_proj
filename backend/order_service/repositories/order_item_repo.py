from models.order_item import OrderItem
from database.db import db

class OrderItemRepository:

    @staticmethod
    def save(item):

        db.session.add(item)
        db.session.commit()

    @staticmethod
    def get_by_order(order_id):

        return OrderItem.query.filter_by(
            order_id=order_id
        ).all()