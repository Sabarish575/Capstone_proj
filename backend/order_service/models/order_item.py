from database.db import db

class OrderItem(db.Model):

    __tablename__ = "order_items"

    id = db.Column(
        db.BigInteger,
        primary_key=True,
        autoincrement=True
    )

    order_id = db.Column(
        db.BigInteger,
        nullable=False
    )

    product_id = db.Column(
        db.BigInteger,
        nullable=False
    )

    quantity = db.Column(
        db.Integer,
        nullable=False
    )

    price = db.Column(
        db.Numeric(10,2),
        nullable=False
    )