from datetime import datetime
from sqlalchemy import text
from models.order import Order
from models.order_item import OrderItem

from repositories.order_repo import (
    OrderRepository
)

from repositories.order_item_repo import (
    OrderItemRepository
)

from database.db import db

class OrderService:

    SUBSCRIPTION_DISCOUNT = 0.10

    @staticmethod
    def _has_active_subscription(user_id):

        try:
            result = db.session.execute(
                text(
                    "SELECT id FROM subscriptions "
                    "WHERE user_id = :user_id "
                    "AND end_date > :now "
                    "LIMIT 1"
                ),
                {"user_id": int(user_id),
                 "now": datetime.utcnow()}
            )

            return result.fetchone() is not None
        except Exception:
            db.session.rollback()
            return False

    @staticmethod
    def place_order(data, user_id):

        total_amount = 0

        for item in data["items"]:

            total_amount += (
                item["quantity"] *
                item["price"]
            )

        has_subscription = (
            OrderService._has_active_subscription(
                user_id
            )
        )

        if has_subscription:
            discount_amount = round(
                total_amount *
                OrderService.SUBSCRIPTION_DISCOUNT, 2
            )
            final_amount = round(
                total_amount - discount_amount, 2
            )
        else:
            discount_amount = 0
            final_amount = total_amount

        order = Order(
            user_id=int(user_id),
            total_amount=total_amount,
            discount_amount=discount_amount,
            final_amount=final_amount,
            status="PENDING"
        )

        order = OrderRepository.save(order)

        for item in data["items"]:

            order_item = OrderItem(
                order_id=order.id,
                product_id=item["product_id"],
                quantity=item["quantity"],
                price=item["price"]
            )

            db.session.add(order_item)

        db.session.commit()

        response = {
            "message":
            "Order Placed Successfully",
            "order_id": order.id,
            "total_amount": float(total_amount),
            "discount_amount": float(discount_amount),
            "final_amount": float(final_amount),
            "subscriber_discount_applied":
                has_subscription
        }

        return response, 201
    

    @staticmethod
    def get_orders(user_id):

        orders = OrderRepository.get_by_user(
            int(user_id)
        )

        result = []

        for order in orders:

            result.append({
                "id": order.id,
                "total_amount": float(
                    order.total_amount
                ),
                "discount_amount": float(
                    order.discount_amount
                ),
                "final_amount": float(
                    order.final_amount
                ),
                "status": order.status,
                "order_date": order.order_date.isoformat()
                    if order.order_date else None
            })

        return result, 200

    @staticmethod
    def get_all_orders():

        orders = OrderRepository.get_all()

        result = []

        for order in orders:

            result.append({
                "id": order.id,
                "user_id": order.user_id,
                "total_amount": float(
                    order.total_amount
                ),
                "discount_amount": float(
                    order.discount_amount
                ),
                "final_amount": float(
                    order.final_amount
                ),
                "status": order.status,
                "order_date": order.order_date.isoformat()
                    if order.order_date else None
            })

        return result, 200

    @staticmethod
    def get_order(order_id):

        order = OrderRepository.get_by_id(
            order_id
        )

        if not order:

            return {
                "message":
                "Order Not Found"
            }, 404

        items = (
            OrderItemRepository
            .get_by_order(order_id)
        )

        item_list = []

        for item in items:

            item_list.append({
                "product_id":
                item.product_id,

                "quantity":
                item.quantity,

                "price":
                float(item.price)
            })

        return {
            "id": order.id,
            "user_id": order.user_id,
            "total_amount":
            float(order.total_amount),
            "discount_amount":
            float(order.discount_amount),
            "final_amount":
            float(order.final_amount),
            "status": order.status,
            "order_date": order.order_date.isoformat()
                if order.order_date else None,
            "items": item_list
        }, 200
    
    @staticmethod
    def update_status(order_id, data):

        order = OrderRepository.get_by_id(
            order_id
        )

        if not order:

            return {
                "message": "Order Not Found"
            }, 404

        order.status = data["status"]

        OrderRepository.update()

        return {
            "message": "Order Status Updated Successfully"
        }, 200